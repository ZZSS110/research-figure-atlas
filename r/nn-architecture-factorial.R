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
d <- expand.grid(encoder=factor(c("Conv","Recurrent","Attention"),c("Conv","Recurrent","Attention")),
                 head=c("Decoder A","Decoder B"),seed=1:7)
b <- c(.71,.80,.82); e <- c(.04,.025,-.02)
d$ap <- b[as.integer(d$encoder)]+e[as.integer(d$encoder)]*(d$head=="Decoder B")+rnorm(nrow(d),0,.012)
u <- aggregate(ap~encoder+head,d,function(v)c(mean(v),sd(v)))
q <- data.frame(u[1:2],mean=u$ap[,1],sd=u$ap[,2])
p <- ggplot(q,aes(encoder,mean,colour=head,group=head,shape=head,linetype=head))+
 geom_line(linewidth=.72)+geom_linerange(aes(ymin=mean-sd,ymax=mean+sd),linewidth=.55)+geom_point(size=2.8)+
 scale_colour_manual(values=pal[1:2])+labs(x="Encoder family",y="Average precision",subtitle="Mean and SD across seven simulated runs per encoder-decoder pair")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-architecture-factorial.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
