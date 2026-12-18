# Same synthetic boundary coordinates and coding intervals as transcript-genomic.
# install.packages(c("ggplot2","svglite","systemfonts","remotes"))
# install.packages("BiocManager"); BiocManager::install(c("GenomicRanges","S4Vectors","GenomeInfoDb"))
# remotes::install_github("dzhang32/ggtranscript@682a0df688ad242fa262d0b0557bf973dc202787")
# Method: https://dzhang32.github.io/ggtranscript/reference/geom_range.html
library(ggplot2)
library(ggtranscript)
out <- "transcript-ggtranscript-alt.svg"
pal <- c("Coding sequence"="#69518B", "Exon outside CDS"="#DCCFE0")
highlight <- "#E7EFE5"
ex <- data.frame(tx=rep(c("Isoform A","Isoform B","Isoform C"),c(4,3,4)),
   a=c(0,3350,5860,9400, 0,5860,9400, 650,3250,5860,9400),
   b=c(340,3580,6250,9850, 340,6250,9770, 1000,3580,6250,9660))
ex$tx <- factor(ex$tx,levels=c("Isoform C","Isoform B","Isoform A"))
cds <- subset(ex,tx!="Isoform C")
cds$a <- pmax(cds$a,135); cds$b <- pmin(cds$b,9560)
cds <- subset(cds,b>a)
intr <- do.call(rbind,lapply(split(ex,ex$tx),function(z)
  data.frame(tx=z$tx[-1],a=head(z$b,-1),b=tail(z$a,-1))))
stopifnot(nrow(ex)==11,nrow(cds)==7,nrow(intr)==8)
region <- c(3050,3750)
make_panel <- function(zoom=FALSE) {
  rng <- if(zoom) region else c(-80,10050)
  ggplot(ex,aes(xstart=a,xend=b,y=tx)) +
    {if(!zoom) annotate("rect",xmin=region[1],xmax=region[2],ymin=-Inf,ymax=Inf,
                        fill=highlight,alpha=.85)} +
    ggtranscript::geom_intron(data=intr,strand="+",linewidth=.35,colour="#677783",
              arrow=grid::arrow(length=grid::unit(1.5,"mm"),angle=26)) +
    ggtranscript::geom_range(aes(fill="Exon outside CDS"),height=.22,
                             colour="#53616D",linewidth=.3) +
    ggtranscript::geom_range(data=cds,aes(fill="Coding sequence"),height=.4,
                             colour=NA) +
    scale_x_continuous(expand=expansion(mult=0),breaks=if(zoom) seq(3100,3700,100) else seq(0,10000,2000),
                       labels=function(x) if(zoom) sprintf("%.1f",x/1000) else x/1000) +
    scale_y_discrete(drop=FALSE,expand=expansion(add=.55)) +
    scale_fill_manual(values=pal,breaks=names(pal),name=NULL) +
    # Crop only the viewport: intervals and strand directions stay unchanged.
    coord_cartesian(xlim=rng) +
    labs(x=if(zoom) "Locus position (kb)" else NULL,y=NULL,
         title=if(zoom) "Detail: alternative exon boundaries" else "Full locus",
         subtitle=if(zoom) NULL else "Shaded interval shown below; arrows indicate the positive strand.") +
    theme_classic(base_size=10,base_family="Arial") +
    theme(axis.line.y=element_blank(),axis.ticks.y=element_blank(),
          axis.line.x=element_line(linewidth=.3,colour="#79848C"),
          axis.ticks.x=element_line(linewidth=.3,colour="#79848C"),
          axis.text=element_text(colour="#354751"),
          legend.position=if(zoom) "none" else "top",legend.justification="left",
          legend.margin=margin(0,0,0,0),legend.key.size=grid::unit(3.5,"mm"),
          plot.title=element_text(face="bold",size=10),
          plot.subtitle=element_text(size=8.6,colour="#485760"),
          plot.margin=margin(6,12,3,10))
}
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite(out,width=6.35,height=4.65,bg="white",
                 user_fonts=list(Arial=arial),fix_text_size=FALSE)
grid::grid.newpage()
grid::pushViewport(grid::viewport(layout=grid::grid.layout(2,1,
  heights=grid::unit(c(1.14,1),"null"))))
for (i in 1:2) print(make_panel(i==2),vp=grid::viewport(layout.pos.row=i))
grid::popViewport()
invisible(dev.off())
