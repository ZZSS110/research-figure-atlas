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

# 圆盘仅为教学模拟的同面积观测区域。点为独立计数对象，不是摄影图。
# 点面积示例为不同目标大小；这不是活细胞数、培养生长评价或浓度换算。
a <- seq(0,2*pi,length.out=201);b <- data.frame(x=cos(a),y=sin(a))
label <- c("Plate A1","Plate A2","Plate B1","Plate B2");nc <- c(54,62,28,31)
d <- do.call(rbind,lapply(1:4,function(i){
  t <- runif(nc[i],0,2*pi); r <- sqrt(runif(nc[i],0,.89))
  data.frame(x=r*cos(t),y=r*sin(t),area=rlnorm(nc[i],-.6,.40),
             plate=factor(label[i],label),group=factor(c("A","B")[(i-1)%/%2+1]))
}))
ann <- data.frame(plate=factor(label,label),text=sprintf("%d objects",nc))
p <- ggplot(d,aes(x,y))+
 geom_path(data=b,colour="#8092A6",linewidth=.63)+
 geom_point(aes(colour=group,size=area),alpha=.70,stroke=0)+
 geom_text(data=ann,aes(x=0,y=-1.13,label=text),inherit.aes=FALSE,
           family="Arial",size=3.55,colour="#344458")+
 scale_colour_manual(values=pal)+scale_size_area(max_size=4.8)+
 facet_wrap(~plate,nrow=1)+
 coord_equal(xlim=c(-1.06,1.06),ylim=c(-1.28,1.05),expand=FALSE)+
 labs(x=NULL,y=NULL,subtitle="Equal display area  |  Common marker-size scale")+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(size=9.5,face="bold"),
            legend.position="none",axis.line=element_blank(),axis.text=element_blank(),axis.ticks=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("colony-count.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
