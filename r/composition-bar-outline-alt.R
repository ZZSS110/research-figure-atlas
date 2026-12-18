# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "alt"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#88B6D6", "#E7AD72", "#80BBA9", "#C0A6D4")
if (variant == "alt") pal <- c("#8BB8AE", "#D7A2BB", "#E5C381", "#9DAED5")

# 这是同一组 1,200 个模拟分析对象各选择一个互斥类别后的计数。
# 每项比例都使用同一个所有类别的分母。这张图与本图库饼、环、条共用数据和颜色映射。
groups <- c("Assigned","Ambiguous","Low quality","Unmapped")
q <- data.frame(group=factor(groups,levels=groups),count=c(552L,336L,204L,108L))
# q <- read.csv("composition.csv")  # 一行一类别，各类别互斥，count 加总为总数
stopifnot(!anyDuplicated(q$group),all(is.finite(q$count) & q$count>0))
q$share <- q$count / sum(q$count)
q$pct <- scales::label_percent(accuracy=1)(q$share)
# 横条共同零基线，便于精确比较比例；自上而下的顺序同饼图顺时针顺序。
q$row <- factor(q$group,levels=rev(levels(q$group)))
p <- ggplot(q,aes(share,row,fill=group)) +
  geom_col(width=.60, colour="black", linewidth=.26) +
  geom_text(aes(x=share+.012,label=pct),hjust=0,colour="#1C2A3B",
            family="Arial",size=4.1) +
  scale_fill_manual(values=pal) +
  scale_x_continuous(limits=c(0,.55),breaks=seq(0,.5,.1),
                     labels=scales::label_percent(),
                     expand=expansion(mult=c(0,.015))) +
  labs(x="Share of all outcomes",y=NULL,
       subtitle=sprintf("%s simulated outcomes",format(sum(q$count),big.mark=",",trim=TRUE))) +
  theme_atlas + theme(axis.line.y=element_blank(),axis.ticks.y=element_blank(),
                      legend.position="none")

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("composition-bar-outline-alt.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
