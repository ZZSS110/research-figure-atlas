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
pal <- c("#A5BECE", "#425C77", "#98586D")
if (variant == "alt") pal <- c("#ACCEC0", "#2F6D61", "#855D90")

# 两个几何示意图的模拟圆边界与直径；不涉及菌株、药物、剂量、培养条件或判读标准。
# 两图等物理比例；直径为边界到边界，不是半径或磁盘大小。
rings <- c(8.7,12.4)
label <- c("Example A","Example B")
q <- data.frame(example=factor(label,label),r=rings)
o <- data.frame(x=16*cos(seq(0,2*pi,length.out=201)),y=16*sin(seq(0,2*pi,length.out=201)))
z <- do.call(rbind,lapply(1:2,function(i){
 a <- seq(0,2*pi,length.out=201)
 data.frame(x=rings[i]*cos(a),y=rings[i]*sin(a),example=factor(label[i],label))
}))
p <- ggplot()+
 geom_polygon(data=o,aes(x,y),fill=pal[1],alpha=.25,colour=pal[2],linewidth=.52)+
 geom_polygon(data=z,aes(x,y),fill="white",colour=pal[2],linewidth=.66)+
 geom_segment(data=q,aes(x=-r,xend=r,y=0,yend=0),colour=pal[3],linewidth=.70,
              arrow=grid::arrow(ends="both",length=grid::unit(.10,"in"),type="closed"))+
 geom_text(data=q,aes(x=0,y=2.3,label=sprintf("%.1f mm",2*r)),family="Arial",
           size=4.15,colour="#293A50")+
 facet_wrap(~example,nrow=1)+
 coord_equal(xlim=c(-16.9,16.9),ylim=c(-17,17),expand=FALSE)+
 labs(x=NULL,y=NULL,subtitle="Simulated boundary-to-boundary diameter  |  Common scale")+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(size=10,face="bold"),
            legend.position="none",axis.line=element_blank(),axis.text=element_blank(),axis.ticks=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("inhibition-zone.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
