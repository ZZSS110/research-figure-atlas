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

P <- c("#7770A2","#337A6C","#64778A")
# Each list entry is a complex and contains artificial subunit identifiers.
# Derive a weighted, undirected complex projection from membership.
headtxt("Shared subunits between complexes","Nodes represent complexes; an edge means they share at least one subunit.")
members<-list(A=c("p1","p2","p3","p4"),B=c("p2","p3","p5"),C=c("p4","p6"),D=c("p5","p6","p7"))
n<-length(members); x<-c(150,313,150,313);y<-c(132,132,260,260)
for(i in 1:(n-1))for(j in (i+1):n){k<-length(intersect(members[[i]],members[[j]]));if(k)seg(x[i],y[i],x[j],y[j],P[1],1.0+2.2*k)}
for(i in 1:n){r<-13*sqrt(length(members[[i]]));circle(x[i],y[i],r,"#F5F7F9",P[2],2.4);txt(x[i],y[i]+6,names(members)[i],19,ink,"middle",TRUE)}
txt(413,117,"Member sets",16,ink,bold=TRUE)
for(i in 1:n){txt(414,143+29*(i-1),names(members)[i],15,P[2],bold=TRUE);txt(438,143+29*(i-1),paste(members[[i]],collapse=", "),14)}
txt(413,287,"Node area: member count",13,muted)
seg(69,324,115,324,P[1],3.2);txt(126,328,"1 shared",13);seg(220,324,266,324,P[1],5.4);txt(277,328,"2 shared",13)
foot("Simulated membership  |  A shared component does not imply a direct protein interaction.")

out <- "network-complex-overlap-alt.svg"
svgdoc <- c(sprintf('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s" role="img">',width,height,width,height),
            '<title>Shared-subunit network of protein complexes</title>',
            sprintf('<rect width="%s" height="%s" fill="white"/>',width,height),
            '<g font-family="Arial, sans-serif">',svg,'</g>','</svg>')
writeLines(svgdoc, out, useBytes=TRUE)
