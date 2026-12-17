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
lab <- paste("Batch", LETTERS[1:7])
a <- c(.70,.64,.77,.60,.82,.62,.74); b <- c(.73,.79,.79,.68,.80,.75,.77)
w <- data.frame(g=lab,a=a,b=b)
d <- rbind(data.frame(g=lab,ap=a,m="Model A"),data.frame(g=lab,ap=b,m="Model B"))
p <- ggplot(d,aes(ap,g)) +
 geom_segment(inherit.aes=FALSE,data=w,aes(x=a,xend=b,y=g,yend=g),linewidth=.6,colour="#ADB5C0") +
 geom_point(aes(colour=m,shape=m),size=2.9) + scale_colour_manual(values=pal[1:2]) +
 scale_x_continuous(limits=c(0,1),breaks=seq(0,1,.2)) +
 labs(x="Average precision on held-out batch",y=NULL,subtitle="Paired models evaluated on the same samples within each batch")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("batch-robustness.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
