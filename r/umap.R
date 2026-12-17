# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "uwot"))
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

# 模拟细胞计数 → 文库规模归一化 → log1p → PCA → 真正 UMAP。
# UMAP 的全局距离和群面积不能当作生物相似度或丰度；此例没有聚类推断。
n <- 360
group <- factor(rep(c("Progenitor", "Lineage A", "Lineage B"), each = n / 3),
                levels = c("Progenitor", "Lineage A", "Lineage B"))
t <- runif(n, .05, 1)
latent <- cbind(t, t * (as.integer(group) - 2)) +
  matrix(rnorm(n * 2, sd = .14), nrow = n)
coef <- matrix(rnorm(2 * 120, sd = .9), nrow = 2)
mu <- exp(1 + latent %*% coef + rnorm(n, sd = .25))
cts <- matrix(rnbinom(length(mu), mu = as.vector(mu), size = 4), nrow = n)
# cts <- as.matrix(read.csv("counts.csv", row.names = 1))  # 细胞行、基因列
# group <- factor(read.csv("cells.csv")$label)             # 同顺序标签
ok <- rowSums(cts) > 0
cts <- cts[ok, , drop = FALSE]; group <- group[ok]
scaled <- log1p(1e4 * cts / rowSums(cts))
scaled <- scaled[, apply(scaled, 2, sd) > 0, drop = FALSE]
pcs <- prcomp(scaled, center = TRUE, rank. = 12)$x
# 单线程和固定随机种子使同一软件环境可复现请求的嵌入。
set.seed(420)
emb <- uwot::umap(pcs, n_neighbors = 20, min_dist = .25, metric = "euclidean",
                  n_threads = 1, n_sgd_threads = 1, verbose = FALSE)
d <- data.frame(UMAP1 = emb[, 1], UMAP2 = emb[, 2], group)
p <- ggplot(d, aes(UMAP1, UMAP2, colour = group, shape = group)) +
  geom_point(size = 2, alpha = .82) +
  scale_colour_manual(values = pal) +
  scale_shape_manual(values = c(16, 17, 15)) +
  coord_equal() +
  labs(x = "UMAP 1", y = "UMAP 2") + theme_atlas +
  theme(axis.text = element_blank(), axis.ticks = element_blank())

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("umap.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
