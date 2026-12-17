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
pal <- c("#4167B1", "#D95342", "#596C84")
if (variant == "alt") pal <- c("#168579", "#8944A6", "#5A6F69")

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
# 每 motif 同一组 retain 仅保留两模型都有分值的对象；未调用与阴性分开。
# 每组 AP 按各组阳性 prevalence 解读。无同一标签条件，不跨组直接解释 AP 的差别。
names <- c("Motif A","Motif B","Motif C","Motif D")
q <- do.call(rbind,lapply(1:4,function(i){
 n <- 730;x <- rnorm(n);w <- rnorm(n)
 y <- rbinom(n,1,plogis(-c(1.65,2.25,2.60,2.96)[i]+1.23*x+.72*w))
 a <- round(plogis(-1.95+x+c(.48,.61,.17,.44)[i]*w+rnorm(n,sd=.72)),2)
 b <- round(plogis(-1.95+x+c(.82,.49,.72,.56)[i]*w+rnorm(n,sd=.56)),2)
 a[runif(n)<.10] <- NA;b[runif(n)<.13] <- NA
 ok <- is.finite(a)&is.finite(b)
 data.frame(group=sprintf("%s\n(n = %d)",names[i],sum(ok)),
            A=ap(y[ok],a[ok]),B=ap(y[ok],b[ok]),prev=mean(y[ok]))
}))
q$group <- factor(q$group,rev(q$group))
methods <- c("Model A","Model B","Positive baseline")
d <- data.frame(group=rep(q$group,3),value=c(q$A,q$B,q$prev),
                method=factor(rep(methods,each=nrow(q)),methods))
p <- ggplot(d,aes(value,group,colour=method,shape=method))+
 geom_segment(data=q,aes(x=A,xend=B,y=group,yend=group),inherit.aes=FALSE,
              colour="#9BA9B9",linewidth=.65)+
 geom_point(size=2.95,stroke=.65)+
 scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,17,4))+
 scale_x_continuous(labels=scales::label_number(accuracy=.1),expand=expansion(add=.025))+
 labs(x="Average precision or positive fraction",y=NULL,
      subtitle="Same callable objects for both models within each motif")+theme_atlas+
 theme(axis.line.y=element_blank(),axis.ticks.y=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("motif-ap-benchmark.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
