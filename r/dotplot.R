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

# 模拟的富集结果表，非真实 GO 分析。替换成完整富集分析的已校正结果。
# count 是该条目命中基因数，total 为参与富集分析且有注释的输入基因数。
d <- data.frame(
  term = c("RNA processing", "Ribosome assembly", "RNA localization",
           "Nuclear export", "Cell cycle", "RNA splicing",
           "Translation", "Chromatin organization"),
  count = c(39, 34, 27, 14, 19, 30, 21, 10), total = 250,
  padj = c(1e-9, 4e-6, 3e-7, 0.003, 0.018, 0.0002, 3e-5, 0.04))
# d <- read.csv("go_terms.csv")
stopifnot(all(d$total > 0), all(d$count <= d$total), all(d$padj >= 0 & d$padj <= 1))
d$ratio <- d$count / d$total
d$score <- -log10(pmax(d$padj, .Machine$double.xmin))
pal <- c("#9CC8DD", "#5264A8", "#82235A")
if (variant == "alt") pal <- c("#B2DDDA", "#338C9E", "#263662")
p <- ggplot(d, aes(ratio, reorder(term, ratio))) +
  geom_point(aes(size = count, fill = score), shape = 21,
             colour = "white", stroke = 0.32) +
  scale_size_area(max_size = 9, name = "Count", breaks = c(10, 20, 30)) +
  scale_fill_gradientn(colours = pal, name = "-log10 (FDR)",
                       guide = guide_colourbar(display = "rectangles", nbin = 128)) +
  guides(size = guide_legend(override.aes = list(fill = "#677383"))) +
  scale_x_continuous(expand = expansion(mult = c(.11, .12))) +
  labs(x = "Gene ratio", y = NULL) + theme_atlas +
  theme(panel.grid.major = element_line(colour = "#E4EAF0", linewidth = 0.35),
        axis.line.y = element_blank(), axis.ticks.y = element_blank(),
        axis.text.y = element_text(size = 9),
        legend.position = "right", legend.title = element_text(size = 9.4),
        legend.text = element_text(size = 8.6))

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("dotplot.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("dotplot.png", p, width = 6, height = 4, dpi = 600, bg = "white")
