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

# 阈值扫描报告绝对计数；每种类型与每个 caller 共用同一批有真值的合成位点。
n <- 3000; types <- c("SNV","Indel"); callers <- c("Caller A","Caller B")
d <- do.call(rbind,lapply(1:2,function(k){
 truth <- rbinom(n,1,.30)
 x <- rnorm(n); ca <- rnorm(n); cb <- rnorm(n)
 score <- cbind(plogis(-1.65+c(2.45,1.7)[k]*truth+x+.28*ca),
                plogis(-1.57+c(1.9,1.42)[k]*truth+x+.48*cb))
 do.call(rbind,lapply(1:2,function(i){
   th <- sort(unique(c(seq(.13,.99,.011),.50,.70,.90)),decreasing=TRUE)
   do.call(rbind,lapply(th,function(t){
     pos <- score[,i]>=t
     data.frame(tp=sum(pos & truth==1),fp=sum(pos & truth==0),threshold=t,
          type=factor(types[k],types),caller=factor(callers[i],callers))
   }))
 }))
}))
p <- ggplot(d,aes(fp,tp,colour=caller,linetype=caller))+
 geom_path(linewidth=.81)+
 geom_point(data=subset(d,threshold %in% c(.50,.70,.90)),size=2.05,show.legend=FALSE)+
 facet_wrap(~type,nrow=1)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 scale_x_continuous(labels=scales::label_comma())+
 labs(x="False-positive calls",y="True-positive calls",
      subtitle="Shared truth set within each variant class  |  Points mark cutoffs .90, .70, .50")+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(face="bold",size=10))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("caller-tp-fp.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
