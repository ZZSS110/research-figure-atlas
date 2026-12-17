# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.5 * 25.4 / 89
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
pal <- c("#3e65a1","#8090a2")
if (variant == "alt") pal <- c("#276e60","#9c8398")

N <- 16L
time <- seq(.25,23.75,by=.5)
circle_distance <- function(a,b)abs((a-b+12)%%24-12)
d <- expand.grid(hour=time,day=seq_len(N))
center <- (18.2+.55*(d$day-1))%%24
lambda <- .17 + 12*exp(-.5*(circle_distance(d$hour,center)/1.72)^2)+
                5.8*exp(-.5*(circle_distance(d$hour,(center+3.6)%%24)/.87)^2)
d$count <- rpois(nrow(d),lambda)
A <- subset(d,day<N)
B <- subset(d,day>1);B$hour <- B$hour+24;B$day <- B$day-1L
z <- rbind(A,B)
z$yend <- z$day - .78*z$count/max(z$count)
p <- ggplot(z,aes(hour,day)) +
  annotate("rect",xmin=24,xmax=48,ymin=.18,ymax=N-.55,fill="#f0f4f7",colour=NA) +
  geom_hline(yintercept=seq_len(N-1L),colour="#e5ebf0",linewidth=.28) +
  geom_segment(data=subset(z,count>0),aes(xend=hour,yend=yend),colour=pal[1],linewidth=.48) +
  geom_vline(xintercept=24,colour=pal[2],linewidth=.5,linetype="dashed") +
  scale_x_continuous(breaks=seq(0,48,12),limits=c(0,48),expand=c(0,0)) +
  scale_y_reverse(breaks=c(1,4,7,10,13,15),limits=c(N-.5,.12),expand=c(0,0)) +
  labs(x="Hours within two-day row",y="Starting day",
       caption="Each row shows day d followed by d+1. Activity binned every 30 min.") +
  theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("circadian-actogram.svg",width=6.5,height=5.4,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
