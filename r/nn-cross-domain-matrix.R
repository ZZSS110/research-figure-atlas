# Synthetic benchmark, not performance claims for named methods.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(739)
variant <- "default"
pal <- if (variant == "alt") c("#F5EDD9","#D59B4F","#874F24") else c("#E9EFF7","#7CABC8","#234F7A")
theme_set(theme_classic(base_size=12,base_family="Arial") +
 theme(axis.line=element_line(linewidth=.4),axis.ticks=element_line(linewidth=.4),
 legend.position="top",legend.title=element_blank(),plot.margin=margin(9,16,9,9),
 plot.subtitle=element_text(size=9,colour="#394252")));
dom <- c("Cohort A","Cohort B","Cohort C")
d <- expand.grid(test=factor(dom,dom),train=factor(dom,rev(dom)))
mat <- rbind(c(.91,.74,.66),c(.78,.87,.72),c(.71,.73,.89))
d$auc <- mat[cbind(match(d$train,dom),match(d$test,dom))]
p <- ggplot(d,aes(test,train))+geom_tile(aes(fill=auc),colour="white",linewidth=1.1)+
 geom_tile(data=d[as.character(d$test)==as.character(d$train),],fill=NA,colour="#26354A",linewidth=.67)+
 geom_text(aes(label=sprintf("%.2f",auc),colour=auc>.82),family="Arial",size=4.6)+
 scale_colour_manual(values=c("#172133","white"),guide="none")+
 scale_fill_gradientn(colours=pal,limits=c(.5,1),breaks=c(.5,.75,1),name="AUROC",guide=guide_colourbar(display="rectangles"))+
 coord_equal()+labs(x="Independent test domain",y="Training domain",subtitle="Outlined cells: same domain; test samples remain held out")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-cross-domain-matrix.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
