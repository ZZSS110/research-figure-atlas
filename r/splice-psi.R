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

# 这里每个模拟读取可独立分配为包含或跳读。真实 PSI 可能需有效长度校正。
group <- rep(c("Control","Treatment"),each=5); n <- sample(65:200,10)
k <- rbinom(10,n,c(rep(.70,5),rep(.39,5)))
d <- data.frame(sample=factor(paste0(rep(c("A","B"),each=5),rep(1:5,2))),
                group,inc=k,denom=n)
d$p <- d$inc/d$denom
z <- qnorm(.975); cen <- (d$p+z^2/(2*n))/(1+z^2/n)
margin <- z*sqrt(d$p*(1-d$p)/n+z^2/(4*n^2))/(1+z^2/n)
d$lo <- cen-margin; d$hi <- cen+margin
p <- ggplot(d,aes(sample,p,colour=group))+
 geom_errorbar(aes(ymin=lo,ymax=hi),width=.15,linewidth=.6)+
 geom_point(aes(shape=group),size=2.65)+
 geom_text(aes(y=lo-.05,label=sprintf("n=%d",denom)),family="Arial",size=3,
           show.legend=FALSE,colour="#48566C")+
 scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,17))+
 scale_y_continuous(limits=c(0,1),labels=scales::label_percent())+
 labs(x="Sample",y="Exon inclusion (PSI)",
      subtitle="Inclusion / informative reads; bars show 95% Wilson intervals")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("splice-psi.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
