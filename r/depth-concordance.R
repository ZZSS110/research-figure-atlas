# Simulated teaching data; not results from the linked study.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(458)
variant <- "default"
pal <- if (variant == "alt") c("#684498","#AA5F15","#137C73","#536D31") else c("#315D96","#B24935","#167D74","#815595")
theme_set(theme_classic(base_size = 12, base_family = "Arial") +
  theme(axis.text = element_text(colour = "#394252"),
        axis.line = element_line(linewidth = .38), axis.ticks = element_line(linewidth = .38),
        legend.title = element_blank(), legend.position = "top",
        plot.subtitle = element_text(size = 9, colour = "#394252"),
        plot.margin = margin(9, 15, 9, 9)))
depth <- rpois(1500,rgamma(1500,shape=3,scale=17))
truth <- rbeta(length(depth),1.25,1.85)
frac <- c(.1,.2,.35,.5,.75,1)
full <- rbinom(length(depth),depth,truth)
grid <- lapply(frac,function(f){
  n <- if(f<1)rbinom(length(depth),depth,f) else depth
  m <- if(f<1)rhyper(length(depth),full,depth-full,n) else full
  ok <- n>=10 & depth>=10
  data.frame(f=f,delta=c(cor(m[ok]/n[ok],full[ok]/depth[ok]),sum(ok)),panel=c("Pearson r","Shared callable sites"))
})
d <- do.call(rbind,grid)
p <- ggplot(d,aes(f,delta,colour=panel)) +
 geom_line(linewidth=.76) + geom_point(size=2.4) + facet_grid(panel~.,scales="free_y") +
 scale_colour_manual(values=pal[1:2],guide="none") +
 scale_x_continuous(labels=scales::label_percent(),breaks=frac) +
 labs(x="Read fraction retained",y=NULL,subtitle="Shared callable sites require at least 10 reads in both sets") +
 theme(strip.background=element_rect(fill="#EFF2F5",colour=NA))
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("depth-concordance.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
