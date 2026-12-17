# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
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
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 输入：每行一个独立观测。真实配对设计应以配对连线另行表达。
# 半小提琴按组最大宽度缩放；下方散点显示全部观测，箱体标出四分位距。
d <- data.frame(group = factor(rep(c("Control", "Treatment"), each = 64),
                               levels = c("Control", "Treatment")),
                value = c(rnorm(64, 4.4, .7), rnorm(64, 5.7, .93)))
# d <- read.csv("samples.csv"); d$group <- factor(d$group)
d <- subset(d, is.finite(value) & !is.na(group))
d$row <- as.integer(d$group)
q <- do.call(rbind, lapply(levels(d$group), function(g) {
  ds <- density(d$value[d$group == g], bw = .27)
  i <- match(g, levels(d$group))
  data.frame(x = ds$x, low = i + .08, high = i + .08 + ds$y / max(ds$y) * .34,
             group = factor(g, levels(d$group)))
}))
p <- ggplot() +
  geom_ribbon(data = q, aes(x, ymin = low, ymax = high, fill = group, colour = group),
              alpha = .43, linewidth = .65, outline.type = "upper") +
  geom_boxplot(data = d, aes(x = value, y = row, group = group, colour = group),
               orientation = "y", width = .12, fill = "white",
               outlier.shape = NA, linewidth = .65) +
  geom_point(data = d, aes(x = value, y = row - .25, colour = group), size = 1.8,
             alpha = .73, position = position_jitter(width = 0, height = .075, seed = 17)) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_y_continuous(breaks = seq_along(levels(d$group)), labels = levels(d$group)) +
  labs(x = "Expression (log2 CPM)", y = NULL) + theme_atlas +
  theme(legend.position = "none", axis.line.y = element_blank(),
        axis.ticks.y = element_blank())

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("raincloud.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
