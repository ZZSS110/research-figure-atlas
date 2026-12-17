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
ap <- function(y,s){
 o <- order(s,decreasing=TRUE); y <- y[o]; s <- s[o]
 ends <- which(!duplicated(s,fromLast=TRUE)); tp <- cumsum(y)[ends]
 if(sum(y)==0) return(NA_real_)
 sum(diff(c(0,tp))*tp/ends)/sum(y)
}
tasks <- c("Task A","Task B","Task C")
d <- do.call(rbind,lapply(seq_along(tasks), function(i){
 y <- rbinom(520,1,c(.32,.24,.14)[i]); z <- rnorm(520)
 s0 <- z + 1.5*y; s1 <- .74*z + rnorm(520,0,.62) + c(1.9,1.6,1.33)[i]*y
 delta <- function(idx)ap(y[idx],s1[idx])-ap(y[idx],s0[idx])
 b <- replicate(450,delta(sample.int(length(y),replace=TRUE)))
 data.frame(task=tasks[i],d=delta(seq_along(y)),l=quantile(b,.025),h=quantile(b,.975))
}))
p <- ggplot(d,aes(d,task))+geom_vline(xintercept=0,linetype=2,colour="#76808B")+
 geom_segment(aes(x=l,xend=h,y=task,yend=task),colour=pal[1],linewidth=.8)+
 geom_point(colour=pal[1],size=3)+labs(x="Average precision difference",y=NULL,subtitle="Candidate minus baseline; paired percentile bootstrap intervals")
fonts <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite("nn-paired-bootstrap.svg",width=6.5,height=4.35,bg="white",
                 fix_text_size = FALSE,user_fonts=list(Arial=fonts))
print(p)
invisible(dev.off())
