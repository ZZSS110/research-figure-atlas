# Simulated observations: identical inputs to the atlas volcano example. Not paper data.
# Package: https://ggrepel.slowkow.com/reference/geom_text_repel.html
# Install: install.packages(c("ggplot2", "ggrepel", "svglite"))
# Run: Rscript volcano-repel-alt.R [output.svg]

library(ggplot2)
# When Arial is not installed, measure with the local systemfont fallback.
# The SVG declares Arial as the first choice; it does not embed the font.
variant <- "alt"
args <- commandArgs(trailingOnly = TRUE)
output <- if (length(args)) args[1] else "volcano-repel-alt.svg"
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
n <- 1600
effect <- sample(c(-2.0, 0, 2.0), n, TRUE, prob = c(0.085, 0.83, 0.085))
se <- runif(n, 0.32, 0.87)
fc <- rnorm(n, effect, se)
d <- data.frame(gene = sprintf("G%04d", seq_len(n)), log2FC = fc,
                pvalue = 2 * pnorm(-abs(fc / se)))
# d <- read.csv("de.csv")
d$padj <- p.adjust(d$pvalue, method = "BH")
d <- subset(d, is.finite(log2FC) & is.finite(padj))
d$score <- -log10(pmax(d$padj, .Machine$double.xmin))
d$group <- with(d, ifelse(padj < 0.05 & abs(log2FC) >= 1,
                           ifelse(log2FC > 0, "Up", "Down"), "Other"))
pal <- c(Down = "#4167B1", Other = "#BAC2CD", Up = "#D95342")
if (variant == "alt") pal <- c(Down = "#167E79", Other = "#BDC5CE", Up = "#A2386F")
d <- d[order(d$group != "Other"), ]

sig <- subset(d, group != "Other")
pick <- do.call(rbind, lapply(split(sig, sig$group), function(s)
  head(s[order(s$padj, -abs(s$log2FC), s$gene), ], 3)))
stopifnot(nrow(d) == 1600L, nrow(pick) == 6L)
# Extend limits before label placement; a fixed seed and iteration cap keep layouts reproducible.
p <- ggplot(d, aes(log2FC, score)) +
  geom_hline(yintercept = -log10(.05), linetype = 2, colour = "#84919E", linewidth = .35) +
  geom_vline(xintercept = c(-1, 1), linetype = 2, colour = "#84919E", linewidth = .35) +
  geom_point(aes(colour = group), size = 1.35, alpha = .72, stroke = 0) +
  geom_point(data = pick, shape = 21, size = 2.25, stroke = .35,
             aes(fill = group), colour = "#283340", show.legend = FALSE) +
  ggrepel::geom_text_repel(data = pick, aes(label = gene), family = "Arial", size = 3.05,
        seed = 13L, nudge_x = sign(pick$log2FC) * .76, nudge_y = .4, box.padding = .31,
        point.padding = .22, min.segment.length = 0, max.iter = 10000, max.time = Inf,
        max.overlaps = Inf, segment.size = .3, segment.colour = "#677787", colour = "#283340") +
  scale_colour_manual(values = pal, breaks = names(pal)) + scale_fill_manual(values = pal) +
  scale_x_continuous(expand = expansion(mult = c(.10, .10))) +
  scale_y_continuous(expand = expansion(mult = c(.015, .12))) +
  guides(colour = guide_legend(override.aes = list(alpha = 1, size = 2.8))) +
  labs(x = "log2 fold change", y = "-log10 (BH-adjusted P)",
       caption = "Labels: three lowest adjusted P values per direction among threshold hits.") + atlas_theme

# A live-text SVG; no showtext, paths for labels, or fixed textLength.
svglite::svglite(output, width = 6.35, height = 4.2, bg = "white",
                 fix_text_size = FALSE, system_fonts = list(sans = "Arial"))
print(p)
invisible(dev.off())
svg <- readLines(output, warn = FALSE)
svg <- gsub('font-family: "Liberation Sans"', 'font-family: "Arial", "Liberation Sans", sans-serif', svg, fixed=TRUE)
writeLines(svg, output, useBytes = TRUE)
