# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.25 * 25.4 / 89
theme_atlas <- theme_classic(base_size=6.0*tag_scale,base_family="Arial") +
  theme(axis.line=element_line(colour="#3F4654",linewidth=.38),
        axis.text=element_text(colour="#394655",size=5.4*tag_scale),
        axis.title=element_text(colour="#202937",size=6.15*tag_scale),
        axis.ticks=element_line(colour="#3F4654",linewidth=.35),
        plot.margin=margin(10,14,10,10),
        plot.subtitle=element_text(colour="#405066",size=5.15*tag_scale,margin=margin(b=6)),
        plot.caption=element_text(colour="#405066",size=5.1*tag_scale,hjust=0),
        legend.position="top",legend.title=element_blank(),
        legend.text=element_text(size=5.35*tag_scale))
pal <- c("#246969","#9c4251","#694c98","#95701e")
if (variant == "alt") pal <- c("#315793","#b35929","#317546","#984378")

dims <- c(45,34)
image <- expand.grid(x=seq_len(dims[1]),y=seq_len(dims[2]))
objects <- data.frame(id=paste("Object",1:4),
                      cx=c(13,32,11,31),cy=c(23,24,9,10),
                      a=c(6.3,7.5,5.2,6.6),b=c(5.7,4.6,3.9,5.9),
                      angle=c(.24,-.30,.17,.30),gain=c(.78,.67,.61,.86))
orig <- rep(.12,nrow(image))
for (i in seq_len(nrow(objects))) {
  o <- objects[i,]
  X <- image$x-o$cx; Y <- image$y-o$cy
  U <- cos(o$angle)*X+sin(o$angle)*Y; V <- -sin(o$angle)*X+cos(o$angle)*Y
  orig <- orig+o$gain*exp(-1.42*((U/o$a)^2+(V/o$b)^2))
}
image$gray <- gray(pmin(.95,pmax(.08,orig+rnorm(nrow(image),sd=.039))))
border <- do.call(rbind,lapply(seq_len(nrow(objects)),function(i){
  o <- objects[i,]; a <- seq(0,2*pi,length.out=112)
  A <- o$a*cos(a); B <- o$b*sin(a)
  data.frame(id=o$id,x=o$cx+A*cos(o$angle)-B*sin(o$angle),
             y=o$cy+A*sin(o$angle)+B*cos(o$angle))
}))
names(pal) <- objects$id
p <- ggplot() +
  geom_tile(data=image,aes(x,y,fill=gray),width=1.01,height=1.01) +
  geom_path(data=border,aes(x,y,group=id,colour=id),linewidth=.9) +
  scale_fill_identity() + scale_colour_manual(values=pal) +
  coord_equal(xlim=c(.5,dims[1]+.5),ylim=c(.5,dims[2]+.5),expand=FALSE) +
  labs(x="Pixel x",y="Pixel y",caption="Synthetic intensity grid with known object outlines.") +
  theme_atlas + theme(legend.key.width=grid::unit(11,"pt"))

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("segmentation-overlay.svg",width=6.25,height=4.85,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
