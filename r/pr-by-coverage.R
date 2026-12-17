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

# 对同一批保留对象估分；每个对象只属于一个覆盖区间。
# 同分一起进正类；每层各自阳性比例是基线，样本量和 AP 写到图例。
n <- 2600
cov <- sample(7:100,n,replace=TRUE)
signal <- rnorm(n)
truth <- rbinom(n,1,plogis(-2.9+1.65*signal+.008*(cov-45)))
score <- round(plogis(-2.45+1.48*signal+rnorm(n,sd=4.7/sqrt(cov))),2)
groups <- c("7-20 reads","21-50 reads","51-100 reads")
d <- data.frame(truth,score,depth=cut(cov,c(6,20,50,100),labels=groups))
rank <- function(z){
 a <- aggregate(cbind(pos=truth,neg=1-truth)~score,z,sum)
 a <- a[order(a$score,decreasing=TRUE),]; tp <- cumsum(a$pos); fp <- cumsum(a$neg)
 out <- data.frame(recall=c(0,tp/sum(z$truth)),precision=c(1,tp/(tp+fp)),
                   depth=z$depth[1])
 out
}
parts <- split(d,d$depth)
s <- do.call(rbind,lapply(parts,rank))
prev <- data.frame(depth=factor(names(parts),groups),
                   prev=vapply(parts,function(z)mean(z$truth),0))
lab <- vapply(seq_along(parts),function(i){
 z <- rank(parts[[i]]);ap <- sum(diff(z$recall)*z$precision[-1])
 sprintf("%s\nn=%d; pos %.1f%%; AP %.2f",groups[i],nrow(parts[[i]]),100*prev$prev[i],ap)
},"")
p <- ggplot(s,aes(recall,precision,colour=depth))+
 geom_hline(data=prev,aes(yintercept=prev,colour=depth),linetype=3,linewidth=.62)+
 geom_step(direction="vh",linewidth=.80)+
 scale_colour_manual(values=pal,labels=lab)+
 scale_x_continuous(breaks=seq(0,1,.25))+scale_y_continuous(breaks=seq(0,1,.25))+
 labs(x="Recall",y="Precision",subtitle="Dotted lines: positive fraction within each coverage stratum")+
 theme_atlas+theme(legend.position="right",legend.text=element_text(size=9))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("pr-by-coverage.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
