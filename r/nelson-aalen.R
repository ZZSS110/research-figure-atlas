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
calc <- function(label, rate) {
 a <- rexp(110,rate); b <- runif(110,6,22); time <- pmin(a,b,16)
 u <- sort(unique(time[a==time]))
 h <- c(0,cumsum(sapply(u,function(i) sum(time==i & a==time) / sum(time>=i))))
 data.frame(t=c(0,u,16),y=c(h,tail(h,1)),grp=label)
}
d <- rbind(calc("Group A",.052),calc("Group B",.092))
p <- ggplot(d,aes(t,y,colour=grp,linetype=grp)) + geom_step(linewidth=.85) +
 scale_colour_manual(values=pal[1:2]) + labs(x="Follow-up (months)",y="Cumulative hazard",subtitle="Nelson-Aalen estimator; simulated right-censored data")
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("nelson-aalen.svg", width = 6.3, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
