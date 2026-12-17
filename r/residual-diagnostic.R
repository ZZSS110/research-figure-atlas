# 模拟数据，用于示范评估流程，不代表任何真实测序或模型性能。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改成 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 9, 10),
        plot.subtitle = element_text(colour = "#405066", size = 9, margin = margin(b = 7)),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#4167B1", "#D95342")
if (variant == "alt") pal <- c("#168579", "#8944A6")

# 真实拟合 lm；合成值的非线性用来展示残差趋势，不代表模型已适合。
n <- 240;x <- runif(n,1,12)
d <- data.frame(x,y=1.45*x+.20*(x-7)^2+rnorm(n,sd=.65+.11*x))
fit <- lm(y~x,data=d)
q <- data.frame(fitted=fitted(fit),residual=residuals(fit))
p <- ggplot(q,aes(fitted,residual))+
 geom_hline(yintercept=0,colour="#6F7F92",linetype=2,linewidth=.56)+
 geom_point(colour=pal[1],size=1.75,alpha=.66,stroke=0)+
 geom_smooth(method="loess",formula=y~x,se=FALSE,colour=pal[2],linewidth=.83)+
 labs(x="Fitted value",y="Residual",
      subtitle="Linear fit; the smooth line checks the residual mean pattern")+theme_atlas

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("residual-diagnostic.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
