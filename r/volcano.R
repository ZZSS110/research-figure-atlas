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

# 输入：每个基因一行，gene、log2FC 和未校正 pvalue。
# 已有分析软件输出的 padj 时请直接使用，避免二次校正。
n <- 1600
effect <- sample(c(-2.0, 0, 2.0), n, TRUE, prob = c(0.085, 0.83, 0.085))
se <- runif(n, 0.32, 0.87)
fc <- rnorm(n, effect, se)
d <- data.frame(gene = sprintf("G%04d", seq_len(n)), log2FC = fc,
                pvalue = 2 * pnorm(-abs(fc / se)))
# d <- read.csv("de.csv")
d$padj <- p.adjust(d$pvalue, method = "BH")
d <- subset(d, is.finite(log2FC) & is.finite(padj))
d$score <- -log10(pmax(d$padj, .Machine$double.xmin))
d$group <- with(d, ifelse(padj < 0.05 & abs(log2FC) >= 1,
                           ifelse(log2FC > 0, "Up", "Down"), "Other"))
pal <- c(Down = "#4167B1", Other = "#BAC2CD", Up = "#D95342")
if (variant == "alt") pal <- c(Down = "#167E79", Other = "#BDC5CE", Up = "#A2386F")
d <- d[order(d$group != "Other"), ]
p <- ggplot(d, aes(log2FC, score)) +
  geom_hline(yintercept = -log10(0.05), linetype = 2, colour = "#8A95A7") +
  geom_vline(xintercept = c(-1, 1), linetype = 2, colour = "#8A95A7") +
  geom_point(aes(colour = group), size = 1.45, alpha = 0.78, stroke = 0) +
  scale_colour_manual(values = pal, breaks = names(pal)) +
  scale_y_continuous(expand = expansion(mult = c(0.01, 0.06))) +
  labs(x = "log2 fold change", y = "-log10 (BH-adjusted P)") + theme_atlas

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("volcano.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("volcano.png", p, width = 6, height = 4, dpi = 600, bg = "white")
