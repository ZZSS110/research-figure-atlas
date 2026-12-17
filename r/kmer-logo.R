# 全部数值均为模拟数据，不代表论文结果。
# 初次运行：install.packages(c("ggplot2", "svglite", "systemfonts", "ggseqlogo"))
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
pal <- c("#168579", "#4167B1", "#DD8C31", "#D95342")
if (variant == "alt") pal <- c("#49A89A", "#2F86B3", "#CE7530", "#8B419A")

# 将模拟碱基排列画成信息量 logo；此例默认等频 DNA 背景，不是已验证 motif。
# 在存在非均一背景时，比较基于真实背景频率的信息量，而非硬套此示例。
alphabet <- c("A","C","G","T")
prob <- rbind(c(.27,.22,.23,.28), c(.15,.55,.13,.17), c(.82,.05,.08,.05),
              c(.08,.76,.08,.08), c(.06,.07,.82,.05), c(.22,.09,.14,.55),
              c(.57,.11,.13,.19), c(.23,.21,.30,.26), c(.25,.27,.22,.26))
cols <- lapply(seq_len(nrow(prob)), function(j)
  sample(alphabet, 280, replace = TRUE, prob = prob[j, ]))
seqs <- do.call(paste0, cols)
# seqs <- readLines("aligned_short_sequences.txt")
# 核苷酸使用 ggseqlogo 的缩放矢量字形；轴仍为可编辑的 Arial 文本。
g <- ggseqlogo::geom_logo(seqs, method = "bits", seq_type = "dna", plot = FALSE)
g <- g[order(g$order), ]
p <- ggplot(g, aes(x, y, fill = letter, group = interaction(position, letter))) +
  geom_polygon() +
  scale_fill_manual(values = setNames(pal, alphabet)) +
  scale_x_continuous(breaks = seq_len(nrow(prob))) +
  scale_y_continuous(limits = c(0, 2), breaks = 0:4 / 2, expand = expansion(mult = c(0, .045))) +
  labs(x = "Aligned position", y = "Information (bits)") + theme_atlas +
  theme(legend.position = "none")

# SVG 保留可编辑文字，不固定 textLength。
# 若没有 Arial，系统会选择替代字型供度量，SVG 仍声明 Arial。
arial <- list(plain = systemfonts::match_fonts("Arial")$path[1],
              bold = systemfonts::match_fonts("Arial", weight = "bold")$path[1])
svglite::svglite("kmer-logo.svg", width = 6, height = 4, bg = "white",
                 fix_text_size = FALSE, user_fonts = list(Arial = arial))
print(p)
invisible(dev.off())
