# Random-effects meta-analysis forest plot with 95% prediction interval.
# Uses simulated log hazard ratios and standard errors, not trial data.
# Install: install.packages(c("metafor", "svglite"))
# Run: Rscript forest-random-effects-alt.R [output.svg]
stopifnot(requireNamespace("metafor", quietly = TRUE), requireNamespace("svglite", quietly = TRUE))
args <- commandArgs(trailingOnly = TRUE)
output <- if (length(args)) args[[1L]] else "forest-random-effects-alt.svg"
study <- paste("Study", LETTERS[1:7])
hr <- c(.65, .88, 1.12, .73, .98, .58, .83)
se <- c(.11, .14, .13, .12, .20, .15, .10)
fit <- metafor::rma(yi = log(hr), sei = se, method = "REML", test = "knha", slab = study)
est <- predict(fit, transf = exp)
stopifnot(est$pi.lb < est$ci.lb, est$pi.ub > est$ci.ub)
# Arial is declared in SVG. A viewer without Arial may fall back to local sans serif.
svglite::svglite(output, width = 7.2, height = 4.6, bg = "white",
                 system_fonts = list(sans = "Arial"), fix_text_size = FALSE)
old <- graphics::par(mar = c(4.5, 2, 4.4, 2), family = "sans", fg = "#293543")
metafor::forest(fit, xlim = c(-1.66, 1.05), alim = log(c(.33, 2.00)),
                at = log(c(.4, .6, .8, 1, 1.4, 2)),
                atransf = exp, digits = 2L, xlab = "Hazard ratio",
                ylim = c(-3.0, 10), addpred = TRUE, col = "#785693",
                colout = "#785693", pch = 15, cex = .87, efac = c(.70, 1),
                header = c("Simulated trials", "HR [95% CI]"),
                mlab = "REML pooled effect")
graphics::title("Random-effects meta-analysis", adj = 0, cex.main = 1.25, line = 2.6)
graphics::mtext("Pooled mean (diamond) and 95% prediction interval (dotted line)",
                side = 3, adj = 0, line = 1.3, cex = .82, col = "#536272")
graphics::par(old)
invisible(grDevices::dev.off())
# Keep declared font consistent on machines whose Arial metrics use Liberation Sans.
svg <- readLines(output, warn = FALSE)
svg <- gsub('font-family: "Liberation Sans"', 'font-family: "Arial", "Liberation Sans", sans-serif', svg, fixed = TRUE)
writeLines(svg, output, useBytes = TRUE)
