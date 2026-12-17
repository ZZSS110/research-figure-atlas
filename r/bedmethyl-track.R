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
pal <- c("#4167B1", "#687D98")
if (variant == "alt") pal <- c("#168579", "#767088")

# synthetic bedMethyl-style rows: position, callable depth, modified reads.
# q=NA（depth=0）的位点保留为无 call 刻度，不能补为 0。
pos <- seq(80,1200,length.out=30)
dep <- sample(20:180,length(pos),TRUE);dep[c(7,13,23,29)] <- 0L
p0 <- .12+.57*exp(-((pos-670)/280)^2)+runif(length(pos),0,.12)
mod <- rbinom(length(pos),dep,p0)
d <- data.frame(pos,dep,mod)
q <- subset(d,dep>0);q$p <- q$mod/q$dep
z <- qnorm(.975);cen <- (q$p+z^2/(2*q$dep))/(1+z^2/q$dep)
m <- z*sqrt(q$p*(1-q$p)/q$dep+z^2/(4*q$dep^2))/(1+z^2/q$dep)
q$lo <- cen-m;q$hi <- cen+m
p <- ggplot(q,aes(pos,p))+
 geom_linerange(aes(ymin=lo,ymax=hi),colour=pal[2],linewidth=.58)+
 geom_point(aes(size=dep),colour=pal[1],alpha=.86)+
 geom_rug(data=subset(d,dep==0),aes(x=pos),inherit.aes=FALSE,
          sides="b",length=grid::unit(.045,"npc"),colour="#963E52",linewidth=.75)+
 scale_size_area(name="Callable reads",max_size=4,breaks=c(40,90,140))+
 scale_y_continuous(limits=c(0,1),labels=scales::label_percent())+
 labs(x="Simulated relative position (nt)",y="Called modified fraction",
      subtitle="95% Wilson intervals  |  Red baseline ticks: no-call sites")+
 theme_atlas+theme(legend.title=element_text(size=9),legend.position="right")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("bedmethyl-track.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
