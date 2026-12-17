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

# 一条线一个人。画实际模拟访问点之间的轨迹，不补失访/停药后观测。
n <- 15; groups <- c("Arm A","Arm B")
d <- do.call(rbind,lapply(seq_len(n),function(i){
 g <- 1+(i%%2);t <- seq(0,sample(16:32,1),by=4)
 trend <- rnorm(1,c(-1.25,-.40)[g],1.22)
 y <- pmax(-100,trend*t+rnorm(length(t),sd=5.5)*sqrt(t/32))
 data.frame(id=i,week=t,response=y,group=factor(groups[g],groups))
}))
p <- ggplot(d,aes(week,response,group=id,colour=group))+
 geom_hline(yintercept=0,colour="#728197",linetype=2,linewidth=.55)+
 geom_line(alpha=.71,linewidth=.65)+geom_point(alpha=.76,size=1.47,stroke=0)+
 scale_colour_manual(values=pal)+scale_y_continuous(labels=function(x)paste0(x,"%"))+
 labs(x="Time (weeks)",y="Change from baseline",
      subtitle="One trajectory per simulated participant; no imputation after last visit")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("response-spider.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
