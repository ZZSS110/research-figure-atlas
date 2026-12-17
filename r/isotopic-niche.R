# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.35 * 25.4 / 89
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

group <- c("Group A","Group B")
center <- rbind(c(-18.65,8.1),c(-16.65,9.15))
covs <- list(matrix(c(.83,.31,.31,.65),2),matrix(c(1.04,-.36,-.36,.92),2))
d <- do.call(rbind,lapply(1:2,function(i){
  Z <- matrix(rnorm(2*35),ncol=2)%*%chol(covs[[i]])
  data.frame(carbon=Z[,1]+center[i,1],nitrogen=Z[,2]+center[i,2],group=group[i])
}))
a <- seq(0,2*pi,length.out=121)
E <- do.call(rbind,lapply(group,function(g){
  x <- as.matrix(d[d$group==g,c("carbon","nitrogen")])
  z <- sweep(cbind(cos(a),sin(a))%*%chol(cov(x)),2,colMeans(x),"+")
  data.frame(carbon=z[,1],nitrogen=z[,2],group=g)
}))
p <- ggplot(d,aes(carbon,nitrogen,colour=group,shape=group)) +
  geom_polygon(data=E,aes(carbon,nitrogen,fill=group,group=group),inherit.aes=FALSE,
               colour=NA,alpha=.13,show.legend=FALSE) +
  geom_path(data=E,aes(carbon,nitrogen,colour=group,group=group),inherit.aes=FALSE,
            linewidth=.72,show.legend=FALSE) +
  geom_point(size=2.3,alpha=.77,stroke=0) +
  scale_colour_manual(values=pal) + scale_fill_manual(values=pal) +
  scale_shape_manual(values=c(16,17)) +
  labs(x="delta13C (per mille)",y="delta15N (per mille)",
       caption="Standard covariance ellipses (Mahalanobis radius 1), not confidence regions.") +
  theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("isotopic-niche.svg",width=6.35,height=4.38,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
