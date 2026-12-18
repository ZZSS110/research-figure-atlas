# Simulated observations: identical inputs to the atlas ridgeline example. Not paper data.
# Package: https://wilkelab.org/ggridges/reference/geom_ridgeline.html
# Install: install.packages(c("ggplot2", "ggridges", "svglite"))
# Run: Rscript ridgeline-quantiles-alt.R [output.svg]

library(ggplot2)
# When Arial is not installed, measure with the local systemfont fallback.
# The SVG declares Arial as the first choice; it does not embed the font.
variant <- "alt"
args <- commandArgs(trailingOnly = TRUE)
output <- if (length(args)) args[1] else "ridgeline-quantiles-alt.svg"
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
set.seed(420)
pal <- c("#4167B1", "#168579", "#E9A23B", "#D95342")
if (variant == "alt") pal <- c("#67489B", "#2F86B3", "#49A89A", "#CE7530")

# 输入：一行一个观测。同一带宽、共同横纵尺度；海拔高度不代表样本量。
d <- data.frame(sample = rep(c("Stage 1", "Stage 2", "Stage 3", "Stage 4"), each = 350),
                expr = c(rnorm(350, 4.2, .8), rnorm(350, 4.8, .8),
                         rnorm(350, 5.9, .7), rnorm(350, 6.9, 1.06)))
# d <- read.csv("long_expression.csv")
d <- subset(d, is.finite(expr) & !is.na(sample))
grp <- unique(as.character(d$sample))
bounds <- range(d$expr) + c(-1, 1)
ds <- lapply(grp, function(g)
  density(d$expr[d$sample == g], bw = .34, from = bounds[1], to = bounds[2]))
scale <- 1.07 / max(vapply(ds, function(z) max(z$y), 0))
q <- do.call(rbind, lapply(seq_along(grp), function(i)
  data.frame(expr = ds[[i]]$x, base = i, height = i + scale * ds[[i]]$y,
             group = factor(grp[i], grp))))

qs <- do.call(rbind, lapply(seq_along(grp), function(i) {
  z <- unname(quantile(d$expr[d$sample == grp[i]], c(.25, .5, .75)))
  data.frame(base = i, low = z[1], mid = z[2], high = z[3])
}))
stopifnot(nrow(d) == 1400L, nrow(q) == 4L * 512L)
p <- ggplot(q, aes(expr, base, group = group)) +
  ggridges::geom_ridgeline(aes(height = height - base, fill = group, colour = group),
                           scale = 1, alpha = .47, linewidth = .58) +
  geom_segment(data = qs, aes(x = low, xend = high, y = base + .025, yend = base + .025),
               inherit.aes = FALSE, linewidth = 1.05, colour = "#243341", lineend = "round") +
  geom_point(data = qs, aes(mid, base + .025), inherit.aes = FALSE,
             shape = 21, size = 2.7, fill = "white", colour = "#243341", stroke = .66) +
  scale_colour_manual(values = pal) + scale_fill_manual(values = pal) +
  scale_y_continuous(breaks = seq_along(grp), labels = grp,
                     expand = expansion(mult = c(.035, .07))) +
  labs(x = "Expression (log2 CPM)", y = NULL,
       caption = "White point: median     Dark line: interquartile range") + atlas_theme +
  theme(axis.line.y = element_blank(), axis.ticks.y = element_blank(), legend.position = "none")

# A live-text SVG; no showtext, paths for labels, or fixed textLength.
svglite::svglite(output, width = 6.35, height = 4.2, bg = "white",
                 fix_text_size = FALSE, system_fonts = list(sans = "Arial"))
print(p)
invisible(dev.off())
svg <- readLines(output, warn = FALSE)
svg <- gsub('font-family: "Liberation Sans"', 'font-family: "Arial", "Liberation Sans", sans-serif', svg, fixed=TRUE)
writeLines(svg, output, useBytes = TRUE)
