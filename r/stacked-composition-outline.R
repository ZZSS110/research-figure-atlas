# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 6.7 * 25.4 / 89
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
pal <- c("#4167B1", "#D95A45", "#178378", "#B290C8")
if (variant == "alt") pal <- c("#315B81", "#B55A84", "#D38B35", "#8DB5A1")

# 只描述每个生物样本 QC 后捕获并纳入的细胞；分母是此样本所有分类（含 Other）的细胞。
groups <- c("Control","Perturbed")
types <- c("T cells","B cells","Myeloid","Other")
sample_id <- paste0("S",1:6)
n <- c(450,510,430,675,550,640)
prior <- rbind(c(.43,.24,.22,.11), c(.28,.16,.43,.13))
a <- lapply(seq_along(sample_id), function(i) {
  g <- as.integer(i>3)+1
  probabilities <- rgamma(4, shape = prior[g,]*170)
  data.frame(sample = sample_id[i], group = groups[g], type = types,
             count = as.vector(rmultinom(1,n[i],probabilities)))
})
d <- do.call(rbind,a)
d$group <- factor(d$group, groups)
d$type <- factor(d$type, types)
denom <- ave(d$count,d$sample,FUN=sum)
d$fraction <- d$count / denom
names(pal) <- types
lab <- setNames(paste0(sample_id,"\n(n=",n,")"),sample_id)
p <- ggplot(d,aes(sample,fraction,fill=type)) +
  geom_col(width=.73,colour="black",linewidth=.20) +
  facet_grid(~group,scales="free_x",space="free_x") +
  scale_fill_manual(values=pal) +
  scale_x_discrete(labels=lab) +
  scale_y_continuous(breaks=seq(0,1,.25),labels=scales::label_percent(accuracy=1),
                     limits=c(0,1),expand=expansion(mult=c(0,.025))) +
  labs(x="Biological sample",y="Fraction of captured cells") + theme_atlas +
  theme(strip.background=element_rect(fill="#edf1f3",colour=NA),
        strip.text=element_text(face="bold",size=5.8*tag_scale),
        panel.spacing=grid::unit(13,"pt"),axis.ticks.x=element_blank(),
        legend.key.width=grid::unit(10,"pt"))
# 若检验差异组成，需用样本作为重复并处理组成约束；不能把细胞当独立样本。

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("stacked-composition-outline.svg", width = 6.7, height = 4.45, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
