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
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3")

# 模拟变换后荧光分布。共享带宽；每条曲线面积为 1，不表示输入事件总数。
grp <- c("Unstained","Sample A","Sample B")
d <- data.frame(group=factor(rep(grp,each=700),grp),
                signal=c(rnorm(700,1.0,.29),rnorm(700,1.84,.42),
                         rnorm(220,1.68,.35),rnorm(480,2.78,.38)))
p <- ggplot(d,aes(signal,colour=group,fill=group,linetype=group))+
 geom_density(bw=.16,alpha=.13,linewidth=.86)+
 scale_colour_manual(values=pal)+scale_fill_manual(values=pal)+
 scale_linetype_manual(values=c("solid","longdash","dotted"))+
 labs(x="Fluorescence (log10 a.u.)",y="Probability density",
      subtitle="Equal area and common bandwidth; not event counts")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("flow-overlays.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
