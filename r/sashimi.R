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

# 相对坐标下的模拟三外显子事件。填充是逐位覆盖，弧数字是跨接读取条数。
# 两面板覆盖同尺度；弧用上方专用区域，其弧高不代表覆盖或跨接数。
exons <- data.frame(start = c(92,267,462), end = c(163,337,536))
pos <- seq(64,560,by = 2)
amp <- rbind(c(27,24,29), c(27,7,29))
groups <- c("Control","Exon-skipping condition")
track <- do.call(rbind, lapply(1:2, function(k) {
  cv <- rowSums(vapply(seq_len(nrow(exons)), function(i) {
    inside <- pos >= exons$start[i] & pos <= exons$end[i]
    local <- 2 * pi * (pos - exons$start[i]) / (exons$end[i]-exons$start[i])
    inside * pmax(0, amp[k,i] + 2.6 * cos(local) + rnorm(length(pos), sd = 1.4))
  }, numeric(length(pos))))
  data.frame(pos, coverage = cv, sample = factor(groups[k], groups))
}))
j <- data.frame(start = rep(c(163, 337, 163), 2), end = rep(c(267, 462, 462), 2),
                height = rep(c(45,45,65), 2), count = c(64,59,7,18,15,57),
                sample = factor(rep(groups, each = 3), groups))
# 用二次弧把模拟 donor 和 acceptor 连起来；形状并不携带估计量。
arcs <- do.call(rbind, lapply(seq_len(nrow(j)), function(i) {
  t <- seq(0, 1, length.out = 70)
  data.frame(x = j$start[i] + t*(j$end[i]-j$start[i]),
             y = 22 + (j$height[i] - 22) * 4 * t * (1-t), id = i, sample = j$sample[i])
}))
p <- ggplot() +
  geom_area(data = track, aes(pos, coverage, fill = sample), alpha = .45) +
  geom_line(data = track, aes(pos, coverage, colour = sample), linewidth = .43) +
  geom_path(data = arcs, aes(x, y, group = id, colour = sample), linewidth = .68) +
  geom_text(data = j, aes((start + end)/2, height + 6, label = count), family = "Arial",
            colour = "#253246", size = 3.35) +
  geom_segment(x = 92, xend = 536, y = -5, yend = -5, colour = pal[3], linewidth = .42) +
  geom_segment(data = exons, aes(x = start, xend = end, y = -5, yend = -5),
               colour = pal[3], linewidth = 2.3, lineend = "butt") +
  facet_wrap(~sample, ncol = 1) +
  scale_fill_manual(values = pal[1:2]) + scale_colour_manual(values = pal[1:2]) +
  scale_y_continuous(breaks = c(0,15,30), limits = c(-8,78), expand = c(0,0)) +
  labs(x = "Relative transcript position (nt)", y = "Coverage (reads)",
       subtitle = "Arc labels: junction-supporting reads") + theme_atlas +
  theme(legend.position = "none", strip.background = element_blank(),
        strip.text = element_text(colour = "#374459", face = "bold", size = 10),
        panel.spacing = grid::unit(.40,"lines"))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("sashimi.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
