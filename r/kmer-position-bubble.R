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
pal <- c("#DCE7F6", "#84A9CB", "#2A5184")
if (variant == "alt") pal <- c("#E1F0EB", "#84BBAC", "#235E53")

# 同一 k-mer × 相对位置，count 是可用观测数，rate 是其中带合成标签的比例。
# 不将 count=0 的单元当 rate=0；面积编码数目，填色编码不同量。
d <- expand.grid(pos=-4:4,kmer=factor(c("AAA","ACT","ATG","CAG","GTC","TGC")))
d$count <- sample(8:155,nrow(d),replace=TRUE);d$count[c(9,21)] <- 0L
p0 <- plogis(-1.85+.85*(d$kmer=="CAG")+.72*exp(-d$pos^2/7)+rnorm(nrow(d),sd=.47))
d$positive <- rbinom(nrow(d),d$count,p0)
d <- subset(d,count>0);d$rate <- d$positive/d$count
p <- ggplot(d,aes(pos,kmer))+
 geom_point(aes(size=count,fill=rate),shape=21,colour="#61768E",stroke=.28)+
 scale_size_area(name="Count",max_size=8,breaks=c(30,80,140))+
 scale_fill_gradientn(colours=pal,limits=c(0,1),labels=scales::label_percent(),
                       name="Rate",guide=guide_colourbar(display="rectangles",nbin=96))+
 scale_x_continuous(breaks=-4:4)+
 guides(size=guide_legend(override.aes=list(fill="#7890A7")))+
 labs(x="Relative position",y="3-mer",subtitle="Area = usable count; color = fraction positive; blanks = no usable observations")+
 theme_atlas+theme(legend.position="right",legend.title=element_text(size=9.4),
 panel.grid.major=element_line(colour="#EBEFF4",linewidth=.37))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("kmer-position-bubble.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
