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

# 每个基因按转录方向统一为 5' 到 3'，并除以各基因的平均覆盖；两组共用同一标准。
# 先标准化每基因位置，再汇总；这不是每碱基真实绝对表达量。
b <- seq(0,100,length.out=51); n <- 82
genes <- data.frame(id=1:n,strand=sample(c("+","-"),n,TRUE))
grp <- c("Library A","Library B")
d <- do.call(rbind,lapply(1:2,function(j){
 do.call(rbind,lapply(1:n,function(i){
  x <- if(genes$strand[i]=="+") b else rev(b)
  v <- rpois(length(x),runif(1,23,69)*(1+c(.12,.62)[j]*(x/100)^2))
  data.frame(position=x,relative=v/mean(v),library=factor(grp[j],grp),gene=i)
 }))
}))
q <- aggregate(relative~position+library,d,mean)
p <- ggplot(q,aes(position,relative,colour=library,linetype=library))+
 geom_hline(yintercept=1,colour="#93A0AE",linetype=3)+geom_line(linewidth=.87)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 scale_x_continuous(breaks=seq(0,100,25),labels=c("5'","25%","50%","75%","3'"))+
 labs(x="Position along transcript",y="Gene-normalized coverage",
      subtitle="Mean across genes at 51 shared normalized positions")+
 theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("gene-body-profile.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
