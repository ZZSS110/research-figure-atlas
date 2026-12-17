# Simulated teaching data; not results from the linked study.
# install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(458)
variant <- "default"
pal <- if (variant == "alt") c("#684498","#AA5F15","#137C73","#536D31") else c("#315D96","#B24935","#167D74","#815595")
theme_set(theme_classic(base_size = 12, base_family = "Arial") +
  theme(axis.text = element_text(colour = "#394252"),
        axis.line = element_line(linewidth = .38), axis.ticks = element_line(linewidth = .38),
        legend.title = element_blank(), legend.position = "top",
        plot.subtitle = element_text(size = 9, colour = "#394252"),
        plot.margin = margin(9, 15, 9, 9)))
one <- rexp(220,.055); two <- rexp(220,.040); cen <- runif(220,5,19)
time <- pmin(one,two,cen,14); ty <- ifelse(time==one,1L,ifelse(time==two,2L,0L))
u <- sort(unique(time[ty!=0L])); S <- 1; F1 <- F2 <- 0
d <- data.frame(t=0,one=0,total=0)
for(i in u){
  risk <- sum(time>=i); d1 <- sum(time==i & ty==1L); d2 <- sum(time==i & ty==2L)
  F1 <- F1+S*d1/risk; F2 <- F2+S*d2/risk; S <- S*(1-(d1+d2)/risk)
  d <- rbind(d,data.frame(t=i,one=F1,total=F1+F2))
}
d <- rbind(d,transform(tail(d,1),t=14))
left <- d[rep(seq_len(nrow(d)-1),each=2),]; left$t <- as.vector(rbind(head(d$t,-1),tail(d$t,-1)))
p <- ggplot(left,aes(t)) +
 geom_ribbon(aes(ymin=0,ymax=one,fill="Relapse")) +
 geom_ribbon(aes(ymin=one,ymax=total,fill="Death before relapse")) +
 geom_ribbon(aes(ymin=total,ymax=1,fill="Event-free")) +
 scale_fill_manual(values=c("Relapse"=pal[1],"Death before relapse"=pal[2],"Event-free"="#E8EDF2"),breaks=c("Relapse","Death before relapse","Event-free")) +
 scale_y_continuous(labels=scales::label_percent(),expand=c(0,0)) +
 labs(x="Follow-up (months)",y="Estimated probability",subtitle="Aalen-Johansen estimates; mutually exclusive first events")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("competing-stacked-cif.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
