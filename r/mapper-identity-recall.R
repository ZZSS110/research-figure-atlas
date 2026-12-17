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
# recall 分母含未比对或错误比对的原始真可映射 reads。
# 纵轴只对筛选后正确比对者计算中位 identity，不能理解为全体预测准确率。
q <- do.call(rbind,lapply(split(sim,sim$mapper),function(z)do.call(rbind,lapply(seq(0,60,by=3),function(t){
 keep <- z$mapped & z$correct & z$quality>=t
 if(!any(keep))return(NULL)
 data.frame(recall=sum(keep)/nrow(z),identity=median(z$identity[keep]),mapq=t,mapper=z$mapper[1])
}))))
q <- q[order(q$mapper,q$mapq),]
p <- ggplot(q,aes(recall,identity,colour=mapper,linetype=mapper))+
 geom_path(linewidth=.85)+geom_point(data=subset(q,mapq %in% c(0,30,60)),size=2.55)+
 geom_text(data=subset(q,mapq %in% c(30,60)),aes(label=mapq),nudge_y=.0017,
           family="Arial",size=3.0,show.legend=FALSE)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 scale_x_continuous(labels=scales::label_percent(),expand=expansion(mult=c(.045,.10)))+
 scale_y_continuous(labels=scales::label_percent(accuracy=.1),expand=expansion(mult=c(.07,.14)))+
 labs(x="Recall among all truth-mappable reads",y="Median identity of retained correct maps",
      subtitle="Same simulated reads for both mappers  |  Labels are selected MAPQ cutoffs")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("mapper-identity-recall.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
