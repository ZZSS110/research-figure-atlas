# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.65 * 25.4 / 89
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
pal <- c("#426BAD","#AD6259")
if (variant == "alt") pal <- c("#267A6D","#935075")

chromosome <- c("Chromosome 1","Chromosome 2")
d <- data.frame(chr=rep(chromosome,each=13),pos=rep(seq(0,96,8),2))
pr <- .50 + ifelse(d$chr==chromosome[1],.17*exp(-((d$pos-54)/24)^2),
                  -.13*exp(-((d$pos-72)/24)^2))
d$n <- sample(103:135,nrow(d),replace=TRUE)
d$k <- rbinom(nrow(d),d$n,pr)
d$f <- d$k/d$n
z <- qnorm(.975)
den <- 1+z^2/d$n
m <- (d$f+z^2/(2*d$n))/den
r <- (z*sqrt(d$f*(1-d$f)/d$n+z^2/(4*d$n^2)))/den
d$lo <- m-r;d$hi <- m+r
p <- ggplot(d,aes(pos,f)) +
  geom_hline(yintercept=.50,colour="#7f8fa3",linetype="longdash",linewidth=.55) +
  geom_line(colour=pal[2],linewidth=.46,alpha=.74) +
  geom_errorbar(aes(ymin=lo,ymax=hi),width=1.5,colour=pal[1],alpha=.73,linewidth=.47) +
  geom_point(colour=pal[1],size=2.05) +
  facet_wrap(~chr,nrow=1) +
  scale_y_continuous(breaks=seq(.2,.9,.1),labels=scales::label_percent()) +
  coord_cartesian(ylim=c(.19,.87)) +
  labs(x="Marker position (cM)",y="Allele B transmission",
       caption="Pointwise 95% Wilson intervals. No linkage or multiplicity adjustment.") +
  theme_atlas + theme(strip.background=element_rect(fill="#ecf1f5",colour=NA),
    strip.text=element_text(face="bold",size=5.6*tag_scale),panel.spacing=grid::unit(12,"pt"))

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("segregation-distortion.svg",width=6.65,height=4.4,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
