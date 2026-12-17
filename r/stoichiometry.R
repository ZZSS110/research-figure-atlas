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
pal <- c("#4269AF", "#64788D")
if (variant == "alt") pal <- c("#217F75", "#71827D")

# 真比例为模拟已知；估计 = mod_calls / callable，非全部基因表达量或标签。
# callable=0 的例子没有修饰比例。单独保留其数目，不要作为估计 0。
n <- 80
truth <- c(0,0,sort(runif(n-4)),1,1)
depth <- sample(20:132, n, replace = TRUE)
callable <- rbinom(n, depth, .86)
callable[c(8,31,54,69)] <- 0
sensitivity <- .87; false_positive_rate <- .075
read_pos <- sensitivity*truth + false_positive_rate*(1-truth)
d <- data.frame(truth, callable, mod_calls = rbinom(n, callable, read_pos))
# d <- read.csv("mod_fraction.csv")  # truth, callable, mod_calls; 同一单位（例如同一位点）
stopifnot(all(d$callable >= 0), all(d$mod_calls <= d$callable))
nc <- sum(d$callable == 0)
q <- subset(d, callable > 0)
q$estimated <- q$mod_calls / q$callable
ticks <- seq(0,1,.25)
p <- ggplot(q, aes(truth, estimated)) +
  geom_abline(intercept = 0, slope = 1, colour = pal[2], linetype = "longdash", linewidth = .58) +
  geom_point(aes(size = callable), colour = pal[1], alpha = .78) +
  scale_size_area(name = "Callable reads", max_size = 4.6, breaks = c(30,60,90)) +
  scale_x_continuous(breaks = ticks, labels = scales::label_percent()) +
  scale_y_continuous(breaks = ticks, labels = scales::label_percent()) +
  coord_fixed(xlim = c(-.018,1.018), ylim = c(-.018,1.018), expand = FALSE) +
  labs(x = "True modified fraction", y = "Estimated modified fraction",
       subtitle = sprintf("%d callable sites shown  |  %d no-call sites excluded", nrow(q),nc)) +
  theme_atlas + theme(legend.position = "right", legend.title = element_text(size = 9))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("stoichiometry.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
