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
m <- c("Model A","Model B","Model C")
d <- expand.grid(m=factor(m,m),seed=1:12)
block <- rnorm(12,0,.015)
d$ap <- .69+c(0,.042,.022)[as.integer(d$m)]+block[d$seed]+rnorm(nrow(d),0,.013)
p <- ggplot(d,aes(m,ap))+geom_line(aes(group=seed),colour="#A7ADB7",alpha=.72,linewidth=.44)+
 geom_point(aes(colour=m),alpha=.70,size=2)+
 stat_summary(aes(colour=m),fun=mean,geom="point",shape=21,fill="white",stroke=1.14,size=4)+
 scale_colour_manual(values=pal[1:3],guide="none")+
 labs(x=NULL,y="Average precision",subtitle="Thin lines: paired data splits; open points: model means")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-seed-stability.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
