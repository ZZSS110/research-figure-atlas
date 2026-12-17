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
pal <- c("#513584", "#A897C3", "#74849A")
if (variant == "alt") pal <- c("#23776E", "#99BDB3", "#7D8E9C")

# 把模拟荧光轨迹对齐到事件零点；此例各列表示独立实验重复，不将同一轨迹的点当重复。
t <- seq(-4,10,.125)
d <- do.call(rbind,lapply(1:15,function(i){
  delay <- runif(1,.12,.70);x <- pmax(t-delay,0)
  y <- runif(1,.55,.9)*(1-exp(-3*x))*exp(-x/runif(1,1.6,2.8))
  y <- y+as.numeric(arima.sim(model=list(ar=.66),n=length(t),sd=.032))
  data.frame(t,y=y-mean(y[t<0]),run=i)
}))
q <- aggregate(y~t,d,mean)
p <- ggplot(d,aes(t,y))+
 geom_vline(xintercept=0,colour=pal[3],linetype=2,linewidth=.62)+
 geom_hline(yintercept=0,colour=pal[3],linetype=3,linewidth=.42)+
 geom_line(aes(group=run),colour=pal[2],alpha=.48,linewidth=.37)+
 geom_line(data=q,colour=pal[1],linewidth=1.0)+
 labs(x="Time relative to event (s)",y="Baseline-corrected fluorescence (a.u.)",
      subtitle="Thin lines: 15 independent traces  |  Thick line: mean")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("fluorescence-aligned.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
