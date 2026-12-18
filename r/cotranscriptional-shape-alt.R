# 共转录 SHAPE 反应性三角热图 | Fig. 2b design reference: https://www.nature.com/articles/nsmb.3316/figures/2
pal <- c("#9C81AE","#482959","#C5B3CC")
heading <- "Cotranscriptional reactivity"
subtitle <- "The untranscribed region is blank; selected rows use a common response scale."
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
# One row per nascent RNA length, not elapsed time. Untranscribed positions have no value.
N <- 36; lengths <- 7:N
react <- function(i,n) pmin(1,pmax(0,.14+.11*cos(i*1.49)+.62*exp(-((i-10)/3.5)^2)*(n<23)+.68*exp(-((i-20)/3.1)^2)*(n>=23)+.25*exp(-((i-30)/4)^2)))
heat <- grDevices::colorRampPalette(c("#F2F3F2",pal[1],pal[2]))(101)
x0<-83; y0<-292; dx<-10; dy<-7.1
for(n in lengths) for(i in 1:n) rect(x0+(i-1)*dx,y0-(n-6)*dy,dx+.02,dy+.02,heat[1+round(100*react(i,n))])
for(n in c(7,14,21,28,36)) lab(x0-9,y0-(n-6-.5)*dy+4,n,11,"end")
for(i in c(1,9,18,27,36)) lab(x0+(i-.5)*dx,y0+17,i,11,"middle")
lab(260,330,"Nucleotide position",13,"middle");lab(28,187,"Nascent transcript length (nt)",13,"middle",angle=-90)
lab(538,78,"Selected rows",13,"middle",weight="bold")
for(k in 1:3){
 n <- c(15,23,36)[k]; base <- c(137,204,272)[k]; lab(466,base-34,paste0(n," nt"),11)
 for(i in 1:n) rect(466+(i-1)*4.85,base-30*react(i,n),4,30*react(i,n),heat[1+round(100*react(i,n))])
 line(466,base,640,base)
}
for(i in 0:39) rect(467+3*i,299,3.1,7,heat[1+round(100*i/39)])
lab(465,319,"0",10);lab(586,319,"1",10,"end");lab(530,333,"Reactivity",12,"middle")

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"cotranscriptional-shape-alt.svg",useBytes=TRUE)
