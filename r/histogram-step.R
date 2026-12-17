# 全部数值均为模拟数据，不代表论文结果。
# 首次运行需要：install.packages(c("ggplot2", "svglite"))
library(ggplot2)
set.seed(420)
# 按 89 mm 单栏预估缩放，让最终常用标注约 5–7 pt。
tag_scale <- 6.5 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.35 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.4 * tag_scale))

variant <- "default"  # 可改为 "alt" 切换配色
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#18786E", "#A23C70")

# 每组使用相同的等宽箱。纵轴是组内每个箱的比例，不是累计比例。
# 输入 read_kb 以 kb 为单位；把比例换回计数时应解释不同样本量。
r <- list("Library A" = rlnorm(650, log(6.5), 0.53),
          "Library B" = rlnorm(980, log(9.9), 0.50))
bw <- 1.5
br <- seq(0, (ceiling(max(unlist(r)) / bw) + 1) * bw, by = bw)
d <- do.call(rbind, lapply(names(r), function(id) {
  h <- hist(r[[id]], breaks = br, plot = FALSE, right = FALSE)
  data.frame(x = c(br[1], br), y = c(0, h$counts / sum(h$counts), 0), library = id)
}))
pal <- setNames(pal, names(r))
p <- ggplot(d, aes(x, y, colour = library, linetype = library)) +
  geom_step(direction = "hv", linewidth = 0.9) +
  scale_colour_manual(values = pal) +
  scale_linetype_manual(values = c("solid","32")) +
  scale_y_continuous(labels = scales::label_percent(accuracy = 1),
                     expand = expansion(mult = c(0.01, 0.08))) +
  labs(x = "Read length (kb)", y = "Fraction per bin") +
  theme_atlas

# SVG 保留英文文字，声明 Arial；未安装 Arial 时使用系统匹配字体作度量。
font_paths <- list(Arial = list(
  plain = systemfonts::match_fonts("Arial")$path[1],
  bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1]
))
svglite::svglite("histogram-step.svg", width = 6.5, height = 4.1, bg = "white",
                 fix_text_size = FALSE, user_fonts = font_paths)
print(p)
invisible(dev.off())
