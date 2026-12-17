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

# 对模拟连续数值特征和结局标准化，再拟合普通最小二乘及 t 区间。
# 模型条件下的系数不证明因果，系数排序也不等同于普遍特征重要性。
n <- 220;m <- matrix(rnorm(n*6),nrow=n)
colnames(m) <- c("coverage","quality","length","gc","noiseA","noiseB")
m[,2] <- m[,2]*.8+.55*m[,1]
s <- scale(m); y <- as.vector(scale(s%*%c(.39,.22,-.24,.10,0,.03)+rnorm(n,sd=.88)))
fit <- lm(y~.,data=data.frame(y,s))
v <- coef(fit)[-1]; c95 <- confint(fit)[-1,,drop=FALSE]
labels <- c("Coverage","Mean quality","Read length","GC fraction","Noise feature A","Noise feature B")
q <- data.frame(feature=labels,estimate=unname(v),lo=c95[,1],hi=c95[,2])
q$flag <- factor(ifelse(q$lo>0 | q$hi<0,"Interval excludes zero","Interval includes zero"),
                  levels=c("Interval excludes zero","Interval includes zero"))
p <- ggplot(q,aes(estimate,reorder(feature,estimate),colour=flag))+
 geom_vline(xintercept=0,colour="#8393A6",linetype=2,linewidth=.57)+
 geom_errorbar(aes(xmin=lo,xmax=hi),orientation="y",width=.14,linewidth=.70)+
 geom_point(aes(shape=flag),size=2.8)+
 scale_colour_manual(values=pal)+scale_shape_manual(values=c(16,17))+
 labs(x="Standardized coefficient (95% CI)",y=NULL,
      subtitle="Multiple linear regression fitted to synthetic data")+theme_atlas+
 theme(axis.line.y=element_blank(),axis.ticks.y=element_blank())

# SVG 保留可编辑文字，不固定 textLength；本机没有 Arial 时使用系统度量替代。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("feature-coefficients.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
