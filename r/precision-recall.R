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

# 输入：truth 为 0/1，两个连续分数越大越倾向正类。分数舍入制造真实可见的 ties。
n <- 2300
x <- rnorm(n); w <- rnorm(n)
truth <- rbinom(n, 1, plogis(-2.75 + 1.36 * x + .84 * w))
scores <- data.frame(truth, Model_A = round(plogis(-2.7 + 1.45 * x + .88 * w), 2),
                     Model_B = round(plogis(-2.15 + 1.0 * x + .4 * rnorm(n)), 2))
# scores <- read.csv("scores.csv")  # truth、Model_A、Model_B，必须是相同可比较的一组样本
stopifnot(all(scores$truth %in% 0:1), any(scores$truth == 0), any(scores$truth == 1))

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

# AP 是召回率增量乘以新阈值的精确率；梯形面积是另一种插值法。
names <- c("Model A", "Model B")
curves <- lapply(scores[c("Model_A","Model_B")], function(s) rank_blocks(scores$truth, s))
ap <- vapply(curves, function(d) sum(diff(c(0, d$recall)) * d$precision), 0)
area <- vapply(curves, function(d) trapz(c(0, d$recall), c(1, d$precision)), 0)
prev <- mean(scores$truth)
d <- do.call(rbind, lapply(seq_along(curves), function(i)
  data.frame(rbind(data.frame(recall = 0, precision = 1, fpr = 0), curves[[i]]),
             model = factor(names[i], names))))
p <- ggplot(d, aes(recall, precision, colour = model, linetype = model)) +
  geom_hline(yintercept = prev, linetype = 3, colour = "#58677A") +
  geom_step(direction = "vh", linewidth = .9) +
  annotate("text", x = .025, y = prev + .032, label = sprintf("Prevalence %.1f%%", 100 * prev),
           hjust = 0, vjust = 0, size = 3, family = "Arial", colour = "#405066") +
  scale_colour_manual(values = pal) +
  scale_linetype_manual(values = c("solid", "longdash")) +
  scale_x_continuous(breaks = seq(0,1,.25), limits = c(0,1)) +
  scale_y_continuous(breaks = seq(0,1,.25), limits = c(0,1)) +
  labs(x = "Recall (sensitivity)", y = "Precision",
       subtitle = sprintf("AP: A %.3f, B %.3f   |   Trapezoidal AUPRC: A %.3f, B %.3f",
                          ap[1], ap[2], area[1], area[2])) + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("precision-recall.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
