# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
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
pal <- c("#286F75", "#AECFD2", "#47576D")
if (variant == "alt") pal <- c("#76519A", "#D4CAE4", "#47576D")

# 基因按预定连续统计量降序。富集集合为模拟教学数据，过程没有置换检验。
# 加权 ES: hit 权重 |rankstat|^w 归一为 1；miss 每次扣 1/(N - Nh)，默认 w=1。
n <- 320
ranks <- sort(rnorm(n), decreasing = TRUE)
hit <- seq_len(n) %in% c(sample(5:100, 23),sample(101:300, 11))
# 输入真实数据时：取无重复的有符号排序值 ranks 与等长 hit 逻辑向量。
weight <- 1
stopifnot(any(hit), any(!hit), sum(abs(ranks[hit])^weight) > 0)
inc <- ifelse(hit, abs(ranks)^weight/sum(abs(ranks[hit])^weight), -1/sum(!hit))
d <- data.frame(rank = 0:n, score = c(0,cumsum(inc)))
best <- d[which.max(abs(d$score)), ]
hits <- data.frame(rank = which(hit))
edge <- if (best$score >= 0) c(0, best$rank) else c(best$rank, n)
p <- ggplot(d, aes(rank, score)) +
  annotate("rect", xmin = edge[1], xmax = edge[2], ymin = -Inf, ymax = Inf,
           fill = pal[2], alpha = .33) +
  geom_hline(yintercept = 0, colour = "#A0ADBB", linewidth = .46, linetype = 3) +
  geom_step(direction = "hv", colour = pal[1], linewidth = .84) +
  geom_rug(data = hits, aes(x = rank), inherit.aes = FALSE,
           sides = "b", length = grid::unit(.043,"npc"), colour = pal[3], linewidth = .48) +
  geom_point(data = best, colour = pal[1], size = 2.7) +
  annotate("text", x = best$rank + 10, y = best$score + .035 * sign(best$score), hjust = 0,
           label = sprintf("ES = %.3f", best$score), family = "Arial", colour = "#28384D", size = 3.35) +
  scale_y_continuous(expand = expansion(mult = c(.12,.12))) +
  labs(x = "Rank in ordered feature list", y = "Running enrichment score",
       subtitle = "Weight = 1  |  Marks: gene-set hits  |  Simulated ES, no P value") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("gsea.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
