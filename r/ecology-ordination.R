# 全部数据均为模拟，不代表任何论文或测序结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(416)
variant <- "default"  # 可改为 "alt" 切换配色
tag_scale <- 6.2 * 25.4 / 89
theme_atlas <- theme_classic(base_size = 6.1 * tag_scale, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = .38),
        axis.text = element_text(colour = "#394655", size = 5.45 * tag_scale),
        axis.title = element_text(colour = "#202937", size = 6.3 * tag_scale),
        axis.ticks = element_line(colour = "#3F4654", linewidth = .35),
        plot.margin = margin(10, 14, 10, 10),
        plot.subtitle = element_text(colour = "#405066", size = 5.25 * tag_scale, margin = margin(b = 7)),
        plot.caption = element_text(colour = "#405066", size = 5.1 * tag_scale, hjust = 0),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 5.45 * tag_scale))
pal <- c("#4167B1", "#D95342", "#168579")
if (variant == "alt") pal <- c("#6A4998", "#B56B28", "#2882A9")

# 行为样本，列为分类单元。相对丰度开方后的欧氏距离
# 是常用的 Hellinger distance（如采用含 1/sqrt(2) 的约定，仅统一缩放距离）。
type <- c("Forest","Meadow","Wetland")
group <- factor(rep(type,each=10),levels=type)
prior <- matrix(.70,nrow=3,ncol=42)
prior[1,1:11] <- 2.8; prior[2,14:25] <- 3.0; prior[3,30:42] <- 3.15
cts <- t(vapply(seq_along(group),function(i){
  pr <- rgamma(ncol(prior),shape=prior[as.integer(group[i]),]*.90)
  as.numeric(rmultinom(1,sample(1900:4200,1),pr))
},numeric(42)))
stopifnot(all(rowSums(cts)>0))
rel <- cts/rowSums(cts)
distance <- dist(sqrt(rel),method="euclidean")
fit <- cmdscale(distance,k=2,eig=TRUE)
keep <- fit$eig > max(fit$eig)*1e-10
stopifnot(sum(keep)>=2)
explained <- 100 * fit$eig[1:2] / sum(fit$eig[keep])
d <- data.frame(P1=fit$points[,1],P2=fit$points[,2],group)
ctr <- aggregate(cbind(P1,P2)~group,d,mean)
names(ctr)[2:3] <- c("cx","cy")
d <- merge(d,ctr,by="group",sort=FALSE)
names(pal) <- type
p <- ggplot(d,aes(P1,P2,colour=group,shape=group)) +
  geom_segment(aes(xend=cx,yend=cy),colour="#9AA6B4",alpha=.48,linewidth=.43,show.legend=FALSE) +
  geom_point(size=2.8,alpha=.87,stroke=0) +
  geom_point(data=ctr,aes(cx,cy,colour=group),inherit.aes=FALSE,shape=3,size=4,stroke=1.1,show.legend=FALSE) +
  scale_colour_manual(values=pal) + scale_shape_manual(values=c(16,17,15)) +
  coord_equal() +
  labs(x=sprintf("PCoA 1 (%.1f%%)",explained[1]),y=sprintf("PCoA 2 (%.1f%%)",explained[2]),
       caption="Hellinger distance. Crosses mark group centroids.") + theme_atlas

# 英文 Arial 字体可编辑。没有 Arial 时匹配系统字体度量，不改变 SVG 的 Arial 声明。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("ecology-ordination.svg", width = 6.2, height = 4.35, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
