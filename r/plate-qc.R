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
pal <- c("#E7EFF7", "#8EAAD0", "#304E84")
if (variant == "alt") pal <- c("#E6F3ED", "#85B7A7", "#235D55")

# 标准 96孔矩阵（8行×12列）。图中有模拟的边缘效应和一个局部偏高孔；不自动判废。
d <- expand.grid(column=1:12,row=factor(LETTERS[1:8],levels=rev(LETTERS[1:8])))
edge <- d$row %in% c("A","H") | d$column %in% c(1,12)
d$value <- 1-.18*edge+rnorm(nrow(d),sd=.056)
d$value[d$row=="C" & d$column==8] <- 1.28
d$control <- d$column==1 | d$column==12
p <- ggplot(d,aes(column,row,fill=value))+
 geom_tile(colour="white",linewidth=.8)+
 geom_point(data=subset(d,control),shape=21,colour="#263649",fill=NA,stroke=.61,size=2.5)+
 scale_x_continuous(breaks=1:12,expand=c(0,0),position="top")+
 scale_y_discrete(expand=c(0,0))+
 scale_fill_gradientn(colours=pal,name="Signal",
                      guide=guide_colourbar(display="rectangles",nbin=96))+
 coord_equal()+labs(x="Column",y="Well row",subtitle="Outline: fixed control well")+
 theme_atlas+theme(legend.position="right",legend.title=element_text(size=10),
                   axis.line=element_blank(),axis.ticks=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("plate-qc.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
