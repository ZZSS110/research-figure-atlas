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
pal <- c("#4167B1", "#9CB6D5")
if (variant == "alt") pal <- c("#168579", "#8FBDB3")

# 按测序/read 自身位置汇总 Q。阴影是 Q1–Q3 的观测离散度，不是均值或中位数的 CI。
nr <- 170
lengths <- sample(280:1030,nr,replace=TRUE); ri <- rnorm(nr,sd=1.1)
x <- seq(1,1001,by=10)
d <- do.call(rbind,lapply(x,function(pos){
 ids <- which(lengths>=pos)
 if(length(ids)<10)return(NULL)
 v <- 19.4-2.5*(pos/1000)^1.8+ri[ids]+rnorm(length(ids),sd=1.8)
 data.frame(pos,median=median(v),lo=unname(quantile(v,.25)),
            hi=unname(quantile(v,.75)),n=length(ids))
}))
p <- ggplot(d,aes(pos,median))+
 geom_ribbon(aes(ymin=lo,ymax=hi),fill=pal[2],alpha=.57)+
 geom_line(colour=pal[1],linewidth=.88)+
 labs(x="Position within read (nt)",y="Base quality (Q)",
      subtitle="Median and interquartile range; positions with n < 10 omitted")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("perbase-quality.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
