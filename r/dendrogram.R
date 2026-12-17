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
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3")

# 输入：样本行、数值特征列。此处特征 z 标准化，欧氏距离，complete linkage。
# 树上的高度是合并距离；树叶左右顺序可旋转，不是连续生物坐标。
m <- rbind(matrix(rnorm(48, -1.0, .63), 4), matrix(rnorm(48, .87, .60), 4),
           matrix(rnorm(48, .07, .43), 4))
rownames(m) <- paste0(rep(c("A", "B", "C"), each = 4), rep(1:4, times = 3))
# m <- as.matrix(read.csv("sample_features.csv", row.names = 1))
m <- m[, apply(m, 2, function(z) all(is.finite(z)) && sd(z) > 0), drop = FALSE]
hc <- hclust(dist(scale(m)), method = "complete")
k <- nrow(m)
xleaf <- match(seq_len(k), hc$order)
nodes <- matrix(NA_real_, nrow = k - 1, ncol = 2)
segments <- vector("list", k - 1)
child_xy <- function(j) if (j < 0) c(xleaf[-j], 0) else nodes[j, ]
for (i in seq_len(k - 1)) {
  a <- child_xy(hc$merge[i, 1]); b <- child_xy(hc$merge[i, 2]); h <- hc$height[i]
  nodes[i, ] <- c(mean(c(a[1], b[1])), h)
  segments[[i]] <- data.frame(x = c(a[1], a[1], b[1]), xend = c(a[1], b[1], b[1]),
                              y = c(a[2], h, b[2]), yend = h)
}
d <- do.call(rbind, segments)
hcut <- hc$height[k - 3] + (hc$height[k - 2] - hc$height[k - 3]) / 2
leaf <- data.frame(x = xleaf, group = factor(cutree(hc, h = hcut)))
p <- ggplot(d) +
  geom_hline(yintercept = hcut, colour = "#8D97A7", linewidth = .5, linetype = 2) +
  geom_segment(aes(x, y, xend = xend, yend = yend), colour = "#46576B", linewidth = .72) +
  geom_point(data = leaf, aes(x, y = 0, colour = group, shape = group), size = 2.55) +
  scale_colour_manual(values = pal) +
  scale_x_continuous(breaks = seq_len(k), labels = hc$labels[hc$order]) +
  scale_y_continuous(expand = expansion(mult = c(.025, .065))) +
  labs(x = "Sample", y = "Complete linkage height") + theme_atlas +
  theme(legend.position = "none")

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("dendrogram.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
