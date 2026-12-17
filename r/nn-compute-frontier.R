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
d <- data.frame(f=c(.18,.48,.9,1.8,3.1,6.4,10.2),auc=c(.73,.79,.77,.83,.86,.85,.89),
 params=c(2.5,4,5.5,6,15,18,23),m=paste("Model",LETTERS[1:7]))
d$front <- d$auc > c(-Inf,head(cummax(d$auc),-1))
p <- ggplot(d,aes(f,auc))+geom_line(data=subset(d,front),linetype=2,colour="#788390",linewidth=.62)+
 geom_point(aes(size=params,colour=front),alpha=.9)+geom_text(aes(label=m),family="Arial",nudge_y=.012,size=3.25)+
 scale_colour_manual(values=c(pal[2],pal[1]),guide="none")+scale_size_continuous(range=c(2.6,6),name="Parameters (M)")+
 scale_x_log10(expand=expansion(mult=c(.09,.10)))+scale_y_continuous(expand=expansion(mult=c(.06,.16)))+
 labs(x="Forward-pass FLOPs (billions, log scale)",y="Test AUROC",subtitle="Dashed line: nondominated options under the two plotted objectives")+
 theme(legend.title=element_text(size=10))
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-compute-frontier.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
