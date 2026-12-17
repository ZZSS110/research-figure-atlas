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
pal <- c("#4167B1", "#CF705E")
if (variant == "alt") pal <- c("#168579", "#9E5B9E")

# 同一批 2,000 个模拟的可映射读段。用生成的 locus 标签判对错，而非身份高即判对。
n <- 2000
difficulty <- rbeta(n,2,2.8)
names <- c("Mapper A","Mapper B")
sim <- do.call(rbind,lapply(1:2,function(i){
 mapped <- runif(n)<plogis(3.5-c(4.4,3.8)[i]*difficulty)
 correct <- mapped & runif(n)<plogis(3.0-c(4.1,4.6)[i]*difficulty)
 quality <- pmax(0,pmin(60,round(49-34*difficulty+12*correct+rnorm(n,sd=8.8)-5*(i-1))))
 coverage <- pmin(1,pmax(.28,1-c(.26,.55)[i]*difficulty+rnorm(n,sd=.085)))
 identity <- pmin(1,pmax(.60,.985-.071*difficulty-.062*!correct+.017*(i-1)+rnorm(n,sd=.021)))
 data.frame(read=seq_len(n),mapped,correct,quality,coverage,identity,mapper=factor(names[i],names))
}))
# 每个已报告比对点的横轴为 aligned/query；纵轴为比对内一致性。
# 未比对读段从这张散点中省略，但在关联的 identity-recall 图仍计入 recall 分母。
d <- subset(sim,mapped);d$status <- factor(ifelse(d$correct,"Correct locus","Wrong locus"),
                                           levels=c("Correct locus","Wrong locus"))
# 同一个图中保留全部已报告比对，不按身份阈值筛过再展示。
p <- ggplot(d,aes(coverage,identity,colour=status,shape=status))+
 geom_point(size=1.25,alpha=.53,stroke=.22)+
 facet_wrap(~mapper,nrow=1)+
 scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,1))+
 scale_x_continuous(labels=scales::label_percent(),limits=c(.27,1.01))+
 scale_y_continuous(labels=scales::label_percent(),limits=c(.67,1.01))+
 labs(x="Fraction of query aligned",y="Identity within alignment",
      subtitle="Reported maps only; both panels use the same scales")+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(face="bold",size=10))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("alignment-identity-coverage.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
