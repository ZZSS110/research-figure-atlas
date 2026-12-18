# Ranking rule sensitivity | Simulated example; base R only.
# Design reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC7841186/#Fig4
# Run: Rscript rank-sensitivity-alt.R [output.svg]

args <- commandArgs(trailingOnly = TRUE)
file <- if(length(args)) args[1] else "rank-sensitivity-alt.svg"
S <- '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440"><rect width="720" height="440" fill="white"/>'
add <- function(fmt, ...) S <<- c(S,sprintf(fmt,...))
line <- function(x,y,X,Y,col="#596574",w=1,dash="") add('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,X,Y,col,w,dash)
lab <- function(x,y,label,size=13,anchor="middle",color="#182230",bold=FALSE) add('<text x="%.2f" y="%.2f" font-family="Arial, Helvetica, sans-serif" font-size="%.2f" text-anchor="%s" fill="%s" font-weight="%s">%s</text>',x,y,size,anchor,color,if(bold)"bold"else"normal",label)
dot <- function(x,y,r,col,alpha=1) add('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',x,y,r,col,alpha)
head <- function(title, note) {lab(62,43,title,21,"start",bold=TRUE); lab(62,66,note,12,"start","#526174")}
C <- c("#635193","#B05532","#1A746E","#62646B")

head("Sensitivity to ranking rules","Simulated | Each line tracks the same method")
P <- rbind(c(1,3,1),c(2,1,3),c(3,2,2),c(4,4,4))
X<-c(185,365,545); Y <- c(121,181,241,301)
for(j in 1:3){line(X[j],104,X[j],320,"#e1e6ee");lab(X[j],350,c("Mean score","Median score","Mean case rank")[j])}
for(j in 1:4)lab(100,Y[j]+4,paste("Rank",j),12,"end")
for(i in 1:4){for(j in 1:2)line(X[j],Y[P[i,j]],X[j+1],Y[P[i,j+1]],C[i],3);for(j in 1:3)dot(X[j],Y[P[i,j]],4.6,C[i]);lab(568,Y[P[i,3]]+4,paste("Method",LETTERS[i]),12,"start",C[i])}
lab(365,391,"Ranking rule",13)

writeLines(c(S,"</svg>"),file,useBytes=TRUE)
