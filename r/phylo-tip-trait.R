# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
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
pal <- c("#4671AB","#C15D4D")
if (variant == "alt") pal <- c("#257A6C","#97507B")

n <- 12
group <- factor(rep(c("Set A","Set B"),each=n/2),levels=c("Set A","Set B"))
taxon <- paste("Taxon",LETTERS[seq_len(n)])
coords <- cbind(rnorm(n,as.integer(group)*1.4,.42),rnorm(n),rnorm(n))
tree <- hclust(dist(coords),method="average")
height <- tree$height / max(tree$height)
y <- numeric(2*n-1); y[tree$order] <- n:1
x <- c(rep(1,n),1-height)
nodes <- vector("list",n-1)
for(i in seq_len(n-1)){
  parent <- i+n
  children <- ifelse(tree$merge[i,]<0,-tree$merge[i,],tree$merge[i,]+n)
  y[parent] <- mean(y[children])
  nodes[[i]] <- rbind(data.frame(x=x[parent],y=y[children[1]],endx=x[parent],endy=y[children[2]]),
    data.frame(x=x[parent],y=y[children],endx=x[children],endy=y[children]))
}
seg <- do.call(rbind,nodes)
tip <- data.frame(row=y[seq_len(n)],taxon,group,trait=c(4.3,6.8,5.1,4.7,6.2,7.6,9.2,7.9,9.8,6.7,8.6,10.4))
base <- 1.54; ratio <- .107
stopifnot(length(unique(tip$row))==n,all(tip$trait>=0))
p <- ggplot() +
  geom_segment(data=seg,aes(x,y,xend=endx,yend=endy),colour="#566B7E",linewidth=.53) +
  geom_text(data=tip,aes(x=1.06,y=row,label=taxon),family="Arial",hjust=0,
            colour="#26394A",size=5.15*tag_scale/ggplot2::.pt) +
  geom_vline(xintercept=base,colour="#8391A1",linewidth=.45) +
  geom_rect(data=tip,aes(xmin=base,xmax=base+ratio*trait,ymin=row-.285,ymax=row+.285,fill=group)) +
  scale_fill_manual(values=pal) +
  scale_x_continuous(breaks=base+ratio*seq(0,10,2),labels=seq(0,10,2),
                     expand=expansion(add=.02)) +
  coord_cartesian(xlim=c(0,2.72),ylim=c(.5,n+.55)) +
  labs(x="Tip trait length (mm), measured from bar baseline",y=NULL,
       caption="Tree: UPGMA on simulated distances; topology is illustrative.") +
  theme_atlas + theme(axis.text.y=element_blank(),axis.ticks.y=element_blank(),axis.line=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("phylo-tip-trait.svg",width=7,height=5.2,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
