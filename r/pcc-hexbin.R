# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "hexbin"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#DBE7F1", "#80A7C8", "#356599", "#203D6E")
if (variant == "alt") pal <- c("#DCEDE8", "#93C5B4", "#368778", "#215655")

# 每行一个成对测量，单位一致。PCC 仍在原始有效配对上计算，不在格子均值上算。
# 六角格颜色表示格内配对数，色标使用 sqrt 变换；灰色虚线为 y=x。
v <- rnorm(9500, 6.1, 1.38)
d <- data.frame(a = v + rnorm(length(v), sd = .49),
                b = v + .26 + rnorm(length(v), sd = .69))
# d <- read.csv("matched_features.csv")  # a, b（相同观测对象）
# 完整四边框，绘图区正方形；两个坐标轴共享同一单位、范围和刻度。
valid <- is.finite(d$a) & is.finite(d$b)
d <- d[valid, , drop = FALSE]
n <- nrow(d)
stopifnot(n >= 3, sd(d$a) > 0, sd(d$b) > 0)
r <- cor(d$a, d$b, method = "pearson")
ticks <- pretty(range(c(d$a, d$b)), n = 5)
lims <- range(ticks)
pad <- diff(lims) * .04
lims <- lims + c(-pad,pad)
panel <- theme(panel.border = element_rect(colour = "#343B44", fill = NA, linewidth = .55),
               axis.line = element_blank())
info <- sprintf("PCC = %.3f\nn = %d", r, n)
p <- ggplot(d, aes(a,b)) +
  geom_hex(bins = 38) +
  geom_abline(intercept = 0, slope = 1, colour = "#687686", linetype = "longdash", linewidth = .52) +
  annotate("text", x = lims[1] + diff(lims)*.055, y = lims[2] - diff(lims)*.065,
           label = info, family = "Arial", lineheight = 1.16, size = 3.6, colour = "#111111",
           hjust = 0, vjust = 1) +
  scale_fill_gradientn(colours = pal, trans = "sqrt", name = "Count",
                       guide = guide_colourbar(display = "rectangles", nbin = 96)) +
  scale_x_continuous(breaks = ticks) + scale_y_continuous(breaks = ticks) +
  coord_fixed(ratio = 1, xlim = lims, ylim = lims, expand = FALSE) +
  labs(x = "Replicate A (log2 CPM)", y = "Replicate B (log2 CPM)") + theme_atlas + panel +
  theme(legend.position = "right", legend.title = element_text(size = 10))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("pcc-hexbin.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
