# Install: install.packages(c("ggplot2","patchwork","svglite","systemfonts"))
# Simulated: same 18 observations as paired-before-after.R (seed 146).
# Run: Rscript paired-effect-patchwork-alt.R [output.svg]
library(ggplot2)
library(patchwork)
args <- commandArgs(trailingOnly=TRUE)
out <- if (length(args)) args[1] else "paired-effect-patchwork-alt.svg"
cols <- c(Before="#18786E", After="#A23C70")
set.seed(146)
ids <- sprintf("P%02d",1:18)
baseline <- rnorm(length(ids),5.1,.69)
followup <- baseline + rnorm(length(ids),.34,.43)
before <- data.frame(ID=ids,before=baseline)
after <- data.frame(ID=rev(ids),after=rev(followup))
stopifnot(!anyDuplicated(before$ID),!anyDuplicated(after$ID),setequal(before$ID,after$ID))
m <- merge(before,after,by="ID"); m$delta <- with(m,after-before)
test <- stats::t.test(m$after,m$before,paired=TRUE)
long <- rbind(data.frame(ID=m$ID,time="Before",value=m$before),
              data.frame(ID=m$ID,time="After",value=m$after))
long$time <- factor(long$time,c("Before","After"))
point_sum <- data.frame(mu=mean(m$delta),lo=test$conf.int[1],hi=test$conf.int[2],y=-.24)
common <- theme_classic(base_size=11,base_family="Arial")+
  theme(plot.title=element_text(face="bold",size=13,margin=margin(b=5)),
        plot.subtitle=element_text(size=9.7,colour="#47596B",margin=margin(b=6)),
        axis.text=element_text(colour="#354659"),axis.title=element_text(colour="#1C2A38"),
        plot.margin=margin(8,12,8,8))
p1 <- ggplot(long,aes(time,value)) +
  geom_line(aes(group=ID),colour="#A8B4C0",linewidth=.53) +
  geom_point(aes(colour=time,shape=time),size=2.4,show.legend=FALSE)+
  scale_colour_manual(values=cols)+scale_shape_manual(values=c(16,17))+
  scale_x_discrete(expand=expansion(add=.4))+
  labs(title="a  Observed pairs",subtitle=sprintf("%d complete biological pairs",nrow(m)),
       y="Expression (log2 CPM)",x=NULL)+common
set.seed(37)
m$track <- runif(nrow(m),.06,.32)
p2 <- ggplot()+
  geom_vline(xintercept=0,linetype="dashed",linewidth=.45,colour="#7F8D9C")+
  geom_point(data=m,aes(delta,track),colour=cols[2],alpha=.53,size=2.3)+
  geom_segment(data=point_sum,aes(x=lo,xend=hi,y=y,yend=y),linewidth=1.05,colour=cols[2])+
  geom_point(data=point_sum,aes(mu,y),shape=18,size=4.0,colour=cols[2])+
  scale_y_continuous(NULL,breaks=NULL,limits=c(-.4,.46),expand=expansion(mult=0))+
  labs(title="b  Paired change",
       subtitle=sprintf("Mean %.2f [%.2f, %.2f]; paired t P = %s",point_sum$mu,point_sum$lo,point_sum$hi,
                        format.pval(test$p.value,digits=2)),
       x="After minus before (log2 CPM)")+
  common+theme(axis.line.y=element_blank())
p <- p1 + p2 + plot_layout(widths=c(1,1.15)) +
  plot_annotation(caption="Simulated | Gray lines connect subjects; diamond and line show mean difference and 95% CI.",
     theme=theme(plot.caption=element_text(family="Arial",size=9,hjust=0,colour="#47596B"),
                 plot.margin=margin(9,9,6,9)))
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite(out,width=7.1,height=3.8,bg="white",fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p); invisible(dev.off())
