# Simulated single-gene data; coordinates are interval boundaries in locus-relative bp.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
variant <- "default"
pal <- if (variant == "alt") c("#62538B","#E0DEEA","#9E4F13") else c("#2D5D85","#DDE7EE","#933F28")
ex <- data.frame(tx=rep(c("Isoform A","Isoform B","Isoform C"),c(4,3,4)),
                  y=rep(c(3,2,1),c(4,3,4)),
                  a=c(0,3350,5860,9400, 0,5860,9400, 650,3250,5860,9400),
                  b=c(340,3580,6250,9850, 340,6250,9770, 1000,3580,6250,9660))
# Bounds for the toy coding portions; gaps between boxes remain intronic.
cds <- subset(ex,tx!="Isoform C")
cds$a <- pmax(cds$a,135); cds$b <- pmin(cds$b,9560)
cds <- subset(cds,b>a)
intr <- do.call(rbind,lapply(split(ex,ex$tx),function(d)
 data.frame(a=head(d$b,-1),b=tail(d$a,-1),y=head(d$y,-1))))
theme_set(theme_classic(base_size=12,base_family="Arial")+
 theme(axis.line=element_line(linewidth=.35,colour="#505C67"),axis.ticks=element_line(linewidth=.35),
 axis.text=element_text(colour="#273444"),axis.title=element_text(colour="#273444"),
 axis.ticks.y=element_blank(),axis.line.y=element_blank(),legend.title=element_blank(),legend.position="top",
 plot.subtitle=element_text(size=9,colour="#384759",margin=margin(b=6)),
 plot.margin=margin(9,14,9,9)))
id_map <- function(x)x
tracks <- function(map=id_map) {
  ee <- transform(ex,a=map(a),b=map(b)); cc <- transform(cds,a=map(a),b=map(b))
  ii <- transform(intr,a=map(a),b=map(b))
  arrow_d <- transform(ii,x=(a+b)/2)
  ggplot()+
    geom_segment(data=ii,aes(x=a,xend=b,y=y,yend=y),linewidth=.45,colour="#7A838D") +
    geom_segment(data=arrow_d,aes(x=x-7,xend=x+7,y=y,yend=y),colour="#7A838D",linewidth=.38,
                 arrow=grid::arrow(length=grid::unit(1.55,"mm"),type="open")) +
    geom_rect(data=ee,aes(xmin=a,xmax=b,ymin=y-.107,ymax=y+.107,fill="Exon outside CDS"),colour="#566879",linewidth=.31) +
    geom_rect(data=cc,aes(xmin=a,xmax=b,ymin=y-.20,ymax=y+.20,fill="CDS"),colour=NA) +
    scale_fill_manual(values=setNames(pal[1:2],c("CDS","Exon outside CDS")),
                      breaks=c("CDS","Exon outside CDS"))+
    scale_y_continuous(breaks=3:1,labels=c("Isoform A","Isoform B","Isoform C"))
}
# Use intervals that are non-exonic in every displayed isoform. One transform for all tracks.
gaps <- data.frame(a=c(340,1000,3580,6250),b=c(650,3250,5860,9400))
cap <- 140
remap <- function(p) purrr_free(p)
purrr_free <- function(p) vapply(p,function(x)
  x-sum(pmax(pmin(x,gaps$b)-gaps$a,0)*(1-cap/(gaps$b-gaps$a))),numeric(1))
# Mark compressed gaps on the shared position axis, not as unmarked transcript-specific breaks.
d <- transform(gaps,x=remap((a+b)/2))
p <- tracks(remap)+
 geom_point(data=d,aes(x=x,y=.56),shape=4,colour="#6A7280",stroke=.7,size=1.6)+
 scale_x_continuous(breaks=NULL)+coord_cartesian(ylim=c(.43,3.48))+
 labs(x="Compressed locus (crosses mark shortened gaps; not to scale)",y=NULL,
      subtitle="Exon widths preserved; the same intron compression applied to every isoform")
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svg_path <- "transcript-compressed.svg"
svglite::svglite(svg_path,width=6.65,height=3.45,bg="white",
                 user_fonts=list(Arial=arial),fix_text_size = FALSE)
print(p)
invisible(dev.off())
