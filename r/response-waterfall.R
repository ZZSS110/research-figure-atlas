# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#4167B1", "#9FAFBF", "#D95342")
if (variant == "alt") pal <- c("#168579", "#A2ADAD", "#8944A6")

# 每个柱一个人，按最好的模拟测量变化排序；不是颜色事件矩阵、不是临床应答判定。
n <- 36
d <- data.frame(relative=sort(pmax(-100,rnorm(n,-19,29))))
d$id <- seq_len(n); d$group <- cut(d$relative,c(-Inf,-30,20,Inf),
 labels=c("Decrease ≥30%","Between guides","Increase >20%"))
p <- ggplot(d,aes(id,relative,fill=group))+
 geom_col(width=.81)+geom_hline(yintercept=0,colour="#687789")+
 geom_hline(yintercept=c(-30,20),colour="#8290A0",linetype=2,linewidth=.52)+
 scale_fill_manual(values=pal)+scale_x_continuous(breaks=seq(5,n,5))+
 scale_y_continuous(labels=function(x)paste0(x,"%"))+
 labs(x="Participants, ordered by change",y="Best change from baseline",
      subtitle="Dashed guides illustrate effect size; no clinical response adjudication")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("response-waterfall.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
