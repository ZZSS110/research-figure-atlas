# 全部数值均为模拟数据，不代表论文结果。
# 首次运行需要：install.packages(c("ggplot2", "svglite"))
library(ggplot2)
set.seed(420)
# 按 89 mm 单栏预估缩放，让最终常用标注约 5–7 pt。
tag_scale <- 7.2 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.35 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.4 * tag_scale))

variant <- "default"  # 可改为 "alt" 切换配色
pal <- c("#4167B1", "#BAC2CD", "#D95342")
if (variant == "alt") pal <- c("#167E79", "#BDC5CE", "#A2386F")

# 输入为每个对比每个基因一行；BH 校正在每个预先定义的对比内完成。
# 分面轴和阈值一致，不比较独立对比间的显著性数目作为正式检验。
gen <- function(label, center) {
  n <- 850
  mu <- sample(c(-center, 0, center * 1.21), n, replace = TRUE,
               prob = c(0.09, 0.83, 0.08))
  se <- runif(n, 0.42, 0.85)
  fc <- rnorm(n, mu, se)
  pvalue <- 2 * pnorm(-abs(fc / se))
  data.frame(contrast = label, gene = sprintf("G%04d", seq_len(n)), fc,
             padj = p.adjust(pvalue, method = "BH"))
}
d <- rbind(gen("4 h vs baseline", 1.70), gen("24 h vs baseline", 2.17))
d$contrast <- factor(d$contrast, levels = c("4 h vs baseline", "24 h vs baseline"))
d$score <- -log10(pmax(d$padj, .Machine$double.xmin))
d$state <- with(d, ifelse(padj < 0.05 & abs(fc) >= 1,
                          ifelse(fc > 0, "Up", "Down"), "Other"))
d <- d[order(d$state != "Other"), ]
pal <- setNames(pal, c("Down","Other","Up"))
lim <- max(abs(d$fc)) * 1.04
p <- ggplot(d, aes(fc, score)) +
  geom_vline(xintercept = c(-1, 1), linetype = 2, colour = "#8A95A7") +
  geom_hline(yintercept = -log10(0.05), linetype = 2, colour = "#8A95A7") +
  geom_point(aes(colour = state), size = 1.05, stroke = 0, alpha = 0.78) +
  scale_colour_manual(values = pal) +
  coord_cartesian(xlim = c(-lim, lim), ylim = c(0, max(d$score) * 1.05)) +
  facet_wrap(~contrast, nrow = 1, scales = "fixed") +
  labs(x = "log2 fold change", y = "-log10 (BH-adjusted P)") +
  theme_atlas + theme(strip.text = element_text(face = "bold", size = 5.8 * tag_scale),
                      strip.background = element_rect(fill = "#edf1ef", colour = NA),
                      panel.spacing = grid::unit(9,"pt"))

# SVG 保留英文文字，声明 Arial；未安装 Arial 时使用系统匹配字体作度量。
font_paths <- list(Arial = list(
  plain = systemfonts::match_fonts("Arial")$path[1],
  bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1]
))
svglite::svglite("volcano-facet.svg", width = 7.2, height = 4.4, bg = "white",
                 fix_text_size = FALSE, user_fonts = font_paths)
print(p)
invisible(dev.off())
