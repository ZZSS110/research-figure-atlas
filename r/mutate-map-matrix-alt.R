# 突变–探测响应矩阵 | Fig. 3a design reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC3725140/#F3
pal <- c("#815B95","#4A897E","#293846")
heading <- "Mutate-and-map response matrix"
subtitle <- "A substitution-by-readout matrix with independently supplied reference pairs."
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
# Asymmetric synthetic perturbation response. Rows represent substitutions, columns measured residues.
N<-27; z<-outer(1:N,1:N,function(i,j) .06*sin(i*1.1+j*.8)+.08*cos(i*.7-j*1.1)+.5*exp(-abs(i-j)))
contacts<-rbind(c(4,21),c(5,20),c(6,19),c(12,25),c(13,24))
for(k in 1:nrow(contacts)){i<-contacts[k,1];j<-contacts[k,2]; z[i,j]<-c(2.4,2.8,2.1,2.9,2.3)[k];z[j,i]<-c(.30,1.4,.1,.8,.4)[k]}
z[9,23]<-2.6;z[20,10]<-1.1
# Draw a diverging gradient with a fixed, labelled asymmetric score interval.
heat<-grDevices::colorRampPalette(c(pal[2],"#F7F7F7",pal[1]))(201)
colZ<-function(s)heat[1+round(100*(1+max(-1,min(1,s/3))))]
xx<-124;yy<-72;d<-8.1
for(i in 1:N) for(j in 1:N) rect(xx+(j-1)*d,yy+(i-1)*d,d+.01,d+.01,colZ(z[i,j]))
for(k in 1:nrow(contacts)) {i<-contacts[k,1];j<-contacts[k,2];rect(xx+(j-1)*d,yy+(i-1)*d,d,d,"none","#172735",1.25)}
ticks(c(1,7,14,21,27),function(j)xx+(j-.5)*d,yy+N*d,"Probed nucleotide")
for(i in c(1,7,14,21,27))lab(xx-8,yy+(i-.5)*d+4,i,11,"end")
lab(80,180,"Mutated position",13,"middle",angle=-90)
lab(387,115,"Response (Z-score)",13,weight="bold")
for(k in 0:59)rect(388+k*3,136,3.1,11,colZ(-3+6*k/59))
for(k in 0:2)lab(388+90*k,167,c("-3","0","+3")[k+1],11,"middle")
rect(388,202,11,11,"white","#172735",1.25);lab(405,212,"Reference pair",12)
lab(388,248,"Rows are perturbations;",13);lab(388,267,"columns are readouts.",13)

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"mutate-map-matrix-alt.svg",useBytes=TRUE)
