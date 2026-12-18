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

variant <- "alt"  # 可改为 "alt" 切换配色

# 输入：每行一条 read，长度以 nt 为单位。固定组距，纵轴为计数。
d <- data.frame(length_nt = round(rlnorm(1400, log(1050), 0.49)))
# d <- read.csv("lengths.csv")
d <- subset(d, is.finite(length_nt) & length_nt > 0)
med <- median(d$length_nt)
pal <- c("#357C91", "#D95342")
if (variant == "alt") pal <- c("#7253A5", "#168579")
p <- ggplot(d, aes(length_nt)) +
  geom_histogram(binwidth = 160, boundary = 0, closed = "left",
                 fill = pal[1], colour = "black", linewidth = 0.24) +
  geom_vline(xintercept = med, colour = pal[2], linewidth = 0.8, linetype = 2) +
  annotate("text", x = med, y = Inf, hjust = -0.14, vjust = 1.3,
           label = sprintf("Median: %.0f nt", med), colour = pal[2], size = 3.8) +
  scale_y_continuous(expand = expansion(mult = c(0, 0.12))) +
  scale_x_continuous(expand = expansion(mult = c(0, 0.025))) +
  labs(x = "Read length (nt)", y = "Number of reads") + theme_atlas

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("histogram-outline-alt.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("histogram-outline-alt.png", p, width = 6, height = 4, dpi = 600, bg = "white")
