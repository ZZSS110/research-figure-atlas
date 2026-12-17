# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts"))
library(ggplot2)
set.seed(420)
variant <- "default"  # 可改为 "alt" 切换配色
theme_atlas <- theme_classic(base_size = 13, base_family = "Arial") +
  theme(axis.line = element_line(colour = "#3F4654", linewidth = 0.38),
        axis.text = element_text(colour = "#394655", size = 10),
        axis.title = element_text(colour = "#202937", size = 12),
        axis.ticks = element_line(colour = "#3F4654", linewidth = 0.35),
        plot.margin = margin(10, 14, 9, 10),
        legend.position = "top", legend.title = element_blank(),
        legend.text = element_text(size = 10))
pal <- c("#4167B1", "#213C6C")
if (variant == "alt") pal <- c("#168579", "#195852")

# 输入：每个元素一行，各列为 TRUE/FALSE 集合成员关系。
# 柱高是精确交集：有标记的集合都在内，未标记的集合都不在内；忽略空元素。
set_names <- c("Pipeline A", "Pipeline B", "Pipeline C", "Pipeline D")
patterns <- rbind(c(1,1,1,1), c(1,1,0,0), c(0,1,1,0), c(1,0,0,0),
                  c(0,0,0,1), c(1,1,1,0), c(0,0,1,1), c(0,1,0,0),
                  c(1,0,1,1), c(0,0,1,0))
members <- patterns[rep(seq_len(nrow(patterns)), c(106,73,46,41,29,25,17,14,9,8)), ]
colnames(members) <- set_names
# members <- as.matrix(read.csv("memberships.csv", row.names = 1))
stopifnot(all(members %in% c(0,1)))
members <- members[rowSums(members) > 0, , drop = FALSE]
keys <- apply(members, 1, paste0, collapse = "")
cnt <- sort(table(keys), decreasing = TRUE)
cnt <- head(cnt, 10)
key_matrix <- t(vapply(strsplit(names(cnt), "", fixed = TRUE), as.integer, integer(ncol(members))))
q <- data.frame(x = seq_along(cnt), count = as.vector(cnt))
row_y <- -(seq_len(ncol(members))) * max(q$count) * .11
mat <- expand.grid(x = seq_along(cnt), set = seq_len(ncol(members)))
mat$on <- as.logical(as.vector(key_matrix))
mat$y <- row_y[mat$set]
seg <- aggregate(y ~ x, mat[mat$on, ], range)
seg$lower <- seg$y[,1]; seg$upper <- seg$y[,2]
p <- ggplot() +
  geom_col(data = q, aes(x, count), width = .67, fill = pal[1]) +
  geom_text(family = "Arial", data = q, aes(x, count + 4, label = count), size = 3.1, colour = "#344054") +
  geom_hline(yintercept = 0, colour = "#8A98A9", linewidth = .48) +
  geom_hline(yintercept = row_y, colour = "#E3E9EE", linewidth = .35) +
  geom_point(data = mat, aes(x, y), colour = "#D7DFE8", size = 2.25) +
  geom_segment(data = seg, aes(x, lower, xend = x, yend = upper), colour = pal[2], linewidth = .64) +
  geom_point(data = mat[mat$on, ], aes(x, y), colour = pal[2], size = 2.7) +
  scale_x_continuous(breaks = NULL, expand = expansion(add = .58)) +
  scale_y_continuous(breaks = c(row_y, pretty(c(0, max(q$count)))),
                     labels = function(z) ifelse(z < 0, colnames(members)[match(z,row_y)], z)) +
  labs(x = "Exact intersections", y = "Number of shared calls") + theme_atlas +
  theme(axis.ticks.y = element_blank(), axis.line.y = element_blank())

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("upset.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
