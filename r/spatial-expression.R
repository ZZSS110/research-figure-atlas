# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.3 * 25.4 / 89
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
pal <- c("#edf3f4","#b7d9e8","#5294be","#173e70")
if (variant == "alt") pal <- c("#f1ecf5","#cfb8da","#9c6cac","#542d75")

# 两个空间示例采用相同的点格和坐标；无真实切片图像。
spots <- expand.grid(j=0:29,i=0:24)
spots$x <- spots$j + (spots$i%%2)*.5
spots$y <- spots$i*sqrt(3)/2
aa <- (spots$x-14.9)/14.6
bb <- (spots$y-10.25)/10.1
spots <- subset(spots, aa^2+bb^2 < 1 & !(x>19.6 & y<5-.15*(x-19.6)))
spots$spot_id <- sprintf("Spot%03d",seq_len(nrow(spots)))
spots$domain <- factor(ifelse(spots$x + .39*spots$y < 12.5, "Domain A",
                              ifelse(spots$y > 10 + .16*(spots$x-12), "Domain B", "Domain C")),
                       levels=c("Domain A","Domain B","Domain C"))

spot_mean <- .28 + 11*exp(-((spots$x-12)^2/23 + (spots$y-12)^2/13)) +
                   6*exp(-((spots$x-22)^2/16 + (spots$y-7)^2/17))
spots$value <- log1p(rpois(nrow(spots),lambda=spot_mean))
p <- ggplot(spots,aes(x,y,colour=value)) + geom_point(size=2.57,stroke=0) +
  scale_colour_gradientn(colours=pal,limits=c(0,max(spots$value)),
    name="Log1p signal",guide=guide_colourbar(display="rectangles",nbin=80)) +
  coord_equal(xlim=c(0,30),ylim=c(0,21),expand=FALSE) +
  labs(x="Section x (grid units)",y="Section y (grid units)",
       caption="Simulated spot positions; no histology background.") +
  theme_atlas + theme(legend.position="right",legend.title=element_text(size=5.25*tag_scale))

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("spatial-expression.svg",width=6.3,height=4.55,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
