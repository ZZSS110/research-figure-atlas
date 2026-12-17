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
d <- data.frame(g=rep(c("Without structure","Without sequence","Without auxiliary loss","Without calibration"),each=16),
                delta=rnorm(64,rep(c(-.031,-.058,-.017,.004),each=16),.018))
q <- do.call(rbind,lapply(split(d,d$g),function(x){
 m <- mean(x$delta); w <- qt(.975,nrow(x)-1)*sd(x$delta)/sqrt(nrow(x))
 data.frame(g=x$g[1],d=m,l=m-w,h=m+w)
}))
q$g <- reorder(q$g,q$d)
p <- ggplot(q,aes(d,g)) + geom_vline(xintercept=0,linetype=2,colour="#78818A") +
 geom_segment(aes(x=l,xend=h,yend=g),colour=pal[1],linewidth=.75) +
 geom_point(colour=pal[1],size=3) + labs(x="AP difference: ablated minus full",y=NULL,subtitle="Mean paired difference and 95% t interval across 16 simulated repeats")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ablation-effect.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
