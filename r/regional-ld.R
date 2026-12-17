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
pal <- c("#F0F3F8", "#829BC8", "#344D84")
if (variant == "alt") pal <- c("#F1F6F4", "#85B5A8", "#23594F")

# 用潜在标记制造三个合成区块，再从 0/1/2 模拟剂量实际计算 Pearson r²。
# 此处没有真实人群、染色体、等位基因或相位；r² 不等于 D'。
n <- 320; k <- 24
anchor <- matrix(rbinom(n*3,2,.33),nrow=n)
g <- sapply(1:k,function(i){
 block <- (i-1)%/%8+1
 t <- ifelse(runif(n)<(.87-.055*abs((i-1)%%8-3)),anchor[,block],rbinom(n,2,.33))
 t
})
r2 <- cor(g)^2
d <- expand.grid(x=seq_len(k),y=seq_len(k));d$r2 <- as.vector(r2)
d <- subset(d,x>=y)
p <- ggplot(d,aes(x,y,fill=r2))+
 geom_tile(colour="white",linewidth=.28)+
 scale_fill_gradientn(colours=pal,limits=c(0,1),name="LD r²",
                       guide=guide_colourbar(display="rectangles",nbin=96))+
 scale_x_continuous(breaks=c(1,4,8,12,16,20,24),expand=c(0,0))+
 scale_y_reverse(breaks=c(1,4,8,12,16,20,24),expand=c(0,0))+
 coord_equal()+labs(x="Marker index",y="Marker index",
      subtitle="Squared genotype-dosage correlations in a simulated region")+
 theme_atlas+theme(legend.position="right",legend.title=element_text(size=10),
                    axis.line=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("regional-ld.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
