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
pal <- c("#4167B1", "#8C9BAD")
if (variant == "alt") pal <- c("#168579", "#A08CA1")

# 输入比例为模拟已知。每档 8 个独立实验重复给出 t 区间，不把读取当生物学重复。
levels <- c(0,.05,.1,.2,.4,.6,.8,1)
d <- expand.grid(truth=levels,rep=1:8)
n <- sample(120:420,nrow(d),TRUE)
p0 <- plogis(qlogis(.038+.897*d$truth)+rnorm(nrow(d),sd=.19))
d$est <- rbinom(nrow(d),n,p0)/n
q <- do.call(rbind,lapply(split(d,d$truth),function(z){
 mu <- mean(z$est);h <- qt(.975,df=nrow(z)-1)*sd(z$est)/sqrt(nrow(z))
 data.frame(truth=z$truth[1],m=mu,lo=mu-h,hi=mu+h)
}))
p <- ggplot()+
 geom_abline(slope=1,intercept=0,colour=pal[2],linewidth=.57,linetype=2)+
 geom_point(data=d,aes(truth,est),colour=pal[1],size=1.55,alpha=.30,
            position=position_jitter(width=.008,height=0,seed=42))+
 geom_errorbar(data=q,aes(truth,ymin=lo,ymax=hi),width=.022,colour=pal[1],linewidth=.7)+
 geom_point(data=q,aes(truth,m),colour=pal[1],size=2.8)+
 scale_x_continuous(breaks=seq(0,1,.25),labels=scales::label_percent())+
 scale_y_continuous(breaks=seq(0,1,.25),labels=scales::label_percent())+
 coord_fixed(xlim=c(-.036,1.036),ylim=c(-.036,1.036),expand=FALSE)+
 labs(x="Known input fraction",y="Estimated fraction",
      subtitle="Eight repeats per level  |  Mean and pointwise 95% t CI")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("titration-dose.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
