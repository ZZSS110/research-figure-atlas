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
pal <- c("#4167B1", "#D05A49", "#3E4D63")
if (variant == "alt") pal <- c("#168579", "#8944A6", "#3E4D63")

# 计数先换算为每百万已比对 reads。共享相对参考轴和同一个 y 尺度。
# 覆盖形状只能描述局部可见度，不把覆盖峰直接当作表达显著差异。
x <- 1:480
block <- data.frame(start = c(28,175,324), end = c(113,257,452))
groups <- c("Sample A","Sample B")
library_total <- c(2.3e6, 3.8e6)
expected <- rbind(c(18,11,25), c(15,18,23))
d <- do.call(rbind, lapply(1:2, function(k) {
  mu <- 1.15 + rowSums(vapply(seq_len(nrow(block)), function(i) {
    z <- x >= block$start[i] & x <= block$end[i]
    mid <- mean(unlist(block[i,]))
    z * expected[k,i] * exp(-.5*((x-mid)/34)^2)
  }, numeric(length(x))))
  reads <- rpois(length(x), lambda = mu * library_total[k] / 1e6)
  data.frame(pos = x, coverage = 1e6*reads/library_total[k], group = factor(groups[k],groups))
}))
# d <- read.csv("relative_coverage.csv")  # 同一区域 pos，coverage 已按文库归一，group
floor <- -0.09 * max(d$coverage)
p <- ggplot(d, aes(pos, coverage, fill = group, colour = group)) +
  geom_area(alpha = .43, colour = NA) +
  geom_line(linewidth = .41) +
  annotate("segment", x = min(x), xend = max(x), y = floor, yend = floor,
           colour = pal[3], linewidth = .38) +
  geom_segment(data = block, inherit.aes = FALSE, aes(x = start, xend = end),
               y = floor, yend = floor, colour = pal[3], linewidth = 2.15, lineend = "butt") +
  facet_wrap(~group, ncol = 1) +
  scale_colour_manual(values = pal[1:2]) + scale_fill_manual(values = pal[1:2]) +
  scale_y_continuous(breaks = c(0,10,20,30), limits = c(floor-2, max(d$coverage)+2),
                     expand = c(0,0)) +
  labs(x = "Relative position (nt)", y = "Coverage per million mapped reads",
       subtitle = "Both tracks share the same coordinate and coverage scales") + theme_atlas +
  theme(legend.position = "none", strip.text = element_text(size = 10, face = "bold"),
        strip.background = element_blank(), panel.spacing = grid::unit(.45, "lines"))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("coverage-track.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
