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
pal <- c("#4167B1", "#D05A49")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 双条件每组 6 个模拟文库。对每个文库，以两边固定区间的平均插入值为分母。
# 画归一后信号的平均和逐点 t CI；这是一条 TSS 元曲线，不是通用 QC 阈值。
x <- seq(-1000,1000,by=20)
group <- c("Condition A","Condition B")
d <- do.call(rbind, lapply(1:2, function(k) {
  do.call(rbind, lapply(1:6, function(i) {
    bg <- runif(1, 78, 135)
    main <- c(2.8,1.85)[k] * runif(1, .84,1.19) * exp(-.5*(x/55)^2)
    shoulders <- .43 * exp(-.5*((abs(x)-205)/61)^2)
    v <- rpois(length(x), lambda = bg*(1+main+shoulders))
    denom <- mean(v[abs(x) >= 800])
    data.frame(position = x, normalized = v/denom, group = factor(group[k],group), rep = i)
  }))
}))
# d <- read.csv("tss_profiles.csv")  # 统一插入/方向约定，文库间采用同一分母区间
pieces <- split(d, list(d$group, d$position), drop = TRUE)
q <- do.call(rbind, lapply(pieces, function(z) {
  z <- z[order(z$rep), ]
  n <- nrow(z); m <- mean(z$normalized)
  h <- qt(.975, df = n-1)*sd(z$normalized)/sqrt(n)
  data.frame(position = z$position[1], group = z$group[1], mean = m, lo = m-h, hi = m+h)
}))
q <- q[order(q$group,q$position), ]
p <- ggplot(q, aes(position, mean, colour = group, fill = group)) +
  geom_hline(yintercept = 1, linetype = 2, colour = "#8E9AAD", linewidth = .52) +
  geom_vline(xintercept = 0, linetype = 3, colour = "#8797A9", linewidth = .52) +
  geom_ribbon(aes(ymin = lo, ymax = hi), alpha = .16, colour = NA, show.legend = FALSE) +
  geom_line(aes(linetype = group), linewidth = .85) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_linetype_manual(values = c("solid","longdash")) +
  labs(x = "Position relative to TSS (bp)", y = "Insertions / mean flank signal",
       subtitle = "Both groups use the same 800-1000 bp flanks  |  Mean and pointwise 95% CI") +
  theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("atactss.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
