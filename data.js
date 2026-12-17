window.ATLAS = {
  "entries": [
    {
      "id": "volcano",
      "title": "火山图",
      "en": "Volcano plot",
      "category": "差异",
      "aliases": [
        "火山土",
        "差异表达",
        "DEG",
        "RNA-seq",
        "fold change",
        "log2FC",
        "FDR"
      ],
      "summary": "在一张图里筛选变化幅度大、且统计证据强的基因。",
      "recipe": "横轴为 log₂ fold change，纵轴为 −log₁₀(BH 校正 P 值)。按效应量和校正 P 值双阈值分类。",
      "design": "重点放在两侧，灰色留给背景基因；用虚线说明阈值，只给少数重点基因加标签。",
      "caution": "先对全体入检基因做多重校正，再筛图；0 或缺失的校正 P 值要单独处理，不能悄悄丢弃。",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 2a",
        "title": "Programmable human histone phosphorylation",
        "url": "https://www.nature.com/articles/s41467-021-21188-2.pdf#page=4"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "volcano-default",
        "volcano-alt"
      ]
    },
    {
      "id": "heatmap",
      "title": "聚类热图",
      "en": "Clustered heatmap",
      "category": "矩阵",
      "aliases": [
        "热度图",
        "heat map",
        "cluster",
        "表达矩阵",
        "z-score",
        "RNA-seq"
      ],
      "summary": "读出随样本或条件共同变化的基因模块。",
      "recipe": "对基因逐行标准化，再按样本和基因相似性组织矩阵。",
      "design": "用蓝–白–红的发散色带，明确以 Z = 0 居中，单独说明色阶。",
      "caution": "行 Z 分数比较的是基因自身在样本间的相对变化，不表示不同基因的绝对表达；常量行的 Z 分数未定义。",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 2a",
        "title": "Fetuin-A is a HIF target",
        "url": "https://www.nature.com/articles/s41467-020-20832-7.pdf#page=4"
      },
      "paletteType": "diverging",
      "paletteIds": [
        "heatmap-default",
        "heatmap-alt"
      ]
    },
    {
      "id": "density-scatter",
      "title": "密度散点图",
      "en": "Density scatter",
      "category": "关系",
      "aliases": [
        "点密度",
        "density scatterplot",
        "dens scatter",
        "表达相关",
        "2D bins"
      ],
      "summary": "大量点重叠时，仍能看见关系、密度核心和离群点。",
      "recipe": "用二维规则分箱计数给散点上色，图例显示密度所用的统计量。",
      "design": "给密集区连续色阶，把稀疏区和孤立点保留下来；不要用彩虹色。",
      "caution": "点密度取决于分箱尺度，不是相关性；并排对比时固定分箱和色阶。",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 1e",
        "title": "小鼠胚胎单细胞可变加尾研究",
        "url": "https://www.nature.com/articles/s41467-021-25388-8.pdf#page=3"
      },
      "paletteType": "sequential",
      "paletteIds": [
        "density-scatter-default",
        "density-scatter-alt"
      ]
    },
    {
      "id": "histogram",
      "title": "直方图",
      "en": "Histogram",
      "category": "分布",
      "aliases": [
        "读长",
        "read length",
        "分箱",
        "binwidth",
        "frequency"
      ],
      "summary": "快速检查读长或覆盖度的主体范围、偏斜和长尾。",
      "recipe": "将连续量按等宽区间分箱，每根柱子表示该区间的记录数。",
      "design": "保留清楚的轴单位；只有一个组时不必加入多种颜色。",
      "caution": "箱宽会改变峰形；多组必须共用分箱。比较样本量差异较大的组时注意频数与比例的区别。",
      "source": {
        "journal": "The Pharmacogenomics Journal",
        "year": 2022,
        "panel": "Fig. 1",
        "title": "Application of long-read sequencing",
        "url": "https://www.nature.com/articles/s41397-021-00259-z.pdf#page=2"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "histogram-default",
        "histogram-alt"
      ]
    },
    {
      "id": "density",
      "title": "核密度图",
      "en": "Kernel density",
      "category": "分布",
      "aliases": [
        "KDE",
        "kernel",
        "density plot",
        "表达分布",
        "distribution"
      ],
      "summary": "比较多个条件下表达量等连续指标的整体偏移与峰形。",
      "recipe": "对每组估计概率密度；叠加绘制各组曲线。",
      "design": "保留清楚的轮廓，填充颜色轻一些；两三组时比堆满颜色更好读。",
      "caution": "密度曲线面积归一，不反映每组样本数。对比组之间形状时使用可比带宽。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 4a",
        "title": "天麻种子萌发转录组研究",
        "url": "https://www.nature.com/articles/s41598-025-12269-z.pdf#page=6"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "density-default",
        "density-alt"
      ]
    },
    {
      "id": "radar",
      "title": "雷达图",
      "en": "Radar chart",
      "category": "多维",
      "aliases": [
        "spider",
        "蜘蛛图",
        "极坐标",
        "模型",
        "benchmark",
        "多指标"
      ],
      "summary": "对比不同方法在多个同尺度指标上的长短板。",
      "recipe": "固定所有维度为 0–1，同向定义为越大越好，再在等角度轴上连点。",
      "design": "方法颜色跨面板保持一致；尽量只叠少量曲线，多方法可分面。",
      "caution": "维度顺序会改变外观，不能按多边形面积排名；应同时提供具体数值。",
      "source": {
        "journal": "Nature Methods",
        "year": 2026,
        "panel": "Fig. 3a,b",
        "title": "Benchmarking segmentation methods for spatial transcriptomics",
        "url": "https://www.nature.com/articles/s41592-026-03272-x#Fig3"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "radar-default",
        "radar-alt"
      ]
    },
    {
      "id": "pca",
      "title": "PCA 散点图",
      "en": "PCA scatter",
      "category": "多维",
      "aliases": [
        "主成分",
        "降维",
        "聚类",
        "PC1",
        "PC2",
        "批次",
        "样本 QC"
      ],
      "summary": "检查样本是否按组织、处理条件或批次分离。",
      "recipe": "从表达矩阵计算 PCA；画出前两个主成分和各自解释的方差比例。",
      "design": "用颜色标组织、点形标队列或批次，避免一张图同时塞进过多分组。",
      "caution": "轴标签应使用实际 PCA 的解释率。分群不是正式检验，也不能单凭视觉排除批次效应。",
      "source": {
        "journal": "Nature Communications",
        "year": 2022,
        "panel": "Fig. 1a",
        "title": "结直肠肿瘤与正常组织表达研究",
        "url": "https://www.nature.com/articles/s41467-022-31197-4.pdf#page=3"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "pca-default",
        "pca-alt"
      ]
    },
    {
      "id": "boxplot",
      "title": "箱线叠点图",
      "en": "Boxplot with points",
      "category": "分布",
      "aliases": [
        "箱形图",
        "box and whisker",
        "中位数",
        "四分位",
        "jitter"
      ],
      "summary": "既看组间中位数和四分位差，也能看每个观测值。",
      "recipe": "箱体显示 Q1、中位数、Q3，再叠加水平抖动的观测点。",
      "design": "点比箱体略淡，使用与相邻面板一致的组色；避免重复绘制离群点。",
      "caution": "默认箱须不等于样本最小和最大值；点代表什么重复必须说明。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 4b",
        "title": "天麻种子萌发转录组研究",
        "url": "https://www.nature.com/articles/s41598-025-12269-z.pdf#page=6"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "boxplot-default",
        "boxplot-alt"
      ]
    },
    {
      "id": "violin",
      "title": "小提琴图",
      "en": "Violin plot",
      "category": "分布",
      "aliases": [
        "violin",
        "形状",
        "核密度",
        "中位数",
        "m6A"
      ],
      "summary": "同时展示组内分布形状和主要位置差异。",
      "recipe": "把密度曲线镜像绘制，叠加箱线或中位数。",
      "design": "用轻填充和深色中位数线；小样本优先考虑叠加观测点。",
      "caution": "小提琴宽度受带宽和缩放影响，不应当成样本数；应注明每组 n。",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 2e",
        "title": "保守与人特异 m⁶A 位点比较",
        "url": "https://www.nature.com/articles/s41467-026-72124-1#Fig2"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "violin-default",
        "violin-alt"
      ]
    },
    {
      "id": "dotplot",
      "title": "富集气泡图",
      "en": "Enrichment dot plot",
      "category": "关系",
      "aliases": [
        "气泡图",
        "GO",
        "enrichment",
        "通路",
        "gene ratio",
        "pathway",
        "气泡"
      ],
      "summary": "同时比较通路的富集比例、命中基因数和校正显著性。",
      "recipe": "位置编码 Gene Ratio，点面积编码 Count，颜色编码校正 P 值或其明确标注的变换。",
      "design": "限制条目数量；长通路名换行，尺寸和颜色分别给图例。",
      "caution": "说明 Gene Ratio 的分母；相似通路可能共享基因，不能当成独立机制验证。",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 5c",
        "title": "GO 富集分析示例",
        "url": "https://www.nature.com/articles/s41467-025-60908-w.pdf#page=6"
      },
      "paletteType": "sequential",
      "paletteIds": [
        "dotplot-default",
        "dotplot-alt"
      ]
    }
  ],
  "palettes": [
    {
      "id": "groups",
      "name": "蓝 · 朱红 · 青绿 · 金",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579",
        "#E9A23B"
      ],
      "usage": "分组或方法对比。多组时辅以点形或线型。",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"
    },
    {
      "id": "volcano",
      "name": "降 · 中性 · 升",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#A8AFBA",
        "#D95342"
      ],
      "usage": "三种颜色表示离散结果，不是连续效应量。",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"
    },
    {
      "id": "sequential",
      "name": "Viridis 连续色阶",
      "type": "sequential",
      "colors": [
        "#440154",
        "#3B528B",
        "#21918C",
        "#5EC962",
        "#FDE725"
      ],
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。",
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html"
    },
    {
      "id": "diverging",
      "name": "蓝 · 白 · 红",
      "type": "diverging",
      "colors": [
        "#4167B1",
        "#F7F7F7",
        "#D95342"
      ],
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。",
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6"
    },
    {
      "id": "okabe-ito",
      "name": "Okabe–Ito 推荐",
      "type": "categorical",
      "colors": [
        "#E69F00",
        "#56B4E9",
        "#009E73",
        "#F0E442",
        "#0072B2",
        "#D55E00",
        "#CC79A7",
        "#000000"
      ],
      "usage": "组别颜色备选。浅黄色在白底上不宜单独作细线。",
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/palette.html"
    },
    {
      "id": "volcano-default",
      "name": "火山图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#BAC2CD",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "volcano-alt",
      "name": "火山图 · 备选",
      "type": "categorical",
      "colors": [
        "#167E79",
        "#BDC5CE",
        "#A2386F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "heatmap-default",
      "name": "聚类热图 · 默认配色",
      "type": "diverging",
      "colors": [
        "#325AA1",
        "#FAFAF8",
        "#CE4739"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "以有意义的基准为中点，区分高低。"
    },
    {
      "id": "heatmap-alt",
      "name": "聚类热图 · 备选",
      "type": "diverging",
      "colors": [
        "#18786E",
        "#FAFBF7",
        "#98376A"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "以有意义的基准为中点，区分高低。"
    },
    {
      "id": "density-scatter-default",
      "name": "密度散点图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#3F357E",
        "#2E7192",
        "#159E88",
        "#86CF62",
        "#F4CF35"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "用统一方向表达从低到高的数值。"
    },
    {
      "id": "density-scatter-alt",
      "name": "密度散点图 · 备选",
      "type": "sequential",
      "colors": [
        "#13384C",
        "#146D8B",
        "#238FAD",
        "#7AC7CF",
        "#F6C652"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "用统一方向表达从低到高的数值。"
    },
    {
      "id": "histogram-default",
      "name": "直方图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#357C91",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "histogram-alt",
      "name": "直方图 · 备选",
      "type": "categorical",
      "colors": [
        "#7253A5",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "density-default",
      "name": "核密度图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "density-alt",
      "name": "核密度图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "radar-default",
      "name": "雷达图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "radar-alt",
      "name": "雷达图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "pca-default",
      "name": "PCA 散点图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "pca-alt",
      "name": "PCA 散点图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "boxplot-default",
      "name": "箱线叠点图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#168579",
        "#E9A23B",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "boxplot-alt",
      "name": "箱线叠点图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#2F86B3",
        "#49A89A",
        "#CE7530"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "violin-default",
      "name": "小提琴图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "violin-alt",
      "name": "小提琴图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "区分不同组别，必要时辅以点形、线型或标签。"
    },
    {
      "id": "dotplot-default",
      "name": "富集气泡图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#9CC8DD",
        "#5264A8",
        "#82235A"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "用统一方向表达从低到高的数值。"
    },
    {
      "id": "dotplot-alt",
      "name": "富集气泡图 · 备选",
      "type": "sequential",
      "colors": [
        "#B2DDDA",
        "#338C9E",
        "#263662"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "用统一方向表达从低到高的数值。"
    }
  ]
};
