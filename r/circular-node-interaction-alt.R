# Circular node-link interaction network. Simulated data; standalone example.
# install.packages(c("igraph", "svglite"))
# Run: Rscript circular-node-interaction-alt.R [output.svg]
# Layout reference: https://molecular-cancer.biomedcentral.com/counter/pdf/10.1186/1476-4598-13-46#page=10
# Package guide: https://r.igraph.org/reference/layout_in_circle.html

args <- commandArgs(trailingOnly=TRUE)
out <- if (length(args)) args[1] else "circular-node-interaction-alt.svg"
for (pkg in c("igraph", "svglite")) if (!requireNamespace(pkg, quietly=TRUE))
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

# Change the vertex table, the ordered IDs, and the undirected edge table for real data.
ids <- sprintf("P%02d",1:12)
verts <- data.frame(name=ids,group=rep(c("A","B","C"),each=4))
pair <- matrix(c(1,2, 1,3, 2,4, 3,4, 5,6, 5,7, 7,8, 9,10, 10,12, 11,12,
                 1,7, 2,9, 3,11, 4,8, 6,10, 8,12),ncol=2,byrow=TRUE)
edge <- data.frame(from=ids[pair[,1]],to=ids[pair[,2]])
g <- igraph::graph_from_data_frame(edge,directed=FALSE,vertices=verts)
# igraph uses the supplied order, rather than choosing a new arbitrary layout at each run.
coords <- igraph::layout_in_circle(g,order=igraph::V(g))
# Rotate the deterministic layout to place P01 at the top.
coords <- cbind(-coords[,2],coords[,1])
idx <- igraph::as_edgelist(g,names=FALSE)
gn <- match(igraph::vertex_attr(g,"group"),c("A","B","C"))
within <- gn[idx[,1]]==gn[idx[,2]]
ecol <- ifelse(within,grDevices::adjustcolor(pal[gn[idx[,1]]],alpha.f=.64),"#AAB5BE")
stopifnot(!igraph::is_directed(g),igraph::vcount(g)==12,igraph::ecount(g)==16)
header("Circular protein interaction network","Equal-sized nodes on a shared circle; edges represent undirected associations.")
plot(g,layout=coords,rescale=FALSE,xlim=c(-1.43,1.43),ylim=c(-1.3,1.3),asp=1,
     vertex.color=pal[gn],vertex.size=8.6,vertex.frame.color="white",vertex.label=NA,
     edge.color=ecol,edge.width=ifelse(within,1.55,1.0),edge.curved=.065,
     margin=0,axes=FALSE)
text(coords[,1]*1.16,coords[,2]*1.15,labels=ids,col=ink,cex=.86)
empty();label(.05,.83,"Protein groups",1.12,bold=TRUE)
for(i in 1:3){y<-.72-(i-1)*.11;points(.089,y,pch=21,bg=pal[i],col="white",cex=1.45);label(.17,y,paste("Group",LETTERS[i]),.94)}
segments(.05,.38,.84,.38,col="#D6DFE5")
label(.05,.30,"12 proteins  /  16 links",.98,bold=TRUE)
label(.05,.19,"Colored edges: within group",.86,secondary)
label(.05,.115,"Gray edges: across groups",.86,secondary)
footer("Simulated interactions. Node position is a layout choice, not a physical distance.")

invisible(dev.off())
# If font substitution was required for metrics, keep the declared publication family Arial.
svg <- readLines(out,warn=FALSE)
svg <- gsub('font-family:[[:space:]]*[^;]+;', 'font-family: Arial, sans-serif;', svg)
writeLines(svg,out,useBytes=TRUE)
