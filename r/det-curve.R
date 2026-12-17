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
curve <- function(g,d){
 y <- rep(c(FALSE,TRUE),c(700,260)); z <- rnorm(length(y),mean=y*d)
 t <- c(Inf,sort(unique(z),decreasing=TRUE),-Inf)
 data.frame(fpr=sapply(t,function(q)mean(z[!y]>=q)),fnr=sapply(t,function(q)mean(z[y]<q)),m=g)
}
d <- rbind(curve("Model A",1.75),curve("Model B",1.23))
p <- ggplot(d,aes(fpr,fnr,colour=m,linetype=m)) + geom_path(linewidth=.66) +
 scale_colour_manual(values=pal[1:2]) +
 scale_x_continuous(labels=scales::label_percent()) + scale_y_continuous(labels=scales::label_percent()) +
 coord_equal() + labs(x="False positive rate",y="False negative rate",subtitle="Threshold sweep; lower left is better")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("det-curve.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
