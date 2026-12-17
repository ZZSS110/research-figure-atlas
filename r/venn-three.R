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
pal <- c("#517DB3", "#BE6D59", "#329384")
if (variant == "alt") pal <- c("#7E61A6", "#C7894C", "#338AA1")

# 每个元素只统计一次。模拟的 7 种成员模式；数字表示不在其他所画集合内的确切数量。
patterns <- rbind(c(1,0,0),c(0,1,0),c(0,0,1),c(1,1,0),c(1,0,1),c(0,1,1),c(1,1,1))
members <- patterns[rep(1:7,c(72,56,48,21,18,15,11)),]
# members <- as.matrix(read.csv("set_members.csv",row.names=1))
centre <- data.frame(x=c(0,-.65,.65),y=c(.53,-.35,-.35),set=c("Method A","Method B","Method C"))
z <- data.frame(key=c("100","010","001","110","101","011","111"),
                x=c(0,-1.22,1.22,-.55,.55,0,0),y=c(1.16,-.61,-.61,.42,.42,-.84,-.12))
lab <- data.frame(x=c(0,-.99,.99),y=c(1.73,-1.59,-1.59))
vr <- c(-1.78,1.87)
# 从逐元素逻辑矩阵计算每个精确区：1=在内，0=不在内。
# 各圆面积与交区面积为示意，不能当作计数的比例。
stopifnot(all(members %in% 0:1))
key <- apply(members,1,paste0,collapse="")
z$count <- as.vector(table(factor(key,levels=z$key)))
r <- 1.03
a <- seq(0,2*pi,length.out=201)
cc <- do.call(rbind,lapply(seq_len(nrow(centre)),function(j)
  data.frame(x=centre$x[j]+r*cos(a),y=centre$y[j]+r*sin(a),
             set=factor(centre$set[j],centre$set))))
lab$label <- sprintf("%s (n = %d)",centre$set,colSums(members))
p <- ggplot(cc,aes(x,y,group=set)) +
  geom_polygon(aes(fill=set),alpha=.22,colour=NA) +
  geom_path(aes(colour=set),linewidth=.68) +
  geom_text(data=z,aes(x,y,label=count),inherit.aes=FALSE,
            family="Arial",size=4.3,colour="#1C2A3B") +
  geom_text(data=lab,aes(x,y,label=label),inherit.aes=FALSE,
            family="Arial",size=3.6,colour="#1C2A3B") +
  scale_colour_manual(values=pal) + scale_fill_manual(values=pal) +
  coord_equal(xlim=c(-2,2),ylim=vr,expand=FALSE) +
  labs(x=NULL,y=NULL,subtitle="Counts in exact regions  |  Areas are schematic, not proportional") +
  theme_atlas + theme(axis.line=element_blank(),axis.text=element_blank(),
                      axis.ticks=element_blank(),legend.position="none")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("venn-three.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
