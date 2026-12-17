# 模拟数据；不代表真实队列、论文结果或实测生物学效应。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(146)
variant <- "default"  # 改成 "alt" 可切换配色
tag_scale <- 6.55 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.23 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.10 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.35 * tag_scale))
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#6A4998", "#B56B28", "#2882A9")

# 平均链接真正构造根树：hclust(method="average") 是 UPGMA。
# 此处的枝长来自模拟距离的聚类高度，不是绝对时间。
taxon <- paste("Taxon",LETTERS[1:15])
group <- factor(rep(c("Group A","Group B","Group C"),each=5),
                levels=c("Group A","Group B","Group C"))
mu <- rbind(c(-1.8,0,1.3,0),c(1.5,-.7,0,-.4),c(.35,1.75,-.9,.65))
trait <- mu[as.integer(group),] + matrix(rnorm(4*length(taxon),sd=.45),ncol=4)
rownames(trait) <- taxon
tree <- hclust(dist(trait),method="average")
top <- max(tree$height)
stopifnot(top>0,all(diff(tree$height)>=0))
n <- length(taxon)
node <- data.frame(theta=rep(NA_real_,n+nrow(tree$merge)),
                   lo=NA_real_,hi=NA_real_,
                   radial=c(rep(1,n),1-tree$height/top))
node$theta[tree$order] <- pi/2+2*pi*(seq_len(n)-1)/n
node$lo[seq_len(n)] <- node$hi[seq_len(n)] <- node$theta[seq_len(n)]
child_id <- function(index) ifelse(index<0,-index,n+index)
links <- vector("list",nrow(tree$merge))
arcs <- vector("list",nrow(tree$merge))
for(i in seq_len(nrow(tree$merge))){
  parent <- n+i
  ch <- child_id(tree$merge[i,])
  lo <- min(node$lo[ch]); hi <- max(node$hi[ch])
  node[parent,c("lo","hi","theta")] <- c(lo,hi,(lo+hi)/2)
  phi <- node$theta[ch]
  r <- node$radial[parent]
  links[[i]] <- data.frame(x=r*cos(phi),y=r*sin(phi),
                           endx=node$radial[ch]*cos(phi),endy=node$radial[ch]*sin(phi))
  if(r>1e-10){
    arc <- seq(min(phi),max(phi),length.out=45)
    arcs[[i]] <- data.frame(x=r*cos(arc),y=r*sin(arc),branch=i)
  }
}
links <- do.call(rbind,links); arcs <- do.call(rbind,arcs)
orientation <- node$theta[seq_len(n)]
degree <- (orientation*180/pi+180)%%360-180
flip <- degree>90 | degree < -90
tip <- data.frame(x=cos(orientation),y=sin(orientation),taxon,group,
                  lx=1.06*cos(orientation),ly=1.06*sin(orientation),
                  angle=ifelse(flip,degree+180,degree),hjust=ifelse(flip,1,0))
names(pal) <- levels(group)
p <- ggplot() +
  geom_segment(data=links,aes(x=x,y=y,xend=endx,yend=endy),linewidth=.48,colour="#708092") +
  geom_path(data=arcs,aes(x,y,group=branch),linewidth=.48,colour="#708092") +
  annotate("point",x=0,y=0,size=2.15,colour="#3d4c5d") +
  geom_point(data=tip,aes(x,y,colour=group,shape=group),size=2.6,alpha=.92) +
  geom_text(data=tip,aes(lx,ly,label=taxon,angle=angle,hjust=hjust),
            family="Arial",colour="#25334A",size=5.2*tag_scale/ggplot2::.pt) +
  scale_colour_manual(values=pal) + scale_shape_manual(values=c(16,17,15)) +
  coord_equal(xlim=c(-1.41,1.41),ylim=c(-1.47,1.47),expand=FALSE) +
  labs(x=NULL,y=NULL,caption="UPGMA of simulated distances; radial position is not time.") +
  theme_atlas + theme(axis.text=element_blank(),axis.ticks=element_blank(),axis.line=element_blank())

# 英文 Arial 保留为可编辑文本；若没有 Arial，系统匹配字体仅用于计算字宽。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight="bold")$path[1])
svglite::svglite("radial-phylogeny.svg", width=6.55, height=6, bg="white",
                 fix_text_size=FALSE, user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
