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
pal <- c("#EDF2F8", "#8CA8C8", "#304E80")
if (variant == "alt") pal <- c("#ECF4EF", "#8BBBAF", "#245C57")

# 按唯一 score 阈值成批累计；同分不能按输入行排序拆开。
ap <- function(y,s){
 ag <- aggregate(cbind(pos=y,neg=1L-y)~s,data.frame(y,s),sum)
 ag <- ag[order(ag$s,decreasing=TRUE),]
 tp <- cumsum(ag$pos);fp <- cumsum(ag$neg)
 sum(diff(c(0,tp/sum(y)))*tp/(tp+fp))
}
auc <- function(y,s){
 r <- rank(s,ties.method="average"); n1 <- sum(y);n0 <- length(y)-n1
 (sum(r[y==1])-n1*(n1+1)/2)/(n1*n0)
}
# 所有模型同一组合成真值；AP/AUROC/Brier 从共同 scores 算；延迟 RAM 为模拟资源记录。
# 数字是原单位，每列内独立归一化颜色，深色均表示较优；不能相加做综合分。
n <- 1450;x <- rnorm(n);w <- rnorm(n)
y <- rbinom(n,1,plogis(-2.1+1.28*x+.82*w))
tools <- paste("Tool",LETTERS[1:4]); metrics <- c("AP","AUROC","Brier","Latency (ms)","Peak RAM (GB)")
d <- do.call(rbind,lapply(1:4,function(i){
 s <- plogis(-c(1.93,1.8,2.38,2.05)[i]+1.17*x+c(.46,.83,.63,.91)[i]*w+
             rnorm(n,sd=c(.62,.49,.78,.32)[i]))
 lat <- rlnorm(25,log(c(27,38,19,60)[i]),.14)
 ram <- runif(25,c(1.0,1.3,.7,2.6)[i],c(1.4,1.9,1.1,3.4)[i])
 data.frame(tool=factor(tools[i],rev(tools)),metric=factor(metrics,metrics),
            value=c(ap(y,s),auc(y,s),mean((y-s)^2),median(lat),max(ram)))
}))
d$benefit <- ave(d$value,d$metric,FUN=function(v)if(diff(range(v))>0)(v-min(v))/diff(range(v)) else rep(.5,length(v)))
lower <- as.integer(d$metric)>=3;d$benefit[lower] <- 1-d$benefit[lower]
d$label <- ifelse(d$metric=="Latency (ms)",sprintf("%.0f",d$value),
                   ifelse(d$metric=="Peak RAM (GB)",sprintf("%.1f",d$value),sprintf("%.3f",d$value)))
p <- ggplot(d,aes(metric,tool,fill=benefit))+
 geom_tile(colour="white",linewidth=1.0)+
 geom_text(aes(label=label,colour=benefit>.60),family="Arial",size=3.9)+
 scale_colour_manual(values=c("FALSE"="#203049","TRUE"="white"),guide="none")+
 scale_fill_gradientn(colours=pal,limits=c(0,1),guide="none")+
 scale_x_discrete(expand=c(0,0))+scale_y_discrete(expand=c(0,0))+
 labs(x=NULL,y=NULL,subtitle="Original metric units  |  Darker means better within a column")+
 theme_atlas+theme(axis.line=element_blank(),axis.ticks=element_blank(),
                  axis.text.x=element_text(size=9.1,margin=margin(t=6)))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("benchmark-metric-tile.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
