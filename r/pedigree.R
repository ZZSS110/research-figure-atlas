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
pal <- c("#3866a1","#ffffff")
if (variant == "alt") pal <- c("#8e477d","#ffffff")

d <- data.frame(id=c("I-1","I-2","II-1","II-2","II-3","II-4","III-1","III-2","III-3"),
                x=c(3,5.04,1.33,3.75,6.18,8.22,5.75,7.2,8.64),
                y=c(3,3,2,2,2,2,1,1,1),
                sex=c("Male","Female","Male","Female","Male","Female","Female","Male","Female"),
                state=c("Unaffected","Unaffected","Unaffected","Affected","Unaffected","Unaffected",
                        "Affected","Unaffected","Unaffected"))
hyp <- function(a,b,y) data.frame(x=a,y=y,xe=b,ye=y)
ver <- function(x,a,b) data.frame(x=x,y=a,xe=x,ye=b)
g <- rbind(hyp(3,5.04,3),ver(4.02,3,2.48),hyp(1.33,6.18,2.48),
           do.call(rbind,lapply(c(1.33,3.75,6.18),function(x)ver(x,2.48,2))),
           hyp(6.18,8.22,2),ver(7.2,2,1.48),hyp(5.75,8.64,1.48),
           do.call(rbind,lapply(c(5.75,7.2,8.64),function(x)ver(x,1.48,1))))
p <- ggplot() +
  geom_segment(data=g,aes(x,y,xend=xe,yend=ye),colour="#677686",linewidth=.55) +
  geom_point(data=d,aes(x,y,shape=sex,fill=state),colour="#2e3d4f",size=5.0,stroke=.68) +
  geom_text(data=d,aes(x,y-.19,label=id),family="Arial",size=5.25*tag_scale/ggplot2::.pt,
            colour="#263950") +
  scale_shape_manual(values=c(Male=22,Female=21),name="Recorded sex") +
  scale_fill_manual(values=setNames(pal,c("Affected","Unaffected")),name="Phenotype") +
  guides(shape=guide_legend(override.aes=list(fill="white")),
         fill=guide_legend(override.aes=list(shape=21,colour="#2e3d4f"))) +
  coord_cartesian(xlim=c(.8,9.05),ylim=c(.63,3.28),expand=FALSE) +
  labs(x=NULL,y=NULL,caption="Fictional family. The graphic does not infer an inheritance model.") +
  theme_atlas + theme(legend.title=element_text(size=5.1*tag_scale),
        axis.text=element_blank(),axis.ticks=element_blank(),axis.line=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("pedigree.svg",width=6.35,height=4.55,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
