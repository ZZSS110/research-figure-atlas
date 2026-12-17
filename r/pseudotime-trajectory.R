# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.4 * 25.4 / 89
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
pal <- c("#e5f3ec","#a2d5bc","#397f83","#163442")
if (variant == "alt") pal <- c("#fff1c8","#edb879","#ac5c85","#502c72")

# 两个伪时间示例共有同一模拟细胞 ID、顺序和分支；不是从观测数据推断的时间。
set.seed(316)
n <- 340
time <- sort(runif(n))
branch <- sample(c(-1,1), n,replace=TRUE)
bend <- function(t) .96*pmax(t-.34,0)^1.44
cells <- data.frame(id=sprintf("Cell%03d",seq_len(n)), time=time, branch=branch,
                    axis1=time+rnorm(n,sd=.023),
                    axis2=branch*bend(time)+.09*sin(pi*time)+rnorm(n,sd=.027))

t0 <- seq(0,1,length.out=120)
paths <- rbind(data.frame(x=t0,y=bend(t0)+.09*sin(pi*t0),path="A"),
               data.frame(x=t0,y=-bend(t0)+.09*sin(pi*t0),path="B"))
p <- ggplot() +
  geom_line(data=paths,aes(x,y,group=path),colour="#8492A0",linewidth=.67) +
  geom_point(data=cells,aes(axis1,axis2,colour=time),size=2.2,stroke=0,alpha=.88) +
  scale_colour_gradientn(colours=pal,limits=c(0,1),breaks=seq(0,1,.25),
    name="Simulated time",guide=guide_colourbar(display="rectangles",nbin=80)) +
  labs(x="Simulated axis 1",y="Simulated axis 2",
       caption="Time and branches are assigned by simulation, not inferred.") +
  theme_atlas + theme(legend.position="right",legend.title=element_text(size=5.2*tag_scale))

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("pseudotime-trajectory.svg",width=6.4,height=4.35,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
