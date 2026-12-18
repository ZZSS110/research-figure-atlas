# Input context ablation | Simulated example; base R only.
# Design reference: https://link.springer.com/article/10.1186/s13059-023-02899-9/figures/3
# Run: Rscript input-window-ablation-alt.R [output.svg]

args <- commandArgs(trailingOnly = TRUE)
file <- if(length(args)) args[1] else "input-window-ablation-alt.svg"
S <- '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440"><rect width="720" height="440" fill="white"/>'
add <- function(fmt, ...) S <<- c(S,sprintf(fmt,...))
line <- function(x,y,X,Y,col="#596574",w=1,dash="") add('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,X,Y,col,w,dash)
lab <- function(x,y,label,size=13,anchor="middle",color="#182230",bold=FALSE) add('<text x="%.2f" y="%.2f" font-family="Arial, Helvetica, sans-serif" font-size="%.2f" text-anchor="%s" fill="%s" font-weight="%s">%s</text>',x,y,size,anchor,color,if(bold)"bold"else"normal",label)
dot <- function(x,y,r,col,alpha=1) add('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',x,y,r,col,alpha)
head <- function(title, note) {lab(62,43,title,21,"start",bold=TRUE); lab(62,66,note,12,"start","#526174")}
C <- c("#635193","#B05532","#1A746E","#62646B")

head("Input context ablation","Simulated | One trained model and one held-out set")
X<-c(100,218,336,454,572);Y<-function(q) 346-(q-.2)*445
for(q in seq(.2,.7,.1)){line(100,Y(q),572,Y(q),"#e1e6ee");lab(88,Y(q)+4,format(q,nsmall=1),12,"end")}
line(100,120,100,346);line(100,346,572,346)
P<-rbind(c(.34,.46,.53,.57,.59),c(.25,.31,.40,.45,.45))
for(i in 1:2){for(j in 1:4)line(X[j],Y(P[i,j]),X[j+1],Y(P[i,j+1]),C[i],3);for(j in 1:5)dot(X[j],Y(P[i,j]),4.5,C[i]);lab(580,Y(P[i,5])+4,c("Across genes","Across conditions")[i],11,"start",C[i])}
for(j in 1:5)lab(X[j],365,c("0.5","1","2","4","8")[j],12)
lab(336,391,"Retained context (kb)",13);lab(63,104,"Explained variance",12,"start")

writeLines(c(S,"</svg>"),file,useBytes=TRUE)
