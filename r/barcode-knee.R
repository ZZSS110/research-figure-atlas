# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.25 * 25.4 / 89
theme_atlas <- theme_classic(base_size=6.0*tag_scale,base_family="Arial") +
  theme(axis.line=element_line(colour="#3F4654",linewidth=.38),
        axis.text=element_text(colour="#394655",size=5.4*tag_scale),
        axis.title=element_text(colour="#202937",size=6.15*tag_scale),
        axis.ticks=element_line(colour="#3F4654",linewidth=.35),
        plot.margin=margin(10,14,10,10),
        plot.subtitle=element_text(colour="#405066",size=5.15*tag_scale,margin=margin(b=6)),
        plot.caption=element_text(colour="#405066",size=5.1*tag_scale,hjust=0),
        legend.position="top",legend.title=element_blank(),
        legend.text=element_text(size=5.35*tag_scale))
pal <- c("#4167B1","#D95342")
if (variant == "alt") pal <- c("#18786E","#A23C70")

# 一条数据记录为一个模拟 barcode 的总 UMI；不是跨条形码累加的 UMI。
total <- c(rnbinom(240,mu=2700,size=9), rnbinom(80,mu=860,size=7),
           rnbinom(1700,mu=93,size=1.65), rnbinom(900,mu=9,size=1.8))
counts <- sort(total[total>0],decreasing=TRUE)
d <- data.frame(rank=seq_along(counts),umi=counts)
cut <- 290L
p <- ggplot(d,aes(rank,umi)) +
  geom_line(colour=pal[1],linewidth=.86) +
  geom_vline(xintercept=cut,colour=pal[2],linetype="dashed",linewidth=.63) +
  annotate("point",x=cut,y=counts[cut],colour=pal[2],size=2.7) +
  scale_x_log10(breaks=c(1,10,100,1000),labels=scales::label_comma()) +
  scale_y_log10(breaks=c(1,10,100,1000,5000),labels=scales::label_comma()) +
  labs(x="Barcode rank (log10 scale)",y="Total UMIs per barcode (log10 scale)",
       caption="Dashed line: illustrative rank 290; not a cell call. Zero UMIs omitted.") +
  theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("barcode-knee.svg",width=6.25,height=4.3,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
