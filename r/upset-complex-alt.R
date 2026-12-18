# Install: install.packages(c("ComplexUpset","ggplot2","patchwork","svglite","systemfonts"))
# Simulated calls, exact same 368 observations as upset.R.
# Run: Rscript upset-complex-alt.R [output.svg]
library(ggplot2)
library(patchwork)
args <- commandArgs(trailingOnly=TRUE)
out <- if(length(args)) args[1] else "upset-complex-alt.svg"
sets <- c("Pipeline A","Pipeline B","Pipeline C","Pipeline D")
pattern <- rbind(c(1,1,1,1),c(1,1,0,0),c(0,1,1,0),c(1,0,0,0),
                 c(0,0,0,1),c(1,1,1,0),c(0,0,1,1),c(0,1,0,0),
                 c(1,0,1,1),c(0,0,1,0))
cnt <- c(106,73,46,41,29,25,17,14,9,8)
m <- as.data.frame(pattern[rep(seq_len(nrow(pattern)),cnt),,drop=FALSE]==1)
names(m)<-sets
stopifnot(nrow(m)==sum(cnt),all(rowSums(m)>0))
th <- theme_classic(base_size=11,base_family="Arial")+
      theme(axis.text=element_text(colour="#3B4B5C"), axis.title=element_text(colour="#23384B"),
            panel.grid.major.y=element_line(colour="#E9EDF1",linewidth=.35))
p <- ComplexUpset::upset(m,intersect=sets,mode="distinct",sort_sets=FALSE,sort_intersections_by="cardinality",
    width_ratio=.21,
    base_annotations=list("Exact intersection size"=ComplexUpset::intersection_size(
      counts=TRUE,fill="#168579",text=list(family="Arial",size=3))),
    set_sizes=ComplexUpset::upset_set_size(geom=geom_bar(width=.62,fill="#195852")),
    matrix=ComplexUpset::intersection_matrix(geom=geom_point(size=2.4),segment=geom_segment(linewidth=.55)),
    themes=ComplexUpset::upset_modify_themes(list(
         intersections_matrix=th+theme(axis.title=element_blank(),axis.text.x=element_blank(),
                                        axis.ticks=element_blank(),axis.line=element_blank()),
         'Exact intersection size'=th+theme(axis.title.x=element_blank(),axis.text.x=element_blank(),
                                            axis.ticks.x=element_blank()),
         overall_sizes=th+theme(axis.title.y=element_blank(),axis.text.y=element_blank(),
                                axis.ticks.y=element_blank(),axis.line.y=element_blank())))) +
     plot_annotation(title="Exact overlap of variant calls",
       subtitle=paste0(nrow(m)," simulated calls | One column per exclusive intersection"),
       theme=theme(plot.title=element_text(family="Arial",face="bold",size=14),
                    plot.subtitle=element_text(family="Arial",size=10,colour="#47596B"),
                    plot.margin=margin(10,12,8,12)))
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
               bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite(out,width=7.0,height=4.2,bg="white",fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p); invisible(dev.off())
