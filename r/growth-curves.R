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
pal <- c("#435FA8", "#B94962")
if (variant == "alt") pal <- c("#238578", "#8A579E")

# 每条细线为一个独立模拟重复；粗线为各时间点的组平均。不要按时间点算独立样本数。
groups <- c("Condition A","Condition B")
d <- do.call(rbind,lapply(seq_along(groups),function(k)do.call(rbind,lapply(1:6,function(i){
  hours <- seq(0,16,.5)
  cap <- runif(1,.63,.96)*c(1,.69)[k]; midpoint <- rnorm(1,c(5.7,7.2)[k],.46)
  od <- .035+cap*plogis(runif(1,.78,1.02)*(hours-midpoint))+rnorm(length(hours),sd=.012)
  data.frame(hours,od,condition=factor(groups[k],groups),id=paste(k,i,sep="-"))
}))))
q <- aggregate(od~hours+condition,d,mean)
p <- ggplot(d,aes(hours,od,colour=condition))+
 geom_line(aes(group=id),linewidth=.40,alpha=.26,show.legend=FALSE)+
 geom_line(data=q,aes(linetype=condition),linewidth=.98)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 labs(x="Time (h)",y="Optical density (a.u.)",
      subtitle="Thin traces: six independent replicates per group  |  Thick lines: means")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("growth-curves.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
