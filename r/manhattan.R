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
pal <- c("#4368A6", "#8AADC5", "#C04C64")
if (variant == "alt") pal <- c("#287B71", "#91B8AA", "#8A478D")

# 对匿名模拟标记块生成 iid 零假设 p 和少量合成关联。无真实染色体或坐标。
m <- rep(410L, 10)
grp <- rep(seq_along(m), m)
delta <- sequence(m)
p0 <- runif(sum(m))
on <- c(which(grp == 3 & abs(delta - 205) <= 12),
        which(grp == 7 & abs(delta - 245) <= 10))
target <- sample(on, 16)
p0[target] <- 10^(-runif(length(target), 3.15, 7.10))
# 输入：p-value 与对齐后的标记位置；下面用累计标记序号，不是碱基位置。
d <- data.frame(block = grp, index = seq_along(p0), p = p0)
# d <- read.csv("variant_results.csv")
stopifnot(all(is.finite(d$p) & d$p > 0 & d$p <= 1))
d$logp <- -log10(d$p)
cutoff <- -log10(.05 / nrow(d))
d$series <- ifelse(d$block %% 2 == 0, "Even", "Odd")
top <- d[d$logp >= cutoff, ]
centres <- tapply(d$index, d$block, mean)
p <- ggplot(d, aes(index, logp)) +
  geom_hline(yintercept = cutoff, colour = "#718299", linetype = "longdash", linewidth = .57) +
  geom_point(aes(colour = series), size = 1.28, alpha = .77, stroke = 0) +
  geom_point(data = top, shape = 23, size = 2.35, stroke = .29,
             fill = pal[3], colour = "#64364A") +
  scale_colour_manual(values = c(Odd = pal[1], Even = pal[2])) +
  scale_x_continuous(breaks = unname(centres), labels = sprintf("B%02d", as.integer(names(centres)))) +
  scale_y_continuous(expand = expansion(mult = c(.01,.05))) +
  labs(x = "Simulated marker blocks", y = "-log10 (P)",
       subtitle = sprintf("Bonferroni threshold: P = %.2g (dashed line)", .05/nrow(d))) + theme_atlas +
  theme(legend.position = "none")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("manhattan.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
