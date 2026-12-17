# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "survival"))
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

# 合成试验：time=观测时间，status=1 事件、0 右删失，arm=组。
# 阴影为逐点 95% 置信区间，竖短线为删失；不要把模拟例子当试验结果。
d <- data.frame(arm = factor(rep(c("Control", "Treatment"), each = 120),
                             levels = c("Control","Treatment")))
true_time <- rexp(nrow(d), c(.056,.031)[d$arm])
censor_time <- pmin(runif(nrow(d), 11, 39), 32)
d$time <- pmin(true_time, censor_time)
d$status <- as.integer(true_time <= censor_time)
# d <- read.csv("trial.csv")
fit <- survival::survfit(survival::Surv(time, status) ~ arm, data = d,
                         conf.int = .95, conf.type = "log-log")
g <- sub("^arm=", "", rep(names(fit$strata), fit$strata))
q <- data.frame(time = fit$time, survival = fit$surv, lo = fit$lower, hi = fit$upper,
                mark = fit$n.censor > 0, arm = g)
zero <- data.frame(time = 0, survival = 1, lo = 1, hi = 1, mark = FALSE, arm = unique(g))
q <- rbind(zero, q)
# 用左值到断点、右值从断点扩展阶梯区间，用于 geom_ribbon。
band <- do.call(rbind, lapply(split(q, q$arm), function(z) {
  z <- z[order(z$time), ]
  i <- c(1L, as.vector(rbind(seq_len(nrow(z) - 1), 2:nrow(z))))
  zz <- z[i, ]; zz$time <- c(z$time[1], rep(z$time[-1], each = 2))
  zz
}))
p <- ggplot(q, aes(time, survival, colour = arm, linetype = arm)) +
  geom_ribbon(data = subset(band, is.finite(lo) & is.finite(hi)),
              aes(time, ymin = lo, ymax = hi, fill = arm), inherit.aes = FALSE,
              alpha = .18, show.legend = FALSE) +
  geom_step(linewidth = .95) +
  geom_segment(data = q[q$mark, ],
    aes(x = time, xend = time, y = pmax(0, survival - .016), yend = pmin(1, survival + .016)),
    linewidth = .42, linetype = "solid", show.legend = FALSE) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_linetype_manual(values = c("solid", "longdash")) +
  scale_y_continuous(labels = scales::label_percent(), limits = c(0, 1),
                     expand = expansion(mult = c(.02, .03))) +
  labs(x = "Time (months)", y = "Survival probability") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("survival.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
