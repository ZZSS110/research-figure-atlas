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
pal <- c("#4167B1", "#D95342", "#168579", "#946CAF")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3", "#4A9E8A")

# 匿名模拟基因组块和人为连边。不是结构变异发现、致病关系或任何真实染色体。
# 每块0–100坐标、刻度25单位；弦只表示输入表中的连边。
block <- data.frame(id=LETTERS[1:4],start=(0:3)*pi/2+.10,end=(1:4)*pi/2-.10)
angle <- function(i,pos) block$start[i]+pos/100*(block$end[i]-block$start[i])
ring <- do.call(rbind,lapply(1:4,function(i){
 a <- angle(i,seq(0,100,length.out=101))
 data.frame(x=c(sin(a),.90*rev(sin(a))),y=c(cos(a),.90*rev(cos(a))),sector=block$id[i])
}))
tick <- do.call(rbind,lapply(1:4,function(i){
 a <- angle(i,seq(0,100,25))
 data.frame(x=sin(a),y=cos(a),xe=1.045*sin(a),ye=1.045*cos(a))
}))
a <- angle(1:4,50)
label <- data.frame(x=1.17*sin(a),y=1.17*cos(a),s=paste("Block",block$id))
pairs <- rbind(c(1,20,3,35),c(1,76,2,32),c(2,65,4,71),c(4,20,3,80),c(1,48,4,39))
links <- do.call(rbind,lapply(1:nrow(pairs),function(i){
 v <- pairs[i,];beg <- angle(v[1],v[2]);end <- angle(v[3],v[4])
 t <- seq(0,1,length.out=100);a <- .9*(1-t)^2;b <- .9*t^2
 data.frame(x=a*sin(beg)+b*sin(end),y=a*cos(beg)+b*cos(end),link=i,sector=block$id[v[1]])
}))
p <- ggplot()+
 geom_path(data=links,aes(x,y,group=link,colour=sector),linewidth=.92,alpha=.75)+
 geom_polygon(data=ring,aes(x,y,group=sector,fill=sector),colour=NA)+
 geom_segment(data=tick,aes(x,y,xend=xe,yend=ye),colour="#57677B",linewidth=.46)+
 geom_text(data=label,aes(x,y,label=s),family="Arial",colour="#354458",size=3.5)+
 scale_fill_manual(values=pal)+scale_colour_manual(values=pal)+
 coord_equal(xlim=c(-1.34,1.34),ylim=c(-1.23,1.23),expand=FALSE)+
 labs(x=NULL,y=NULL,subtitle="Schematic blocks; ticks every 25 units; arcs span hypothetical locus pairs")+
 theme_atlas+theme(legend.position="none",axis.line=element_blank(),
                   axis.ticks=element_blank(),axis.text=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("variant-circos.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
