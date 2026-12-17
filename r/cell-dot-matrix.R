# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.85 * 25.4 / 89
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
pal <- c("#e9f0f8","#a9cce7","#4489c4","#143e79")
if (variant == "alt") pal <- c("#f1eaf4","#ceb4d9","#9665ae","#542b74")

types <- c("T cell","NK cell","Myeloid","Epithelial")
genes <- c("CD3D","NKG7","LYZ","EPCAM","MKI67","ACTB")
intensity <- rbind(c(4.8,1.1,.13,.04,.22,3.0),c(.28,6.4,.2,.03,.17,2.7),
                   c(.06,.11,8.0,.04,.32,3.7),c(.03,.05,.12,6.3,.58,3.2))
n <- c(112,88,125,98)
cells <- do.call(rbind,lapply(seq_along(types),function(i){
  lib <- rlnorm(n[i], log(6200), .23)
  mu <- outer(lib/6200,intensity[i,])
  values <- matrix(rnbinom(length(mu),mu=as.vector(mu),size=1.7),nrow=n[i])
  expr <- log1p(1e4 * values/lib)
  data.frame(type=types[i],gene=genes,detected=colMeans(values>0),mean=colMeans(expr))
}))
cells$type <- factor(cells$type,levels=rev(types))
cells$gene <- factor(cells$gene,levels=genes)
p <- ggplot(cells,aes(gene,type,size=detected,fill=mean)) +
  geom_point(shape=21,colour="#344457",stroke=.17) +
  scale_size_area(max_size=8.0,limits=c(0,1),breaks=c(.25,.5,.75,1),
                  labels=scales::label_percent(),name="Detected cells") +
  scale_fill_gradientn(colours=pal,name="Mean log1p expression",
    guide=guide_colourbar(display="rectangles",nbin=80)) +
  labs(x=NULL,y=NULL,caption="Means include cells with zero detected counts.") + theme_atlas +
  theme(legend.position="right",legend.title=element_text(size=5.15*tag_scale),
        axis.line=element_blank(),axis.ticks=element_blank(),
        panel.grid.major=element_line(linewidth=.23,colour="#e9eff4"))

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("cell-dot-matrix.svg",width=6.85,height=4.35,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
