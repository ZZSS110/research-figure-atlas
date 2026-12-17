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
pal <- c("#88B6D6", "#E7AD72", "#80BBA9", "#C0A6D4")
if (variant == "alt") pal <- c("#8BB8AE", "#D7A2BB", "#E5C381", "#9DAED5")

# 这是同一组 1,200 个模拟分析对象各选择一个互斥类别后的计数。
# 每项比例都使用同一个所有类别的分母。这张图与本图库饼、环、条共用数据和颜色映射。
groups <- c("Assigned","Ambiguous","Low quality","Unmapped")
q <- data.frame(group=factor(groups,levels=groups),count=c(552L,336L,204L,108L))
# q <- read.csv("composition.csv")  # 一行一类别，各类别互斥，count 加总为总数
stopifnot(!anyDuplicated(q$group),all(is.finite(q$count) & q$count>0))
q$share <- q$count / sum(q$count)
q$pct <- scales::label_percent(accuracy=1)(q$share)
# 从 12 点按类别顺序顺时针绘制实心扇形或圆环。坐标等尺度，扇区角度严格按比例。
inside <- .51
angles <- c(0,cumsum(q$share))*2*pi
tri <- do.call(rbind,lapply(seq_len(nrow(q)),function(i) {
  ang <- seq(angles[i],angles[i+1],length.out=101)
  data.frame(x=c(sin(ang),inside*rev(sin(ang))),
             y=c(cos(ang),inside*rev(cos(ang))),group=q$group[i])
}))
mid <- head(angles,-1)+diff(angles)/2
label_r <- if (inside==0) .63 else .74
q$lx <- label_r*sin(mid); q$ly <- label_r*cos(mid)
p <- ggplot(tri,aes(x,y,fill=group)) +
  geom_polygon(aes(group=group),colour="white",linewidth=.62) +
  geom_text(data=q,aes(lx,ly,label=pct),inherit.aes=FALSE,
            family="Arial",size=4.1,colour="#1C2A3B") +
  scale_fill_manual(values=pal) +
  coord_equal(xlim=c(-1.06,1.06),ylim=c(-1.06,1.06),expand=FALSE) +
  theme_atlas + theme_void(base_family="Arial") +
  theme(legend.position="bottom",legend.title=element_blank(),legend.text=element_text(size=10),
        plot.margin=margin(10,10,6,10)) +
  guides(fill=guide_legend(nrow=1,byrow=TRUE))
if (inside>0) {
  p <- p + annotate("text",x=0,y=.055,label=format(sum(q$count),big.mark=",",trim=TRUE),
                    family="Arial",size=7,colour="#253247") +
    annotate("text",x=0,y=-.14,label="Total",family="Arial",size=3.5,colour="#526177")
}

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("donut-composition.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
