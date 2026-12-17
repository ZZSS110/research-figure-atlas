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

# 输入：method 与一组同方向、同量纲的得分，范围 [0,1]。
# 不同轴顺序会改变面积，不能用面积代替具体指标比较。
scores <- data.frame(
  method = c("Method A", "Method B"),
  Precision = c(0.92, 0.61), Recall = c(0.52, 0.93),
  Specificity = c(0.94, 0.66), Coverage = c(0.63, 0.96),
  AUPRC = c(0.87, 0.69), AUROC = c(0.93, 0.84))
# scores <- read.csv("scores.csv")
v <- as.matrix(scores[-1])
stopifnot(all(is.finite(v)), all(v >= 0 & v <= 1))
a <- 2 * pi * (seq_len(ncol(v)) - 1) / ncol(v)
axes <- data.frame(x = sin(a), y = cos(a), label = colnames(v))
ring <- do.call(rbind, lapply(c(.25, .5, .75, 1), function(s)
  data.frame(x = s * axes$x, y = s * axes$y, r = s)))
d <- do.call(rbind, lapply(seq_len(nrow(v)), function(i)
  data.frame(x = v[i, ] * axes$x, y = v[i, ] * axes$y, method = scores$method[i])))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")
p <- ggplot() +
  geom_polygon(data = ring, aes(x, y, group = r), fill = NA, colour = "#CFD8E1") +
  geom_segment(data = axes, aes(x = 0, y = 0, xend = x, yend = y),
               colour = "#CFD8E1", linewidth = 0.4) +
  geom_polygon(data = d, aes(x, y, colour = method, fill = method),
               alpha = 0.14, linewidth = 0.9) +
  geom_point(data = d, aes(x, y, colour = method, shape = method), size = 2.5) +
  geom_text(data = axes, aes(1.12 * x, 1.13 * y, label = label,
            hjust = ifelse(x > 0.1, 0, ifelse(x < -0.1, 1, 0.5))), size = 3.9) +
  annotate("text", x = 0.045, y = c(0, .5, 1), label = c("0", "0.5", "1"),
           hjust = 0, size = 2.7, colour = "#566377") +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  coord_fixed(xlim = c(-1.82, 1.82), ylim = c(-1.2, 1.2), expand = FALSE) +
  theme_void(base_size = 12, base_family = "Arial") +
  theme(legend.position = "bottom", legend.title = element_blank(),
        plot.margin = margin(8, 6, 1, 6))

# SVG 保留文字，不限定 textLength，便于在 Inkscape 继续编辑。
svglite::svglite("radar.svg", width = 6, height = 4, bg = "white",
                 user_fonts = atlas_fonts, fix_text_size = FALSE)
print(p)
invisible(dev.off())
# 可选：ggsave("radar.png", p, width = 6, height = 4, dpi = 600, bg = "white")
