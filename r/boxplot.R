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

# 输入：每行一个独立样本；重复测量需单独标记配对关系。
group <- factor(rep(c("Control", "Low", "Mid", "High"), each = 18),
                levels = c("Control", "Low", "Mid", "High"))
d <- data.frame(group, value = rnorm(length(group), c(4.6, 6.8, 5.8, 8.3)[group], 0.82))
# d <- read.csv("samples.csv")
pal <- c("#4167B1", "#168579", "#E9A23B", "#D95342")
if (variant == "alt") pal <- c("#67489B", "#2F86B3", "#49A89A", "#CE7530")
# 箱体为四分位间距，中线为中位数。全部点另画，避免重复绘制离群点。
p <- ggplot(d, aes(group, value, fill = group)) +
  geom_boxplot(width = 0.56, outlier.shape = NA, alpha = 0.45,
               colour = "#364554", linewidth = 0.5) +
  geom_point(shape = 21, size = 2.35, colour = "white", stroke = 0.32,
             position = position_jitter(width = 0.16, height = 0, seed = 14)) +
  scale_fill_manual(values = pal) +
  labs(x = NULL, y = "Expression (log2 CPM)") + theme_atlas +
  theme(legend.position = "none")

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("boxplot.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("boxplot.png", p, width = 6, height = 4, dpi = 600, bg = "white")
