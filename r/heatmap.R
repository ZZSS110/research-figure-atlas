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

# 输入：行为基因，列为样本；用归一化并对数变换后的表达值。
# 去掉方差为 0 的行；行标准化只反映各基因自身相对变化。
m <- matrix(rnorm(16 * 12, sd = 0.62), nrow = 16,
            dimnames = list(sprintf("G%02d", 1:16),
                            c(paste0("A", 1:6), paste0("B", 1:6))))
m[1:6, 1:6] <- m[1:6, 1:6] + 2
m[7:12, 7:12] <- m[7:12, 7:12] + 2
# m <- as.matrix(read.csv("log_expression.csv", row.names = 1))
m <- m[apply(m, 1, function(z) all(is.finite(z)) && sd(z) > 0), , drop = FALSE]
z <- t(scale(t(m)))
ord <- hclust(dist(z), method = "complete")$order
d <- as.data.frame(as.table(z[ord, , drop = FALSE]))
names(d) <- c("gene", "sample", "score")
pal <- c("#325AA1", "#FAFAF8", "#CE4739")
if (variant == "alt") pal <- c("#18786E", "#FAFBF7", "#98376A")
p <- ggplot(d, aes(sample, gene, fill = score)) +
  geom_tile(colour = "white", linewidth = 0.3) +
  scale_fill_gradient2(low = pal[1], mid = pal[2], high = pal[3],
                       midpoint = 0, name = "Row z",
                       guide = guide_colourbar(display = "rectangles", nbin = 128)) +
  scale_x_discrete(expand = c(0, 0)) +
  scale_y_discrete(expand = c(0, 0)) +
  labs(x = NULL, y = NULL) + theme_atlas +
  theme(axis.line = element_blank(), axis.ticks = element_blank(),
        axis.text.y = element_text(size = 8.6),
        legend.position = "right", legend.title = element_text(size = 10))

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("heatmap.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("heatmap.png", p, width = 6, height = 4, dpi = 600, bg = "white")
