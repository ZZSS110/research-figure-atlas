# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.25 * 25.4 / 89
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
pal <- c("#4672A8","#ABB9C7")
if (variant == "alt") pal <- c("#1C7D72","#C2B2CF")

# 虚构 Aa x Aa 子代计数；理论模型在查看这些观察值前定义。
classes <- c("AA","Aa","aa")
observed <- c(43L,106L,51L)
N <- sum(observed)
expected <- N*c(.25,.50,.25)
d <- rbind(data.frame(genotype=classes,count=observed,result="Observed"),
           data.frame(genotype=classes,count=expected,result="Expected 1:2:1"))
d$genotype <- factor(d$genotype,levels=classes)
d$result <- factor(d$result,levels=c("Observed","Expected 1:2:1"))
p <- ggplot(d,aes(genotype,count,fill=result)) +
  geom_col(position=position_dodge(width=.72),width=.68,colour="#43556a",linewidth=.22) +
  geom_text(aes(label=count),position=position_dodge(width=.72),vjust=-.42,
            family="Arial",colour="#243647",size=5.3*tag_scale/ggplot2::.pt) +
  scale_fill_manual(values=pal) +
  scale_y_continuous(expand=expansion(mult=c(0,.15))) +
  labs(x="Offspring genotype",y="Count",
       caption=paste0("Simulated Aa x Aa cross. Total offspring: ",N,". No test shown.")) + theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("segregation-ratio.svg",width=6.25,height=4.1,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
