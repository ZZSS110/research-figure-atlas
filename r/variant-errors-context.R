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

# 同场景同 caller 分母：FP 除以已知阴性机会、FN 除以已知阳性机会；
# 二者不能堆成合计错误率。这里只模拟互斥环境和单个固定工作点。
groups <- c("Unique","Repeat","Low complexity","Homopolymer")
methods <- c("Caller A","Caller B")
d <- expand.grid(context=factor(groups,rev(groups)),caller=factor(methods,methods),
                 error=factor(c("FP / truth negatives","FN / truth positives"),
                              c("FP / truth negatives","FN / truth positives")))
j <- match(d$context,groups); k <- as.integer(d$caller)
d$n <- ifelse(as.integer(d$error)==1,c(980,810,615,520)[j],c(450,320,210,165)[j])
mu <- ifelse(as.integer(d$error)==1,c(.014,.033,.072,.102)[j],c(.043,.087,.128,.211)[j]) *
      ifelse(k==1,1,.79)
d$count <- rbinom(nrow(d),d$n,mu);d$p <- d$count/d$n
z <- qnorm(.975);m <- (d$p+z^2/(2*d$n))/(1+z^2/d$n)
h <- z*sqrt(d$p*(1-d$p)/d$n+z^2/(4*d$n^2))/(1+z^2/d$n)
d$lo <- m-h;d$hi <- m+h
dodge <- position_dodge(width=.35)
p <- ggplot(d,aes(p,context,colour=caller))+
 geom_errorbar(aes(xmin=lo,xmax=hi),orientation="y",width=.14,linewidth=.65,position=dodge)+
 geom_point(aes(shape=caller),size=2.48,position=dodge)+
 facet_wrap(~error,nrow=1)+scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,17))+
 scale_x_continuous(labels=scales::label_percent(),breaks=seq(0,.30,.1))+
 labs(x="Stratum-specific error rate",y=NULL,subtitle="Defined truth denominators  |  Pointwise 95% Wilson intervals")+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(face="bold",size=10),
                    axis.ticks.y=element_blank(),panel.spacing=grid::unit(1.25,"lines"))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("variant-errors-context.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
