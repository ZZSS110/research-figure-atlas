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

P <- c("#6E6099","#3C7B68","#6D7B88")
# Cell-to-cell communication inference for one toy pathway.
headtxt("Cell-to-cell communication","One simulated signaling pathway across two conditions.")
w<-list(matrix(c(.80,.20,.36,.05),2,byrow=TRUE),matrix(c(.34,.64,.18,.77),2,byrow=TRUE))
# Identical positions and edge-width scale in both facets.
for(k in 1:2){o<-(k-1)*310;rect(25+o,76,297,221,"#FBFCFD",hair,1,6)
 txt(43+o,103,c("Condition A","Condition B")[k],17,ink,bold=TRUE)
 txt(74+o,133,"Sender",13,muted,"middle");txt(264+o,133,"Receiver",13,muted,"middle")
 for(i in 1:2)for(j in 1:2){s<-w[[k]][i,j];arrow(110+o,161+(i-1)*86,226+o,161+(j-1)*86,P[1],1+5*s)}
 for(i in 1:2){y<-161+(i-1)*86;rect(39+o,y-13,69,26,"white",P[1],1.3,6);txt(73+o,y+4,c("Stroma","Myeloid")[i],13,ink,"middle")
 rect(228+o,y-13,76,26,"white",P[2],1.3,6);txt(266+o,y+4,c("Epith.","Endoth.")[i],13,ink,"middle")}}
txt(43,326,"Weight",14,muted,bold=TRUE);for(i in 1:3){s<-c(.2,.5,.8)[i];x<-135+(i-1)*143;seg(x,322,x+44,322,P[1],1+5*s);txt(x+52,326,sprintf("%.1f",s),14)}
foot("Simulated scores  |  Arrows indicate inferred communication, not physical contact.")

out <- "network-cell-communication-alt.svg"
svgdoc <- c(sprintf('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s" role="img">',width,height,width,height),
            '<title>Ligand-receptor communication across conditions</title>',
            sprintf('<rect width="%s" height="%s" fill="white"/>',width,height),
            '<g font-family="Arial, sans-serif">',svg,'</g>','</svg>')
writeLines(svgdoc, out, useBytes=TRUE)
