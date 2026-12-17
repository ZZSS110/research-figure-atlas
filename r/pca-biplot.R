# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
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
pal <- c("#4167B1","#D95342","#168579")
if (variant == "alt") pal <- c("#69509A","#CA7B31","#328FB3")

groups <- c("Group A","Group B","Group C")
group <- factor(rep(groups,each=21),levels=groups)
center <- rbind(c(-1,.0),c(.26,1.1),c(.61,-.73))
latent <- center[as.integer(group),] + matrix(rnorm(2*length(group),sd=.61),ncol=2)
angles <- c(.11,1.08,2.16,3.12,4.12,5.13)
coefs <- rbind(cos(angles),sin(angles))
X <- latent%*%coefs + matrix(rnorm(length(group)*length(angles),sd=.48),ncol=length(angles))
colnames(X) <- paste("Feature",LETTERS[seq_along(angles)])
pc <- prcomp(X,center=TRUE,scale.=TRUE)
pct <- pc$sdev^2/sum(pc$sdev^2)*100
obs <- data.frame(pc$x[,1:2],group)
vr <- pc$rotation[,1:2]
factor_display <- .70*min(max(abs(obs$PC1))/max(abs(vr[,1])),max(abs(obs$PC2))/max(abs(vr[,2])))
loadings <- data.frame(x=vr[,1]*factor_display,y=vr[,2]*factor_display,label=rownames(vr))
loadings$lx <- loadings$x*1.11
loadings$ly <- loadings$y*1.11
adjust <- .12
loadings$hjust <- ifelse(loadings$x>adjust,0,ifelse(loadings$x< -adjust,1,.5))
p <- ggplot(obs,aes(PC1,PC2,colour=group,shape=group)) +
  geom_hline(yintercept=0,colour="#dce3ea",linewidth=.43) +
  geom_vline(xintercept=0,colour="#dce3ea",linewidth=.43) +
  geom_point(size=2.15,alpha=.72) +
  geom_segment(data=loadings,aes(x=0,y=0,xend=x,yend=y),inherit.aes=FALSE,
               colour="#344859",linewidth=.67,arrow=grid::arrow(length=grid::unit(1.85,"mm"))) +
  geom_text(data=loadings,aes(lx,ly,label=label,hjust=hjust),inherit.aes=FALSE,
            family="Arial",size=5.2*tag_scale/ggplot2::.pt,colour="#26384c") +
  scale_colour_manual(values=pal) + scale_shape_manual(values=c(16,17,15)) +
  expand_limits(x=c(min(loadings$lx)-.52,max(loadings$lx)+.52)) +
  labs(x=sprintf("PC 1 (%.1f%%)",pct[1]),y=sprintf("PC 2 (%.1f%%)",pct[2]),
       caption=sprintf("Point = PC score; arrow = rotation loading x %.2f for display.",factor_display)) +
  theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("pca-biplot.svg",width=6.65,height=4.6,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
