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

# 输入：每行一个观测。宽度表示核密度，三组最大宽度相同，不表示样本量。
d <- data.frame(group = rep(c("Control", "Drug A", "Drug B"), each = 160),
                value = c(rnorm(160, 4.5, 0.8), rnorm(90, 5, 0.56),
                          rnorm(70, 7.3, 0.65), rnorm(160, 6.8, 1.1)))
# d <- read.csv("samples.csv")
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3")
p <- ggplot(d, aes(group, value, fill = group)) +
  geom_violin(aes(colour = group), scale = "width", trim = TRUE,
              bw = 0.29, width = 0.86, linewidth = 0.72, alpha = 0.54) +
  geom_boxplot(width = 0.13, outlier.shape = NA,
               colour = "#273D4B", fill = "white", linewidth = 0.45) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  labs(x = NULL, y = "Expression (log2 CPM)") + theme_atlas +
  theme(legend.position = "none")

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("violin.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("violin.png", p, width = 6, height = 4, dpi = 600, bg = "white")
