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

# 输入：模型报告 HR 与 95% 区间。此表仅为教学模拟；没有进行元分析合并。
# HR 的无效参考值是 1，用对数位置，标出治疗/对照的参照方向。
d <- data.frame(cohort = c("Cohort 1", "Cohort 2", "Cohort 3", "Cohort 4", "Cohort 5","Cohort 6"),
                log_hr = log(c(.69,.88,1.08,.77,.95,1.22)),
                se = c(.11,.19,.20,.12,.206,.17),
                series = rep(c("Discovery","Validation"), each = 3))
d$hr <- exp(d$log_hr)
d$lo <- exp(d$log_hr - 1.96*d$se); d$hi <- exp(d$log_hr + 1.96*d$se)
# d <- read.csv("model_results.csv")  # 应含 cohort, hr, lo, hi, series
stopifnot(all(d$lo > 0), all(d$lo <= d$hr & d$hr <= d$hi))
d$cohort <- factor(d$cohort, levels = rev(d$cohort))
p <- ggplot(d, aes(hr, cohort, colour = series)) +
  geom_vline(xintercept = 1, colour = "#8D97A7", linewidth = .55, linetype = 2) +
  geom_errorbar(aes(xmin = lo, xmax = hi), width = .16, orientation = "y", linewidth = .72) +
  geom_point(aes(shape = series), size = 3.0) +
  scale_colour_manual(values = pal) + scale_shape_manual(values = c(16, 18)) +
  scale_x_log10(breaks = c(.4,.6,.8,1,1.3,1.6,2),
                labels = scales::label_number(accuracy = .1)) +
  labs(x = "Hazard ratio: treatment vs control (95% CI)", y = NULL) + theme_atlas +
  theme(axis.ticks.y = element_blank(), axis.line.y = element_blank())

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("forest.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
