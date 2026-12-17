# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.35 * 25.4 / 89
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

# 样点为抽样单位：排列样点行，而不是打散 reads 或物种记录。
species <- 87
N <- 20
settings <- c("Habitat A","Habitat B")
pr <- cbind((seq_len(species)/species)^1.9*.42,(seq_len(species)/species)^2.6*.24)
B <- 240
get_curve <- function(h){
  M <- matrix(rbinom(N*species,1,rep(pr[,h],each=N)),nrow=N)
  counts <- replicate(B,{
    order <- sample.int(N)
    found <- rep(FALSE,species)
    y <- numeric(N)
    for(i in seq_len(N)) {
      found <- found | (M[order[i],]>0)
      y[i] <- sum(found)
    }
    y
  })
  stopifnot(length(unique(counts[N,]))==1)
  data.frame(sites=0:N,avg=c(0,rowMeans(counts)),
             low=c(0,apply(counts,1,quantile,.10)), high=c(0,apply(counts,1,quantile,.90)),
             habitat=settings[h])
}
d <- rbind(get_curve(1),get_curve(2))
p <- ggplot(d,aes(sites,avg,colour=habitat,fill=habitat)) +
  geom_ribbon(aes(ymin=low,ymax=high),alpha=.15,colour=NA,show.legend=FALSE) +
  geom_line(aes(linetype=habitat),linewidth=.85) +
  scale_colour_manual(values=pal) + scale_fill_manual(values=pal) +
  scale_linetype_manual(values=c("solid","longdash")) +
  scale_x_continuous(breaks=seq(0,N,5)) +
  labs(x="Survey sites accumulated",y="Cumulative detected species",
       caption="Mean and 10th-90th percentiles over 240 site orderings, not a CI.") + theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("site-species-accumulation.svg",width=6.35,height=4.38,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
