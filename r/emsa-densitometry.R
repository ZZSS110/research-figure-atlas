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
pal <- c("#513584", "#C9BDDE", "#6C7990")
if (variant == "alt") pal <- c("#23776E", "#B1D3C9", "#7D8A93")

# 虚构的一维泳道强度曲线。浅色区域为窗口内扣除局部基线的峰积分，不是凝胶照片。
distance <- seq(0,1,by=.005);lane <- c("Lane 1","Lane 2","Lane 3")
d <- do.call(rbind,lapply(1:3,function(i){
 slow <- c(.27,.57,.80)[i]*exp(-.5*((distance-.30)/.050)^2)
 fast <- c(.79,.53,.22)[i]*exp(-.5*((distance-.71)/.063)^2)
 y <- pmax(0,slow+fast+.014*sin(71*distance+i)+rnorm(length(distance),sd=.008))
 data.frame(distance,y,lane=factor(lane[i],lane))
}))
d$window <- ifelse(abs(d$distance-.30)<=.085,"Slow",
                   ifelse(abs(d$distance-.71)<=.10,"Fast",NA))
summary <- do.call(rbind,lapply(split(d,d$lane),function(z){
 a <- sum(z$y[z$window=="Slow"],na.rm=TRUE)*.005
 b <- sum(z$y[z$window=="Fast"],na.rm=TRUE)*.005
 data.frame(lane=z$lane[1],label=sprintf("Slow-area fraction %.0f%%",100*a/(a+b)))
}))
p <- ggplot(d,aes(distance,y))+
 geom_area(data=subset(d,!is.na(window)),aes(group=window),fill=pal[2],alpha=.64)+
 geom_line(colour=pal[1],linewidth=.56)+
 geom_text(data=summary,aes(x=.99,y=.82,label=label),inherit.aes=FALSE,
           hjust=1,family="Arial",size=3.1,colour="#3C4D63")+
 facet_wrap(~lane,ncol=1)+
 labs(x="Relative migration distance",y="Corrected signal (a.u.)",
      subtitle="Matched integration windows  |  Shared intensity scale")+theme_atlas+
 theme(strip.background=element_blank(),strip.text=element_text(size=9,face="bold"),
                   panel.spacing=grid::unit(.23,"lines"))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("emsa-densitometry.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
