# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(316)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.65 * 25.4 / 89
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
pal <- c("#335AA0","#F9FAF8","#C6473D")
if (variant == "alt") pal <- c("#14786A","#FAFBF7","#A13F73")

# 两个伪时间示例共有同一模拟细胞 ID、顺序和分支；不是从观测数据推断的时间。
set.seed(316)
n <- 340
time <- sort(runif(n))
branch <- sample(c(-1,1), n,replace=TRUE)
bend <- function(t) .96*pmax(t-.34,0)^1.44
cells <- data.frame(id=sprintf("Cell%03d",seq_len(n)), time=time, branch=branch,
                    axis1=time+rnorm(n,sd=.023),
                    axis2=branch*bend(time)+.09*sin(pi*time)+rnorm(n,sd=.027))

t <- cells$time
pattern <- cbind(
  "Early A"=1.2+7.0*exp(-5*t),
  "Early B"=.9+6.3*exp(-4*t),
  "Early-mid"=1.1+6.4*exp(-((t-.22)/.19)^2),
  "Middle A"=.6+8.1*exp(-((t-.48)/.19)^2),
  "Middle B"=.9+7.4*exp(-((t-.57)/.17)^2),
  "Mid-late"=.8+4.5*exp(-((t-.70)/.20)^2),
  "Late A"=.7+6.0*t^2,
  "Late B"=.5+6.0*t^2*ifelse(branch>0,1.4,.48))
expr <- matrix(log1p(rpois(length(pattern),lambda=as.vector(pattern))),nrow=n,
               dimnames=list(cells$id,colnames(pattern)))
breaks <- seq(0,1,length.out=21)
bins <- cut(t, breaks=breaks, include.lowest=TRUE,labels=FALSE)
stopifnot(identical(sort(unique(bins)),1:20))
summed <- rowsum(expr, bins, reorder=TRUE)
mean_signal <- summed/as.vector(table(bins))
z <- scale(mean_signal)
d <- as.data.frame(as.table(z))
names(d) <- c("bin","gene","score")
d$mid <- (as.integer(d$bin)-.5)/20
d$gene <- factor(d$gene,levels=rev(colnames(expr)))
lim <- max(abs(d$score))
p <- ggplot(d,aes(mid,gene,fill=score)) +
  geom_tile(width=1/20,height=.95,colour="#ffffff",linewidth=.15) +
  scale_fill_gradient2(low=pal[1],mid=pal[2],high=pal[3],midpoint=0,limits=c(-lim,lim),
    name="Row z",guide=guide_colourbar(display="rectangles",nbin=80)) +
  scale_x_continuous(breaks=seq(0,1,.25),limits=c(0,1),expand=c(0,0)) +
  labs(x="Simulated pseudotime",y=NULL,caption="Equal-width bins; branches pooled; each gene scaled across time.") +
  theme_atlas + theme(legend.position="right",legend.title=element_text(size=5.2*tag_scale),
                      axis.line=element_blank(),axis.ticks.y=element_blank())

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("pseudotime-heatmap.svg",width=6.65,height=4.5,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
