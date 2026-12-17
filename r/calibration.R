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
pal <- c("#4167B1", "#718094")
if (variant == "alt") pal <- c("#168579", "#718094")

# 输入：truth=0/1，prob=已预测概率。固定 10 个等宽分箱，不用测试集拟合校准。
# 横坐标为箱内平均概率而非箱中心，纵坐标是阳性比例；点旁为箱内样本数。
n <- 2400
anchor <- rbeta(n, 1.3, 2.65)
d <- data.frame(prob = anchor, truth = rbinom(n, 1, plogis(-.78 + .87 * qlogis(anchor))))
# d <- read.csv("held_out_probabilities.csv")
stopifnot(all(d$truth %in% 0:1), all(is.finite(d$prob) & d$prob >= 0 & d$prob <= 1))
d$bin <- cut(d$prob, seq(0,1,.1), include.lowest = TRUE)
parts <- split(d, d$bin, drop = TRUE)
q <- do.call(rbind, lapply(parts, function(s)
  data.frame(expected = mean(s$prob), observed = mean(s$truth), count = nrow(s))))
bs <- mean((d$prob - d$truth)^2)
p <- ggplot(q, aes(expected, observed)) +
  geom_abline(intercept = 0, slope = 1, colour = pal[2], linetype = 2, linewidth = .65) +
  geom_line(colour = pal[1], linewidth = .75) +
  geom_point(colour = pal[1], size = 2.65) +
  geom_text(aes(x = expected + ifelse(observed > .95, .043, 0),
                y = observed + ifelse(observed > .95, 0, .049), label = count), family = "Arial",
            colour = "#405066", size = 3.15) +
  scale_x_continuous(breaks = seq(0,1,.25), limits = c(0,1)) +
  scale_y_continuous(breaks = seq(0,1,.25), limits = c(0,1.025)) +
  coord_equal() +
  labs(x = "Mean predicted probability", y = "Observed positive fraction",
       subtitle = sprintf("Brier score %.3f  |  Labels: number of samples per bin", bs)) + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("calibration.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
