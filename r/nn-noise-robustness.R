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
d <- expand.grid(f=c(0,.1,.2,.3,.4,.5),model=c("Model A","Model B","Model C"),
                 corrupt=c("Feature masking","Feature noise"))
i <- match(d$model,c("Model A","Model B","Model C"))
d$score <- c(.88,.85,.82)[i] - d$f*(c(.60,.36,.27)[i]+ifelse(d$corrupt=="Feature noise",.08,0))^1.35
p <- ggplot(d,aes(f,score,colour=model,shape=model,linetype=model))+geom_line(linewidth=.7)+geom_point(size=2.45)+
 facet_wrap(~corrupt)+scale_colour_manual(values=pal[1:3])+scale_x_continuous(labels=scales::label_percent())+
 scale_y_continuous(breaks=seq(.45,.9,.1),limits=c(.45,.92))+
 labs(x="Perturbation fraction",y="Test accuracy",subtitle="Zero is the clean test set; synthetic response curves")+
 theme(strip.background=element_rect(fill="#EDF1F5",colour=NA))
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-noise-robustness.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
