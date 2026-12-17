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
t <- 1:65; train <- .64 * exp(-t/15)+.11+rnorm(length(t),0,.008)
valid <- .58 * exp(-t/13)+.17+pmax(t-27,0)*.0031+rnorm(length(t),0,.009)
d <- rbind(data.frame(t=t,y=train,mode="Training"),data.frame(t=t,y=valid,mode="Validation"))
best <- t[which.min(valid)]
p <- ggplot(d,aes(t,y,colour=mode,linetype=mode)) + geom_vline(xintercept=best,linetype=3,colour="#8994A0") +
 geom_line(linewidth=.75) + geom_point(inherit.aes=FALSE,data=data.frame(t=best,y=min(valid)),aes(t,y),colour=pal[2],size=3) +
 scale_colour_manual(values=pal[1:2]) +
 labs(x="Training epoch",y="Cross-entropy loss",subtitle=paste("Validation minimum at epoch",best))
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("learning-epoch.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
