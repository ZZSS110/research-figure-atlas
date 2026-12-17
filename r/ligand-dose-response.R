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
pal <- c("#4167B1", "#9DB5CF")
if (variant == "alt") pal <- c("#168579", "#92BEB6")

# 合成实验，所有剂量严格为正，横坐标对数。EC50 为所拟合曲线的半最大响应点。
# 每个点为模拟测量。此例不确定性没有画作置信区间。
dose <- 10^seq(-2,2,length.out=12)
d <- data.frame(dose=rep(dose,each=7))
d$signal <- .12+.78/(1+(1.25/d$dose)^1.42)+rnorm(nrow(d),sd=.040)
fit <- nls(signal~bottom+span/(1+(ec50/dose)^hill),data=d,
           start=list(bottom=.1,span=.8,ec50=1,hill=1.2),
           algorithm="port",lower=c(-.2,.05,.002,.15),upper=c(.5,2,200,5))
x <- data.frame(dose=exp(seq(log(min(dose)),log(max(dose)),length.out=201)))
x$y <- predict(fit,newdata=x)
m <- coef(fit);half <- unname(m["bottom"]+m["span"]/2)
p <- ggplot(d,aes(dose,signal))+
 geom_point(colour=pal[2],size=1.65,alpha=.80,stroke=0)+
 annotate("segment",x=m["ec50"],xend=m["ec50"],y=.07,yend=half,colour="#77889F",linetype=2)+
 geom_line(data=x,aes(dose,y),colour=pal[1],linewidth=.95)+
 scale_x_log10(breaks=c(.01,.1,1,10,100))+
 labs(x="Ligand concentration (µM, log scale)",y="Normalized response",
      subtitle=sprintf("Synthetic Hill fit  |  EC50 = %.2f µM",m["ec50"]))+
 theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ligand-dose-response.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
