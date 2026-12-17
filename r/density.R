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

# 输入：每行一个观测值及组别。共同带宽；每条概率密度曲线面积约为 1。
# 不宜用峰高推断样本量，带宽需根据真实数据的单位和尺度调整。
d <- data.frame(
  group = rep(c("Control", "Treated"), each = 600),
  value = c(rnorm(600, 4.4, 0.93), rnorm(400, 6.6, 0.89), rnorm(200, 8.3, 0.57)))
# d <- read.csv("expression.csv")
pal <- c(Control = "#4167B1", Treated = "#D95342")
if (variant == "alt") pal <- c(Control = "#168579", Treated = "#8944A6")
p <- ggplot(d, aes(value, colour = group, fill = group, linetype = group)) +
  geom_density(bw = 0.32, alpha = 0.21, linewidth = 0.95) +
  scale_fill_manual(values = pal) +
  scale_colour_manual(values = pal) +
  scale_linetype_manual(values = c(Control = "solid", Treated = "longdash")) +
  scale_y_continuous(expand = expansion(mult = c(0, 0.06))) +
  labs(x = "Expression (log2 CPM)", y = "Probability density") + theme_atlas

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("density.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("density.png", p, width = 6, height = 4, dpi = 600, bg = "white")
