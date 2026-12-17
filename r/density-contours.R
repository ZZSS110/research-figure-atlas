# 全部数值均为模拟数据，不代表论文结果。
# 首次运行需要：install.packages(c("ggplot2", "svglite", "MASS"))
library(ggplot2)
set.seed(420)
# 按 89 mm 单栏预估缩放，让最终常用标注约 5–7 pt。
tag_scale <- 6.6 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.35 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.4 * tag_scale))

variant <- "default"  # 可改为 "alt" 切换配色
pal <- c("#9188B5", "#5D64A1", "#2D577E", "#123650")
if (variant == "alt") pal <- c("#B99070", "#A05A46", "#893737", "#642940")

# 网格估计二维核密度，曲线是相对峰值的密度高度，不表示圈内概率质量。
# 散点保留稀疏与离群观测。跨样本比较密度尺度时避免各面板独立除以峰值。
n <- 1850
b <- rbinom(n, 1, 0.24)
x <- rnorm(n, 5.2 + 2.35 * b, 1.05)
d <- data.frame(x, y = 0.82 * x + 0.55 - 1.85 * b + rnorm(n, 0, 0.59))
k <- MASS::kde2d(d$x, d$y, n = 110)
z <- expand.grid(x = k$x, y = k$y)
z$value <- as.vector(k$z / max(k$z))
lev <- c(0.20, 0.40, 0.60, 0.80)
encoded <- function(x) factor(round(x * 100), levels = lev * 100,
                              labels = paste0(lev * 100, "%"))
p <- ggplot(d, aes(x, y)) +
  geom_point(size = 0.65, colour = "#8793A0", alpha = 0.36) +
  geom_contour(data = z, aes(z = value, colour = encoded(after_stat(level))),
               breaks = lev, linewidth = 0.95) +
  scale_colour_manual(values = pal, name = "Peak density") +
  labs(x = "Replicate A (log2 CPM)", y = "Replicate B (log2 CPM)") +
  theme_atlas + theme(legend.title = element_text(size = 5.4 * tag_scale))
# ggplot 的经典主题模板隐去所有图例标题；本图恢复标题以说明百分比定义。
p <- p + theme(legend.title = element_text(size = 5.4 * tag_scale))

# SVG 保留英文文字，声明 Arial；未安装 Arial 时使用系统匹配字体作度量。
font_paths <- list(Arial = list(
  plain = systemfonts::match_fonts("Arial")$path[1],
  bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1]
))
svglite::svglite("density-contours.svg", width = 6.6, height = 4.55, bg = "white",
                 fix_text_size = FALSE, user_fonts = font_paths)
print(p)
invisible(dev.off())
