# Grouped and pooled prediction agreement | Simulated example; base R only.
# Design reference: https://link.springer.com/article/10.1186/s13059-023-02899-9/figures/4
# Run: Rscript group-pooled-agreement-alt.R [output.svg]

args <- commandArgs(trailingOnly = TRUE)
file <- if(length(args)) args[1] else "group-pooled-agreement-alt.svg"
S <- '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440"><rect width="720" height="440" fill="white"/>'
add <- function(fmt, ...) S <<- c(S,sprintf(fmt,...))
line <- function(x,y,X,Y,col="#596574",w=1,dash="") add('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,X,Y,col,w,dash)
lab <- function(x,y,label,size=13,anchor="middle",color="#182230",bold=FALSE) add('<text x="%.2f" y="%.2f" font-family="Arial, Helvetica, sans-serif" font-size="%.2f" text-anchor="%s" fill="%s" font-weight="%s">%s</text>',x,y,size,anchor,color,if(bold)"bold"else"normal",label)
dot <- function(x,y,r,col,alpha=1) add('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',x,y,r,col,alpha)
head <- function(title, note) {lab(62,43,title,21,"start",bold=TRUE); lab(62,66,note,12,"start","#526174")}
C <- c("#635193","#B05532","#1A746E","#62646B")

head("Prediction agreement within and across groups","Simulated | Identical axes across all three panels")
set.seed(22); u <- runif(60,.08,.28); v <- runif(60,.55,.85)
x <- c(u,v); y <- pmin(1,pmax(0,c(.26 + .18*u,.57 + .22*v)+rnorm(120,0,.047)))
for(panel in 1:3){
  o<-c(75,284,493)[panel]; t<-127; s<-154
  i<-list(1:60,61:120,1:120)[[panel]]
  lab(o+s/2,t-12,c("DRACH","Non-DRACH","Pooled")[panel],14,bold=TRUE)
  for(b in c(0,.5,1)) {lab(o+b*s,t+s+17,format(b,nsmall=1),11);lab(o-7,t+s-b*s+4,format(b,nsmall=1),11,"end")}
  line(o,t+s,o+s,t,"#8e99a8",1,"4 3")
  for(j in i) dot(o+x[j]*s,t+s-y[j]*s,2.3,C[1+(j>60)],.58)
  for(kk in 0:1){line(o,t+kk*s,o+s,t+kk*s);line(o+kk*s,t,o+kk*s,t+s)}
  lab(o+9,t+19,sprintf("PCC = %.2f",cor(x[i],y[i])),11,"start")
  lab(o+s/2,316,"Measured fraction",12)
}
lab(27,114,"Predicted fraction",11,"start")
lab(360,374,"Dashed line: identity, not a fitted calibration curve",12)

writeLines(c(S,"</svg>"),file,useBytes=TRUE)
