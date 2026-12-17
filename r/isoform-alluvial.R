# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 6.35 * 25.4 / 89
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
pal <- c("#4167B1", "#D95A45", "#178378")
if (variant == "alt") pal <- c("#67489B", "#CE7530", "#3687AE")

# 每个条件独立估计同一基因的异构体分配计数；分母为该条件下三个异构体计数和。
# 带仅关联同一 isoform 标签，不描述同一分子移动、转换或因果关系。
iso <- c("Isoform A","Isoform B","Isoform C")
groups <- c("Control","Stress","Recovery")
counts <- matrix(c(370,190,140, 245,390,165, 456,170,224),nrow=3,byrow=TRUE,
                 dimnames=list(groups,iso))
denom <- rowSums(counts)
share <- counts/denom
high <- t(apply(share,1,cumsum))
low <- high-share
blocks <- expand.grid(x=seq_along(groups),ix=seq_along(iso))
blocks$isoform <- factor(iso[blocks$ix],levels=iso)
blocks$lower <- low[cbind(blocks$x,blocks$ix)]
blocks$upper <- high[cbind(blocks$x,blocks$ix)]
bar <- .17
make_flow <- function(i,k){
  t <- seq(0,1,length.out=52)
  ease <- t*t*(3-2*t)
  xx <- i+bar+t*(1-2*bar)
  l <- low[i,k]+ease*(low[i+1,k]-low[i,k])
  h <- high[i,k]+ease*(high[i+1,k]-high[i,k])
  data.frame(x=c(xx,rev(xx)),y=c(l,rev(h)),isoform=factor(iso[k],levels=iso),
             ribbon=paste(i,k))
}
paths <- do.call(rbind,lapply(1:(length(groups)-1),function(i)
  do.call(rbind,lapply(seq_along(iso),function(k) make_flow(i,k)))))
names(pal) <- iso
p <- ggplot() +
  geom_polygon(data=paths,aes(x,y,fill=isoform,group=ribbon),alpha=.32,colour=NA,show.legend=FALSE) +
  geom_rect(data=blocks,aes(xmin=x-bar,xmax=x+bar,ymin=lower,ymax=upper,fill=isoform),
            colour="white",linewidth=.22) +
  scale_fill_manual(values=pal) +
  scale_x_continuous(breaks=seq_along(groups),labels=paste0(groups,"\n(n=",denom,")"),
                     expand=expansion(add=c(.03,.03))) +
  scale_y_continuous(breaks=seq(0,1,.25),labels=scales::label_percent(accuracy=1),
                     expand=expansion(mult=c(0,.02))) +
  labs(x=NULL,y="Estimated isoform share",
       caption="Ribbons match isoform IDs, not molecule transitions.") +
  theme_atlas + theme(axis.line.x=element_blank(),axis.ticks.x=element_blank())

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("isoform-alluvial.svg", width = 6.35, height = 4.2, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
