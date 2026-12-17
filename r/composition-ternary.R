# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.45 * 25.4 / 89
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

group <- c("Control","Treated")
M <- rbind(c(.52,.26,.22), c(.26,.51,.23))
N <- 39
raw <- do.call(rbind,lapply(1:2,function(i){
  z <- t(replicate(N,as.vector(rmultinom(1,800,rgamma(3,M[i,]*32)))))
  data.frame(group=group[i],epithelial=z[,1],immune=z[,2],stromal=z[,3])
}))
tern <- function(a,b,c) {
  stopifnot(max(abs(a+b+c-1))<1e-9)
  data.frame(x=b+.5*c,y=sqrt(3)/2*c)
}
n <- rowSums(raw[,-1])
data <- cbind(raw,tern(raw$epithelial/n,raw$immune/n,raw$stromal/n))
border <- tern(c(1,0,0,1),c(0,1,0,0),c(0,0,1,0))
g <- do.call(rbind,lapply(seq(.2,.8,.2),function(k){
  A <- tern(c(k,k),c(0,1-k),c(1-k,0))
  B <- tern(c(0,1-k),c(k,k),c(1-k,0))
  C <- tern(c(0,1-k),c(1-k,0),c(k,k))
  do.call(rbind,lapply(list(A,B,C),function(z) data.frame(x=z$x[1],y=z$y[1],xe=z$x[2],ye=z$y[2])))
}))
labels <- data.frame(x=c(-.01,1.01,.5),y=c(-.047,-.047,sqrt(3)/2+.037),
                     label=c("100% epithelial","100% immune","100% stromal"))
p <- ggplot() +
  geom_segment(data=g,aes(x,y,xend=xe,yend=ye),colour="#dce4eb",linewidth=.45) +
  geom_path(data=border,aes(x,y),colour="#536272",linewidth=.55) +
  geom_point(data=data,aes(x,y,colour=group,shape=group),size=2.45,stroke=0,alpha=.79) +
  geom_text(data=labels,aes(x,y,label=label),size=5.5*tag_scale/ggplot2::.pt,
            colour="#25334A",family="Arial",fontface="bold") +
  scale_colour_manual(values=pal) + scale_shape_manual(values=c(16,17)) +
  coord_equal(xlim=c(-.18,1.18),ylim=c(-.082,.934),expand=FALSE) +
  labs(x=NULL,y=NULL,caption="Each point sums to 100%. Grid lines mark 20% increments.") +
  theme_atlas + theme(axis.line=element_blank(),axis.ticks=element_blank(),axis.text=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("composition-ternary.svg",width=6.45,height=4.9,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
