# Independent synthetic condition totals; the original Atlas isoform-alluvial fixture.
# install.packages(c("ggplot2", "ggalluvial", "svglite", "systemfonts"))
# Method: https://corybrunson.github.io/ggalluvial/reference/geom_alluvium.html
library(ggplot2)
library(ggalluvial)
out <- "isoform-alluvial-ggalluvial-alt.svg"
pal <- c("Isoform A"="#584981", "Isoform B"="#8F5527", "Isoform C"="#286784")
condition <- c("Control","Stress","Recovery")
iso <- names(pal)
counts <- matrix(c(370,190,140, 245,390,165, 456,170,224), nrow=3, byrow=TRUE,
                 dimnames=list(condition,iso))
totals <- rowSums(counts)
d <- as.data.frame(as.table(counts))
names(d) <- c("condition","isoform","n")
d$x <- as.integer(d$condition)
d$share <- d$n / totals[d$x]
stopifnot(all(abs(tapply(d$share,d$x,sum)-1)<1e-12))
# reverse=FALSE fixes level order bottom-to-top at every axis, even when ranks change.
p <- ggplot(d, aes(x=x, y=share, stratum=isoform, alluvium=isoform, fill=isoform)) +
  geom_alluvium(width=.36, curve_type="sine", segments=60, reverse=FALSE,
                alpha=.38, colour=NA) +
  geom_stratum(width=.36, reverse=FALSE, linewidth=.35, colour="white") +
  geom_text(stat="stratum", aes(label=after_stat(sprintf("%.1f%%",count*100))),
            reverse=FALSE, family="Arial", size=3.35, colour="white") +
  scale_fill_manual(values=pal, breaks=iso, name=NULL) +
  scale_x_continuous(breaks=1:3, labels=paste0(condition,"\n","n = ",totals),
                     expand=expansion(add=.22)) +
  scale_y_continuous(breaks=seq(0,1,.25), labels=scales::label_percent(accuracy=1),
                     expand=expansion(mult=c(0,.01))) +
  labs(x=NULL, y="Within-condition share",
       caption="Each column is normalized separately. Ribbons link labels, not individual molecules.") +
  guides(fill=guide_legend(override.aes=list(alpha=1,colour=NA))) +
  theme_minimal(base_family="Arial",base_size=11) +
  theme(panel.grid=element_blank(), axis.text=element_text(colour="#394651"),
        legend.position="top", legend.justification="left",
        legend.margin=margin(0,0,3,0), legend.key.size=grid::unit(3.6,"mm"),
        axis.title.y=element_text(size=10,margin=margin(r=5)),
        axis.text.x=element_text(size=9, lineheight=1.06),
        plot.caption=element_text(hjust=0,size=8.5,colour="#465461",margin=margin(t=9)),
        plot.margin=margin(7,12,6,9))
arial <- list(plain=systemfonts::match_fonts("Arial")$path[1],
              bold=systemfonts::match_fonts("Arial",weight="bold")$path[1])
svglite::svglite(out,width=6.35,height=3.95,bg="white",
                 fix_text_size=FALSE,user_fonts=list(Arial=arial))
print(p)
invisible(dev.off())
