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
d <- data.frame(err=c(rbeta(600,3,72),rbeta(600,2.4,39)),cohort=rep(c("Library A","Library B"),each=600))
p <- ggplot(d,aes(err,colour=cohort,linetype=cohort)) + stat_ecdf(geom="step",pad=FALSE,linewidth=.85) +
 scale_colour_manual(values=pal[1:2]) +
 scale_x_continuous(labels=scales::label_percent()) + scale_y_continuous(labels=scales::label_percent()) +
 labs(x="Error rate per read",y="Reads at or below threshold",subtitle="Each read has the same weight; simulated data")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("error-rate-ecdf.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
