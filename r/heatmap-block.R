# 全部数值均为模拟数据，不代表论文结果。
# 首次运行需要：install.packages(c("ggplot2", "svglite"))
library(ggplot2)
set.seed(420)
# 按 89 mm 单栏预估缩放，让最终常用标注约 5–7 pt。
tag_scale <- 6.6 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.35 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.4 * tag_scale))

variant <- "default"  # 可改为 "alt" 切换配色
pal <- c("#325AA1", "#FAFAF8", "#CE4739")
if (variant == "alt") pal <- c("#18786E", "#FAFBF7", "#98376A")

# 行为基因，列为样本；样本按条件分块，组内可另定排序。
# 窄色条显示预定义组别，热图色阶只解释基因逐行标准化的 Z 分数。
n <- 16
groups <- c("Control", "Treatment")
samples <- c(paste0("C", seq_len(5)), paste0("T", seq_len(6)))
m <- matrix(rnorm(n * length(samples), sd = 0.65), nrow = n,
            dimnames = list(sprintf("G%02d", seq_len(n)), samples))
m[1:7, 1:5] <- m[1:7, 1:5] + 1.6
m[9:14, 6:11] <- m[9:14, 6:11] + 2.0
z <- t(scale(t(m)))
ord <- hclust(dist(z), method = "complete")$order
d <- as.data.frame(as.table(z[ord, , drop = FALSE]))
names(d) <- c("gene","sample","value")
d$sample <- factor(as.character(d$sample), levels = samples)
arm <- setNames(rep(groups, c(5,6)), samples)
d$arm <- factor(arm[as.character(d$sample)], levels = groups)
gene_order <- rev(rownames(z)[ord])
d$gene <- factor(as.character(d$gene), levels = c(gene_order, "Annotation"))
meta <- data.frame(sample = factor(samples, levels = samples),
                   gene = factor("Annotation", levels = c(gene_order, "Annotation")),
                   arm = factor(arm[samples], levels = groups))
lim <- max(abs(d$value)) * 1.02
p <- ggplot(d, aes(sample, gene)) +
  geom_tile(aes(fill = value), colour = "white", linewidth = 0.25) +
  geom_tile(data = subset(meta, arm == "Control"), fill = "#ABB7C2", height = 0.58,
            colour = "white", linewidth = 0.25) +
  geom_tile(data = subset(meta, arm == "Treatment"), fill = "#576575", height = 0.58,
            colour = "white", linewidth = 0.25) +
  facet_grid(~arm, scales = "free_x", space = "free_x") +
  scale_fill_gradient2(low = pal[1], mid = pal[2], high = pal[3], midpoint = 0,
                       limits = c(-lim, lim), name = "Row z",
                       guide = guide_colourbar(display = "rectangles", nbin = 96)) +
  scale_x_discrete(expand = c(0, 0)) +
  scale_y_discrete(expand = c(0, 0), labels = function(x) ifelse(x == "Annotation", "", x)) +
  labs(x = NULL, y = NULL) + theme_atlas +
  theme(axis.line = element_blank(), axis.ticks = element_blank(),
        axis.text.y = element_text(size = 5.0 * tag_scale), legend.position = "right",
        legend.title = element_text(size = 5.4 * tag_scale), strip.text = element_text(face = "bold", size = 5.8 * tag_scale),
        strip.background = element_rect(fill = "#edf1ef", colour = NA),
        panel.spacing.x = grid::unit(8,"pt"))

# SVG 保留英文文字，声明 Arial；未安装 Arial 时使用系统匹配字体作度量。
font_paths <- list(Arial = list(
  plain = systemfonts::match_fonts("Arial")$path[1],
  bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1]
))
svglite::svglite("heatmap-block.svg", width = 6.6, height = 5.05, bg = "white",
                 fix_text_size = FALSE, user_fonts = font_paths)
print(p)
invisible(dev.off())
