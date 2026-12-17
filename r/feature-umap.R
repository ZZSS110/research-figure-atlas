# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "uwot"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 7 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.45 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.25 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.1 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.45 * tag_scale))
pal <- c("#E8ECF1", "#9BBBDD", "#3179B9", "#193C72")
if (variant == "alt") pal <- c("#F0EDF3", "#C2AED7", "#8154AA", "#402466")

# 行为细胞，列为基因。两个示例基因共享同一投影和数值色阶。
# 此模拟例计算嵌入时不使用被展示的两基因，以便看见它们与其余基因结构的关系。
n <- 450
cell_type <- rep(1:3, each = n / 3)
centers <- rbind(c(-1.28, .24), c(.82, 1.20), c(.85, -1.15))
latent <- centers[cell_type, ] + matrix(rnorm(2 * n, sd = .31), ncol = 2)
beta <- matrix(rnorm(2 * 96, sd = .64), nrow = 2)
mu <- exp(1 + latent %*% beta + rnorm(n, sd = .28))
cts <- matrix(rnbinom(length(mu), mu = as.vector(mu), size = 5), nrow = n)
cts <- cbind(cts, rnbinom(n, mu = c(20, 1.6, .22)[cell_type], size = 4),
             rnbinom(n, mu = c(.25, 2.4, 20)[cell_type], size = 4))
colnames(cts) <- c(sprintf("Gene%02d", 1:96), "Marker A", "Marker B")
stopifnot(all(rowSums(cts) > 0))
norm <- log1p(1e4 * cts / rowSums(cts))
models <- norm[, seq_len(96), drop = FALSE]
pc <- prcomp(models, center = TRUE, rank. = 12)$x
set.seed(416)
emb <- uwot::umap(pc, n_neighbors = 22, min_dist = .30, metric = "euclidean",
                  n_threads = 1, n_sgd_threads = 1, verbose = FALSE)
markers <- c("Marker A","Marker B")
d <- do.call(rbind,lapply(markers, function(g) data.frame(
  UMAP1 = emb[,1], UMAP2 = emb[,2], marker = g, expression = norm[,g])))
d$marker <- factor(d$marker, levels = markers)
d <- d[order(d$expression), ]
p <- ggplot(d, aes(UMAP1, UMAP2, colour = expression)) +
  geom_point(size = 1.72, stroke = 0, alpha = .94) +
  scale_colour_gradientn(colours = pal, limits = c(0,max(d$expression)),
    name = "Log-normalized\nexpression",
    guide = guide_colourbar(display = "rectangles", nbin = 96)) +
  facet_wrap(~marker, nrow = 1) + coord_equal() +
  labs(x = "UMAP 1", y = "UMAP 2") + theme_atlas +
  theme(axis.text = element_blank(), axis.ticks = element_blank(),
        strip.text = element_text(face = "bold", size = 5.8 * tag_scale),
        strip.background = element_rect(fill = "#edf1f3", colour = NA),
        panel.spacing = grid::unit(10,"pt"), legend.position = "right",
        legend.title = element_text(size = 5.2 * tag_scale))

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("feature-umap.svg", width = 7, height = 4.4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
