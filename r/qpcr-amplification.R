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
pal <- c("#4167B1", "#168579", "#A05F71")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#788786")

# 虚构荧光值和循环编号；仅用于教如何读图，不提供样品、试剂、循环条件或诊断。
# Cq 是信号首次穿过固定阈值的相邻两循环间线性插值；无穿越保留 NA。
cycle <- 1:40
groups <- c("Template A","Template B","No-template control")
d <- do.call(rbind,lapply(1:3,function(i){
 y <- if(i<3) .07+.94*plogis(.67*(cycle-c(22,29)[i])) else .069+cycle*.00035
 data.frame(cycle,signal=y+.006*sin(cycle+i),sample=factor(groups[i],groups))
}))
th <- .25
cross <- function(z){
 k <- which(z$signal[-nrow(z)]<th & z$signal[-1]>=th)[1]
 if(is.na(k))return(NA_real_)
 z$cycle[k]+(th-z$signal[k])/(z$signal[k+1]-z$signal[k])
}
cq <- vapply(split(d,d$sample),cross,0)
lab <- ifelse(is.na(cq),paste(groups,"(no Cq)"),sprintf("%s (Cq %.1f)",groups,cq))
at <- data.frame(x=unname(cq[is.finite(cq)]))
p <- ggplot(d,aes(cycle,signal,colour=sample,linetype=sample))+
 geom_hline(yintercept=th,colour="#738197",linetype=3,linewidth=.60)+
 geom_line(linewidth=.86)+geom_point(data=at,aes(x,th),inherit.aes=FALSE,size=2.4,shape=21,fill="white")+
 scale_colour_manual(values=pal,labels=lab)+
 scale_linetype_manual(values=c("solid","longdash","dotted"),labels=lab)+
 labs(x="Cycle",y="Fluorescence (a.u.)",subtitle="Dotted horizontal line: illustrative threshold")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("qpcr-amplification.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
