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
pal <- c("#A5B0BD", "#BB4260")
if (variant == "alt") pal <- c("#BAC1CB", "#187D77")

# 每行一个基因；用 DE 软件的一组 baseMean、log2FoldChange、padj。
# 此示例从具有不同标准误的正态估计生成，不拟合真实 RNA-seq 计数模型。
n <- 1500
mean_abundance <- 2^runif(n, 0, 14)
se <- .17 + 1.75 / sqrt(mean_abundance)
truth <- sample(c(-1.25, 0, 1.25), n, TRUE, prob = c(.10, .80, .10))
fc <- rnorm(n, truth, se)
d <- data.frame(baseMean = mean_abundance, log2FoldChange = fc,
                padj = p.adjust(2 * pnorm(-abs(fc / se)), "BH"))
# d <- read.csv("de.csv")
d <- subset(d, baseMean > 0 & is.finite(baseMean) &
              is.finite(log2FoldChange) & is.finite(padj))
d$group <- factor(ifelse(d$padj < .05, "BH FDR < 0.05", "Other"),
                  levels = c("Other", "BH FDR < 0.05"))
d <- d[order(d$group), ]
p <- ggplot(d, aes(baseMean, log2FoldChange, colour = group)) +
  geom_hline(yintercept = 0, colour = "#6E7B8D", linetype = 2) +
  geom_point(size = 1.45, alpha = .76, stroke = 0) +
  scale_colour_manual(values = pal) + scale_x_log10() +
  labs(x = "Mean normalized expression", y = "log2 fold change") + theme_atlas

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ma.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
