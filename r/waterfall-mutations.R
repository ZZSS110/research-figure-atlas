# 模拟数据；不代表真实队列、论文结果或实测生物学效应。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(146)
variant <- "default"  # 改成 "alt" 可切换配色
tag_scale <- 7.4 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.4 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.23 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.10 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.35 * tag_scale))
pal <- c("#4167B1", "#D95A45", "#168578")
if (variant == "alt") pal <- c("#654A92", "#CD7733", "#2E88AA")

# 每个基因–样本可以同时有多种事件，二值三维表并非互斥分类。
# 边际计数统计至少一种事件的独立单位，不把同格共存类型重复累加。
genes <- c("TP53","KRAS","PIK3CA","PTEN","STK11","ATM","EGFR")
samples <- sprintf("S%02d",1:14)
classes <- c("Missense","Truncating","Amplification")
ng <- length(genes); ns <- length(samples)
pr <- matrix(c(.38,.15,.05, .43,.06,.03, .17,.08,.15, .14,.23,.06,
               .13,.16,.03, .11,.16,.06, .15,.04,.26),nrow=ng,byrow=TRUE)
event <- array(FALSE,dim=c(ng,ns,length(classes)),dimnames=list(genes,samples,classes))
for (k in seq_along(classes)){
  event[,,k] <- matrix(as.logical(rbinom(ng*ns,1,rep(pr[,k],ns))),nrow=ng)
}
event["TP53","S01",c("Missense","Truncating")] <- TRUE
event["EGFR","S04",c("Missense","Amplification")] <- TRUE
altered <- apply(event,c(1,2),any)
samples <- colnames(altered)[order(-colSums(altered),colnames(altered))]
event <- event[,samples,,drop=FALSE]
altered <- altered[,samples,drop=FALSE]
rows <- setNames(ng:1,genes)
cells <- expand.grid(gene=genes,sample=samples,stringsAsFactors=FALSE)
cells$x <- match(cells$sample,samples); cells$y <- rows[cells$gene]
active <- which(event,arr.ind=TRUE)
d <- data.frame(gene=genes[active[,1]],sample=samples[active[,2]],alteration=classes[active[,3]])
d$alteration <- factor(d$alteration,levels=classes)
d$x <- match(d$sample,samples); d$y <- rows[d$gene]
d$slot <- as.integer(d$alteration)
# 每个类别固定一条纵向色带，同一格中任意两类可共存，类别位置不变。
d$left <- d$x-.43+(d$slot-1)*(.86/length(classes))
d$right <- d$x-.43+d$slot*(.86/length(classes))
column <- data.frame(x=seq_len(ns),count=colSums(altered))
column$lower <- ng+.65
column$upper <- column$lower+1.16*column$count/max(1,column$count)
row <- data.frame(y=rows,count=rowSums(altered))
row$left <- ns+.73
row$right <- row$left+1.65*row$count/max(1,row$count)
marginal <- "#66768A"; names(pal) <- classes
p <- ggplot() +
  geom_tile(data=cells,aes(x,y),width=.89,height=.85,fill="#edf1f4") +
  geom_rect(data=d,aes(xmin=left,xmax=right,ymin=y-.40,ymax=y+.40,fill=alteration),
            colour=NA) +
  geom_rect(data=column,aes(xmin=x-.29,xmax=x+.29,ymin=lower,ymax=upper),
            fill=marginal) +
  geom_text(data=column,aes(x,upper+.12,label=count),vjust=0,family="Arial",
            size=5.05*tag_scale/ggplot2::.pt,colour="#394655") +
  geom_rect(data=row,aes(xmin=left,xmax=right,ymin=y-.20,ymax=y+.20),fill=marginal) +
  geom_text(data=row,aes(right+.12,y,label=count),hjust=0,family="Arial",
            size=5.05*tag_scale/ggplot2::.pt,colour="#394655") +
  annotate("text",x=1-.37,y=ng+2.57,label="Altered genes per sample",
           family="Arial",size=5.2*tag_scale/ggplot2::.pt,hjust=0,colour="#394655") +
  annotate("text",x=ns+.72,y=ng+.59,label="Sample count",family="Arial",
           size=5.2*tag_scale/ggplot2::.pt,hjust=0,colour="#394655") +
  scale_fill_manual(values=pal) +
  scale_x_continuous(breaks=seq_len(ns),labels=samples,limits=c(.45,ns+3.38),expand=c(0,0)) +
  scale_y_continuous(breaks=ng:1,labels=genes,limits=c(.49,ng+2.85),expand=c(0,0)) +
  labs(x="Tumor sample",y=NULL,caption="Gray tile: no event. Colors can co-occur.\nMarginal bars count altered genes (top) or samples (right).") +
  theme_atlas + theme(axis.line=element_blank(),axis.ticks=element_blank())

# 英文 Arial 保留为可编辑文本；若没有 Arial，系统匹配字体仅用于计算字宽。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight="bold")$path[1])
svglite::svglite("waterfall-mutations.svg", width=7.4, height=4.8, bg="white",
                 fix_text_size=FALSE, user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
