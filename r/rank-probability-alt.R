# Bootstrap rank probabilities | Simulated example; base R only.
# Design reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC7841186/#Fig5
# Run: Rscript rank-probability-alt.R [output.svg]

args <- commandArgs(trailingOnly = TRUE)
file <- if(length(args)) args[1] else "rank-probability-alt.svg"
S <- '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440"><rect width="720" height="440" fill="white"/>'
add <- function(fmt, ...) S <<- c(S,sprintf(fmt,...))
line <- function(x,y,X,Y,col="#596574",w=1,dash="") add('<line x1="%.2f" y1="%.2f" x2="%.2f" y2="%.2f" stroke="%s" stroke-width="%.2f" stroke-dasharray="%s"/>',x,y,X,Y,col,w,dash)
lab <- function(x,y,label,size=13,anchor="middle",color="#182230",bold=FALSE) add('<text x="%.2f" y="%.2f" font-family="Arial, Helvetica, sans-serif" font-size="%.2f" text-anchor="%s" fill="%s" font-weight="%s">%s</text>',x,y,size,anchor,color,if(bold)"bold"else"normal",label)
dot <- function(x,y,r,col,alpha=1) add('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s" opacity="%.2f"/>',x,y,r,col,alpha)
head <- function(title, note) {lab(62,43,title,21,"start",bold=TRUE); lab(62,66,note,12,"start","#526174")}
C <- c("#635193","#B05532","#1A746E","#62646B")

head("Benchmark rank probabilities","Simulated | Paired bootstrap over shared test cases")
P <- rbind(c(.72,.24,.04,0),c(.25,.61,.13,.01),c(.03,.14,.65,.18),c(0,.01,.18,.81))
for(j in 1:4){x<- c(200,315,430,545)[j];line(x,112,x,346,"#e0e5ed");lab(x,100,paste("Rank",j))}
for(i in 1:4){y<- c(145,205,265,325)[i];lab(120,y+4,paste("Method",LETTERS[i]),13,"end");for(j in 1:4){x<-c(200,315,430,545)[j];v<-P[i,j];if(v>0)dot(x,y,sqrt(v)*23,C[i],.85);lab(x,y+29,if(v>0)paste0(round(100*v),"%")else"--",10)}}
lab(370,396,"Circle area represents frequency across bootstrap resamples",13)

writeLines(c(S,"</svg>"),file,useBytes=TRUE)
