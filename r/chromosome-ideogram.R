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
pal <- c("#D6E0EB", "#8FA7C2", "#456386", "#BA475D")
if (variant == "alt") pal <- c("#D6E8DF", "#8BB3A5", "#3D7466", "#934A87")

# 用虚构染色体带和位置教学，不代表参考基因组，长度及着丝粒也是模拟。
len <- c(140,113,98); cent <- c(51,55,35)
band <- do.call(rbind,lapply(1:3,function(i){
 h <- sort(unique(c(seq(0,len[i],by=11),len[i],cent[i]-3,cent[i]+3)))
 d <- data.frame(start=head(h,-1),end=tail(h,-1),chr=4-i)
 d$shade <- ifelse(d$start>=cent[i]-3 & d$end<=cent[i]+3,3,seq_len(nrow(d))%%2+1)
 d
}))
locus <- data.frame(x=c(28,109,74,19,80),y=c(3,3,2,1,1),name=paste0("L",1:5))
p <- ggplot(band)+
 geom_rect(aes(xmin=start,xmax=end,ymin=chr-.12,ymax=chr+.12,fill=factor(shade)),
           colour="white",linewidth=.38)+
 geom_segment(data=locus,aes(x=x,xend=x,y=y+.12,yend=y+.29),colour=pal[4],linewidth=.65)+
 geom_point(data=locus,aes(x,y+.29),colour=pal[4],size=2.35)+
 geom_text(data=locus,aes(x,y+.45,label=name),family="Arial",size=3.25,colour="#27384D")+
 scale_fill_manual(values=pal[1:3])+
 scale_y_continuous(breaks=1:3,labels=c("Block C","Block B","Block A"))+
 labs(x="Simulated coordinate (Mb)",y=NULL,subtitle="Schematic bands and loci; no reference genome")+
 theme_atlas+theme(legend.position="none",axis.ticks.y=element_blank(),axis.line.y=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("chromosome-ideogram.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
