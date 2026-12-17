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
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 仅两个变量：横轴是 read 长度（log10 刻度），纵轴是平均 Q，无双纵轴。
# 此处 Q=14 是演示阈值，不是纳米孔平台、文库或工具的通用建议。
n <- 850
d <- data.frame(length=round(rlnorm(n,log(1900),.77)))
d$Q <- pmax(3,17.6-.79*(log(d$length)-8.25)^2+rnorm(n,sd=2.7))
threshold <- 14
d$group <- factor(ifelse(d$Q>=threshold,"At/above threshold","Below threshold"),
                  levels=c("At/above threshold","Below threshold"))
p <- ggplot(d,aes(length,Q,colour=group))+
 geom_hline(yintercept=threshold,linetype=2,colour="#7B899A",linewidth=.57)+
 geom_point(size=1.55,alpha=.62,stroke=0)+
 scale_colour_manual(values=pal)+
 scale_x_log10(breaks=c(250,500,1000,2000,5000,10000),labels=scales::label_comma())+
 labs(x="Read length (nt; log scale)",y="Mean read quality (Q)",
      subtitle="Illustrative threshold: Q = 14")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("read-quality-length.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
