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
pal <- c("#325AA1", "#FAFAF8", "#CE4739")
if (variant == "alt") pal <- c("#18786E", "#FAFBF7", "#98376A")

# 输入：样本行、数值特征列。用同一批完整样本，避免每格改变样本集合。
# 符号与量级均有意义，固定 -1 到 1，正负使用两端，零在中间。
n <- 82
latent <- matrix(rnorm(n * 3), n)
loadings <- rbind(cbind(c(.92,.86,.77),0,0),
                  cbind(0,c(.90,.78,.72),0),
                  cbind(c(-.58,-.55,0),c(0,0,-.55),c(.32,.48,.40)))
m <- latent %*% t(loadings) + matrix(rnorm(n * 9, sd = .48), n)
colnames(m) <- c("GATA1","KLF1","TAL1","SOX2","POU5F1","NANOG","RUNX1","SPI1","IRF8")
# m <- as.matrix(read.csv("expression.csv", row.names = 1))
m <- m[complete.cases(m), , drop = FALSE]
m <- m[, apply(m, 2, sd) > 0, drop = FALSE]
cxy <- cor(m, method = "pearson")
o <- hclust(as.dist(1 - cxy), method = "average")$order
dd <- as.data.frame(as.table(cxy[o, o]))
names(dd) <- c("a", "b", "r")
dd <- subset(dd, as.integer(a) <= as.integer(b))
dd$b <- factor(dd$b, levels = rev(levels(dd$b)))
p <- ggplot(dd, aes(a, b, fill = r)) +
  geom_tile(colour = "white", linewidth = .65) +
  geom_text(family = "Arial", aes(label = sprintf("%.2f", r), colour = abs(r) > .61),
            size = 2.9, show.legend = FALSE) +
  scale_colour_manual(values = c("FALSE" = "#222D40", "TRUE" = "white")) +
  scale_fill_gradient2(low = pal[1], mid = pal[2], high = pal[3], limits = c(-1, 1),
                       name = "Pearson r", guide = guide_colourbar(display = "rectangles", nbin = 96)) +
  scale_x_discrete(expand = c(0, 0)) +
  scale_y_discrete(expand = c(0, 0)) +
  coord_equal() + labs(x = NULL, y = NULL) + theme_atlas +
  theme(axis.text = element_text(size = 9),
        axis.text.x = element_text(angle = 40, hjust = 1),
        axis.ticks = element_blank(), axis.line = element_blank(),
        legend.position = "right", legend.title = element_text(size = 10))

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("correlation.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
