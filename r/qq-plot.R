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
pal <- c("#4368A6", "#DFE8F2", "#90A0B4")
if (variant == "alt") pal <- c("#287B71", "#DFEFE9", "#899E97")

# 对匿名模拟标记块生成 iid 零假设 p 和少量合成关联。无真实染色体或坐标。
m <- rep(410L, 10)
grp <- rep(seq_along(m), m)
delta <- sequence(m)
p0 <- runif(sum(m))
on <- c(which(grp == 3 & abs(delta - 205) <= 12),
        which(grp == 7 & abs(delta - 245) <= 10))
target <- sample(on, 16)
p0[target] <- 10^(-runif(length(target), 3.15, 7.10))
# p0 来自独立测试零假设及少数模拟阳性；实际 LD 会让 iid 参照带过窄。
# Beta 区间是独立 Uniform(0,1) 次序统计量的逐点区间，不是同时检验。
m <- length(p0)
rank <- seq_len(m)
expected <- -log10(ppoints(m))
q <- data.frame(expected, observed = -log10(sort(p0)),
                ymin = -log10(qbeta(.975, rank, m + 1 - rank)),
                ymax = -log10(qbeta(.025, rank, m + 1 - rank)))
p <- ggplot(q, aes(expected, observed)) +
  geom_ribbon(aes(ymin = ymin, ymax = ymax), fill = pal[2]) +
  geom_abline(intercept = 0, slope = 1, linewidth = .60, linetype = 2, colour = pal[3]) +
  geom_point(size = 1.1, alpha = .70, stroke = 0, colour = pal[1]) +
  coord_equal(xlim = c(0, max(q$observed, q$ymax)),
              ylim = c(0, max(q$observed, q$ymax))) +
  labs(x = "Expected -log10 (P)", y = "Observed -log10 (P)",
       subtitle = "Pointwise 95% reference under independent uniform P values") +
  theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("qq-plot.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
