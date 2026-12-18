# 异构体结构域与使用率联合图 | Fig. 1A design reference: https://academic.oup.com/nargab/article/5/3/lqad084/7279033
pal <- c("#62538B","#287C73","#AD5B28")
heading <- "Isoform structure and usage"
subtitle <- "Aligned exon models and annotated domain segments beside condition-specific usage."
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
# Toy gene, two conditions; usage within this gene sums to 1 separately in each condition.
model <- list(A=matrix(c(1,120,245,355,450,545),3,byrow=TRUE),
              B=matrix(c(1,120,285,355,450,545),3,byrow=TRUE))
fraction <- matrix(c(.72,.25,.28,.75),2,byrow=TRUE)
stopifnot(all(abs(colSums(fraction)-1)<1e-9))
X <- function(z)map(z,1,545,96,397)
key(96,80,pal[1],"Annotated domain");key(350,80,pal[2],"Condition 1");key(501,80,pal[3],"Condition 2")
lab(96,117,"Transcript model",15,weight="bold");lab(455,117,"Within-gene usage",15,weight="bold")
for(i in 1:2){
 y <- c(165,244)[i]; lab(25,y+4,paste("Isoform",LETTERS[i]),13)
 line(X(1),y,X(545),y)
 for(j in 1:3){r<-model[[i]][j,];rect(X(r[1]),y-8,X(r[2])-X(r[1]),16,"#8895A2")}
 r <- model[[i]][2,];rect(X(r[1]),y-8,X(min(330,r[2]))-X(r[1]),16,pal[1])
 for(k in 1:2){yp<-y-8+16*(k-1); w<-145*fraction[i,k]
 rect(455,yp-5,145,8,"#E9EDF1");rect(455,yp-5,w,8,pal[k+1]);lab(608,yp+2,paste0(round(100*fraction[i,k]),"%"),11)}
}
ticks(c(1,150,300,450,545),X,274,"Locus position (bp)")

lab(25,356,"Simulated data  |  Design example",11,color="#667380"); emit("</svg>")
writeLines(out,"isoform-domain-usage-alt.svg",useBytes=TRUE)
