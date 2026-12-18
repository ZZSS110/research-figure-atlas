# RNA 配对预测与实验证据双弧图 | Fig. 3C design reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC9081252/
pal <- c("#62538B","#287C73","#AD5B28")
heading <- "RNA pairing and experimental evidence"
subtitle <- "Two evidence types on the same RNA axis; line widths have separate scales."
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
# Distinct quantities: prediction in [0,1], and illustrative signed-filtered evidence magnitude
# (arbitrary units). Width never has the same numerical interpretation above and below.
model<-data.frame(i=c(2,3,4,10,11,12,20,21),j=c(31,30,29,18,17,16,28,27),p=c(.78,.66,.53,.92,.85,.74,.47,.58))
obs<-data.frame(i=c(2,3,10,11,20,7),j=c(31,30,18,17,28,25),support=c(4.1,2.0,6.5,5.8,2.7,3.0))
X<-function(k)map(k,1,32,85,612); mid<-190
arc<-function(i,j,col,width,side) {
 t<-seq(0,pi,length.out=85); a<-X(i);b<-X(j)
 xy<-paste(sprintf("%.2f,%.2f",(a+b)/2-(b-a)/2*cos(t),mid+side*(b-a)*.205*sin(t)),collapse=" ")
 emit('<polyline points="%s" fill="none" stroke="%s" stroke-width="%.2f"/>',xy,col,width)
}
for(k in seq_len(nrow(model)))arc(model$i[k],model$j[k],pal[1],.45+2.8*model$p[k],-1)
for(k in seq_len(nrow(obs)))arc(obs$i[k],obs$j[k],pal[2],.45+.41*obs$support[k],1)
line(X(1),mid,X(32),mid,"#283441")
key(82,77,pal[1],"Upper arcs: pairing probability");key(363,77,pal[2],"Lower arcs: experimental support (a.u.)")
ticks(c(1,8,16,24,32),X,285,"Nucleotide position (nt)")

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"rna-evidence-arcs-alt.svg",useBytes=TRUE)
