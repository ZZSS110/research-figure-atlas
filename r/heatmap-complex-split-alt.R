# Split expression heatmap: true ComplexHeatmap object, rendered as editable SVG.
# DATA: simulated expression, not measurements or the original publication's data.
# R package setup (once): install.packages(c("BiocManager", "circlize", "svglite"))
#                        BiocManager::install("ComplexHeatmap")
# Run: Rscript heatmap-complex-split-alt.R [output.svg]
# Method reference: https://jokergoo.github.io/ComplexHeatmap-reference/book/a-single-heatmap.html#split-by-categorical-variables
suppressPackageStartupMessages(library(ComplexHeatmap))
args <- commandArgs(trailingOnly = TRUE)
outfile <- if (length(args)) args[[1]] else "heatmap-complex-split-alt.svg"

set.seed(1812)
genes <- sprintf("G%02d", 1:18)
samples <- sprintf("S%02d", 1:12)
condition <- factor(rep(c("Control", "Stimulated"), each=6),levels=c("Control","Stimulated"))
program <- factor(rep(c("Early", "Late", "Stable"), each=6),levels=c("Early","Late","Stable"))
batch <- factor(rep(c("I","II"),6),levels=c("I","II"))
stopifnot(length(condition)==length(samples),length(program)==length(genes))
# Replace this block with a normalized gene-by-sample expression matrix and matching metadata.
x <- matrix(rnorm(18*12,sd=.42),18,12,dimnames=list(genes,samples))
x <- sweep(x,1,rnorm(18,5,.6),"+")
x[program=="Early",condition=="Stimulated"] <- x[program=="Early",condition=="Stimulated"] + 1.6
x[program=="Late",condition=="Stimulated"] <- x[program=="Late",condition=="Stimulated"] - 1.4
# The third program has no simulated condition shift. Row z-scores can amplify noise.
sdx <- apply(x,1,sd)
use <- is.finite(sdx) & sdx>0
z <- t(scale(t(x[use,,drop=FALSE])))
program <- droplevels(program[use])
stopifnot(all(is.finite(z)),max(abs(rowMeans(z)))<1e-8)
# Center at zero and saturate beyond +/-2; do not clip z for clustering.
scale_col <- circlize::colorRamp2(c(-2,0,2), c("#166C66","#FAF9F3","#943C72"))
batch_col <- c(I="#B1A592",II="#5E574D")
svglite::svglite(outfile,width=7.25,height=4.9,bg="white",fix_text_size=FALSE)
# Use the installed font to measure labels; declare Arial first in the final SVG.
local_family <- if(any(tolower(systemfonts::system_fonts()$family)=="arial")) "Arial" else "sans"
font <- function(size=9,face="plain") grid::gpar(fontfamily=local_family,fontsize=size,fontface=face)
anno <- ComplexHeatmap::HeatmapAnnotation(
  Batch=batch, col=list(Batch=batch_col),simple_anno_size=grid::unit(2.5,"mm"),
  annotation_name_side="left",annotation_name_gp=font(8),
  annotation_legend_param=list(Batch=list(title_gp=font(9,"bold"),labels_gp=font(8))))
hm <- ComplexHeatmap::Heatmap(
  z,name="Row Z",col=scale_col,top_annotation=anno,
  row_split=program,column_split=condition,
  cluster_rows=TRUE,cluster_columns=TRUE,cluster_row_slices=FALSE,cluster_column_slices=FALSE,
  clustering_distance_rows="euclidean",clustering_method_rows="average",
  clustering_distance_columns="euclidean",clustering_method_columns="average",
  row_dend_width=grid::unit(9,"mm"),column_dend_height=grid::unit(9,"mm"),
  row_gap=grid::unit(2.4,"mm"),column_gap=grid::unit(4,"mm"),
  column_title_gp=font(10,"bold"),row_title_gp=font(9),row_title_rot=0,
  row_names_side="right",row_names_gp=font(7.5),column_names_gp=font(7.5),column_names_rot=45,
  rect_gp=grid::gpar(col="white",lwd=.3),use_raster=FALSE,
  heatmap_legend_param=list(at=c(-2,-1,0,1,2),title_gp=font(9,"bold"),labels_gp=font(8),
                            color_bar="discrete"))
ComplexHeatmap::draw(hm,column_title="Expression programs by condition",column_title_gp=font(14,"bold"),
                     heatmap_legend_side="right",annotation_legend_side="right",merge_legends=TRUE,
                     padding=grid::unit(c(9,4,4,4),"mm"))
grid::grid.text("Simulated  |  Genes split by program; samples split by condition",
                x=grid::unit(.5,"npc"),y=grid::unit(3,"mm"),gp=font(8))
invisible(grDevices::dev.off())
# Arial is requested explicitly. On hosts without Arial, keep SVG text live and request Arial
# first when the SVG is opened; a metrically compatible sans is used for local measuring.
svg_lines <- readLines(outfile,warn=FALSE)
svg_lines <- gsub("font-family: [^;]+;", "font-family: Arial, Helvetica, sans-serif;",svg_lines)
writeLines(svg_lines,outfile,useBytes=TRUE)
