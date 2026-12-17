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
pal <- c("#4167B1", "#D95342", "#617389")
if (variant == "alt") pal <- c("#168579", "#8944A6", "#718080")

# 同一保留样本的二元标签和预测。净收益 TP/N - FP/N*t/(1-t)。
# 示例范围不含 0/1；没有临床治疗建议。Treat all/none 分别在每个阈值评估。
n <- 1550
x <- rnorm(n); w <- rnorm(n)
truth <- rbinom(n,1,plogis(-1.85+1.26*x+.95*w))
pa <- plogis(-1.65+1.23*x+.88*w)
pb <- plogis(-1.36+1.17*x)
pgrid <- seq(.05,.50,.005)
groups <- c("Model A","Model B","Treat all","Treat none")
make <- function(scores,g) {
 data.frame(t=pgrid,nb=vapply(pgrid,function(t){
  a <- scores>=t
  mean(a&truth==1)-mean(a&truth==0)*t/(1-t)
 },0),group=factor(g,groups))
}
d <- rbind(make(pa,groups[1]),make(pb,groups[2]),make(rep(1,n),groups[3]),make(rep(0,n),groups[4]))
p <- ggplot(d,aes(t,nb,colour=group,linetype=group))+
 geom_line(linewidth=.8)+
 scale_colour_manual(values=c(pal,"#424C59"))+
 scale_linetype_manual(values=c("solid","longdash","dotted","dotdash"))+
 scale_x_continuous(labels=scales::label_percent())+
 labs(x="Action threshold probability",y="Net benefit per participant",
      subtitle="Held-out simulated outcomes; net benefit uses the same denominator")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("decision-curve.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
