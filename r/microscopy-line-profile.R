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

# 两个虚构荧光信号沿同一条空间采样线读数。共峰不自动等于共定位或分子结合。
x <- seq(0,24,.15);group <- c("Channel A","Channel B")
peak <- function(mid,width,height)height*exp(-.5*((x-mid)/width)^2)
y1 <- .095+peak(7.2,1.64,.59)+peak(15.4,1.95,.79)+.016*sin(x*2.8)
y2 <- .075+peak(10.2,1.85,.79)+peak(15.0,1.25,.52)+.017*cos(x*2.3)
d <- data.frame(x=rep(x,2),signal=c(y1,y2),channel=factor(rep(group,each=length(x)),group))
p <- ggplot(d,aes(x,signal,colour=channel,linetype=channel))+
 geom_line(linewidth=.89)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 labs(x="Distance along the same line (µm)",y="Normalized intensity",
      subtitle="Co-plotted channel profiles; shared coordinates and intensity scale")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("microscopy-line-profile.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
