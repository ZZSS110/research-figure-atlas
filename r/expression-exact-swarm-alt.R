# Simulated observations: identical inputs to the atlas expression-beeswarm example. Not paper data.
# Package: https://github.com/eclarke/ggbeeswarm
# Install: install.packages(c("ggplot2", "ggbeeswarm", "svglite"))
# Run: Rscript expression-exact-swarm-alt.R [output.svg]

library(ggplot2)
# When Arial is not installed, measure with the local systemfont fallback.
# The SVG declares Arial as the first choice; it does not embed the font.
variant <- "alt"
args <- commandArgs(trailingOnly = TRUE)
output <- if (length(args)) args[1] else "expression-exact-swarm-alt.svg"
atlas_theme <- theme_classic(base_size = 11, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#465769", linewidth = .38),
        axis.ticks = element_line(colour = "#465769", linewidth = .35),
        axis.text = element_text(colour = "#334150", size = 9.5),
        axis.title = element_text(colour = "#253341", size = 11),
        plot.caption = element_text(hjust = 0, size = 8.7, colour = "#405261",
                                    margin = margin(t = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 9.5),
        plot.margin = margin(9, 13, 9, 10))
set.seed(316)
pal <- c("#4167B1","#D95342","#168579")
if (variant == "alt") pal <- c("#69509A","#CA7B31","#328FB3")

groups <- c("Baseline","Early","Late")
n <- c(44,51,49)
d <- data.frame(group=factor(rep(groups,n),levels=groups),
                expr=c(rnorm(n[1],4.25,.47),rnorm(n[2],4.86,.68),
                       rnorm(n[3],5.0,.41)))

med <- aggregate(expr ~ group, d, median)
p <- ggplot(d, aes(group, expr)) +
  ggbeeswarm::geom_beeswarm(aes(fill = group), method = "swarm", priority = "ascending",
                         cex = 1.85, size = 2.15, shape = 21, colour = "#FFFFFF", stroke = .28,
                         alpha = .93, show.legend = FALSE) +
  geom_errorbar(data = med, aes(ymin = expr, ymax = expr), width = .46,
                colour = "#283643", linewidth = .78) +
  scale_fill_manual(values = pal) +
  scale_x_discrete(labels = paste0(groups, "\n(n = ", n, ")")) +
  labs(x = NULL, y = "Expression (log2 CPM)",
       caption = "Each point is one observation at its original value; bars mark medians.") + atlas_theme
# A live-text SVG; no showtext, paths for labels, or fixed textLength.
svglite::svglite(output, width = 6.35, height = 4.2, bg = "white",
                 fix_text_size = FALSE, system_fonts = list(sans = "Arial"))
# Guard against vertical binning or accidental dropping of observations.
b <- ggplot_build(p)$data[[1]]
stopifnot(nrow(b) == nrow(d), isTRUE(all.equal(sort(b$y), sort(d$expr))))

print(p)
invisible(dev.off())
svg <- readLines(output, warn = FALSE)
svg <- gsub('font-family: "Liberation Sans"', 'font-family: "Arial", "Liberation Sans", sans-serif', svg, fixed=TRUE)
writeLines(svg, output, useBytes = TRUE)
