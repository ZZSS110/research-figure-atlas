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

P <- c("#625394","#AC782D","#30808A")
# Column = gene; row = sample. Module groups below come from clustering.
set.seed(711); n<-54; z<-matrix(rnorm(n*3),n,3)
expr<-sapply(rep(1:3,each=5),function(m) z[,m]+rnorm(n,sd=.36))
colnames(expr)<-sprintf("G%02d",1:ncol(expr))
a<-((1+cor(expr))/2)^6; diag(a)<-0 # signed adjacency, nonnegative
k<-rowSums(a); L<-a%*%a
tom<-(L+a)/(outer(k,k,pmin)+1-a); diag(tom)<-1
hc<-hclust(as.dist(1-tom),method="average"); ord<-hc$order; mod<-cutree(hc,k=3)
stopifnot(max(abs(tom-t(tom)))<1e-10,all(tom> -1e-10 & tom<1+1e-10))
headtxt("Coexpression modules","Cluster genes by shared expression neighbors across 54 simulated samples.")
g<-ncol(expr);cell<-13.1;left<-88; top<-133; mx<-left+(1:g-.5)*cell
# Draw the matching dendrogram with the actual heights and order.
xx<-numeric(g-1); yy<-numeric(g-1); toX<-function(k)if(k<0)mx[match(-k,ord)] else xx[k]
toY<-function(k)if(k<0)112 else yy[k]
for(i in 1:(g-1)){ab<-hc$merge[i,];x1<-toX(ab[1]);x2<-toX(ab[2]);yp<-112-37*hc$height[i]/max(hc$height)
 seg(x1,toY(ab[1]),x1,yp,muted,.9);seg(x2,toY(ab[2]),x2,yp,muted,.9);seg(x1,yp,x2,yp,muted,.9);xx[i]<-(x1+x2)/2;yy[i]<-yp}
cols<-grDevices::colorRampPalette(c("#F4F7FA",P[1]))(101)
for(i in 1:g)for(j in 1:g){v<-tom[ord[i],ord[j]];rect(left+(j-1)*cell,top+(i-1)*cell,cell+.06,cell+.06,cols[1+round(100*v)])}
for(i in 1:g){rect(left+(i-1)*cell,119,cell,8,P[mod[ord[i]]]);rect(left-13,top+(i-1)*cell,8,cell,P[mod[ord[i]]]);if(i%%2==1)txt(left-19,top+(i-.25)*cell,colnames(expr)[ord[i]],10,muted,"end")}
txt(337,128,"Topological overlap",16,ink,bold=TRUE);for(j in 1:101)rect(338+(j-1)*1.75,141,1.8,12,cols[j])
txt(338,170,"0",13,muted);txt(513,170,"1",13,muted,"end")
txt(337,212,"Module membership",16,ink,bold=TRUE);for(j in 1:3){rect(338,222+(j-1)*25,14,14,P[j]);txt(361,234+(j-1)*25,paste("Cluster",j),13)}
txt(337,322,"Both axes: same ordered genes",13,muted)
foot("Simulated expression  |  Coexpression is undirected; it does not establish regulation.")

out <- "network-coexpression-tom-alt.svg"
svgdoc <- c(sprintf('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s" role="img">',width,height,width,height),
            '<title>Topological overlap and coexpression modules</title>',
            sprintf('<rect width="%s" height="%s" fill="white"/>',width,height),
            '<g font-family="Arial, sans-serif">',svg,'</g>','</svg>')
writeLines(svgdoc, out, useBytes=TRUE)
