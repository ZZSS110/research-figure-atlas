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
pal <- c("#517DB3", "#BE6D59")
if (variant == "alt") pal <- c("#3C927F", "#98639E")

# 每个元素只统计一次；这里构造三个模式及每个模式的模拟元素。
patterns <- rbind(c(1,0),c(1,1),c(0,1))
members <- patterns[rep(1:3,c(64,39,52)),]
# members <- as.matrix(read.csv("set_members.csv",row.names=1))
centre <- data.frame(x=c(-.59,.59),y=0,set=c("Method A","Method B"))
z <- data.frame(key=c("10","11","01"),x=c(-1.10,0,1.10),y=0)
lab <- data.frame(x=c(-.95,.95),y=c(1.20,1.20))
vr <- c(-1.12,1.35)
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
svglite::svglite("venn-two.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
