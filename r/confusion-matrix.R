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
pal <- c("#F3F6FA", "#90B4D4", "#255587")
if (variant == "alt") pal <- c("#ECF6F2", "#79B6AD", "#236F69")

# 演示：用相互独立的合成验证集和测试集；真实数据按独立实验/实体拆分。
simulate <- function(n) {
  x <- rnorm(n); w <- rnorm(n)
  truth <- rbinom(n, 1, plogis(-2.75 + 1.36 * x + .84 * w))
  score <- round(plogis(-2.7 + 1.45 * x + .88 * w), 2)
  data.frame(truth, score)
}
validation <- simulate(1900)
test <- simulate(1600)
# validation <- read.csv("validation.csv"); test <- read.csv("test.csv")
thresholds <- seq(.02, .90, .02)
vstats <- function(t) {
  k <- validation$score >= t
  tp <- sum(k & validation$truth == 1L)
  fp <- sum(k & validation$truth == 0L)
  fn <- sum(!k & validation$truth == 1L)
  c(Precision = if (tp + fp) tp / (tp + fp) else NA_real_,
    Recall = tp / (tp + fn), F1 = 2 * tp / (2 * tp + fp + fn))
}
m <- t(vapply(thresholds, vstats, c(Precision = 0, Recall = 0, F1 = 0)))
# 按从小到大排列阈值；F1 并列时取较小阈值。禁止看测试集后重选。
chosen <- thresholds[which.max(m[, "F1"])]

# 此图只展示保留测试集，阈值来自上面的验证集。百分比为每个真实标签行占比。
lvl <- c("Unmodified", "Modified")
tt <- factor(ifelse(test$truth == 1L, lvl[2], lvl[1]), lvl)
pp <- factor(ifelse(test$score >= chosen, lvl[2], lvl[1]), lvl)
q <- as.data.frame(table(truth = tt, prediction = pp), responseName = "count")
q$denom <- ave(q$count, q$truth, FUN = sum)
stopifnot(all(q$denom > 0))
q$percent <- q$count / q$denom
q$label <- sprintf("%d / %d\n%.1f%%", q$count, q$denom, 100 * q$percent)
q$truth <- factor(q$truth, levels = rev(lvl))
p <- ggplot(q, aes(prediction, truth, fill = percent)) +
  geom_tile(colour = "white", linewidth = .9) +
  geom_text(aes(label = label, colour = percent > .68),
            family = "Arial", size = 4.0, lineheight = 1.18) +
  scale_colour_manual(values = c("FALSE" = "#202A38", "TRUE" = "white"), guide = "none") +
  scale_fill_gradientn(colours = pal, limits = c(0,1), guide = "none") +
  scale_x_discrete(expand = c(0, 0)) + scale_y_discrete(expand = c(0, 0)) +
  coord_equal() +
  labs(x = "Predicted label", y = "True label",
       subtitle = sprintf("Held-out test  |  Threshold %.2f  |  Percentages within true rows", chosen)) +
  theme_atlas + theme(axis.line = element_blank(), axis.ticks = element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("confusion-matrix.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
