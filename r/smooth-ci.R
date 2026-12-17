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
pal <- c("#513584")
if (variant == "alt") pal <- c("#23776E")

# 每行一个独立的评估单元；本例全为模拟的覆盖度与误差。
# LOESS 曲线估计条件均值，阴影是逐点拟合均值 95% CI，不是预测区间。
# 此图的横轴使用统一连续线性尺度，未设置断轴。
# 有嵌套、重复测量或组依赖时，应采用相应的分组模型或独立单元重采样。
coverage <- sort(runif(121, 8, 175))
mean_mae <- .074 + .29 * exp(-coverage / 34) + .028 * plogis((coverage-127)/13)
d <- data.frame(coverage, mae = mean_mae + rnorm(length(coverage), sd = .025))
# d <- read.csv("held_out_errors.csv")  # coverage, mae
d <- subset(d, is.finite(coverage) & is.finite(mae))
p <- ggplot(d, aes(coverage, mae)) +
  geom_point(colour = pal[1], size = 1.55, alpha = .50, stroke = 0) +
  geom_smooth(method = "loess", formula = y ~ x, span = .60, method.args = list(degree = 2),
              se = TRUE, level = .95, colour = pal[1], fill = pal[1],
              linewidth = .94, alpha = .19) +
  labs(x = "Coverage (reads per site)", y = "Absolute error",
       subtitle = "LOESS fit and pointwise 95% CI for the fitted mean") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("smooth-ci.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
