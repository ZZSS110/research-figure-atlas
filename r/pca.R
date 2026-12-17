# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite"))
library(ggplot2)
# Prefer Arial; on systems without it, use the font manager's metric fallback.
# svglite writes the Arial family as editable text (the font is not embedded).
font_path <- function(weight = "normal", italic = FALSE) {
  systemfonts::match_fonts("Arial", weight = weight, italic = italic)$path[1]
}
atlas_fonts <- list(Arial = list(
  plain = font_path(), bold = font_path("bold"),
  italic = font_path(italic = TRUE), bolditalic = font_path("bold", TRUE)
))
update_geom_defaults("text", list(family = "Arial"))
update_geom_defaults("label", list(family = "Arial"))
set.seed(420)
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))

variant <- "default"  # 可改为 "alt" 切换配色

# 输入：样本 × 特征矩阵，组别单独保存。这里的三组差异为模拟设定。
group <- factor(rep(c("Control", "Drug A", "Drug B"), each = 15))
m <- matrix(rnorm(45 * 120), nrow = 45)
for (k in 1:3) {
  j <- (k - 1) * 30 + seq_len(30)
  m[group == levels(group)[k], j] <- m[group == levels(group)[k], j] + 1.38
}
# raw <- read.csv("samples.csv"); group <- factor(raw$group)
# m <- as.matrix(raw[setdiff(names(raw), c("group", "sample"))])
m <- m[, apply(m, 2, function(x) all(is.finite(x)) && sd(x) > 0), drop = FALSE]
fit <- prcomp(m, center = TRUE, scale. = TRUE)
pct <- 100 * fit$sdev^2 / sum(fit$sdev^2)
d <- data.frame(fit$x[, 1:2], group)
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3")
# 椭圆表示二维正态近似下的组内分布范围，并非均值的置信区间。
p <- ggplot(d, aes(PC1, PC2, colour = group)) +
  geom_hline(yintercept = 0, colour = "#D6DCE4", linetype = 2) +
  geom_vline(xintercept = 0, colour = "#D6DCE4", linetype = 2) +
  stat_ellipse(aes(fill = group), geom = "polygon", type = "norm",
               level = 0.90, alpha = 0.10, linewidth = 0.55) +
  geom_point(aes(shape = group), size = 2.6, alpha = 0.9) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  labs(x = sprintf("PC1 (%.1f%%)", pct[1]), y = sprintf("PC2 (%.1f%%)", pct[2])) +
  coord_equal() + theme_atlas

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("pca.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("pca.png", p, width = 6, height = 4, dpi = 600, bg = "white")
