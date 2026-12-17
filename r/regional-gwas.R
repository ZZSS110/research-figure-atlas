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
pal <- c("#DDE7F1", "#6592B9", "#224B77", "#B2435C")
if (variant == "alt") pal <- c("#DEEEE8", "#6EAA9A", "#205B52", "#914875")

# 合成标记、P 和基因型，不是真实染色体。r² 为各列与 lead 剂量的 Pearson r²。
pos <- seq(21,21.9,length.out=120); j <- 61; lead <- rbinom(280,2,.31)
g <- sapply(pos,function(p) ifelse(runif(280)<exp(-abs(p-pos[j])*5),lead,rbinom(280,2,.31)))
g[,j] <- lead
ld <- as.numeric(cor(g,lead)^2)
logp <- pmin(11,rexp(length(pos),1.3)+ld*8.4); logp[j] <- 11
d <- data.frame(pos,ld,logp)
p <- ggplot(d,aes(pos,logp))+
 geom_point(aes(colour=ld),size=2,stroke=0)+
 geom_point(data=d[j,],shape=23,fill=pal[4],colour="#58334B",size=3.5)+
 annotate("text",x=pos[j]+.03,y=11,label="Lead marker",hjust=0,family="Arial",size=3.3)+
 scale_colour_gradientn(colours=pal[1:3],limits=c(0,1),name="LD r²",
    guide=guide_colourbar(display="rectangles",nbin=96))+
 labs(x="Position in simulated region (Mb)",y="-log10 (P)")+
 theme_atlas+theme(legend.position="right",legend.title=element_text(size=10))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("regional-gwas.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
