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
pal <- c("#4167B1", "#168579", "#E9A23B", "#D95342")
if (variant == "alt") pal <- c("#67489B", "#2F86B3", "#49A89A", "#CE7530")

# 输入：一行一个观测。同一带宽、共同横纵尺度；海拔高度不代表样本量。
d <- data.frame(sample = rep(c("Stage 1", "Stage 2", "Stage 3", "Stage 4"), each = 350),
                expr = c(rnorm(350, 4.2, .8), rnorm(350, 4.8, .8),
                         rnorm(350, 5.9, .7), rnorm(350, 6.9, 1.06)))
# d <- read.csv("long_expression.csv")
d <- subset(d, is.finite(expr) & !is.na(sample))
grp <- unique(as.character(d$sample))
bounds <- range(d$expr) + c(-1, 1)
ds <- lapply(grp, function(g)
  density(d$expr[d$sample == g], bw = .34, from = bounds[1], to = bounds[2]))
scale <- 1.07 / max(vapply(ds, function(z) max(z$y), 0))
q <- do.call(rbind, lapply(seq_along(grp), function(i)
  data.frame(expr = ds[[i]]$x, base = i, height = i + scale * ds[[i]]$y,
             group = factor(grp[i], grp))))
p <- ggplot(q, aes(expr, ymin = base, ymax = height, fill = group, colour = group)) +
  geom_hline(yintercept = seq_along(grp), colour = "#DCE4E9", linewidth = .35) +
  geom_ribbon(alpha = .6, linewidth = .65, outline.type = "upper") +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_y_continuous(breaks = seq_along(grp), labels = grp) +
  labs(x = "Expression (log2 CPM)", y = NULL) + theme_atlas +
  theme(axis.line.y = element_blank(), axis.ticks.y = element_blank(),
        legend.position = "none")

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ridgeline.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
