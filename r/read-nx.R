# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 6.4 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.45 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.25 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.1 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.45 * tag_scale))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#18786E", "#A23C70")

# 输入是正的 read lengths (bases)，不是 contig 长度。
# Nx 是按读长降序，累计长度第一次覆盖总碱基 x% 的那一条 read length。
reads <- list("Library A"=pmax(1,round(rlnorm(620,log(4.5e3),.55))),
              "Library B"=pmax(1,round(rlnorm(550,log(7.0e3),.68))))
n50 <- function(v) {
  z <- sort(v,decreasing=TRUE)
  z[which(cumsum(z)>=sum(z)/2)[1]]
}
values <- vapply(reads,n50,numeric(1))
ids <- names(reads)
label <- setNames(sprintf("%s (N50 %.1f kb)",ids,values/1000),ids)
d <- do.call(rbind,lapply(ids,function(id) {
  z <- sort(reads[[id]],decreasing=TRUE)
  data.frame(x=c(0,100*cumsum(z)/sum(z)),len=c(z[1],z)/1000,library=id)
}))
marker <- data.frame(library=ids,x=50,len=values/1000)
names(pal) <- ids
p <- ggplot(d,aes(x,len,colour=library,linetype=library)) +
  geom_vline(xintercept=50,colour="#929DA9",linetype="dotted",linewidth=.62) +
  geom_step(direction="vh",linewidth=.88) +
  geom_point(data=marker,size=2.45,shape=16,show.legend=FALSE) +
  scale_colour_manual(values=pal,labels=label) +
  scale_linetype_manual(values=c("solid","longdash"),labels=label) +
  scale_x_continuous(breaks=seq(0,100,25),expand=expansion(mult=c(.01,.025))) +
  labs(x="Share of sequenced bases (%)",y="Read Nx (kb)",
       caption="Read-based Nx; not an assembly contig metric.") + theme_atlas

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("read-nx.svg", width = 6.4, height = 4.25, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
