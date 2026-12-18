# 科研绘图图谱 · Research Figure Atlas

面向生物学与生物信息学的可检索科研图例：真实论文面板、模拟数据重绘、R 脚本、可编辑 SVG 与配色建议。本站不转载论文原图，参考图由出版社提供；示例不复现论文数据或分析结果。

[访问图谱](https://zzss110.github.io/research-figure-atlas/)

## 本地预览

```sh
python3 -m http.server 8000
```

在浏览器访问 http://localhost:8000/ 。静态网站无后端，搜索和收藏在浏览器中运行。

## 重绘

安装 R 依赖后运行对应脚本，见各脚本顶部说明：

```r
install.packages(c("ggplot2", "svglite", "systemfonts"))
```

`r/` 存放独立示例；`plots/` 存放预渲染 SVG；`data.js` 存放条目、配色与论文出处。可在 Inkscape 等软件中编辑 SVG 文字。示例图内的轴标签、注释和图例采用英文，SVG 文字声明 Arial；未嵌入字体。已安装 Arial 时使用 Arial，否则本机采用度量接近的回退字体。序列 Logo 中作为数据符号的碱基轮廓不是注释文本。各脚本顶部列出所需依赖和运行方法。

## 图形样式

图库共 185 个示例，原版与同图型变体可在详情互跳。图形以 [Nature 的制图指南](https://research-figure-guide.nature.com/figures/preparing-figures-our-specifications/) 为风格参考；最终投稿请按目标期刊复核尺幅与字号。

「算法评估」类包括 PR/ROC、校准、阈值扫描、配对基准、混淆矩阵和速度–性能权衡。图例数据全部模拟，不是论文的实际模型成绩。参见 [科研绘图 Skill](https://zzss110.github.io/research-figure-atlas/#skill)。

新版包含置信带折线、LOESS 平滑带、方形 PCC 散点与密度散点、Bland–Altman 一致性图。

生信分析扩展：GWAS、浏览器轨道、剪接、通路、单细胞、生态、原始电信号及测序质控。相近示例可在详情互跳。所有数据均为教学模拟。

默认显示 122 组图例，可展开全部示例。在多画法详情内可并排比较原始布局，切换配色、下载脚本及收藏仍按示例独立保留。


新增「研究领域」筛选，可与图型、关键词、收藏叠加。搜索「累积曲线」可对比各领域的累积量；同一示例的备选配色不计入总数。

[配色](https://zzss110.github.io/research-figure-atlas/palettes.html) 已单独成页。图例页的「算法比较」入口以及「生信工具比较」「神经网络比较」领域可用于检索本次新增的基准图。

### 转录本结构图

[真实坐标](https://zzss110.github.io/research-figure-atlas/#plot/transcript-genomic) · [压缩内含子](https://zzss110.github.io/research-figure-atlas/#plot/transcript-compressed) · [叠加修饰位点](https://zzss110.github.io/research-figure-atlas/#plot/transcript-modification-overlay)。推荐 [ggtranscript](https://github.com/dzhang32/ggtranscript) 画结构，[Gviz](https://bioconductor.org/packages/Gviz) 对齐多轨道；若已做了 isoform switch 分析，可用 [IsoformSwitchAnalyzeR](https://bioconductor.org/packages/IsoformSwitchAnalyzeR) 同图展示结构、注释和使用比例。

### 互作与基因调控

主页的「互作与调控」快捷筛选可直接访问网络图。箭头方向、调控符号、无向共享和共表达关联有各自的图例；推断边不等于物理互作。新增例图使用模拟数据，可下载独立 R 脚本和双配色可编辑 SVG。

### 专用 R 绘图包

主页「专用绘图包」快捷筛选集中展示实际使用专用包生成的示例。每个示例的详情标出实际依赖。圆周点线图用 igraph 固定节点顺序，和弦图用 circlize 表示有权流量，分块热图用 ComplexHeatmap 做切片和注释，随机效应森林图用 metafor 拟合并绘制区间。安装命令在对应 R 脚本顶部；依赖需要先安装，示例本身无需联网下载输入数据。

### 重绘对照与包选型审核

主页「重绘对照」展示同数据重绘版本，每张图可打开原版。另见 [R 绘图包审核](R-PACKAGE-AUDIT.md)及 [175 个原图脚本清单](R-PACKAGE-AUDIT.tsv)。
