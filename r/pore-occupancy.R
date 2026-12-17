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
pal <- c("#377F86", "#AFC7D9", "#D6DBE4")
if (variant == "alt") pal <- c("#7656A2", "#B5AED0", "#D9D9E0")

# 三状态互斥且穷尽；在每个时间点相加严格为固定 512 个模拟通道，而非产出碱基比例。
hours <- seq(0,24,.5); total <- 512
states <- c("Sequencing","Available idle","Unavailable")
d <- do.call(rbind,lapply(hours,function(h){
 un <- .07+.54*(1-exp(-h/19)); act <- .73*exp(-h/20)+.08
 n <- as.vector(rmultinom(1,total,c(act,1-un-act,un)))
 data.frame(hour=h,count=n,state=factor(states,states))
}))
stopifnot(all(tapply(d$count,d$hour,sum)==total))
p <- ggplot(d,aes(hour,count,fill=state))+
 geom_area(position="stack",linewidth=.3,colour="white")+
 scale_fill_manual(values=pal)+
 scale_x_continuous(breaks=seq(0,24,4),expand=c(0,0))+
 scale_y_continuous(breaks=seq(0,total,128),expand=c(0,0))+
 labs(x="Elapsed sequencing time (h)",y="Channels",
      subtitle="All states sum to 512 simulated channels at every time point")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("pore-occupancy.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
