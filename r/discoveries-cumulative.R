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
n <- seq(0, 180, 5)
detect <- function(max_n, wait) sapply(n, function(k) sum(wait[seq_len(max_n)] <= k))
d <- rbind(data.frame(n=n,sites=detect(3100,rexp(3100,1/36)),method="Method A"),
           data.frame(n=n,sites=detect(2700,rexp(2700,1/52)),method="Method B"))
p <- ggplot(d,aes(n,sites,colour=method,linetype=method)) + geom_step(linewidth=.82) +
 scale_colour_manual(values=pal[1:2]) + labs(x="Cumulative reads (thousands)",y="Unique sites detected",subtitle="Cumulative union of detected sites; simulated example")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("discoveries-cumulative.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
