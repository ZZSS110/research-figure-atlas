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
pal <- c("#4167B1", "#92A3B5")
if (variant == "alt") pal <- c("#168579", "#9D9AA8")

# 每行同一位点在相同单位下的两次测量。每个 motif 只统计双侧均可用的交集。
group <- paste("Motif",LETTERS[1:3]); n <- 104
d <- do.call(rbind,lapply(1:3,function(i){
 a <- rbeta(n,2.1,2.4); b <- pmin(1,pmax(0,a + rnorm(n,sd=c(.10,.18,.23)[i])))
 a[sample.int(n,i+2)] <- NA
 b[sample.int(n,i+1)] <- NA
 data.frame(a,b,motif=factor(group[i],group))
}))
d <- subset(d,is.finite(a)&is.finite(b))
label <- do.call(rbind,lapply(split(d,d$motif),function(z)
 data.frame(motif=z$motif[1],label=sprintf("PCC = %.2f\nn = %d",cor(z$a,z$b),nrow(z)))))
p <- ggplot(d,aes(a,b))+
 geom_abline(intercept=0,slope=1,colour=pal[2],linetype=2,linewidth=.55)+
 geom_point(size=1.45,colour=pal[1],alpha=.70,stroke=0)+
 geom_text(data=label,aes(x=.055,y=.95,label=label),inherit.aes=FALSE,
           family="Arial",hjust=0,vjust=1,size=3.15,colour="#161A20")+
 facet_wrap(~motif,nrow=1)+
 scale_x_continuous(breaks=c(0,.5,1),labels=c("0",".5","1"))+scale_y_continuous(breaks=c(0,.5,1))+
 coord_fixed(xlim=c(-.03,1.03),ylim=c(-.03,1.03),expand=FALSE)+
 labs(x="Replicate A fraction",y="Replicate B fraction",
      subtitle="Counted only at sites callable in both replicates")+
 theme_atlas+theme(panel.border=element_rect(colour="#3F4654",fill=NA,linewidth=.53),
 strip.background=element_blank(),axis.line=element_blank(),panel.spacing=grid::unit(1.05,"lines"))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("motif-pcc-facets.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
