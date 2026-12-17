# 全部数值均为模拟数据，不代表论文结果。
# 首次运行需要：install.packages(c("ggplot2", "svglite"))
library(ggplot2)
set.seed(420)
# 按 89 mm 单栏预估缩放，让最终常用标注约 5–7 pt。
tag_scale <- 7.25 * 25.4 / 89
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

# 同一带宽、同一 x/y 范围绘制各组织。各曲线面积归一，不表示样本数。
# 若数据是 [0,1] 内的修饰比例，需要另做边界校正，不直接套此高斯核。
grid <- expand.grid(tissue = c("Liver","Lung","Brain"),
                    group = c("Control","Treated"), stringsAsFactors = FALSE)
mu <- c(Liver = 3.5, Lung = 5.1, Brain = 6.9)
delta <- c(Liver = 0.65, Lung = -0.72, Brain = 1.18)
d <- do.call(rbind, lapply(seq_len(nrow(grid)), function(i) {
  tissue <- grid$tissue[i]
  group <- grid$group[i]
  data.frame(tissue, group, sample = rnorm(330, mu[[tissue]] +
    if (group == "Control") 0 else delta[[tissue]], if (tissue == "Brain") 1.05 else 0.77))
}))
d$tissue <- factor(d$tissue, levels = names(mu))
pal <- setNames(pal, c("Control","Treated"))
p <- ggplot(d, aes(sample, colour = group, linetype = group)) +
  geom_density(bw = 0.38, linewidth = 0.9) +
  facet_wrap(~tissue, nrow = 1, scales = "fixed") +
  scale_colour_manual(values = pal) +
  scale_linetype_manual(values = c("solid","32")) +
  labs(x = "Expression (log2 CPM)", y = "Density") + theme_atlas +
  theme(strip.background = element_rect(fill = "#edf1ef", colour = NA),
        strip.text = element_text(face = "bold", size = 5.8 * tag_scale),
        panel.spacing = grid::unit(9,"pt"))

# SVG 保留英文文字，声明 Arial；未安装 Arial 时使用系统匹配字体作度量。
font_paths <- list(Arial = list(
  plain = systemfonts::match_fonts("Arial")$path[1],
  bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1]
))
svglite::svglite("density-facet.svg", width = 7.25, height = 4.15, bg = "white",
                 fix_text_size = FALSE, user_fonts = font_paths)
print(p)
invisible(dev.off())
