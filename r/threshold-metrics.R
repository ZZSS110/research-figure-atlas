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
y <- rep(c(FALSE,TRUE),c(920,210)); z <- plogis(rnorm(length(y),ifelse(y,1,-1.7)))
ts <- seq(.5,.95,.015)
d <- do.call(rbind,lapply(ts,function(t){
 yes <- z>=t; p <- sum(yes&y)/sum(yes); r <- sum(yes&y)/sum(y)
 data.frame(t=t,metric=c("Precision","Recall","F1","Retained fraction"),
 value=c(p,r,2*p*r/(p+r),mean(z>=t | z<=1-t)),panel=c(rep("Classification",3),"Call retention"))
}))
p <- ggplot(d,aes(t,value,colour=metric,linetype=metric)) +
 facet_grid(panel~.) + geom_line(linewidth=.72) + geom_vline(xintercept=.72,linetype=3,colour="#78818A") +
 scale_colour_manual(values=setNames(pal,c("Precision","Recall","F1","Retained fraction"))) +
 scale_y_continuous(labels=scales::label_percent(),limits=c(0,1)) +
 labs(x="Confidence threshold",y="Fraction",subtitle="Retained: score above threshold or below one minus threshold") +
 theme(legend.text=element_text(size=9),strip.background=element_rect(fill="#EFF2F5",colour=NA))
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("threshold-metrics.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
