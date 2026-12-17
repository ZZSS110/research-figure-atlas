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
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 每行一人，段长为观察时间，不把线段/箭头当生存估计。事件必须发生在观察时间内。
n <- 12
d <- data.frame(id=factor(sprintf("P%02d",1:n)),time=sort(sample(8:33,n)),
 group=factor(rep(c("Arm A","Arm B"),6)),ongoing=c(FALSE,TRUE,FALSE,FALSE,TRUE,FALSE,TRUE,FALSE,TRUE,TRUE,FALSE,TRUE))
d$event <- ifelse(seq_len(n)%%3!=0,round(d$time*runif(n,.28,.82),1),NA_real_)
p <- ggplot(d,aes(y=id,colour=group))+
 geom_segment(aes(x=0,xend=time,yend=id),linewidth=1.35,lineend="round")+
 geom_point(data=subset(d,is.finite(event)),aes(x=event),shape=21,fill="white",size=2.6,stroke=.65)+
 geom_segment(data=subset(d,ongoing),aes(x=time-.70,xend=time+.62,yend=id),linewidth=.82,
              arrow=grid::arrow(length=grid::unit(.098,"in"),type="closed"))+
 scale_colour_manual(values=pal)+
 scale_x_continuous(breaks=seq(0,35,5),expand=expansion(add=c(.5,1.1)))+
 labs(x="Follow-up time (months)",y="Participant",
      subtitle="Open circle: observed event  |  Arrow: follow-up ongoing")+
 theme_atlas+theme(axis.text.y=element_text(size=8.8))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("clinical-swimmer.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
