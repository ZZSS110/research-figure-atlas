# Teaching example: all data are synthetic.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(742)
variant <- "default"
base_theme <- theme_classic(base_family="Arial",base_size=11)+
 theme(axis.text=element_text(size=9,colour="#263444"),
 axis.title=element_text(size=10.3),legend.position="top",
 legend.title=element_blank(),legend.text=element_text(size=9),
 plot.caption=element_text(size=8.8,colour="#344457"),
 plot.margin=margin(10,12,8,10))
pal <- if (variant=="alt") c("#168579","#8944A6") else c("#4167B1","#D95342")

# time is first observed event or censoring; status 1 target, 2 competing, 0 censoring.
sim <- function(group,n,x){
 t1 <- rexp(n,x); t2 <- rexp(n,.045); cu <- runif(n,10,40)
 data.frame(group,time=pmin(t1,t2,cu),status=ifelse(cu<pmin(t1,t2),0,ifelse(t1<t2,1,2)))
}
d <- rbind(sim("Group A",160,.018),sim("Group B",160,.034))
aj <- function(x){
 times <- sort(unique(x$time[x$status!=0])); surv <- 1; cif <- 0
 vals <- numeric(length(times))
 for(i in seq_along(times)){
   r <- sum(x$time>=times[i])
   t <- sum(x$time==times[i]&x$status==1)
   e <- sum(x$time==times[i]&x$status!=0)
   cif <- cif+surv*t/r
   surv <- surv*(1-e/r)
   vals[i] <- cif
 }
 data.frame(time=c(0,times,max(x$time)),incidence=c(0,vals,cif),group=x$group[1])
}
curves <- do.call(rbind,lapply(split(d,d$group),aj))
p <- ggplot(curves,aes(time,incidence,colour=group,linetype=group))+
 geom_step(direction="hv",linewidth=.9)+
 scale_colour_manual(values=pal)+scale_linetype_manual(values=c("solid","longdash"))+
 scale_y_continuous(labels=scales::label_percent(),limits=c(0,1),expand=expansion(mult=c(0,.02)))+
 labs(x="Follow-up (months)",y="Cumulative incidence",
      caption="Aalen-Johansen estimate. Competing events are not censoring.")+base_theme

font_path <- function(weight="normal") systemfonts::match_fonts("Arial",weight=weight)$path[1]
svglite::svglite("cumulative-incidence.svg",width=6,height=4,bg="white",
 user_fonts=list(Arial=list(plain=font_path(),bold=font_path("bold"))),fix_text_size=FALSE)
print(p)
invisible(dev.off())
