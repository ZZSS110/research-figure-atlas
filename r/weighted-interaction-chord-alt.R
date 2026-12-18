# Weighted interaction chord diagram. Simulated data; standalone example.
# install.packages(c("circlize", "svglite"))
# Run: Rscript weighted-interaction-chord-alt.R [output.svg]
# Layout reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC12824289/pdf/#page=5
# Package guide: https://jokergoo.github.io/circlize_book/book/the-chorddiagram-function.html

args <- commandArgs(trailingOnly=TRUE)
out <- if (length(args)) args[1] else "weighted-interaction-chord-alt.svg"
for (pkg in c("circlize", "svglite")) if (!requireNamespace(pkg, quietly=TRUE))
  stop("Install the packages in the first comment. Missing: ", pkg)
pal <- c("#715895","#16817C","#B26728")
ink <- "#233342"; secondary <- "#526170"; neutral <- "#9DABB7"
# The Arial SVG declaration is kept live/editable; install Arial for exact local rendering.
svglite::svglite(out, width=7.8, height=4.9, bg="white", pointsize=10,
                fix_text_size=FALSE, system_fonts=list(sans="Arial"))
layout(matrix(c(1,1,2,3,4,4),3,2,byrow=TRUE), widths=c(.62,.38), heights=c(.17,.73,.10))
par(family="sans", mar=rep(0,4), xaxs="i", yaxs="i", xpd=NA)
empty <- function() {plot.new(); plot.window(c(0,1),c(0,1),xaxs="i",yaxs="i")}
label <- function(x,y,s,size=1,col=ink,bold=FALSE) text(x,y,s,adj=c(0,.5),cex=size,col=col,font=if(bold)2 else 1)
header <- function(title,subtitle) {empty();label(.055,.67,title,1.48,bold=TRUE);label(.055,.25,subtitle,.94,secondary)}
footer <- function(s) {empty();segments(.055,.88,.945,.88,col="#D6DFE5");label(.055,.38,s,.83,secondary)}

# An explicitly bipartite, nonnegative sender x recipient contribution matrix.
w <- matrix(c(14,4,2, 5,12,3, 2,6,12), nrow=3, byrow=TRUE,
            dimnames=list(c("S1","S2","S3"), c("R1","R2","R3")))
stopifnot(all(w>=0), sum(w)==60, all(rowSums(w)==20))
order <- c(rownames(w),rev(colnames(w)))
sector <- c(setNames(pal,rownames(w)),setNames(rep("#9BA8B6",3),colnames(w)))
header("Weighted interaction chords","Band width encodes the contribution of each sender to each recipient.")
circlize::circos.clear()
circlize::circos.par(start.degree=88, gap.after=c(2,2,14,2,2,14),
                     canvas.xlim=c(-1.26,1.26), canvas.ylim=c(-1.19,1.19),
                     cell.padding=c(0,0,0,0), points.overflow.warning=FALSE)
circlize::chordDiagram(w,order=order, grid.col=sector, row.col=pal,
           transparency=.36, annotationTrack="grid", annotationTrackHeight=.064,
           link.border=NA, link.sort=TRUE, link.decreasing=TRUE, directional=0)
for(k in circlize::get.all.sector.index()){
  xl<-circlize::get.cell.meta.data("xcenter",sector.index=k,track.index=1)
  theta<-circlize::circlize(xl,0,sector.index=k,track.index=1)[1,1]*pi/180
  text(1.10*cos(theta),1.10*sin(theta),k,cex=.91,col=ink,font=2)
}
circlize::circos.clear()
empty();label(.05,.88,"Sender to recipient",1.12,bold=TRUE)
for(i in 1:3){y<-.76-(i-1)*.135;points(.08,y,pch=15,col=pal[i],cex=1.4);label(.15,y,paste0("S",i,"  /  Sender ",LETTERS[i]),.91)}
segments(.05,.395,.84,.395,col="#D6DFE5")
label(.05,.30,"60 total weight units",.98,bold=TRUE)
label(.05,.205,"R1-R3: recipient groups",.88,secondary)
label(.05,.12,"Sector span: total weight",.88,secondary)
footer("Simulated communication weights. Ribbons are not counts of physical interactions.")

invisible(dev.off())
# If font substitution was required for metrics, keep the declared publication family Arial.
svg <- readLines(out,warn=FALSE)
svg <- gsub('font-family:[[:space:]]*[^;]+;', 'font-family: Arial, sans-serif;', svg)
writeLines(svg,out,useBytes=TRUE)
