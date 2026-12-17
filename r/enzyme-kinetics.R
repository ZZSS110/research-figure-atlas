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
pal <- c("#4167B1", "#9CB5D8", "#D95342")
if (variant == "alt") pal <- c("#168579", "#A3CABB", "#8944A6")

# 任意无身份酶的模拟数据，用真实非线性最小二乘拟合 Michaelis-Menten 初始速率。
# Vmax、Km 单位见坐标；不是配体剂量响应、没有把半最大响应称作结合常数。
s <- c(.18,.37,.65,1,1.8,3,5,8,12,17,22)
d <- data.frame(s=rep(s,each=6))
d$v <- 4.7*d$s/(2.7+d$s)+rnorm(nrow(d),sd=.115+.005*d$s)
fit <- nls(v~vmax*s/(km+s),data=d,start=list(vmax=4,km=2),
           algorithm="port",lower=c(.01,.01))
q <- data.frame(s=seq(0,max(s),length.out=210));q$v <- predict(fit,newdata=q)
cf <- coef(fit);vm <- unname(cf["vmax"]);km <- unname(cf["km"])
p <- ggplot(d,aes(s,v))+
 geom_hline(yintercept=vm,colour="#8492A5",linetype=2,linewidth=.55)+
 annotate("segment",x=km,xend=km,y=0,yend=vm/2,colour=pal[3],linetype=3,linewidth=.68)+
 geom_point(colour=pal[2],size=1.82,alpha=.87,stroke=0)+
 geom_line(data=q,colour=pal[1],linewidth=.94)+
 labs(x="Substrate concentration (a.u.)",y="Initial rate (a.u. per min)",
      subtitle=sprintf("Michaelis-Menten fit  |  Km %.2f; Vmax %.2f",km,vm))+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("enzyme-kinetics.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
