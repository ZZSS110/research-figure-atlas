# 模拟数据；不代表真实队列、论文结果或实测生物学效应。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(146)
variant <- "default"  # 改成 "alt" 可切换配色
tag_scale <- 5.7 * 25.4 / 89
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
pal <- c("#4167B1", "#D95A45")
if (variant == "alt") pal <- c("#18786E", "#A23C70")

# 每个生物学个体有前后两次观测；技术重复应先汇总到真正的个体单位。
# 连接键是样本 ID，不是原始文件中的行顺序；图不做显著性推断。
ids <- sprintf("P%02d",1:18)
stage <- c("Before","After")
baseline <- rnorm(length(ids),5.1,.69)
followup <- baseline + rnorm(length(ids),.34,.43)
d <- rbind(data.frame(sample=ids,time=stage[1],value=baseline),
           data.frame(sample=ids,time=stage[2],value=followup))
d <- d[sample.int(nrow(d)),] # 展示图形配对不依赖行顺序
d$time <- factor(d$time,levels=stage)
stopifnot(!anyDuplicated(d[c("sample","time")]),all(table(d$sample)==2L))
names(pal) <- stage
p <- ggplot(d,aes(time,value)) +
  geom_line(aes(group=sample),colour="#9AA7B4",alpha=.76,linewidth=.62) +
  geom_point(aes(colour=time,shape=time),size=3.0,alpha=.9) +
  scale_colour_manual(values=pal,guide="none") +
  scale_shape_manual(values=c(16,17),guide="none") +
  scale_x_discrete(expand=expansion(add=.65)) +
  labs(x=NULL,y="Expression (log2 CPM)",
       subtitle=paste0("Complete pairs: ",length(unique(d$sample))),
       caption="Each line connects the same biological sample.") + theme_atlas

# 英文 Arial 保留为可编辑文本；若没有 Arial，系统匹配字体仅用于计算字宽。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight="bold")$path[1])
svglite::svglite("paired-before-after.svg", width=5.7, height=4.2, bg="white",
                 fix_text_size=FALSE, user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
