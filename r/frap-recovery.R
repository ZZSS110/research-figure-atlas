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
pal <- c("#513584", "#7B8897")
if (variant == "alt") pal <- c("#23776E", "#7F899C")

# 合成归一化荧光。先对每个独立重复以其 pre-bleach 平均为 1，再作组汇总。
# 连续线不跨漂白瞬时跳点；阴影表示逐时刻 t CI，而非单细胞范围或拟合精度。
n <- 9;t <- seq(-8,72,by=2)
d <- do.call(rbind,lapply(1:n,function(i){
 base <- runif(1,.85,1.2); m <- rnorm(1,.78,.034); k <- runif(1,.028,.061)
 z <- base*ifelse(t<0,1,.26+(m-.26)*(1-exp(-k*t)))+rnorm(length(t),sd=.022)
 data.frame(t,signal=z/mean(z[t<0]),rep=i,phase=ifelse(t<0,"Pre","Recovery"))
}))
q <- do.call(rbind,lapply(split(d,d$t),function(z){
 u <- mean(z$signal);h <- qt(.975,nrow(z)-1)*sd(z$signal)/sqrt(nrow(z))
 data.frame(t=z$t[1],u,lo=u-h,hi=u+h,phase=z$phase[1])
}))
p <- ggplot(q,aes(t,u,group=phase))+
 geom_hline(yintercept=1,colour=pal[2],linetype=3,linewidth=.43)+
 geom_vline(xintercept=0,colour=pal[2],linetype=2,linewidth=.55)+
 geom_ribbon(aes(ymin=lo,ymax=hi),fill=pal[1],alpha=.16)+
 geom_line(colour=pal[1],linewidth=.91)+geom_point(colour=pal[1],size=1.43)+
 labs(x="Time relative to bleach (s)",y="Normalized fluorescence",
      subtitle="Bleach at 0 s  |  Mean and pointwise 95% t CI across nine replicates")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("frap-recovery.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
