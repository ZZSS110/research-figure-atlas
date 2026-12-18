# 转录本分区修饰位点比例图 | Fig. 1G design reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC11338438/figure/btae495-F1/
pal <- c("#62538B","#287C73","#AD5B28")
heading <- "Modification sites along transcript regions"
subtitle <- "Each region is scaled separately; the gap denotes a bin with no tested sites."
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
# Simulate a count table of tested and positive sites; calculate fractions per bin.
# All untested bins are missing, not zero. Positive-site fraction != mean read stoichiometry.
rates <- function(k,n,theta) { stopifnot(length(k)==length(n),all(n>=0)); y<-rep(NA_real_,length(k)); ok<-n>0; y[ok]<-round(n[ok]*theta[ok])/n[ok]; y }
series <- function(px,py,col) { for(i in seq_along(px)) if(is.finite(py[i])){
 if(i>1&&is.finite(py[i-1]))line(px[i-1],py[i-1],px[i],py[i],col,1.4)
 point(px[i],py[i],2.8,col)} }
u<-seq(.05,2.95,by=.1); n<-as.integer(70+30*(1+cos(u*4))); n[7]<-0
sites<-rates(u,n,.08+.30*exp(-((u-2.05)/.40)^2)+.025*(1+sin(4*u)))
X<-function(k)map(k,0,3,87,632);Y<-function(s)map(s,0,.5,273,100)
for(k in 0:2){rect(X(k),85,X(1)-X(0),15,c("#E5EAF0","#D9E5EC","#E5EAF0")[k+1]);lab(X(k+.5),97,c("5' UTR","CDS","3' UTR")[k+1],11,"middle")}
for(k in c(0,.1,.2,.3,.4,.5)){line(X(0),Y(k),X(3),Y(k),"#E2E7EB");lab(76,Y(k)+4,paste0(100*k,"%"),11,"end")}
for(k in 1:2)line(X(k),100,X(k),273,"#8994A0",1,"3,3")
series(X(u),Y(sites),pal[1]);ticks(0:3,X,273,"Normalized position (equal region spans)")
lab(24,186,"Positive / tested sites",13,"middle",angle=-90)

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"metatranscript-tested-sites-alt.svg",useBytes=TRUE)
