# Teaching example: all data are synthetic.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(742)
variant <- "default"
base_theme <- theme_classic(base_family="Arial",base_size=11)+
 theme(axis.text=element_text(size=9,colour="#263444"),
 axis.title=element_text(size=10.3),legend.position="top",
 legend.title=element_blank(),legend.text=element_text(size=9),
 plot.caption=element_text(size=8.8,colour="#344457"),
 plot.margin=margin(10,12,8,10))
pal <- if (variant=="alt") c("#67489B","#CE7530","#2F86B3") else c("#4167B1","#D95342","#168579")

d <- data.frame(position=c(12,33,76,106,145,148,171,192,212,240,253,276,296),
 count=c(2,5,3,7,4,10,6,3,12,6,4,8,3),type=rep(c("Type A","Type B"),length.out=13))
domains <- data.frame(xmin=c(30,145,252),xmax=c(103,221,293),domain=c("Domain I","Domain II","Domain III"))
p <- ggplot(d,aes(position,count,colour=type))+
 annotate("segment",x=1,xend=320,y=-.75,yend=-.75,colour="#87919D",linewidth=2)+
 geom_rect(data=domains,aes(xmin=xmin,xmax=xmax,ymin=-1.0,ymax=-.5),inherit.aes=FALSE,fill=pal[3],alpha=.75)+
 geom_segment(aes(y=0,yend=count,xend=position),linewidth=.55)+
 geom_point(aes(shape=type),size=2.6)+scale_colour_manual(values=pal[1:2])+scale_shape_manual(values=c(16,17))+
 scale_x_continuous(breaks=seq(0,320,40),limits=c(0,320))+
 scale_y_continuous(breaks=seq(0,12,3),limits=c(-1.4,13))+
 labs(x="Protein position (aa)",y="Variant records",caption="Synthetic protein coordinate. Counts are not mutation rates.")+base_theme

font_path <- function(weight="normal") systemfonts::match_fonts("Arial",weight=weight)$path[1]
svglite::svglite("lollipop-variants.svg",width=6,height=4,bg="white",
 user_fonts=list(Arial=list(plain=font_path(),bold=font_path("bold"))),fix_text_size=FALSE)
print(p)
invisible(dev.off())
