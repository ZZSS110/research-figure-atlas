# Two-component ablation interaction | Simulated example; base R only.
# Design reference: https://link.springer.com/article/10.1186/s12859-024-05841-3#Sec12
# Run: Rscript ablation-interaction-alt.R [output.svg]

args <- commandArgs(trailingOnly = TRUE)
file <- if(length(args)) args[1] else "ablation-interaction-alt.svg"
S <- '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440"><rect width="720" height="440" fill="white"/>'
add <- function(fmt, ...) S <<- c(S,sprintf(fmt,...))
line <- function(x,y,X,Y,col="#596574",w=1,dash="") add('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,X,Y,col,w,dash)
lab <- function(x,y,label,size=13,anchor="middle",color="#182230",bold=FALSE) add('<text x="%.2f" y="%.2f" font-family="Arial, Helvetica, sans-serif" font-size="%.2f" text-anchor="%s" fill="%s" font-weight="%s">%s</text>',x,y,size,anchor,color,if(bold)"bold"else"normal",label)
dot <- function(x,y,r,col,alpha=1) add('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',x,y,r,col,alpha)
head <- function(title, note) {lab(62,43,title,21,"start",bold=TRUE); lab(62,66,note,12,"start","#526174")}
C <- c("#635193","#B05532","#1A746E","#62646B")

head("Two-component ablation interaction","Simulated | Four configurations evaluated on shared rows")
X<-c(180,470); Y<-function(q) 332-(q-.69)*3050
for(q in seq(.69,.75,.02)){line(180,Y(q),470,Y(q),"#e1e6ee");lab(164,Y(q)+4,sprintf("%.2f",q),12,"end")}
line(180,140,180,332); line(180,332,470,332)
P <- rbind(c(.70,.74),c(.73,.72))
for(i in 1:2){line(X[1],Y(P[i,1]),X[2],Y(P[i,2]),C[i],3);for(j in 1:2)dot(X[j],Y(P[i,j]),5,C[i]); lab(486,Y(P[i,2])+4,c("Without B: +0.040","With B: -0.010")[i],13,"start",C[i])}
lab(130,125,"AP",13,"start");lab(180,359,"Without A",13);lab(470,359,"With A",13)
lab(325,395,"Interaction on the AP scale: -0.050",13)

writeLines(c(S,"</svg>"),file,useBytes=TRUE)
