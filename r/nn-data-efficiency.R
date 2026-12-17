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
n <- c(250,500,1000,2500,6000)
m <- c("Model A","Model B","Model C")
d <- expand.grid(n=n,model=m,run=1:8)
i <- match(d$model,m)
d$r <- c(.88,.86,.80)[i]-c(.27,.14,.11)[i]*(d$n/250)^(-c(.42,.34,.56)[i])+rnorm(nrow(d),0,.018)
q <- aggregate(r~n+model,d,function(v)c(mean=mean(v),sd=sd(v)))
q <- data.frame(q[1:2],mu=q$r[,1],sd=q$r[,2])
p <- ggplot(q,aes(n,mu,colour=model,shape=model,group=model))+
 geom_linerange(aes(ymin=mu-sd,ymax=mu+sd),linewidth=.52)+geom_line(linewidth=.7)+geom_point(size=2.6)+
 scale_colour_manual(values=pal[1:3])+scale_x_log10(breaks=n,labels=scales::label_comma())+
 labs(x="Training examples (log scale)",y="Test R-squared",subtitle="Mean and SD across eight simulated training runs; fixed test set")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-data-efficiency.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
