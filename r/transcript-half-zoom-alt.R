# 镜像半外显子与局部放大图 | Fig. 1B design reference: https://doi.org/10.1093/bioinformatics/btac409
pal <- c("#62538B","#287C73","#AD5B28")
heading <- "Mirrored exon tracks"
subtitle <- "Half tracks share a genomic axis; the boxed interval is expanded below."
# Standalone base R. No packages required. All positions and measurements below are simulated.
# Run Rscript FILE.R. Output is an SVG with editable English text declaring Arial.
out <- character()
emit <- function(fmt, ...) out <<- c(out, sprintf(fmt, ...))
rect <- function(x,y,w,h,fill,stroke="none",sw=1) emit('<rect x="%.2f" y="%.2f" width="%.2f" height="%.2f" fill="%s" stroke="%s" stroke-width="%.2f"/>',x,y,w,h,fill,stroke,sw)
line <- function(x,y,xx,yy,stroke="#677583",sw=1,dash="none") emit('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,xx,yy,stroke,sw,dash)
lab <- function(x,y,str,size=13,anchor="start",color="#243241",weight="normal",angle=0) {
 str <- gsub("&","&amp;",str,fixed=TRUE); str <- gsub("<","&lt;",str,fixed=TRUE)
 emit('<text x="%.2f" y="%.2f" text-anchor="%s" font-family="Arial" font-size="%d" fill="%s" font-weight="%s" transform="rotate(%.1f %.2f %.2f)">%s</text>',x,y,anchor,as.integer(size),color,weight,angle,x,y,str)}
point <- function(x,y,r=2,fill="#243241") emit('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s"/>',x,y,r,fill)
map <- function(x,a,b,x1,x2) x1+(x-a)/(b-a)*(x2-x1)
ticks <- function(vals,fun,y,unit) {
 line(fun(min(vals)),y,fun(max(vals)),y)
 for(v in vals) {line(fun(v),y,fun(v),y+4);lab(fun(v),y+19,v,11,"middle")}
 lab((fun(max(vals))+fun(min(vals)))/2,y+39,unit,13,"middle")}
key <- function(x,y,c,label) {rect(x,y-10,12,9,c);lab(x+18,y,label,12)}
emit('<svg xmlns="http://www.w3.org/2000/svg" width="680" height="370" viewBox="0 0 680 370" role="img">')
rect(0,0,680,370,"#FFFFFF"); lab(25,30,heading,20,weight="bold"); lab(25,51,subtitle,13,color="#506070")
# Represent transcript annotations by inclusive plotting boundaries at this toy locus.
ex <- list(A=matrix(c(100,250,520,690,1010,1210),ncol=2,byrow=TRUE),
           B=matrix(c(100,250,555,690,1010,1210),ncol=2,byrow=TRUE))
panel <- function(lo,hi,cy,tx,zoom=FALSE) {
 X <- function(i)map(i,lo,hi,90,640); line(90,cy,640,cy)
 for(g in 1:2) for(i in seq_len(nrow(ex[[g]]))) {
   left <- max(lo,ex[[g]][i,1]); right <- min(hi,ex[[g]][i,2])
   if(right>left) rect(X(left),cy+if(g==1)-15 else 1,X(right)-X(left),14,pal[g])
 }
 lab(25,cy+4,tx,12); ticks(if(zoom)c(500,520,540,560,580,600,620,640,660,680,700) else c(100,300,500,700,900,1100,1250),X,cy+25,if(zoom)"Zoomed locus position (bp)" else "Locus position (bp)")
 if(!zoom) rect(X(500),cy-21,X(700)-X(500),42,"none",pal[3],1.5)
 else {line(X(520),cy-28,X(555),cy-28,pal[3],1.8); lab(X(537.5),cy-34,"35 bp",12,"middle",pal[3])}
}
key(95,78,pal[1],"Upper: isoform A");key(295,78,pal[2],"Lower: isoform B")
panel(100,1250,126,"Locus"); panel(500,700,255,"Detail",TRUE)

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"transcript-half-zoom-alt.svg",useBytes=TRUE)
