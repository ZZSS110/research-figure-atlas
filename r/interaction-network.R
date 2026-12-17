# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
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
pal <- c("#4167B1","#D95342")
if (variant == "alt") pal <- c("#18786E","#A23C70")

taxon <- paste("Taxon",LETTERS[1:10])
n <- 155
condition <- rbinom(n,1,.52)
clade <- rep(c("Set A","Set B"),each=5)
pr <- vapply(seq_along(taxon),function(k){
  favoured <- if(k<=5) condition==0 else condition==1
  ifelse(favoured,.49+.038*(k%%5),.10+.028*(k%%5))
},numeric(n))
obs <- matrix(rbinom(length(pr),1,as.vector(pr)),nrow=n)
pairs <- t(combn(length(taxon),2))
weights <- apply(pairs,1,function(pair){
  a <- obs[,pair[1]]>0; b <- obs[,pair[2]]>0
  sum(a&b)/sum(a|b)
})
ang <- seq(0,2*pi,length.out=11)[1:10]+pi/5
d <- data.frame(x=cos(ang), y=sin(ang), taxon, set=clade)
d$lx <- 1.11*d$x; d$ly <- 1.11*d$y; d$ha <- ifelse(d$x>0,0,1)
links <- data.frame(x=d$x[pairs[,1]],y=d$y[pairs[,1]],xe=d$x[pairs[,2]],ye=d$y[pairs[,2]],j=weights)
links <- subset(links,j>=.29)
p <- ggplot() +
  geom_segment(data=links,aes(x,y,xend=xe,yend=ye,linewidth=j),colour="#728396",alpha=.66) +
  geom_point(data=d,aes(x,y,colour=set,shape=set),size=3.5,stroke=0) +
  geom_text(data=d,aes(lx,ly,hjust=ha,label=taxon),size=5.25*tag_scale/ggplot2::.pt,
            family="Arial",colour="#293B4D") +
  scale_colour_manual(values=pal,name="Simulated set") + scale_shape_manual(values=c(16,17),name="Simulated set") +
  scale_linewidth_continuous(range=c(.48,1.63),limits=c(.29,.55),breaks=c(.30,.40,.50),name="Jaccard") +
  coord_equal(xlim=c(-1.47,1.47),ylim=c(-1.27,1.27),expand=FALSE) +
  labs(x=NULL,y=NULL,caption="Edges show Jaccard >= 0.29, not tested interactions.") +
  theme_atlas + theme(legend.title=element_text(size=5.1*tag_scale),
                      axis.line=element_blank(),axis.ticks=element_blank(),axis.text=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("interaction-network.svg",width=6.7,height=5.1,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
