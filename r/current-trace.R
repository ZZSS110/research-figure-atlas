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
pal <- c("#3B638F", "#B04C65", "#E9F0F7")
if (variant == "alt") pal <- c("#247770", "#934975", "#E8F4F1")

# 教学用电平序列在任意刻度上生成；不是测序仪采样结果或特定序列。
# 模拟事件边界已知。粗水平线为区间均值，不是设备输出或重新比对结果。
level <- c(71, 80, 75, 90, 83, 67, 72, 86, 77, 80, 70)
width <- c(33, 50, 48, 42, 59, 30, 44, 55, 46, 42, 40)
bound <- c(0, cumsum(width))
i <- seq_len(sum(width))
noise <- as.numeric(arima.sim(model = list(ar = .58), n = length(i), sd = 1.05))
trace <- data.frame(index = i, signal = rep(level, width) + noise,
                    event = factor(rep(seq_along(level), width)))
s <- split(trace, trace$event)
events <- do.call(rbind, lapply(s, function(z)
  data.frame(left = min(z$index)-.5, right = max(z$index)+.5, mean = mean(z$signal))))
events$order <- seq_len(nrow(events))
p <- ggplot(trace, aes(index, signal)) +
  geom_rect(data = subset(events, order %% 2 == 0), inherit.aes = FALSE,
            aes(xmin = left, xmax = right, ymin = -Inf, ymax = Inf), fill = pal[3]) +
  geom_vline(xintercept = bound[-c(1,length(bound))] + .5,
             colour = "#A4B2C1", linetype = 3, linewidth = .4) +
  geom_line(colour = pal[1], linewidth = .47) +
  geom_segment(data = events, inherit.aes = FALSE,
               aes(x = left, xend = right, y = mean, yend = mean),
               colour = pal[2], linewidth = .95, lineend = "round") +
  labs(x = "Sample index", y = "Simulated current (pA)",
       subtitle = "Thin line: raw signal  |  Thick segments: mean within event") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("current-trace.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
