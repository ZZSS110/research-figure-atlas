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

# 每行是一个真正独立运行（样本/实验批次），两列是在该运行同一标签与输入上的 AP。
# 用到 CV 时不能把同一批样本衍生的 folds 当新个体，也不要用它们做独立样本检验。
n_runs <- 14
rows <- lapply(seq_len(n_runs), function(i) {
  x <- rnorm(720); w <- rnorm(720)
  y <- rbinom(720, 1, plogis(-2.8 + rnorm(1, sd = .44) + 1.1*x + .9*w))
  a <- x + runif(1, .15, .68)*w + rnorm(length(y), sd = .63)
  b <- x + runif(1, .40, 1.03)*w + rnorm(length(y), sd = .52)
  ap <- function(s) {d <- rank_blocks(y, s); sum(diff(c(0,d$recall))*d$precision)}
  data.frame(run = i, Model_A = ap(a), Model_B = ap(b))
})
samples <- do.call(rbind, rows)
# samples <- read.csv("independent_run_metrics.csv")  # run, Model_A, Model_B
delta <- samples$Model_B - samples$Model_A
d <- data.frame(run = rep(samples$run, 2), method = factor(rep(c("Model A","Model B"),
                 each = nrow(samples)), levels = c("Model A","Model B")),
                ap = c(samples$Model_A, samples$Model_B))
p <- ggplot(d, aes(method, ap)) +
  geom_line(aes(group = run), colour = "#8898A9", alpha = .82, linewidth = .65) +
  geom_point(aes(colour = method, shape = method), size = 2.7, alpha = .88) +
  scale_colour_manual(values = pal) + scale_shape_manual(values = c(16,17)) +
  scale_x_discrete(expand = expansion(add = .50)) +
  labs(x = NULL, y = "Average precision",
       subtitle = sprintf("%d paired runs  |  Median change in AP (B - A): %+.3f", nrow(samples), median(delta))) +
  theme_atlas + theme(legend.position = "none")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("benchmark-paired.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
