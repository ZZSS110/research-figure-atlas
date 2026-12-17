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
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#2F86B3")

# 合成独立基因的已知方差二组 z 检验；不是 RNA-seq 原计数模型。
# 每轮对全部基因做 BH，power 分母为每个非零效应层的全部模拟基因。
n_grid <- c(3,5,8,12,18,26,36);n_iter <- 55; n_gene <- 1800
group <- c("Small effect","Medium effect","Large effect")
tier <- rep(c("Null",group),c(1440,120,120,120))
magnitude <- setNames(c(0,.48,.76,1.16),c("Null",group))
effect <- sample(c(-1,1),n_gene,TRUE)*magnitude[tier]
q <- do.call(rbind,lapply(n_grid,function(n){
 stats <- replicate(n_iter,{
   est <- rnorm(n_gene,effect,sqrt(2/n))
   p <- 2*pnorm(-abs(est/sqrt(2/n)))
   hit <- p.adjust(p,method="BH")<.05
   vapply(group,function(g)mean(hit[tier==g]),0)
 })
 data.frame(n,power=rowMeans(stats),effect=factor(group,group))
}))
p <- ggplot(q,aes(n,power,colour=effect,linetype=effect))+
 geom_line(linewidth=.88)+geom_point(aes(shape=effect),size=2.55)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash","dotted"))+
 scale_shape_manual(values=c(16,17,15))+
 scale_x_continuous(breaks=n_grid)+
 scale_y_continuous(labels=scales::label_percent(),limits=c(0,1))+
 labs(x="Independent samples per group",y="Mean detection power",
      subtitle="55 independent simulations per size  |  BH-adjusted P < 0.05")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("de-power-size.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
