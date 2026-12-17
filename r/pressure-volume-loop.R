# 模拟数据，仅用于复现科研图，不是原文数据或实测结论。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(721)
variant <- "default"  # 改为 "alt" 可切换配色。
tag_scale <- 6.55 * 25.4 / 89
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
pal <- c("#4167B1","#D95342")
if (variant == "alt") pal <- c("#18786E","#A23C70")

# 四段连续曲线演示各相，不是动物或受试者的测量。
loops <- c("Example A","Example B")
build <- function(group,ESV,EDV,low,fill_end,open_p,close_p,peak){
  u <- seq(0,1,length.out=66)
  q <- data.frame(v=c(ESV+(EDV-ESV)*u,rep(EDV,length(u)),EDV-(EDV-ESV)*u,rep(ESV,length(u))),
                  p=c(low+(fill_end-low)*(expm1(2.6*u)/expm1(2.6)),
                      fill_end+(open_p-fill_end)*u^1.13,
                      open_p+(close_p-open_p)*u+peak*sin(pi*u)^.88,
                      close_p-(close_p-low)*u^.72),
                  group=group)
  q
}
a <- build(loops[1],55,126,3.8,11,74,88,43)
b <- build(loops[2],64,140,7.0,19,81,98,39)
d <- rbind(a,b)
arrows <- do.call(rbind,lapply(list(a,b),function(z) {
  i <- c(33,108,167,239)
  data.frame(v=z$v[i],p=z$p[i],ve=z$v[i+4L],pe=z$p[i+4L],group=z$group[i])
}))
p <- ggplot(d,aes(v,p,colour=group,linetype=group)) +
  geom_path(linewidth=.87) +
  geom_segment(data=arrows,aes(v,p,xend=ve,yend=pe,colour=group),
    inherit.aes=FALSE,linewidth=.74,arrow=grid::arrow(angle=28,length=grid::unit(1.65,"mm")),
    show.legend=FALSE) +
  scale_colour_manual(values=pal) + scale_linetype_manual(values=c("solid","longdash")) +
  scale_y_continuous(limits=c(0,145),expand=expansion(mult=c(0,.055))) +
  labs(x="Left ventricular volume (mL)",y="Pressure (mmHg)",
     caption="Schematic cycles. Arrows indicate the order within a cycle.") + theme_atlas

# SVG 文字保持可编辑；没有 Arial 时，系统匹配字体仅用于 SVG 排版度量。
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("pressure-volume-loop.svg",width=6.55,height=4.6,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
