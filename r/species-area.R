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

# 互不嵌套的模拟区域；幂律在 log10 空间拟合，不把同一地点面积重复当独立记录。
n <- 32
d <- data.frame(area=10^runif(n,-.2,3),region=factor(rep(c("Region A","Region B"),each=n/2)))
d$richness <- pmax(1,round(10^(1.1+.29*log10(d$area)+.15*(d$region=="Region B")+rnorm(n,sd=.11))))
est <- lm(log10(richness)~log10(area)+region,data=d)
q <- expand.grid(area=10^seq(min(log10(d$area)),max(log10(d$area)),length.out=100),region=levels(d$region))
q$richness <- 10^predict(est,newdata=q)
p <- ggplot(d,aes(area,richness,colour=region))+
 geom_point(aes(shape=region),size=2.65,alpha=.78)+
 geom_line(data=q,aes(linetype=region),linewidth=.74)+
 scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,17))+
 scale_linetype_manual(values=c("solid","longdash"))+
 scale_x_log10()+scale_y_log10()+
 labs(x="Surveyed area (km², log scale)",y="Species richness (log scale)",
      subtitle=sprintf("Common fitted slope in log-log space: %.2f",coef(est)[2]))+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("species-area.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
