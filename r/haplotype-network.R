# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.7 * 25.4 / 89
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
pal <- c("#4775B2","#C16B52")
if (variant == "alt") pal <- c("#398879","#A95F91")

# 二值编号表示虚构的多态位点，不是基因组序列。
hap <- c("00000000","00000001","00000101","10000101","10001101","11101101",
         "11101001","01101001","01100010")
x <- t(vapply(strsplit(hap,""),as.integer,integer(nchar(hap[1]))))
count <- c(47,30,21,11,9,24,17,12,5)
n <- nrow(x)
D <- as.matrix(dist(x,method="manhattan"))
stopifnot(all(D[upper.tri(D)]>0))
used <- 1L; E <- data.frame(a=integer(),b=integer(),dif=integer())
while(length(used)<n){
  remain <- setdiff(seq_len(n),used)
  cand <- expand.grid(a=used,b=remain)
  cand$dif <- D[cbind(cand$a,cand$b)]
  pick <- cand[order(cand$dif,cand$a,cand$b)[1],]
  E <- rbind(E,pick); used <- c(used,pick$b)
}
layout <- cmdscale(as.dist(D),k=2)
d <- data.frame(x=layout[,1],y=layout[,2],sample_count=count,
                hap=paste0("H",seq_len(n)),
                pool=rep(c("Pool A","Pool B"),length.out=n))
seg <- data.frame(x=d$x[E$a],y=d$y[E$a],xe=d$x[E$b],ye=d$y[E$b],dif=E$dif)
seg$cx <- (seg$x+seg$xe)/2; seg$cy <- (seg$y+seg$ye)/2
p <- ggplot() +
  geom_segment(data=seg,aes(x,y,xend=xe,yend=ye),colour="#778CA3",linewidth=.64) +
  geom_label(data=seg,aes(cx,cy,label=dif),family="Arial",size=5.1*tag_scale/ggplot2::.pt,
             fill="white",colour="#36495d",label.padding=grid::unit(.095,"lines")) +
  geom_point(data=d,aes(x,y,fill=pool,size=sample_count),shape=21,colour="#294159",stroke=.56) +
  geom_text(data=d,aes(x,y,label=hap),family="Arial",size=5.15*tag_scale/ggplot2::.pt,
            colour="#17293A",nudge_y=.38) +
  scale_fill_manual(values=pal,name="Illustrative pool") +
  scale_size_area(name="Samples",max_size=8,breaks=c(10,25,45)) +
  coord_equal() +
  labs(x=NULL,y=NULL,caption="Edge label: differing sites. No ancestral direction is inferred.") +
  theme_atlas + theme(legend.title=element_text(size=5.2*tag_scale),
                      axis.text=element_blank(),axis.ticks=element_blank(),axis.line=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("haplotype-network.svg",width=6.7,height=5.25,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
