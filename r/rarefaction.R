# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 6.2 * 25.4 / 89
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
pal <- c("#4167B1", "#D95342", "#178378")
if (variant == "alt") pal <- c("#6A4998", "#B56B28", "#2882A9")

# 某分类单元丰度 c、样本总计数 N、不放回抽 m 条时：
# E[richness(m)] = sum(1 - choose(N-c,m)/choose(N,m))，当前图不是外推。
sim <- function(n,taxa,shape) {
  pr <- rgamma(taxa,shape=shape)
  as.vector(rmultinom(1,n,pr))
}
counts <- list("Sample A"=sim(3200,152,.63),"Sample B"=sim(3750,103,.65),
               "Sample C"=sim(3450,72,.64))
max_common <- min(vapply(counts,sum,numeric(1)))
draws <- unique(round(seq(0,max_common,length.out=140)))
rare <- function(count,m) {
  count <- count[count>0]
  N <- sum(count)
  # 当 m > N-c，漏掉该分类单元的概率严格为零。
  absent_log <- ifelse(m > N-count,-Inf,lchoose(N-count,m)-lchoose(N,m))
  sum(-expm1(pmin(0,absent_log)))
}
d <- do.call(rbind,lapply(names(counts),function(nm){
  result <- vapply(draws,function(m) rare(counts[[nm]],m),numeric(1))
  stopifnot(all(diff(result) >= -1e-8), abs(result[1])<1e-8)
  data.frame(sample=nm,reads=draws,richness=result)
}))
names(pal) <- names(counts)
p <- ggplot(d,aes(reads,richness,colour=sample,linetype=sample)) +
  geom_line(linewidth=.9) +
  scale_colour_manual(values=pal) +
  scale_linetype_manual(values=c("solid","longdash","dotted")) +
  labs(x="Reads sampled without replacement",y="Expected detected taxa",
       caption="Conditional expectation; curves truncated to common depth.") +
  theme_atlas

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("rarefaction.svg", width = 6.2, height = 4.15, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
