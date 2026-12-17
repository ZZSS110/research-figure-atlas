# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#98B8D6", "#99C4AD", "#D4AC83")
if (variant == "alt") pal <- c("#A9A1CC", "#85B6BD", "#C6B484")

# 一人一列，图中的三个圆表示该受试者的重复观测；按人员分组拆分，严禁跨区重复人。
grp <- c(rep("Training",10),rep("Validation",4),rep("Held-out test",4))
lev <- unique(grp)
unit <- data.frame(id=sprintf("P%02d",1:18),x=1:18,split=factor(grp,lev))
stopifnot(!anyDuplicated(unit$id))
d <- merge(unit,data.frame(visit=1:3),by=NULL)
bands <- do.call(rbind,lapply(split(unit,unit$split),function(z)
 data.frame(begin=min(z$x)-.42,end=max(z$x)+.42,x=mean(range(z$x)),
            split=z$split[1],label=sprintf("%s\n%d subjects",z$split[1],nrow(z)))))
p <- ggplot(d,aes(x,visit))+
 geom_rect(data=bands,aes(xmin=begin,xmax=end,ymin=.5,ymax=3.55,fill=split),
           alpha=.44,inherit.aes=FALSE)+
 geom_line(aes(group=id),linewidth=.38,colour="#8C99AA")+
 geom_point(colour="#415167",size=2.35)+
 geom_text(data=bands,aes(x,4.23,label=label),family="Arial",inherit.aes=FALSE,
           colour="#223147",size=3.6,lineheight=1.08)+
 geom_text(data=unit,aes(x,.26,label=id),family="Arial",inherit.aes=FALSE,angle=45,
           hjust=1,vjust=1,colour="#46576A",size=3.0)+
 scale_fill_manual(values=pal)+
 coord_cartesian(xlim=c(.1,18.75),ylim=c(-.18,4.55),expand=FALSE)+
 labs(x=NULL,y=NULL,subtitle="Each subject and all its visits stay together in exactly one split")+
 theme_atlas+theme(axis.line=element_blank(),axis.text=element_blank(),axis.ticks=element_blank(),
                   legend.position="none")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("split-diagram.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
