# 模拟数据；不代表真实队列、论文结果或实测生物学效应。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(146)
variant <- "default"  # 改成 "alt" 可切换配色
tag_scale <- 6.25 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.23 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.10 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.35 * tag_scale))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#18786E", "#A23C70")

# 样本的计数含零；分母是该样本所有纳入读数的总数。
# 排名在每个样本内计算，横轴同一秩不对应同一分类单元。
n <- 3200
taxa <- 110
i <- seq_len(taxa)
pra <- i^(-.79)*exp(rnorm(taxa,sd=.22))
prb <- i^(-1.30)*exp(rnorm(taxa,sd=.22))
counts <- list("Sample A"=as.vector(rmultinom(1,n,pra)),
               "Sample B"=as.vector(rmultinom(1,n,prb)))
d <- do.call(rbind,lapply(names(counts),function(sample){
  values <- counts[[sample]]
  stopifnot(sum(values)>0)
  observed <- sort(values[values>0],decreasing=TRUE)
  data.frame(sample,rank=seq_along(observed),fraction=observed/sum(values))
}))
names(pal) <- names(counts)
p <- ggplot(d,aes(rank,fraction,colour=sample,linetype=sample)) +
  geom_line(linewidth=.83) +
  scale_colour_manual(values=pal) +
  scale_linetype_manual(values=c("solid","longdash")) +
  scale_x_continuous(breaks=c(1,25,50,75,100),limits=c(1,max(d$rank)),
                     expand=expansion(mult=c(0,.015))) +
  scale_y_log10(breaks=c(.0003,.001,.003,.01,.03,.1,.3,.5),
                labels=scales::label_percent(accuracy=.01)) +
  labs(x="Taxon rank within sample",y="Relative abundance (log10 scale)",
       caption="Zero counts omitted from log axis; denominators include all reads.") +
  theme_atlas

# 英文 Arial 保留为可编辑文本；若没有 Arial，系统匹配字体仅用于计算字宽。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight="bold")$path[1])
svglite::svglite("abundance-rank.svg", width=6.25, height=4.2, bg="white",
                 fix_text_size=FALSE, user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
