# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 同分数一起进入正类；不要用输入顺序拆开 ties。
rank_blocks <- function(truth, score) {
  stopifnot(length(truth) == length(score), all(is.finite(score)))
  a <- aggregate(cbind(pos = truth, neg = 1L - truth) ~ score,
                 data = data.frame(truth, score), FUN = sum)
  a <- a[order(a$score, decreasing = TRUE), ]
  tp <- cumsum(a$pos); fp <- cumsum(a$neg)
  data.frame(recall = tp / sum(truth), precision = tp / (tp + fp),
             fpr = fp / sum(1L - truth))
}
trapz <- function(x, y) sum(diff(x) * (head(y, -1) + tail(y, -1)) / 2)

# 固定测试样本、硬件、批量与测量边界。速度是模拟的 batch 16 端到端延迟。
# 不是每读耗时，也不能推断实测硬件性能。准确性为同一保留集平均精确率 AP。
n <- 2300
x <- rnorm(n); w <- rnorm(n)
truth <- rbinom(n, 1, plogis(-2.65 + 1.35*x + .8*w))
cfg <- c("Tiny", "Fast", "Balanced", "Large", "Ensemble")
stats <- lapply(seq_along(cfg), function(i) {
  score <- x + c(.10,.42,.56,.19,.60)[i]*w + rnorm(n, sd = c(.95,.73,.43,.69,.26)[i])
  r <- rank_blocks(truth, score)
  bs <- rlnorm(44, log(c(11, 23, 40, 76, 144)[i]), .20)
  data.frame(config = cfg[i], latency = median(bs), q25 = unname(quantile(bs, .25)),
             q75 = unname(quantile(bs, .75)), ap = sum(diff(c(0,r$recall))*r$precision))
})
d <- do.call(rbind, stats)
# d <- read.csv("timing_and_ap.csv")   # config, latency, q25, q75, ap
front <- !vapply(seq_len(nrow(d)), function(i) {
  any(d$latency <= d$latency[i] & d$ap >= d$ap[i] &
        (d$latency < d$latency[i] | d$ap > d$ap[i]))
}, logical(1))
d$status <- factor(ifelse(front, "Pareto frontier", "Dominated"), c("Pareto frontier","Dominated"))
p <- ggplot(d, aes(latency, ap)) +
  geom_line(data = d[front, ], aes(group = 1), colour = pal[1], linetype = 2, linewidth = .65) +
  geom_errorbar(aes(xmin = q25, xmax = q75, colour = status), orientation = "y",
                width = .014, linewidth = .71) +
  geom_point(aes(colour = status, shape = status), size = 3.0) +
  geom_text(aes(label = config), family = "Arial", colour = "#354456",
            nudge_y = .022, size = 3.2, show.legend = FALSE) +
  scale_colour_manual(values = pal) +
  scale_shape_manual(values = c(16,17)) +
  scale_x_log10(breaks = c(10,20,40,80,160), expand = expansion(mult = c(.08,.12))) +
  scale_y_continuous(expand = expansion(mult = c(.14,.24))) +
  labs(x = "Median batch latency (ms, log scale)", y = "Average precision",
       subtitle = "Batch size 16  |  Bars show latency IQR across repeats") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("speed-accuracy.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
