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
pal <- c("#98A7B7", "#4167B1", "#168579", "#AA4C66")
if (variant == "alt") pal <- c("#9BA9AA", "#7254A7", "#C27F4B", "#247A86")

# 模拟两通道变换值；阈值预先固定。百分比是全部演示事件分母，不推断真实细胞类型。
centres <- rbind(c(1.03,1.10),c(3.02,1.10),c(1.10,3.05),c(3.00,3.08))
grp <- sample(1:4,1900,TRUE,prob=c(.40,.23,.12,.25))
d <- data.frame(x=rnorm(length(grp),centres[grp,1],.37),y=rnorm(length(grp),centres[grp,2],.39))
threshold <- 2.05
d$q <- factor(1+(d$x>=threshold)+2*(d$y>=threshold),levels=1:4)
n <- tabulate(as.integer(d$q),4)
label <- data.frame(x=c(.12,2.19,.12,2.19),y=c(.28,.28,4.05,4.05),
                    text=sprintf("%.1f%%",100*n/nrow(d)))
p <- ggplot(d,aes(x,y,colour=q))+
 geom_point(size=1.14,stroke=0,alpha=.59)+
 geom_vline(xintercept=threshold,linetype=2,colour="#637389",linewidth=.6)+
 geom_hline(yintercept=threshold,linetype=2,colour="#637389",linewidth=.6)+
 geom_text(data=label,aes(x,y,label=text),inherit.aes=FALSE,family="Arial",size=3.55,
           hjust=0,colour="#253549")+
 scale_colour_manual(values=pal)+
 coord_fixed(xlim=c(-.12,4.35),ylim=c(-.12,4.35),expand=FALSE)+
 labs(x="Marker X (log10 a.u.)",y="Marker Y (log10 a.u.)",
      subtitle=sprintf("Fixed gates  |  Denominator: all %s simulated events",format(nrow(d),big.mark=",")))+
 theme_atlas+theme(legend.position="none",axis.line=element_blank(),
                  panel.border=element_rect(fill=NA,colour="#374355",linewidth=.55))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("flow-quadrant.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
