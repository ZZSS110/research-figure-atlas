# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "hexbin"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改为 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#3F357E", "#2E7192", "#159E88", "#86CF62", "#F4CF35")
if (variant == "alt") pal <- c("#13384C", "#146D8B", "#238FAD", "#7AC7CF", "#F6C652")

# 每行一个成对的观测，例如预测与参考比例。六边形填色是格内计数。
# x、y 若单位相同可以添加 y=x；在不重叠时点图更便于逐点检查。
x <- rbeta(12500, 2.1, 3.2)
y <- pmin(1, pmax(0, .10 + .78 * x + rnorm(length(x), 0, .06 + .06 * x)))
d <- data.frame(reference = x, prediction = y)
# d <- read.csv("paired_levels.csv")
p <- ggplot(d, aes(reference, prediction)) +
  geom_hex(bins = 31) +
  geom_abline(intercept = 0, slope = 1, colour = "#A1A7B1", linewidth = .58, linetype = 2) +
  scale_fill_gradientn(colours = pal, name = "Count", trans = "sqrt",
                       guide = guide_colourbar(display = "rectangles", nbin = 96)) +
  scale_x_continuous(labels = scales::label_percent(accuracy = 1)) +
  scale_y_continuous(labels = scales::label_percent(accuracy = 1)) +
  coord_equal(xlim = c(0, 1), ylim = c(0, 1)) +
  labs(x = "Reference fraction", y = "Predicted fraction") + theme_atlas +
  theme(legend.position = "right", legend.title = element_text(size = 10))

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("hexbin.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
