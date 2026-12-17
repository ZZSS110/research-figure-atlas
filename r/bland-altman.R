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
pal <- c("#4167B1", "#354B73", "#A1AEBE")
if (variant == "alt") pal <- c("#168579", "#195852", "#98A8A1")

# 输入同一对象 A/B 的成对测量，单位相同。此数据与 PCC 示例相同。
# 估计 B-A 均差和界限 bias ± 1.96 * SD(diff)，是 limits of agreement，不是均值 CI。
# 适合差值近似正态且无明显随量级变化的独立配对；是否接受要另有领域阈值。
v <- rnorm(168, 6.1, 1.76)
d <- data.frame(a = v + rnorm(length(v), sd = .43),
                b = v + .34 + rnorm(length(v), sd = .57))
# d <- read.csv("matched_features.csv")  # a, b
d <- subset(d, is.finite(a) & is.finite(b))
stopifnot(nrow(d) >= 3)
d$mean <- (d$a + d$b) / 2
d$diff <- d$b - d$a
bias <- mean(d$diff)
loa <- bias + c(-1,1) * 1.96*sd(d$diff)
p <- ggplot(d, aes(mean,diff)) +
  geom_hline(yintercept = 0, colour = "#AEB8C4", linetype = 3, linewidth = .45) +
  geom_hline(yintercept = loa, colour = pal[3], linetype = "longdash", linewidth = .65) +
  geom_hline(yintercept = bias, colour = pal[2], linewidth = .67) +
  geom_point(colour = pal[1], size = 1.95, stroke = 0, alpha = .69) +
  labs(x = "Mean of A and B (log2 CPM)", y = "Difference B - A (log2 CPM)",
       subtitle = sprintf("Mean bias %+.2f  |  95%% limits of agreement %+.2f to %+.2f",
                          bias, loa[1], loa[2])) + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("bland-altman.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
