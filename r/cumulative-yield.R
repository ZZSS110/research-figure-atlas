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
pal <- c("#4167B1", "#168579")
if (variant == "alt") pal <- c("#67489B", "#C8793B")

# 每个时间区间的增量再累计。不要累加已经是累计值的表，也不要强推零时间前的趋势。
minutes <- seq(0,24*60,by=10)
runs <- c("Run A","Run B")
d <- do.call(rbind,lapply(1:2,function(i){
 delta <- ifelse(minutes==0,0,c(13,10)[i]*1e6*exp(-minutes/c(2150,1480)[i]) *
                  (1-exp(-minutes/130))*rlnorm(length(minutes),0,.08))
 data.frame(hour=minutes/60,Gb=cumsum(delta)/1e9,run=factor(runs[i],runs))
}))
stopifnot(all(vapply(split(d$Gb,d$run),function(v)all(diff(v)>=0),logical(1))))
p <- ggplot(d,aes(hour,Gb,colour=run,linetype=run))+
 geom_line(linewidth=.95)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 scale_x_continuous(breaks=seq(0,24,4))+
 labs(x="Elapsed sequencing time (h)",y="Cumulative bases (Gb)",
      subtitle="Each curve sums nonnegative 10-minute increments")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("cumulative-yield.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
