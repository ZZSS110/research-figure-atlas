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

# 输入：两次测量一一配对。按二维等宽网格统计每个点所在格内的观测数。
# 颜色是局部计数，不是核密度估计；改格数会改变视觉效果。
n <- 2300
x <- rnorm(n, 6, 1.7)
d <- data.frame(x, y = 0.93 * x + 0.5 + rt(n, 7) * 0.75)
# d <- read.csv("paired.csv")
d <- subset(d, is.finite(x) & is.finite(y))
bin <- interaction(cut(d$x, 36), cut(d$y, 36), drop = TRUE)
d$count <- ave(rep(1, nrow(d)), bin, FUN = length)
d <- d[order(d$count), ]  # 高密区后画
pal <- c("#3F357E", "#2E7192", "#159E88", "#86CF62", "#F4CF35")
if (variant == "alt") pal <- c("#13384C", "#146D8B", "#238FAD", "#7AC7CF", "#F6C652")
p <- ggplot(d, aes(x, y, colour = count)) +
  geom_abline(intercept = 0, slope = 1, linetype = 2, colour = "#98A2B1") +
  geom_point(size = 1.35, alpha = 0.86, stroke = 0) +
  scale_colour_gradientn(colours = pal, name = "Count",
                         guide = guide_colourbar(display = "rectangles", nbin = 128)) +
  labs(x = "Replicate A (log2 CPM)", y = "Replicate B (log2 CPM)") +
  theme_atlas +
  theme(legend.position = "right", legend.title = element_text(size = 10))

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("density-scatter.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("density-scatter.png", p, width = 6, height = 4, dpi = 600, bg = "white")
