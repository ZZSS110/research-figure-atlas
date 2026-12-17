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
pal <- c("#677E8F", "#513584")
if (variant == "alt") pal <- c("#2A7B74", "#94476F")

# 每行 = 条件×时间×生物学重复；技术重复要先汇总到生物学个体。
# 每个时间点：mean ± t_(0.975,n-1) * SD/sqrt(n)，不是 SD 或同时置信带。
# 对纵向数据，同一个体的跨时间观测不独立；此图不用于检验处理×时间效应。
grp <- c("Control","Treatment")
d <- expand.grid(hour = c(0, 2, 4, 8, 12, 16), replicate = 1:10,
                 group = grp, KEEP.OUT.ATTRS = FALSE)
d$group <- factor(d$group, grp)
subject <- matrix(rnorm(20, sd = .26), nrow = 10)
signal <- 4.3 + ifelse(d$group == "Treatment", 1.8, .46) * (1-exp(-d$hour/4)) -
          ifelse(d$group == "Treatment", .07, .02)*pmax(d$hour-9,0)
d$value <- signal + subject[cbind(d$replicate, as.integer(d$group))] +
           rnorm(nrow(d), sd = .33)
# d <- read.csv("time_course.csv")
d <- subset(d, is.finite(value) & is.finite(hour) & !is.na(group) & !is.na(replicate))
stopifnot(!anyDuplicated(d[c("hour","group","replicate")]))
s <- split(d, list(d$group, d$hour), drop = TRUE)
q <- do.call(rbind, lapply(s, function(z) {
  n <- nrow(z); stopifnot(n >= 2)
  m <- mean(z$value); margin <- qt(.975, df = n - 1) * sd(z$value) / sqrt(n)
  data.frame(hour = z$hour[1], group = z$group[1], mean = m,
             lo = m - margin, hi = m + margin, biological_replicates = n)
}))
q <- q[order(q$group, q$hour), ]
p <- ggplot(q, aes(hour, mean, colour = group, fill = group)) +
  geom_ribbon(aes(ymin = lo, ymax = hi), alpha = .16, colour = NA,
              show.legend = FALSE) +
  geom_line(aes(linetype = group), linewidth = .83) +
  geom_point(aes(shape = group), size = 2.3, stroke = .46) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_linetype_manual(values = c("solid", "longdash")) +
  scale_shape_manual(values = c(1,16)) +
  scale_x_continuous(breaks = sort(unique(q$hour))) +
  labs(x = "Time (h)", y = "Expression (log2 CPM)",
       subtitle = "Mean and pointwise 95% t CI across biological replicates") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ci-ribbon.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
