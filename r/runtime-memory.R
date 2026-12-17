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
d <- data.frame(tool=paste("Tool",LETTERS[1:6]),time=c(84,123,229,411,630,920),ram=c(13.7,6.4,9.2,4.4,8.8,3.1))
d$frontier <- c(TRUE,TRUE,FALSE,TRUE,FALSE,TRUE)
p <- ggplot(d,aes(time,ram)) + geom_path(data=subset(d,frontier),linewidth=.5,colour="#78818A",linetype=2) +
 geom_point(aes(colour=frontier,shape=frontier),size=2.9) +
 geom_text(aes(label=tool),family="Arial",size=3.15,nudge_y=.65) +
 scale_colour_manual(values=c(pal[2],pal[1]),guide="none") + scale_shape_discrete(guide="none") +
 scale_x_log10(breaks=c(80,160,320,640,1000),expand=expansion(mult=c(.09,.13))) +
 scale_y_continuous(expand=expansion(mult=c(.07,.15))) +
 labs(x="Elapsed time (s; log scale)",y="Peak RAM (GiB)",subtitle="Dashed line: nondominated tools; fixed simulated benchmark")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("runtime-memory.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
