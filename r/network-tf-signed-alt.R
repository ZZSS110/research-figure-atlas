# Standalone reproduction in base R. No external packages or data downloads.
# SVG text stays editable. Install Arial in your viewer for exact typography.
width <- 660; height <- 394
ink <- "#243546"; muted <- "#516374"; hair <- "#D7DFE5"
svg <- character()
put <- function(z) svg <<- c(svg,z)
esc <- function(x) gsub(">", "&gt;", gsub("<","&lt;",gsub("&","&amp;",x,fixed=TRUE),fixed=TRUE),fixed=TRUE)
txt <- function(x,y,s,size=14,col=ink,anchor="start",bold=FALSE) put(sprintf('<text x="%.2f" y="%.2f" text-anchor="%s" font-size="%g" font-weight="%s" fill="%s">%s</text>',x,y,anchor,size,if(bold) "bold" else "normal",col,esc(s)))
seg <- function(x1,y1,x2,y2,col=hair,lw=1,dash='') put(sprintf('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" %s/>',x1,y1,x2,y2,col,lw,if(nzchar(dash)) sprintf('stroke-dasharray="%s"',dash) else ''))
rect <- function(x,y,w,h,fill,stroke="none",lw=1,rx=0) put(sprintf('<rect x="%.2f" y="%.2f" width="%.2f" height="%.2f" rx="%.2f" fill="%s" stroke="%s" stroke-width="%.2f"/>',x,y,w,h,rx,fill,stroke,lw))
circle <- function(x,y,r,fill,stroke="none",lw=1) put(sprintf('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" stroke="%s" stroke-width="%.2f"/>',x,y,r,fill,stroke,lw))
poly <- function(x,y,fill,stroke="none") put(sprintf('<polygon points="%s" fill="%s" stroke="%s"/>',paste(sprintf("%.2f,%.2f",x,y),collapse=" "),fill,stroke))
arrow <- function(x,y,xx,yy,col,lw=2,kind="+"){
 dx<-xx-x;dy<-yy-y;l<-sqrt(dx^2+dy^2);u<-c(dx,dy)/l;v<-c(-u[2],u[1]);e<-c(xx,yy)
 seg(x,y,xx,yy,col,lw,if(kind=="?") "5 5" else "")
 if(kind=="+"){a<-e-9*u+4.2*v;b<-e-9*u-4.2*v;poly(c(xx,a[1],b[1]),c(yy,a[2],b[2]),col)}
 if(kind=="-"){a<-e+6*v;b<-e-6*v;seg(a[1],a[2],b[1],b[2],col,2.7)}
}
headtxt<-function(a,b){txt(28,35,a,22,ink,bold=TRUE);txt(28,59,b,14,muted)}
foot<-function(s){seg(28,350,632,350);txt(28,373,s,13,muted)}

P <- c("#5065A3","#AA5724","#667785")
# Rows are directed hypotheses. Weights are illustrative inference scores.
headtxt("Signed gene regulation","Separate the transcription factor, target and direction of effect.")
tf <- data.frame(id=c("TF-A","TF-B","TF-C"),x=164,y=c(120,192,264))
tg <- data.frame(id=paste0("Gene ",1:4),x=452,y=c(109,166,223,280))
edges<-data.frame(i=c(1,1,2,2,3,3),j=c(1,2,2,3,3,4),type=c("+","-","+","?","-","+"),weight=c(.75,.42,.86,.35,.64,.48))
txt(164,85,"Regulators",14,muted,"middle",TRUE);txt(452,85,"Targets",14,muted,"middle",TRUE)
for(k in seq_len(nrow(edges))){z<-edges[k,];arrow(tf$x[z$i]+38,tf$y[z$i],tg$x[z$j]-48,tg$y[z$j]+c(0,-6,6,-6,6,0)[k],P[match(z$type,c("+","-","?"))],1+2.7*z$weight,z$type)}
for(i in 1:3){x<-tf$x[i];y<-tf$y[i];poly(x+c(-39,0,39,0),y+c(0,-22,0,22),"#EDF1F5","#8193A1");txt(x,y+4,tf$id[i],13,ink,"middle",TRUE)}
for(i in 1:4){x<-tg$x[i];y<-tg$y[i];rect(x-43,y-14,86,28,"white","#8797A3",1,14);txt(x,y+5,tg$id[i],14,ink,"middle")}
for(i in 1:3){x<-c(53,240,426)[i];arrow(x,326,x+33,326,P[i],2,c("+","-","?")[i]);txt(x+43,331,c("Activation","Repression","Sign unknown")[i],14)}
foot("Simulated network  |  Line width: inferred strength, not binding evidence.")

out <- "network-tf-signed-alt.svg"
svgdoc <- c(sprintf('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s" role="img">',width,height,width,height),
            '<title>Signed transcriptional regulation</title>',
            sprintf('<rect width="%s" height="%s" fill="white"/>',width,height),
            '<g font-family="Arial, sans-serif">',svg,'</g>','</svg>')
writeLines(svgdoc, out, useBytes=TRUE)
