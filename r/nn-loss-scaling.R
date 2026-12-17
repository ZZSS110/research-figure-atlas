# Synthetic benchmark, not performance claims for named methods.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(739)
variant <- "default"
pal <- if (variant == "alt") c("#664A91","#9A5B18","#136A91","#59703A") else c("#2D61A2","#AB4939","#16756E","#83579F")
theme_set(theme_classic(base_size=12,base_family="Arial") +
 theme(axis.line=element_line(linewidth=.4),axis.ticks=element_line(linewidth=.4),
 legend.position="top",legend.title=element_blank(),plot.margin=margin(9,16,9,9),
 plot.subtitle=element_text(size=9,colour="#394252")));
x <- c(1,3,10,30,100,300)
d <- expand.grid(compute=x,m=c("Family A","Family B"),repeat_id=1:6)
d$loss <- ifelse(d$m=="Family A",.32+.55*d$compute^(-.37),.37+.42*d$compute^(-.29))+
 rnorm(nrow(d),0,.015)
p <- ggplot(d,aes(compute,loss,colour=m,group=m,linetype=m))+
 geom_point(alpha=.4,position=position_jitter(width=.014,height=0,seed=766),size=1.55)+
 stat_summary(fun=mean,geom="line",linewidth=.81)+scale_colour_manual(values=pal[1:2])+
 scale_x_log10(breaks=x)+labs(x="Training compute (relative units, log scale)",y="Validation cross-entropy",subtitle="Points: six runs per budget; lines: means, no extrapolation")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-loss-scaling.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
