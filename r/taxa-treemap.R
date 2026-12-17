# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 7 * 25.4 / 89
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
pal <- c("#376994","#91547F","#3C7866")
if (variant == "alt") pal <- c("#58558D","#AE5A46","#27828B")

# 每条纳入读段只属于一个属；这里三个门中的九个类别互斥且完整。
d <- data.frame(phylum=rep(c("Bacteroidota","Firmicutes","Actinobacteriota"),each=3),
  genus=c("Bacteroides","Prevotella","Others A","Faecalibacterium","Roseburia","Others B",
          "Bifidobacterium","Collinsella","Others C"),
  n=c(2900,960,620,1870,910,560,1160,620,400))
groups <- unique(d$phylum)
d$phylum <- factor(d$phylum,levels=groups)
total <- sum(d$n)
at <- 0
d$x0 <- d$x1 <- d$y0 <- d$y1 <- NA_real_
for(g in groups){
  k <- which(d$phylum==g)
  subtotal <- sum(d$n[k]); width <- subtotal/total
  fractions <- d$n[k]/subtotal
  edge <- c(0,cumsum(fractions))
  d$x0[k] <- at; d$x1[k] <- at+width
  d$y0[k] <- edge[-length(edge)]; d$y1[k] <- edge[-1]
  at <- at+width
}
stopifnot(all(abs((d$x1-d$x0)*(d$y1-d$y0)-d$n/total)<1e-10))
d$label <- sprintf("%s\n%.1f%%",d$genus,d$n/total*100)
p <- ggplot(d) +
  geom_rect(aes(xmin=x0,xmax=x1,ymin=y0,ymax=y1,fill=phylum),colour="white",linewidth=.63) +
  geom_text(aes((x0+x1)/2,(y0+y1)/2,label=label),colour="white",family="Arial",
            size=5.2*tag_scale/ggplot2::.pt,lineheight=.97) +
  scale_fill_manual(values=pal) +
  coord_cartesian(xlim=c(0,1),ylim=c(0,1),expand=FALSE) +
  labs(x=NULL,y=NULL,caption=paste0("Area = share of ",format(total,big.mark=",")," classified reads.")) +
  theme_atlas + theme(axis.line=element_blank(),axis.ticks=element_blank(),axis.text=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("taxa-treemap.svg",width=7,height=4.45,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
