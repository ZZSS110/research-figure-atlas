# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.4 * 25.4 / 89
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
pal <- c("#4167B1","#ba574a")
if (variant == "alt") pal <- c("#2c675e","#974a80")

# 两种图共享每条模拟 spike 的试次编号和时间；不是实际神经元记录。
set.seed(721)
N <- 48
window <- c(-200,550)
events <- do.call(rbind,lapply(seq_len(N),function(i){
  base <- runif(rpois(1,4.2),min(window),max(window))
  first <- rnorm(rpois(1,2.5),85+8*cos(i/5),33)
  second <- rnorm(rpois(1,1.05),245,61)
  t <- sort(c(base,first,second))
  t <- t[t>=window[1]&t<window[2]]
  data.frame(trial=i,ms=t)
}))

width_ms <- 25
breaks <- seq(window[1],window[2],by=width_ms)
h <- hist(events$ms,breaks=breaks,right=FALSE,include.lowest=TRUE,plot=FALSE)
counts <- data.frame(mid=h$mids,rate=h$counts/(N*(width_ms/1000)))
stopifnot(sum(h$counts)==nrow(events))
p <- ggplot(counts,aes(mid,rate)) +
  geom_col(width=width_ms*.92,fill=pal[1],alpha=.90) +
  geom_vline(xintercept=0,linetype="longdash",colour=pal[2],linewidth=.64) +
  scale_x_continuous(breaks=seq(-200,500,100)) +
  scale_y_continuous(expand=expansion(mult=c(0,.12))) +
  coord_cartesian(xlim=window,expand=FALSE) +
  labs(x="Time from stimulus onset (ms)",y="Spikes/s/trial",
       caption="25 ms bins and 48 trials. Dashed line: stimulus onset.") + theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("peri-stimulus-hist.svg",width=6.4,height=4.3,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
