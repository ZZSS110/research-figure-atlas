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
pal <- c("#8FB4CC", "#D49C7F", "#9D80BC", "#ECF0F5")
if (variant == "alt") pal <- c("#6BAF9D", "#CE97AD", "#BA9F72", "#EBF0F0")

# 每个覆盖度层由相同固定的对象构成；所有 outcome 互斥并穷尽，包括“通过”。
# 不能先删除无结果行再重新归一。这里只模拟 QC 状态，不提供真实工具错误率。
depth <- c("Low coverage","Medium coverage","High coverage")
methods <- c("Tool A","Tool B","Tool C")
status <- c("No call","Quality rejected","Execution failure","Passed")
d <- do.call(rbind,lapply(1:3,function(j)do.call(rbind,lapply(1:3,function(k){
  prob <- c(.22,.115,.043)[j]*c(1,.70,1.12)[k]
  fail <- c(prob,c(.08,.065,.046)[j]*c(1,1.10,.79)[k],c(.028,.083,.052)[k])
  n <- c(330,510,720)[j]
  x <- tabulate(sample(1:4,n,TRUE,prob=c(fail,1-sum(fail))),4)
  data.frame(depth=factor(depth[j],depth),method=factor(methods[k],rev(methods)),
             outcome=factor(status,status),count=x,n)
}))))
d$share <- d$count/d$n
d$panel <- factor(sprintf("%s (n = %d per tool)",d$depth,d$n),
                  levels=sprintf("%s (n = %d per tool)",depth,c(330,510,720)))
p <- ggplot(d,aes(share,method,fill=outcome))+
 geom_col(position=position_stack(reverse=TRUE),width=.76,colour="white",linewidth=.37)+
 facet_wrap(~panel,ncol=1)+scale_fill_manual(values=pal)+
 scale_x_continuous(labels=scales::label_percent(),breaks=seq(0,1,.25),expand=c(0,0))+
 labs(x="Share of all inputs",y=NULL)+
 theme_atlas+theme(strip.background=element_blank(),strip.text=element_text(face="bold",size=9),
                   axis.line.y=element_blank(),axis.ticks.y=element_blank(),
                   panel.spacing=grid::unit(.35,"lines"),legend.text=element_text(size=8.7))

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("tool-failures-stratum.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
