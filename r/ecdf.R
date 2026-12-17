# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改为 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 输入：正值长度与文库标签。p=0.5 处横坐标是经验中位数附近。
# ECDF 阶跃不涉及分箱与平滑；若加区间，重抽样要匹配独立样本层级。
d <- data.frame(group = rep(c("Standard", "Size selected"), each = 605),
                length_nt = round(c(rlnorm(605, log(1000), .48),
                                   rlnorm(605, log(1780), .38))))
# d <- read.csv("read_lengths.csv")
d <- subset(d, is.finite(length_nt) & length_nt > 0)
d$group <- factor(d$group, c("Standard", "Size selected"))
p <- ggplot(d, aes(length_nt, colour = group, linetype = group)) +
  geom_hline(yintercept = .5, linewidth = .45, colour = "#8D97A7", linetype = 3) +
  stat_ecdf(geom = "step", linewidth = 1.05) +
  scale_colour_manual(values = pal) +
  scale_linetype_manual(values = c("solid", "longdash")) +
  scale_y_continuous(breaks = seq(0, 1, .25), labels = scales::label_percent()) +
  labs(x = "Read length (nt)", y = "Fraction at or below length") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ecdf.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
