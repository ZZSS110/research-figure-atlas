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
      ],
      "family": "volcano",
      "familyTitle": "差异信号：火山图",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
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
      "recipe": "对基因逐行标准化，按基因相似性排列各行；样本列保留输入顺序。",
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
      ],
      "family": "heatmap",
      "familyTitle": "表达矩阵热图",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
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
      ],
      "family": "density-scatter",
      "familyTitle": "重叠散点与二维密度",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "histogram",
      "familyTitle": "分箱频数分布",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "density",
      "familyTitle": "核密度分布",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "radar",
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "pca",
      "familyTitle": "PCA 分布与载荷",
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "boxplot",
      "familyTitle": "分组分布与统计摘要",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "boxplot",
      "familyTitle": "分组分布与统计摘要",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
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
      ],
      "family": "dotplot",
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "ma",
      "title": "MA 图",
      "en": "MA plot",
      "category": "差异",
      "aliases": [
        "MA plot",
        "均值差异",
        "baseMean",
        "基因表达",
        "DESeq2",
        "平均表达"
      ],
      "summary": "判断低表达基因的效应量是否更不稳定。",
      "recipe": "横轴是对数刻度的平均归一化计数，纵轴是 log₂ 倍数变化。",
      "design": "画 y = 0 参考线，对显著结果使用强调色。",
      "caution": "平均计数为零的基因不能进入对数轴。MA 图的横轴不是 P 值。",
      "source": {
        "journal": "F1000Research",
        "year": 2015,
        "panel": "Fig. 10",
        "title": "RNA-seq workflow: gene-level exploratory analysis and differential expression",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4670015/figure/F10/"
      },
      "paletteType": "categorical",
      "family": "ma",
      "paletteIds": [
        "ma-default",
        "ma-alt"
      ],
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ]
    },
    {
      "id": "umap",
      "title": "UMAP 分群图",
      "en": "UMAP embedding",
      "category": "多维",
      "aliases": [
        "UMAP",
        "单细胞",
        "scRNA",
        "降维",
        "聚类",
        "细胞类型"
      ],
      "summary": "概览单细胞样本的局部结构。",
      "recipe": "对模拟的细胞特征矩阵计算 UMAP，再按已知模拟分组着色。",
      "design": "点较多时使用小点和透明度，图例保持简洁。",
      "caution": "簇间距离、面积和方向不是生物学定量结果，需用原空间或独立分析验证。",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 1b",
        "title": "Molecular logic for cellular specializations",
        "url": "https://www.nature.com/articles/s41467-024-55257-z.pdf#page=2"
      },
      "paletteType": "categorical",
      "family": "umap",
      "paletteIds": [
        "umap-default",
        "umap-alt"
      ],
      "familyTitle": "UMAP 坐标与特征",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "ecdf",
      "title": "经验累积分布图",
      "en": "Empirical CDF",
      "category": "分布",
      "aliases": [
        "ECDF",
        "CDF",
        "累积分布",
        "经验分布",
        "cumulative",
        "累积曲线"
      ],
      "summary": "不选分箱或带宽，直接读出不超过某阈值的比例。",
      "recipe": "按排序后的观测值画阶梯函数 F(x)，纵轴为累积比例。",
      "design": "跨组保持相同坐标；可加一条便于读中位数的参考线。",
      "caution": "分布只由当前观测决定。不同组样本量仍要另报；不要把曲线当显著性检验。",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 4a",
        "title": "去污染方法对差异表达结果的比较",
        "url": "https://www.nature.com/articles/s41467-026-77458-4_reference.pdf#page=8"
      },
      "paletteType": "categorical",
      "family": "ecdf",
      "paletteIds": [
        "ecdf-default",
        "ecdf-alt"
      ],
      "domains": [
        "通用统计与表达",
        "测序与基因组"
      ],
      "familyTitle": "经验累积分布（ECDF）"
    },
    {
      "id": "ridgeline",
      "title": "山脊密度图",
      "en": "Ridgeline density",
      "category": "分布",
      "aliases": [
        "ridgeline",
        "ridge plot",
        "joyplot",
        "山峦",
        "分组密度"
      ],
      "summary": "在共享横轴上浏览多个组的分布偏移和形状。",
      "recipe": "对分组估计核密度，并沿纵轴把各组密度错开。",
      "design": "给每组固定次序、相同横轴和可比带宽，留出足够行距。",
      "caution": "垂直缩放可能放大或压缩峰形；曲线高度不直接等于样本量。",
      "source": {
        "journal": "Nature Communications",
        "year": 2023,
        "panel": "Fig. 4",
        "title": "Independent rediploidization masks shared whole genome duplication",
        "url": "https://www.nature.com/articles/s41467-023-38714-z.pdf#page=7"
      },
      "paletteType": "categorical",
      "family": "density",
      "paletteIds": [
        "ridgeline-default",
        "ridgeline-alt"
      ],
      "familyTitle": "核密度分布",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "raincloud",
      "title": "雨云图",
      "en": "Raincloud plot",
      "category": "分布",
      "aliases": [
        "raincloud",
        "半小提琴",
        "半密度",
        "原始点",
        "散点箱线"
      ],
      "summary": "同时看分布轮廓、分位数和原始观测。",
      "recipe": "将半侧核密度、箱线图和抖动点放在同一分类轴。",
      "design": "半密度画在一侧，给雨点留空间；少量组最易读。",
      "caution": "小样本的核密度轮廓容易受带宽影响，解读时先看点。",
      "source": {
        "journal": "Scientific Data",
        "year": 2025,
        "panel": "Fig. 11",
        "title": "SLIMBRAIN database",
        "url": "https://www.nature.com/articles/s41597-025-04993-y.pdf#page=18"
      },
      "paletteType": "categorical",
      "family": "boxplot",
      "paletteIds": [
        "raincloud-default",
        "raincloud-alt"
      ],
      "familyTitle": "分组分布与统计摘要",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "hexbin",
      "title": "六边形分箱",
      "en": "Hexbin",
      "category": "关系",
      "aliases": [
        "hexbin",
        "六边形",
        "二维直方",
        "联合分布",
        "分箱密度"
      ],
      "summary": "避免大量散点重叠，用六边形显示每箱记录数。",
      "recipe": "在 x–y 平面做六边形分箱，并使用连续颜色标计数。",
      "design": "跨组比较时固定分箱和色域；用清楚的计数图例。",
      "caution": "色阶若是对数，必须标明；数值随箱宽改变，不是显著性。",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 5e,f",
        "title": "植物转录终止子强度：预测值与实测值的六边形分箱",
        "url": "https://www.nature.com/articles/s41467-024-50174-7.pdf#page=9"
      },
      "paletteType": "sequential",
      "family": "density-scatter",
      "paletteIds": [
        "hexbin-default",
        "hexbin-alt"
      ],
      "familyTitle": "重叠散点与二维密度",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "correlation",
      "title": "相关矩阵",
      "en": "Correlation matrix",
      "category": "矩阵",
      "aliases": [
        "correlation",
        "Pearson",
        "Spearman",
        "批次 QC",
        "相关热图",
        "相关性"
      ],
      "summary": "检查样本间表达相似性，识别异常或批次结构。",
      "recipe": "计算列之间的 Pearson r，用对称的相关矩阵显示。",
      "design": "当存在正负相关时用 0 居中的发散色带，说明对角线含义。",
      "caution": "相关并不等于一致性或因果；比较前说明变换、样本范围和相关估计。",
      "source": {
        "journal": "Nature Immunology",
        "year": 2026,
        "panel": "Extended Data Fig. 2a",
        "title": "Mechanosensing by T cells",
        "url": "https://www.nature.com/articles/s41590-026-02581-9.pdf#page=21"
      },
      "paletteType": "diverging",
      "family": "correlation",
      "paletteIds": [
        "correlation-default",
        "correlation-alt"
      ],
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "dendrogram",
      "title": "层次聚类树",
      "en": "Hierarchical clustering",
      "category": "多维",
      "aliases": [
        "dendrogram",
        "树状图",
        "Ward",
        "层次聚类",
        "距离",
        "euclidean"
      ],
      "summary": "理解样本在哪些距离下合并。",
      "recipe": "对模拟的样本特征计算距离，再做层次聚类。",
      "design": "标清合并高度，叶节点秩序保持可读。",
      "caution": "叶节点左右顺序可旋转；树高是具体聚类规则下的合并高度，不是时间。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 3d–f",
        "title": "Characterizing volatile organic compound profiles in oral cancer",
        "url": "https://www.nature.com/articles/s41598-025-15510-x#Fig3"
      },
      "paletteType": "categorical",
      "family": "dendrogram",
      "paletteIds": [
        "dendrogram-default",
        "dendrogram-alt"
      ],
      "familyTitle": "层次关系树",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "kmer-logo",
      "title": "序列 Logo",
      "en": "Sequence logo",
      "category": "序列",
      "aliases": [
        "sequence logo",
        "k-mer",
        "motif",
        "序列基序",
        "碱基",
        "PWM"
      ],
      "summary": "显示不同位置最常见或信息量最高的碱基。",
      "recipe": "在对齐的序列窗口中按位统计碱基，绘制堆叠字母。",
      "design": "标注中心位置，说明字母高度表示频率还是信息量。",
      "caution": "Logo 只表示位置边际分布，不能直接读出完整 k-mer 的频数或位置依赖。",
      "source": {
        "journal": "Nature Communications",
        "year": 2023,
        "panel": "Fig. 3g",
        "title": "MePMe-seq",
        "url": "https://www.nature.com/articles/s41467-023-42832-z.pdf#page=8"
      },
      "paletteType": "categorical",
      "family": "kmer-logo",
      "paletteIds": [
        "kmer-logo-default",
        "kmer-logo-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "upset",
      "title": "UpSet 交集图",
      "en": "UpSet plot",
      "category": "集合",
      "aliases": [
        "UpSet",
        "基因交集",
        "基因集合",
        "Venn",
        "韦恩",
        "intersection"
      ],
      "summary": "集合多于三组时，读出各组组合的精确交集。",
      "recipe": "上方柱显示交集大小，下方实心点和连线标记所含集合。",
      "design": "先排序，再对齐柱子与连接点；总集合大小单独展示。",
      "caution": "精确交集排除其他集合的成员；它与任意包含式交集不同。",
      "source": {
        "journal": "Nature Communications",
        "year": 2022,
        "panel": "Fig. 2a",
        "title": "Alternative splicing in seasonal plasticity",
        "url": "https://www.nature.com/articles/s41467-022-28306-8.pdf#page=5"
      },
      "paletteType": "categorical",
      "family": "upset",
      "paletteIds": [
        "upset-default",
        "upset-alt"
      ],
      "familyTitle": "集合交集：Venn 与 UpSet",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "survival",
      "title": "Kaplan–Meier 曲线",
      "en": "Kaplan–Meier survival",
      "category": "临床",
      "aliases": [
        "KM",
        "survival",
        "生存",
        "删失",
        "risk table",
        "置信带",
        "累积曲线"
      ],
      "summary": "显示合成队列随时间的生存估计和删失。",
      "recipe": "从事件时间与删失状态估计 Kaplan–Meier 逐步生存函数。",
      "design": "把删失标记与线条区分，风险表与时间轴对齐。",
      "caution": "不能从曲线分离推断因果；尾端在险人数少，估计更不稳定。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 1",
        "title": "Real-world survival outcomes in hepatocellular carcinoma",
        "url": "https://www.nature.com/articles/s41598-025-06591-9.pdf#page=6"
      },
      "paletteType": "categorical",
      "family": "survival",
      "paletteIds": [
        "survival-default",
        "survival-alt"
      ],
      "domains": [
        "临床与生存"
      ]
    },
    {
      "id": "forest",
      "title": "森林图",
      "en": "Forest plot",
      "category": "临床",
      "aliases": [
        "forest",
        "HR",
        "CI",
        "效应量",
        "置信区间",
        "生物标志物"
      ],
      "summary": "比较多个亚组或变量的效应及其不确定度。",
      "recipe": "用点和横线显示模拟的 HR 与 95% CI，横轴采用对数尺度。",
      "design": "在 HR = 1 画参考线；各项名称和区间线清楚对齐。",
      "caution": "置信区间跨 1 不证明无效；观察性关联不等于因果效应。",
      "source": {
        "journal": "Communications Medicine",
        "year": 2026,
        "panel": "Fig. 1",
        "title": "生物标志物与调整后风险比",
        "url": "https://www.nature.com/articles/s43856-026-01947-2_reference.pdf#page=4"
      },
      "paletteType": "categorical",
      "family": "forest",
      "paletteIds": [
        "forest-default",
        "forest-alt"
      ],
      "domains": [
        "临床与生存"
      ]
    },
    {
      "id": "volcano-facet",
      "title": "分面火山图",
      "en": "Faceted volcano",
      "category": "差异",
      "aliases": [
        "分面火山",
        "volcano",
        "火山图样式",
        "多条件",
        "RNA-seq",
        "log2FC"
      ],
      "summary": "并排比较两个处理的差异表达结果。",
      "recipe": "同样的横纵轴、阈值与颜色映射用于两个面板。",
      "design": "对齐虚线和统一图例，面板标题直接写对照名。",
      "caution": "同坐标方便对比外观，但每个比较各自进行多重校正。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 5a–c",
        "title": "DOX 处理转录组差异比较",
        "url": "https://www.nature.com/articles/s41598-025-18719-y.pdf#page=8"
      },
      "paletteType": "categorical",
      "family": "volcano",
      "paletteIds": [
        "volcano-facet-default",
        "volcano-facet-alt"
      ],
      "familyTitle": "差异信号：火山图",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ]
    },
    {
      "id": "heatmap-block",
      "title": "带分组条的热图",
      "en": "Annotated heatmap",
      "category": "矩阵",
      "aliases": [
        "注释热图",
        "annotation",
        "表达矩阵",
        "分块",
        "heatmap"
      ],
      "summary": "同时展示表达模式和样本所属组别。",
      "recipe": "主面板显示连续的行 Z 分数，另外用分组条显示离散标签。",
      "design": "把分发散色带和类别色块分开解释，组块边界可见。",
      "caution": "分组色条不表示强弱或表达；行 Z 分数也不是绝对表达。",
      "source": {
        "journal": "Nature Immunology",
        "year": 2025,
        "panel": "Extended Data Fig. 4b,f",
        "title": "组织和细胞类型分组标注热图",
        "url": "https://www.nature.com/articles/s41590-025-02241-4.pdf#page=24"
      },
      "paletteType": "diverging",
      "family": "heatmap",
      "paletteIds": [
        "heatmap-block-default",
        "heatmap-block-alt"
      ],
      "familyTitle": "表达矩阵热图",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ]
    },
    {
      "id": "histogram-step",
      "title": "阶梯直方图",
      "en": "Step histogram",
      "category": "分布",
      "aliases": [
        "阶梯直方",
        "outline",
        "histogram",
        "读长分布",
        "轮廓直方"
      ],
      "summary": "让重叠的读长分布轮廓依然可辨。",
      "recipe": "各组使用同一分箱，以阶梯轮廓表示每箱值。",
      "design": "通过线型和颜色区分条件，完全共用箱边界。",
      "caution": "它仍是直方图，不要在相邻箱中点做线性插值。",
      "source": {
        "journal": "Nature",
        "year": 2025,
        "panel": "Extended Data Fig. 4a",
        "title": "A map of the Rubisco biochemical landscape",
        "url": "https://www.nature.com/articles/s41586-024-08455-0.pdf#page=14"
      },
      "paletteType": "categorical",
      "family": "histogram",
      "paletteIds": [
        "histogram-step-default",
        "histogram-step-alt"
      ],
      "familyTitle": "分箱频数分布",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "density-facet",
      "title": "分面核密度图",
      "en": "Faceted KDE",
      "category": "分布",
      "aliases": [
        "分面密度",
        "density",
        "KDE",
        "小倍图",
        "分组分布"
      ],
      "summary": "按独立面板对比多个条件，不让填充层互相遮挡。",
      "recipe": "每组分别估计核密度，并使用共享坐标轴。",
      "design": "同一横轴、带宽与统一色义；用标题交代条件。",
      "caution": "每个面板的曲线面积归一，不代表条件样本量。",
      "source": {
        "journal": "Scientific Data",
        "year": 2023,
        "panel": "Fig. 2a–f",
        "title": "Trait biases in microbial reference genomes",
        "url": "https://www.nature.com/articles/s41597-023-01994-7.pdf#page=4"
      },
      "paletteType": "categorical",
      "family": "density",
      "paletteIds": [
        "density-facet-default",
        "density-facet-alt"
      ],
      "familyTitle": "核密度分布",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "density-contours",
      "title": "等高线密度散点图",
      "en": "Density contour scatter",
      "category": "关系",
      "aliases": [
        "等高线",
        "contour",
        "核密度散点",
        "2D KDE",
        "密度散点"
      ],
      "summary": "用等高线展示散点的密度核心，同时保留原始点。",
      "recipe": "在散点上叠加二维核密度估计的等值线。",
      "design": "原始点降低透明度，等高线用同色梯度。",
      "caution": "等高线取决于带宽和坐标尺度，不是置信区间。",
      "source": {
        "journal": "Nature Aging",
        "year": 2025,
        "panel": "Extended Data Fig. 2c–e",
        "title": "Single-cell analysis of the somatic mutational landscape in human chondrocytes",
        "url": "https://www.nature.com/articles/s43587-025-01011-z.pdf#page=17"
      },
      "paletteType": "sequential",
      "family": "density-scatter",
      "paletteIds": [
        "density-contours-default",
        "density-contours-alt"
      ],
      "familyTitle": "重叠散点与二维密度",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "precision-recall",
      "title": "PR 曲线",
      "en": "Precision–recall curve",
      "category": "算法评估",
      "aliases": [
        "PRC",
        "PR curve",
        "AUPRC",
        "AP",
        "Average Precision",
        "PR-AUC",
        "精确率召回率",
        "稀有阳性",
        "算法比较"
      ],
      "summary": "在阳性稀少的任务中，看提高召回率要付出多少精确率。",
      "recipe": "按分数阈值将并列分数成组处理，计算 Precision 与 Recall；以评估集阳性率为随机参考。",
      "design": "按模型分色并标出采用的面积定义。AP 是召回率增量加权的精确率；梯形 AUPRC 对折线做积分，两者不要混称。",
      "caution": "比较时固定标签、单位和评估集合。另报可调用覆盖率和可达召回；未输出分数既不是负标签，也不是成功检出。",
      "paletteType": "categorical",
      "family": "precision-recall",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 4c (top), 4d",
        "title": "DeepRM: Comprehensive discovery of m6A sites in the human transcriptome at single-molecule resolution",
        "url": "https://www.nature.com/articles/s41467-025-67417-w#Fig4"
      },
      "paletteIds": [
        "precision-recall-default",
        "precision-recall-alt"
      ],
      "familyTitle": "PR 曲线及分层评估",
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "roc",
      "title": "ROC 曲线",
      "en": "ROC curve",
      "category": "算法评估",
      "aliases": [
        "ROC",
        "ROC curve",
        "AUROC",
        "AUC",
        "TPR",
        "FPR",
        "受试者工作特征",
        "算法比较"
      ],
      "summary": "比较不同模型在各阈值下的灵敏度与假阳性率。",
      "recipe": "按阈值遍历真实阳性率（TPR）和假阳性率（FPR），使用梯形积分计算 AUROC。",
      "design": "显示 y = x 随机参考；若应用只关心低 FPR，另给低 FPR 区域和明确范围。",
      "caution": "AUROC 反映排序，不是校准或实际阳性预测值。稀有阳性任务同时看 PR 和关心的工作点。",
      "paletteType": "categorical",
      "family": "roc",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 4c (bottom), 4d",
        "title": "DeepRM: Comprehensive discovery of m6A sites in the human transcriptome at single-molecule resolution",
        "url": "https://www.nature.com/articles/s41467-025-67417-w#Fig4"
      },
      "paletteIds": [
        "roc-default",
        "roc-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "calibration",
      "title": "校准曲线",
      "en": "Calibration curve",
      "category": "算法评估",
      "aliases": [
        "calibration",
        "reliability diagram",
        "可靠性图",
        "Brier",
        "预测概率",
        "算法比较"
      ],
      "summary": "检查模型说 80% 时，观测阳性比例是否也接近 80%。",
      "recipe": "将预测概率按区间分箱，以箱内平均预测与实际阳性比例作图；保留分箱样本量。",
      "design": "用 y = x 标完美校准参考，注明 Brier score 和样本稀少区间。",
      "caution": "校准不是区分能力。比较固定分箱和独立评估数据，别在同一测试集拟合再报告。",
      "paletteType": "categorical",
      "family": "calibration",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 5",
        "title": "Predicting the toxic side effects of drug interactions using chemical structures and protein sequences",
        "url": "https://www.nature.com/articles/s41598-024-82981-9#Fig5"
      },
      "paletteIds": [
        "calibration-default",
        "calibration-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "threshold-sweep",
      "title": "阈值扫描",
      "en": "Threshold sweep",
      "category": "算法评估",
      "aliases": [
        "threshold",
        "F1",
        "sensitivity",
        "specificity",
        "cutoff",
        "阈值选择",
        "precision",
        "recall",
        "算法比较"
      ],
      "summary": "决定部署时用哪个阈值，看到偏向精确率或召回率的代价。",
      "recipe": "在验证集扫描阈值，记录精确率、召回率和 F1，标记预先定义的选择规则。",
      "design": "用虚线标记选择点，轴明确为分数阈值；颜色与线型一起区分指标。",
      "caution": "阈值或目标函数需要预先明确。在验证集选阈值后要锁定，再评估独立测试集。",
      "paletteType": "categorical",
      "family": "threshold-sweep",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 2c",
        "title": "Comprehensive benchmarking of tools for nanopore-based detection of DNA methylation",
        "url": "https://www.nature.com/articles/s41467-026-75183-6#Fig2"
      },
      "paletteIds": [
        "threshold-sweep-default",
        "threshold-sweep-alt"
      ],
      "domains": [
        "算法与基准"
      ],
      "familyTitle": "阈值扫描与调用保留率"
    },
    {
      "id": "benchmark-paired",
      "title": "配对模型基准",
      "en": "Paired model benchmark",
      "category": "算法评估",
      "aliases": [
        "paired benchmark",
        "配对",
        "交叉验证",
        "run",
        "fold",
        "多模型对比",
        "算法比较"
      ],
      "summary": "判断同一批评估样本、数据集或 runs 上，哪种算法更稳定。",
      "recipe": "对同一独立测试 run 画出各方法得分，并连接配对观测。",
      "design": "保留原始点与配对线，概览中位数；不要只给每个方法一根平均柱。",
      "caution": "配对条件必须一致，交叉验证的 folds 通常不独立；图示不要冒充正式显著性检验。",
      "paletteType": "categorical",
      "family": "benchmark-paired",
      "source": {
        "journal": "Nature Methods",
        "year": 2026,
        "panel": "Fig. 3j",
        "title": "Assessment of computational methods in predicting TCR–epitope binding recognition",
        "url": "https://www.nature.com/articles/s41592-025-02910-0#Fig3"
      },
      "paletteIds": [
        "benchmark-paired-default",
        "benchmark-paired-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "confusion-matrix",
      "title": "混淆矩阵",
      "en": "Confusion matrix",
      "category": "算法评估",
      "aliases": [
        "混淆矩阵",
        "confusion matrix",
        "TP",
        "FP",
        "TN",
        "FN",
        "错误类别",
        "算法比较"
      ],
      "summary": "看模型究竟把哪一类错判成了哪一类。",
      "recipe": "区分真实标签与预测标签；每格同时标计数和按真实标签行归一的比例。",
      "design": "把真实类和预测类轴写清，明确图中色阶表示计数还是比例。",
      "caution": "固定阈值；按行归一的 10% 不等于预测为该类的 10%。必须给分母或保留计数。",
      "paletteType": "sequential",
      "family": "confusion-matrix",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 1e,f",
        "title": "Demultiplexing and barcode-specific adaptive sampling for nanopore direct RNA sequencing",
        "url": "https://www.nature.com/articles/s41467-025-59102-9#Fig1"
      },
      "paletteIds": [
        "confusion-matrix-default",
        "confusion-matrix-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "speed-accuracy",
      "title": "速度与性能权衡",
      "en": "Speed–accuracy trade-off",
      "category": "算法评估",
      "aliases": [
        "Pareto",
        "帕累托",
        "runtime",
        "benchmark",
        "吞吐",
        "速度",
        "准确率",
        "latency",
        "算法比较"
      ],
      "summary": "同时比较模型表现和运行成本，不默认最快或最准就是最好。",
      "recipe": "每个模型用一个点展示相同测试集 AP 与推理延迟。",
      "design": "标单位和硬件/批大小；在同口径下用前沿突出不能两边同时改进的方案。",
      "caution": "加速比较要控制硬件、并行数、批量和计时边界；端到端耗时与纯推理耗时不可混用。",
      "paletteType": "categorical",
      "family": "speed-accuracy",
      "source": {
        "journal": "PLOS Computational Biology",
        "year": 2023,
        "panel": "Fig. 1",
        "title": "Beam search decoder for enhancing sequence decoding speed in single-molecule peptide sequencing data",
        "url": "https://doi.org/10.1371/journal.pcbi.1011345.g001"
      },
      "paletteIds": [
        "speed-accuracy-default",
        "speed-accuracy-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "ci-ribbon",
      "title": "置信带折线图",
      "en": "Line with confidence ribbon",
      "category": "趋势",
      "aliases": [
        "折线图",
        "阴影",
        "置信区间",
        "ribbon",
        "CI",
        "95% CI",
        "time course",
        "geom_ribbon",
        "均值趋势"
      ],
      "summary": "用折线看组均值随时间变化，用浅色带呈现每个时间点的估计精度。",
      "recipe": "每个时间点按独立生物学重复计算均值和逐点 95% t 置信区间；圆点对应组均值，用不同线型连接各时间点。",
      "design": "主条件用深紫点线和低透明度紫带；对照用低饱和色。两组都在同一坐标体系里比较。",
      "caution": "明确阴影是均值的逐点置信区间，不是 SD、单个样本的预测区间或同时置信带。重复测量的组间推断另行建模。",
      "source": {
        "journal": "Communications Biology",
        "year": 2025,
        "panel": "Fig. 1b",
        "title": "Double and single stranded detection of 5-methylcytosine and 5-hydroxymethylcytosine with nanopore sequencing",
        "url": "https://www.nature.com/articles/s42003-025-07681-0#Fig1"
      },
      "paletteType": "categorical",
      "family": "ci-ribbon",
      "paletteIds": [
        "ci-ribbon-default",
        "ci-ribbon-alt"
      ],
      "familyTitle": "趋势与置信带",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "smooth-ci",
      "title": "平滑趋势与置信带",
      "en": "LOESS with confidence band",
      "category": "趋势",
      "aliases": [
        "LOESS",
        "平滑线",
        "曲线阴影",
        "回归拟合",
        "拟合区间",
        "紫色",
        "confidence band",
        "GROVER"
      ],
      "summary": "实点保留原始观测，平滑线提取非线性趋势，淡紫色带表示拟合均值的不确定度。",
      "recipe": "基于模拟连续量做 LOESS，保留深紫散点、拟合曲线和逐点 95% 拟合均值置信带。",
      "design": "不用双纵轴或阴影纹理。参考图有尺度变化处的断开；这个示例用统一线性轴，不人为断轴。",
      "caution": "置信带不是单点预测范围。带宽会改变趋势；数据边缘或稀疏区的不确定度通常更大，不能从平滑线读因果。",
      "source": {
        "journal": "Nature Machine Intelligence",
        "year": 2024,
        "panel": "Fig. 2a",
        "title": "DNA language model GROVER learns sequence context in the human genome",
        "url": "https://www.nature.com/articles/s42256-024-00872-0#Fig2"
      },
      "paletteType": "categorical",
      "family": "ci-ribbon",
      "paletteIds": [
        "smooth-ci-default",
        "smooth-ci-alt"
      ],
      "familyTitle": "趋势与置信带",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "pcc-scatter",
      "title": "PCC 方形散点",
      "en": "Square Pearson scatter",
      "category": "关系",
      "aliases": [
        "PCC",
        "Pearson",
        "Pearson r",
        "R2",
        "R²",
        "相关散点",
        "方形坐标",
        "一致性",
        "相关性",
        "prediction vs observed",
        "算法比较"
      ],
      "summary": "比较两种方法在同一批对象上的定量结果。",
      "recipe": "从完整的成对数值计算 Pearson r（图内记为 PCC）。等单位时让 x/y 使用相同范围和刻度，绘图区四边有细框。",
      "design": "在左上角留白，用深色文字标 PCC 和 n；参考斜线与拟合线有不同含义，避免都用粗实线。",
      "caution": "PCC 反映线性相关，不能替代一致性或校准。若比较同单位测量，另看 Bland–Altman 偏差和一致性限。",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 4a,b",
        "title": "Comparison of imaging based single-cell resolution spatial transcriptomics profiling platforms using formalin-fixed paraffin-embedded tumor samples",
        "url": "https://www.nature.com/articles/s41467-025-63414-1#Fig4"
      },
      "paletteType": "categorical",
      "family": "pcc-scatter",
      "paletteIds": [
        "pcc-scatter-default",
        "pcc-scatter-alt"
      ],
      "familyTitle": "方形 PCC 关系图",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达",
        "算法与基准"
      ]
    },
    {
      "id": "pcc-hexbin",
      "title": "PCC 方形密度散点",
      "en": "Square Pearson hexbin",
      "category": "关系",
      "aliases": [
        "PCC",
        "Pearson",
        "hexbin",
        "相关密度",
        "密度散点",
        "方形坐标",
        "大样本",
        "预测比较",
        "算法比较"
      ],
      "summary": "数千个观测点堆叠时，用六边形计数看清中心和稀疏区。",
      "recipe": "用原始成对数值计算 PCC 和 n；六边形仅负责显示局部计数。保留共同范围、相同刻度和四边框。",
      "design": "在左上只放两行文字，让色带图例独立于面板。先选统一分箱，再比较不同模型。",
      "caution": "不要用格子中心替代原始观测计算 r。色标表示箱内记录数，不是置信度或相关程度。",
      "source": {
        "journal": "Cell Death & Disease",
        "year": 2026,
        "panel": "Fig. 2a,d",
        "title": "Vitamin D receptor isoform VDRA suppresses hepatocellular tumorigenesis",
        "url": "https://www.nature.com/articles/s41419-026-08792-0#Fig2"
      },
      "paletteType": "sequential",
      "family": "pcc-scatter",
      "paletteIds": [
        "pcc-hexbin-default",
        "pcc-hexbin-alt"
      ],
      "familyTitle": "方形 PCC 关系图",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达",
        "算法与基准"
      ]
    },
    {
      "id": "bland-altman",
      "title": "Bland–Altman 一致性图",
      "en": "Bland–Altman plot",
      "category": "关系",
      "aliases": [
        "bland altman",
        "BA plot",
        "一致性",
        "bias",
        "方法比较",
        "limits of agreement",
        "loa"
      ],
      "summary": "检验两种同单位测量是否存在系统偏差，而不止看相关性。",
      "recipe": "横轴为配对测量的均值，纵轴为两方法之差；画平均偏差及均值 ± 1.96 SD 的一致性限。",
      "design": "中心线与上下限用不同线型，说明差值方向。参考论文使用相对偏差，本示例展示绝对差值。",
      "caution": "一致性限不是均值的 95% CI。差值的方差随均值变化或有重复测量时，应选择匹配数据结构的分析。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2023,
        "panel": "Fig. 3c,g",
        "title": "Optimized testing strategy for the diagnosis of GAA-FGF14 ataxia",
        "url": "https://www.nature.com/articles/s41598-023-36654-8#Fig3"
      },
      "paletteType": "categorical",
      "family": "bland-altman",
      "paletteIds": [
        "bland-altman-default",
        "bland-altman-alt"
      ],
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "manhattan",
      "title": "曼哈顿图",
      "en": "Manhattan plot",
      "category": "基因组",
      "aliases": [
        "Manhattan",
        "GWAS",
        "变异",
        "染色体",
        "位点",
        "多重检验"
      ],
      "summary": "在多个染色体上定位关联信号，快速识别成簇的候选区域。",
      "recipe": "横轴按染色体顺序拼接基因组坐标，纵轴为 −log₁₀(P)，位置和显著性均为模拟。",
      "design": "染色体交替用低饱和颜色；注明虚线阈值，少量标注峰。",
      "caution": "发现峰不等于因果变异。用适配研究设计的显著性阈值并注明，模拟坐标不能当真实位置。",
      "paletteType": "categorical",
      "family": "manhattan",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 1a",
        "title": "Loci for human leukocyte telomere length",
        "url": "https://www.nature.com/articles/s41467-019-10443-2#Fig1"
      },
      "paletteIds": [
        "manhattan-default",
        "manhattan-alt"
      ],
      "familyTitle": "全基因组与局部关联",
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "qq-plot",
      "title": "GWAS Q–Q 图",
      "en": "GWAS Q–Q plot",
      "category": "基因组",
      "aliases": [
        "QQ plot",
        "Q-Q",
        "quantile",
        "GWAS",
        "inflation",
        "P值",
        "基因组膨胀"
      ],
      "summary": "判断检验 P 值的总体分布是否偏离独立均匀零假设。",
      "recipe": "绘制期望与观测的 −log₁₀(P) 分位；对角线表示零假设参照。",
      "design": "首先看中部是否整体抬升，再看尾部少量偏离。",
      "caution": "总体偏离可能来自结构、相关性或真实多基因信号，不能单靠 Q–Q 图确定原因。",
      "paletteType": "categorical",
      "family": "qq-plot",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 1b",
        "title": "Loci for human leukocyte telomere length",
        "url": "https://www.nature.com/articles/s41467-019-10443-2#Fig1"
      },
      "paletteIds": [
        "qq-plot-default",
        "qq-plot-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "coverage-track",
      "title": "测序覆盖度轨道",
      "en": "Genomic coverage track",
      "category": "基因组",
      "aliases": [
        "coverage",
        "genome browser",
        "BAM",
        "bigwig",
        "轨道",
        "覆盖",
        "基因座",
        "读段"
      ],
      "summary": "对齐同一基因座的多个样本，检查覆盖峰、缺口与外显子位置。",
      "recipe": "在共有基因组坐标下堆叠覆盖度，按样本显示曲线和结构注释。",
      "design": "需要比较峰高时固定 y 轴，并标注计数或归一化单位。",
      "caution": "零覆盖不是基因不表达的充分证据；深度和 mappability 会影响峰形。",
      "paletteType": "categorical",
      "family": "coverage-track",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 1b",
        "title": "scFFPE-ATAC enables high-throughput single cell chromatin accessibility profiling in formalin-fixed paraffin-embedded samples",
        "url": "https://www.nature.com/articles/s41467-025-66170-4#Fig1"
      },
      "paletteIds": [
        "coverage-track-default",
        "coverage-track-alt"
      ],
      "familyTitle": "基因座轨道与剪接",
      "familyPrimary": true,
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "sashimi",
      "title": "Sashimi 剪接图",
      "en": "Sashimi splicing plot",
      "category": "基因组",
      "aliases": [
        "sashimi",
        "splice junction",
        "剪接",
        "isoform",
        "外显子",
        "转录本",
        "genome track"
      ],
      "summary": "把覆盖和跨剪接位点的 reads 放在同一坐标轴上。",
      "recipe": "外显子区域显示覆盖轨道，弧连接 donor 与 acceptor，弧旁数字是支持该 junction 的 reads。",
      "design": "多个条件共用位置和覆盖尺度；基因结构与计数的图层分开。",
      "caution": "junction read 数不是 PSI；还需要定义可支持纳入和跳过的完整计数。",
      "paletteType": "categorical",
      "family": "coverage-track",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 6d,h",
        "title": "Single cell and spatial alternative splicing analysis with Nanopore long read sequencing",
        "url": "https://www.nature.com/articles/s41467-025-60902-2#Fig6"
      },
      "paletteIds": [
        "sashimi-default",
        "sashimi-alt"
      ],
      "familyTitle": "基因座轨道与剪接",
      "familyPrimary": false,
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "gsea",
      "title": "GSEA 运行富集曲线",
      "en": "GSEA running enrichment",
      "category": "通路",
      "aliases": [
        "gsea",
        "enrichment score",
        "富集曲线",
        "通路",
        "基因排序",
        "ES"
      ],
      "summary": "看一个基因集主要集中在有序列表的哪一端。",
      "recipe": "沿预先排序的模拟基因逐个累积命中与未命中的权重，展示运行富集分数和命中刻线。",
      "design": "用对齐的坐标显示 ES 轨迹与命中位置，标峰值而非装饰。",
      "caution": "此模拟不做置换检验，不提供真实 P/FDR。ES、NES、显著性不能互换。",
      "paletteType": "categorical",
      "family": "gsea",
      "source": {
        "journal": "PNAS",
        "year": 2005,
        "panel": "Fig. 1b",
        "title": "Gene set enrichment analysis: A knowledge-based approach for interpreting genome-wide expression profiles",
        "url": "https://www.pnas.org/doi/10.1073/pnas.0506580102"
      },
      "paletteIds": [
        "gsea-default",
        "gsea-alt"
      ],
      "domains": [
        "遗传与基因表达"
      ]
    },
    {
      "id": "current-trace",
      "title": "纳米孔电流轨迹",
      "en": "Nanopore current trace",
      "category": "测序",
      "aliases": [
        "ONT",
        "nanopore",
        "raw signal",
        "原始电信号",
        "分段",
        "事件",
        "pA",
        "SegPore"
      ],
      "summary": "把原始采样点和分段后的事件均值叠放，直觉地检查分段。",
      "recipe": "按模拟时间画电流轨迹，叠加事件内均值和事件边界。",
      "design": "原始轨迹细且淡，分段均值用更清楚的线色；注明 pA 和时间单位。",
      "caution": "示例电流完全模拟，不对应真实序列、化学修饰或仪器设置。事件均值也不是单点物理真值。",
      "paletteType": "categorical",
      "family": "current-trace",
      "source": {
        "journal": "eLife",
        "year": 2026,
        "panel": "Fig. 2a,b",
        "title": "SegPore: Raw signal segmentation for estimating RNA modification from Nanopore direct RNA sequencing data",
        "url": "https://elifesciences.org/articles/104618.pdf#page=8"
      },
      "paletteIds": [
        "current-trace-default",
        "current-trace-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "stoichiometry",
      "title": "修饰比例定量对照",
      "en": "Modification stoichiometry",
      "category": "测序",
      "aliases": [
        "m6A",
        "stoichiometry",
        "GLORI",
        "修饰比例",
        "定量",
        "位点",
        "identity line"
      ],
      "summary": "检查预测修饰比例是否接近参照，以及低/高比例是否出现系统压缩。",
      "recipe": "以已知模拟比例为 x、从有可调用 reads 的观察中估计的比例为 y；画 y = x。",
      "design": "0–1 同轴范围，区分有覆盖的估计和未测得，不将无调用点绘为零。",
      "caution": "真实正交测量也有误差；需要报告位点匹配和覆盖，不能只看高 PCC 便断言比例无偏。",
      "paletteType": "categorical",
      "family": "stoichiometry",
      "source": {
        "journal": "Briefings in Bioinformatics",
        "year": 2024,
        "panel": "Fig. 4b",
        "title": "m6ATM: a deep learning framework for demystifying the m6A epitranscriptome with Nanopore long-read RNA-seq data",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11495873/pdf/#page=8"
      },
      "paletteIds": [
        "stoichiometry-default",
        "stoichiometry-alt"
      ],
      "familyTitle": "RNA 修饰比例校准",
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "atactss",
      "title": "ATAC TSS 富集",
      "en": "ATAC TSS enrichment",
      "category": "测序",
      "aliases": [
        "ATAC",
        "TSS",
        "染色质可及性",
        "信号质控",
        "转录起始点",
        "accessibility"
      ],
      "summary": "观察 TSS 周围聚合可及性，作为样本质控的一部分。",
      "recipe": "把覆盖对齐到 TSS 后在距离坐标上聚合；以注明的远端窗口归一化。",
      "design": "TSS 处画 0 参考线，多样本共用坐标和同一背景规则。",
      "caution": "数值依赖 TSS 注释、组织、协议和分母；不要将不同管线的值视作同一阈值。",
      "paletteType": "categorical",
      "family": "atactss",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 1c",
        "title": "scFFPE-ATAC enables high-throughput single cell chromatin accessibility profiling in formalin-fixed paraffin-embedded samples",
        "url": "https://www.nature.com/articles/s41467-025-66170-4#Fig1"
      },
      "paletteIds": [
        "atactss-default",
        "atactss-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "feature-umap",
      "title": "单基因 Feature UMAP",
      "en": "Feature UMAP",
      "category": "单细胞",
      "aliases": [
        "feature plot",
        "feature umap",
        "scRNA",
        "marker",
        "基因表达",
        "降维"
      ],
      "summary": "在固定的细胞嵌入上看标记基因表达集中在哪里。",
      "recipe": "用同一次降维坐标展示每个细胞的模拟表达，以连续色阶编码。",
      "design": "比较多个基因或条件时，明确是否统一色域；突出表达而非读段位置。",
      "caution": "嵌入坐标不等于表达量；零值可受掉落、测序深度或阈值影响。",
      "paletteType": "sequential",
      "family": "umap",
      "source": {
        "journal": "Nature Genetics",
        "year": 2026,
        "panel": "Extended Data Fig. 3f",
        "title": "Paired mutation calling and spatial transcriptomics identify cellular neighborhoods associated with the neoplastic outcome of mouse colitis",
        "url": "https://www.nature.com/articles/s41588-026-02673-0.pdf#page=17"
      },
      "paletteIds": [
        "feature-umap-default",
        "feature-umap-alt"
      ],
      "familyTitle": "UMAP 坐标与特征",
      "familyPrimary": false,
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "stacked-composition",
      "title": "细胞组成堆积图",
      "en": "Stacked cell composition",
      "category": "单细胞",
      "aliases": [
        "stacked bar",
        "cell composition",
        "细胞比例",
        "100%堆积",
        "nuclei",
        "组成"
      ],
      "summary": "展示每个样本中各类细胞所占比例。",
      "recipe": "每个柱为一个样本，按该样本总纳入细胞数归一至 100%，保留组别和分母说明。",
      "design": "同类跨样本同色；排序从共同的生物学对照开始，而非随意移动图例。",
      "caution": "细胞不是独立生物学重复；组成数据变化也可能来自捕获和质控偏差。",
      "paletteType": "categorical",
      "family": "stacked-composition",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 1f",
        "title": "Single-cell transcriptomics in MI identify Slc25a4 as a new modulator of mitochondrial malfunction and apoptosis-associated cardiomyocyte subcluster",
        "url": "https://www.nature.com/articles/s41598-024-59975-8#Fig1"
      },
      "paletteIds": [
        "stacked-composition-default",
        "stacked-composition-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "rarefaction",
      "title": "稀释曲线",
      "en": "Rarefaction curve",
      "category": "生态",
      "aliases": [
        "rarefaction",
        "species richness",
        "测序饱和",
        "alpha diversity",
        "ASV",
        "物种丰度",
        "累积曲线"
      ],
      "summary": "比较不同抽样深度下预计能观察到的类别数。",
      "recipe": "逐步降低采样量，从模拟丰度表计算期望物种数，或者显式呈现重抽样摘要。",
      "design": "统一横轴读数和方法；说明曲线终止于各样本的可用深度。",
      "caution": "抽样饱和不证明环境中物种已采全；曲线只比较指定类别定义和计数流程。",
      "paletteType": "categorical",
      "family": "rarefaction",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 1a",
        "title": "Genetic risk for autoimmunity is associated with distinct changes in the human gut microbiome",
        "url": "https://www.nature.com/articles/s41467-019-11460-x#Fig1"
      },
      "paletteIds": [
        "rarefaction-default",
        "rarefaction-alt"
      ],
      "domains": [
        "生态与演化"
      ]
    },
    {
      "id": "ecology-ordination",
      "title": "PCoA 群落排序",
      "en": "PCoA ordination",
      "category": "生态",
      "aliases": [
        "PCoA",
        "ordination",
        "beta diversity",
        "Bray Curtis",
        "主坐标分析",
        "群落",
        "微生物"
      ],
      "summary": "检查基于群落差异的样本排列，与普通 PCA 区分。",
      "recipe": "由模拟群落相对丰度计算 Hellinger 距离，做经典 PCoA，轴标签用正特征值计算解释量。参考论文用的是 Bray–Curtis。",
      "design": "在相同坐标上按环境分色；需要分辨组别时加点形而非大量重叠标签。",
      "caution": "距离定义会改变几何。非欧几里得距离可能有负特征值，应说明处理，不把图上分群当检验。",
      "paletteType": "categorical",
      "family": "ecology-ordination",
      "source": {
        "journal": "Nature Genetics",
        "year": 2022,
        "panel": "Extended Data Fig. 9",
        "title": "Combined effects of host genetics and diet on human gut microbiota (参考排序图形式)",
        "url": "https://www.nature.com/articles/s41588-021-00991-z.pdf#page=21"
      },
      "paletteIds": [
        "ecology-ordination-default",
        "ecology-ordination-alt"
      ],
      "domains": [
        "生态与演化"
      ]
    },
    {
      "id": "isoform-alluvial",
      "title": "转录本组成流图",
      "en": "Isoform alluvial",
      "category": "单细胞",
      "aliases": [
        "alluvial",
        "Sankey",
        "isoform",
        "转录本流图",
        "组成流图",
        "剪接"
      ],
      "summary": "并排展示群组和主要转录本对的组成关系。",
      "recipe": "每个条件分别将模拟计数换算成 isoform 比例，同一 isoform 在相邻条件之间用带状连接。",
      "design": "每列分母是该条件纳入的总计数；同一 isoform 固定用同色，带宽可随条件变化。",
      "caution": "连接带表示组别与 isoform 的汇总关系，不是同一分子在条件间发生了转换。",
      "paletteType": "categorical",
      "family": "isoform-alluvial",
      "source": {
        "journal": "Nature Communications",
        "year": 2023,
        "panel": "Fig. 4b",
        "title": "Detection of isoforms and genomic alterations by high-throughput full-length single-cell RNA sequencing in ovarian cancer",
        "url": "https://www.nature.com/articles/s41467-023-43387-9#Fig4"
      },
      "paletteIds": [
        "isoform-alluvial-default",
        "isoform-alluvial-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "read-nx",
      "title": "读长累积 Nx 曲线",
      "en": "Read-length Nx curve",
      "category": "测序",
      "aliases": [
        "Nx",
        "N50",
        "read lengths",
        "累积碱基",
        "测序质控",
        "length distribution",
        "累积曲线"
      ],
      "summary": "比较不同样本的长读段对总碱基产量的贡献。",
      "recipe": "读段按长度降序排列，累积其碱基数；Nx 是达到总碱基数 x% 时对应的读长。",
      "design": "标示 x=50% 和对应 N50，同时交代读段筛选条件。",
      "caution": "read N50 与 assembly contig N50 不是同一个对象；较高的 N50 也不保证测序质量更好。",
      "paletteType": "categorical",
      "family": "read-nx",
      "source": {
        "journal": "Nature",
        "year": 2026,
        "panel": "Extended Data Fig. 1b",
        "title": "Efficient near-telomere-to-telomere assembly of nanopore simplex reads",
        "url": "https://compbio.hms.harvard.edu/publications/pdf/s41586-026-10105-6.pdf#page=12"
      },
      "paletteIds": [
        "read-nx-default",
        "read-nx-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "venn-two",
      "title": "双集合 Venn 图",
      "en": "Two-set Venn diagram",
      "category": "集合",
      "aliases": [
        "Venn",
        "韦恩图",
        "维恩图",
        "交集",
        "两集合",
        "two sets",
        "overlap"
      ],
      "summary": "展示两个基因列表中各自独有和共享的成员。",
      "recipe": "从实际集合求两个独有区与一个交集区，显示互斥计数。",
      "design": "优先读三个数；半透明重叠区只是标位置，轮廓不按面积缩放。",
      "caution": "使用同一基因 ID 和合理的背景全集。总集合大小等于独有数加共享数。",
      "paletteType": "categorical",
      "family": "upset",
      "source": {
        "journal": "Nature",
        "year": 2026,
        "panel": "Fig. 1a",
        "title": "Single-nucleus transcriptome-wide association study of human brain disorders",
        "url": "https://www.nature.com/articles/s41586-026-10836-6#Fig1"
      },
      "paletteIds": [
        "venn-two-default",
        "venn-two-alt"
      ],
      "familyTitle": "集合交集：Venn 与 UpSet",
      "familyPrimary": true,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "venn-three",
      "title": "三集合 Venn 图",
      "en": "Three-set Venn diagram",
      "category": "集合",
      "aliases": [
        "Venn",
        "三集合",
        "韦恩图",
        "维恩图",
        "overlap",
        "three sets",
        "三组交集"
      ],
      "summary": "同时展示三个列表的七个互斥区域。",
      "recipe": "按三个列表的成员身份分出独有、两两独有交集和三重交集。",
      "design": "数字放在对应区域，图注说明面积仅示意。组再多时可改用 UpSet。",
      "caution": "两两独有区域不含第三组；两集合的总交集需再加中央区域。",
      "paletteType": "categorical",
      "family": "upset",
      "source": {
        "journal": "Scientific Reports",
        "year": 2017,
        "panel": "Fig. 1",
        "title": "The molecular mechanisms of Monascus purpureus M9 responses to blue light based on the transcriptome analysis",
        "url": "https://www.nature.com/articles/s41598-017-05990-x#Fig1"
      },
      "paletteIds": [
        "venn-three-default",
        "venn-three-alt"
      ],
      "familyTitle": "集合交集：Venn 与 UpSet",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "pie-composition",
      "title": "饼图",
      "en": "Pie chart",
      "category": "组成",
      "aliases": [
        "pie",
        "饼图",
        "丙图",
        "百分比",
        "构成",
        "组分",
        "扇形"
      ],
      "summary": "展示同一总体中少数互斥类别的构成。",
      "recipe": "由类别计数计算占比分配扇区角度，注明总数。",
      "design": "类别少时可以直接加数量或比例；用纯色或文字，避免 3D 和花纹。",
      "caution": "类别必须互斥且加总为一个总体；差异接近时横向比例条形更易比较。",
      "paletteType": "categorical",
      "family": "pie-composition",
      "source": {
        "journal": "Nature Communications",
        "year": 2020,
        "panel": "Fig. 1a",
        "title": "Epigenetic regulation of spurious transcription initiation in Arabidopsis",
        "url": "https://www.nature.com/articles/s41467-020-16951-w#Fig1"
      },
      "paletteIds": [
        "pie-composition-default",
        "pie-composition-alt"
      ],
      "familyTitle": "单组构成的三种画法",
      "familyPrimary": true,
      "compareDataset": "single-sample-composition-demo",
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "donut-composition",
      "title": "环形图",
      "en": "Donut chart",
      "category": "组成",
      "aliases": [
        "donut",
        "doughnut",
        "环形",
        "甜甜圈",
        "占比",
        "构成",
        "pie"
      ],
      "summary": "用环形扇区展示构成，并利用中心写总数。",
      "recipe": "同饼图，从同一类别计数换算占比。中心的空洞不是一个额外类别。",
      "design": "尽量保持类别排序和颜色一致。中心标总体 n，环外保留比例标签。",
      "caution": "环宽不编码数值。当要比较多组构成，优先并排条形或百分比堆积图。",
      "paletteType": "categorical",
      "family": "pie-composition",
      "source": {
        "journal": "British Journal of Cancer",
        "year": 2023,
        "panel": "Fig. 1b",
        "title": "Chromatin profile-based identification of a novel ER-positive breast cancer subgroup",
        "url": "https://www.nature.com/articles/s41416-023-02178-1#Fig1"
      },
      "paletteIds": [
        "donut-composition-default",
        "donut-composition-alt"
      ],
      "familyTitle": "单组构成的三种画法",
      "familyPrimary": false,
      "compareDataset": "single-sample-composition-demo",
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "composition-bar",
      "title": "横向比例条形图",
      "en": "Horizontal share bars",
      "category": "组成",
      "aliases": [
        "horizontal bar",
        "占比条形",
        "百分比",
        "组成比较",
        "bar chart",
        "构成"
      ],
      "summary": "用共享基线和长度比较同一总体的各类占比。",
      "recipe": "与饼图和环形图使用同一组计数，计算各类占比后按大小排序。",
      "design": "对接近的比例，条形的长度比弧度容易判断。保留样本总数和百分比轴。",
      "caution": "必须交代分母。不能拿分母不同的百分比当绝对数量比较。",
      "paletteType": "categorical",
      "family": "pie-composition",
      "source": {
        "journal": "Nature Communications",
        "year": 2016,
        "panel": "Fig. 3c",
        "title": "DNA hydroxymethylation controls cardiomyocyte gene expression in development and hypertrophy",
        "url": "https://www.nature.com/articles/ncomms12418#Fig3"
      },
      "paletteIds": [
        "composition-bar-default",
        "composition-bar-alt"
      ],
      "familyTitle": "单组构成的三种画法",
      "familyPrimary": false,
      "compareDataset": "single-sample-composition-demo",
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "lollipop-variants",
      "title": "蛋白变异棒棒糖图",
      "en": "Protein variant lollipop",
      "category": "基因组",
      "aliases": [
        "lollipop",
        "mutation",
        "蛋白结构域",
        "变异",
        "氨基酸",
        "突变热点"
      ],
      "summary": "查看变异在蛋白序列与结构域上的分布。",
      "recipe": "沿参考蛋白的氨基酸编号标位置，用棒长绘制模拟变异计数。",
      "design": "结构域放在共同坐标的下面，表型或组别用清晰图例说明。",
      "caution": "写出参考蛋白及转录本版本，以及按突变记录还是按受试者计数；高度不等于突变率。",
      "paletteType": "categorical",
      "family": "lollipop-variants",
      "source": {
        "journal": "npj Parkinson’s Disease",
        "year": 2024,
        "panel": "Fig. 2",
        "title": "Genotype–phenotype correlation in PRKN-associated Parkinson’s disease",
        "url": "https://www.nature.com/articles/s41531-024-00677-3#Fig2"
      },
      "paletteIds": [
        "lollipop-variants-default",
        "lollipop-variants-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "cumulative-incidence",
      "title": "竞争风险累积发生曲线",
      "en": "Cumulative incidence function",
      "category": "临床",
      "aliases": [
        "CIF",
        "cumulative incidence",
        "Aalen Johansen",
        "竞争风险",
        "累积发生率",
        "生存",
        "累积曲线"
      ],
      "summary": "随时间比较特定事件的出现概率，同时考虑会阻止其发生的其他事件。",
      "recipe": "使用 Aalen–Johansen 估计目标事件的累积发生；每个时点同时考虑全部事件类型和在险人数。",
      "design": "用阶梯线和同一时间轴。图注写明目标事件、竞争事件与删失。",
      "caution": "有竞争风险时，不能把竞争事件删失后用 1 − KM 估目标事件累积发生。",
      "paletteType": "categorical",
      "family": "cumulative-incidence",
      "source": {
        "journal": "Blood Cancer Journal",
        "year": 2026,
        "panel": "Fig. 2",
        "title": "Revised criteria for light chain MGUS enhance diagnostic accuracy and risk stratification",
        "url": "https://www.nature.com/articles/s41408-026-01478-y#Fig2"
      },
      "paletteIds": [
        "cumulative-incidence-default",
        "cumulative-incidence-alt"
      ],
      "domains": [
        "临床与生存"
      ],
      "familyTitle": "随访累积事件与风险"
    },
    {
      "id": "waterfall-mutations",
      "title": "OncoPrint 变异矩阵",
      "en": "OncoPrint",
      "category": "基因组",
      "aliases": [
        "oncoprint",
        "oncoplot",
        "waterfall",
        "体细胞变异",
        "肿瘤基因组",
        "变异矩阵"
      ],
      "summary": "概览每个样本中多个基因的变异，以及共现的变异类别。",
      "recipe": "行是基因、列是样本；同格可同时出现不互斥的变异类型，边际统计按样本或基因去重。",
      "design": "固定变异类型的色义，谨慎选择行列顺序，以便比较共现。",
      "caution": "空白格和没有覆盖并不相同；边际阳性数不能按非互斥类型简单相加。",
      "paletteType": "categorical",
      "family": "waterfall-mutations",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 3",
        "title": "Whole genome and transcriptome profiling in advanced pancreatic cancer patients on the COMPASS trial",
        "url": "https://www.nature.com/articles/s41467-025-60808-z#Fig3"
      },
      "paletteIds": [
        "waterfall-mutations-default",
        "waterfall-mutations-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "paired-before-after",
      "title": "配对前后图",
      "en": "Paired before–after plot",
      "category": "关系",
      "aliases": [
        "paired",
        "前后对照",
        "配对连线",
        "重复测量",
        "before after",
        "干预"
      ],
      "summary": "看到同一对象在两个时点的变化方向和大小。",
      "recipe": "使用样本 ID 配对，画出两个时点并用线相连；未配对样本单独处理。",
      "design": "线比点淡，组别用明确的点形或颜色，避免遮挡。",
      "caution": "只有同一对象才能用线连接；连线不是因果证据，显著性也不能凭外观推断。",
      "paletteType": "categorical",
      "family": "paired-before-after",
      "source": {
        "journal": "Scientific Reports",
        "year": 2021,
        "panel": "Fig. 3a,b",
        "title": "Serum miR371 in testicular germ cell cancer before and after orchiectomy, assessed by digital-droplet PCR in a prospective study",
        "url": "https://www.nature.com/articles/s41598-021-94812-2#Fig3"
      },
      "paletteIds": [
        "paired-before-after-default",
        "paired-before-after-alt"
      ],
      "domains": [
        "通用统计与表达"
      ]
    },
    {
      "id": "abundance-rank",
      "title": "秩–丰度曲线",
      "en": "Rank–abundance curve",
      "category": "生态",
      "aliases": [
        "rank abundance",
        "生态",
        "菌群",
        "物种丰度",
        "rank",
        "whittaker"
      ],
      "summary": "同时查看群落中的观察类别数与优势程度。",
      "recipe": "按非零相对丰度降序排序，横轴为秩，纵轴为相对丰度（若用对数则注明）。",
      "design": "统一检测和过滤口径，再比较截断位置与曲线陡峭程度。",
      "caution": "不能把曲线长度等同于校正测序量后的真实物种丰富度，另参考稀释曲线。",
      "paletteType": "categorical",
      "family": "abundance-rank",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 2b,c",
        "title": "Disentangling drivers of mudflat intertidal DOM chemodiversity using ecological models",
        "url": "https://www.nature.com/articles/s41467-024-50841-9#Fig2"
      },
      "paletteIds": [
        "abundance-rank-default",
        "abundance-rank-alt"
      ],
      "domains": [
        "生态与演化",
        "微生物与培养"
      ]
    },
    {
      "id": "radial-phylogeny",
      "title": "径向聚类树",
      "en": "Radial hierarchical tree",
      "category": "生态",
      "aliases": [
        "radial tree",
        "circular",
        "phylogeny",
        "系统发育树",
        "树图",
        "UPGMA",
        "聚类"
      ],
      "summary": "把多个末端对象的层次关系放在一张圆形布局中。",
      "recipe": "对模拟距离用平均链接聚类，再把树的层级映射到径向坐标。",
      "design": "同组标签保持可读；图注说明距离算法和枝结构含义。",
      "caution": "圆形只是布局；模拟距离树不支持物种分类或实测进化时间推断。",
      "paletteType": "categorical",
      "family": "dendrogram",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 2a",
        "title": "Predicting climate-change impacts on the global glacier-fed stream microbiome",
        "url": "https://www.nature.com/articles/s41467-025-56426-4#Fig2",
        "kind": "analogous"
      },
      "paletteIds": [
        "radial-phylogeny-default",
        "radial-phylogeny-alt"
      ],
      "familyTitle": "层次关系树",
      "familyPrimary": false,
      "domains": [
        "生态与演化"
      ]
    },
    {
      "id": "regional-gwas",
      "title": "区域关联图",
      "en": "Regional association plot",
      "category": "基因组",
      "aliases": [
        "regional GWAS",
        "LocusZoom",
        "LD",
        "关联峰",
        "局部曼哈顿"
      ],
      "summary": "放大一个关联峰，查看邻近变异与先导变异的连锁关系。",
      "recipe": "位置与 −log₁₀(P) 正交编码，颜色表示相对先导变异的模拟 r²。",
      "design": "标明参考区间和 lead SNP；不要让 LD 颜色与显著性颜色混淆。",
      "caution": "LD 高不代表共因果；真实研究注明祖源、参考面板与坐标版本。",
      "paletteType": "sequential",
      "family": "manhattan",
      "source": {
        "journal": "npj Parkinson’s Disease",
        "year": 2023,
        "panel": "Fig. 4",
        "title": "Genome-wide association study using whole-genome sequencing identifies risk loci for Parkinson’s disease in Chinese population",
        "url": "https://www.nature.com/articles/s41531-023-00456-6#Fig4"
      },
      "paletteIds": [
        "regional-gwas-default",
        "regional-gwas-alt"
      ],
      "familyTitle": "全基因组与局部关联",
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "chromosome-ideogram",
      "title": "染色体示意图",
      "en": "Chromosome ideogram",
      "category": "基因组",
      "aliases": [
        "ideogram",
        "染色体带",
        "karyogram",
        "基因位点",
        "全基因组"
      ],
      "summary": "概览位点在多条染色体上的分布。",
      "recipe": "用模拟长度和示意区带绘染色体，再把候选位置对齐。",
      "design": "强调区带与标记；编号和坐标单位应一致。",
      "caution": "这是模拟区带，不可代替实测核型或参考基因组 ideogram。",
      "paletteType": "categorical",
      "family": "chromosome-ideogram",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 1a",
        "title": "Genome maps across 26 human populations reveal population-specific patterns of structural variation",
        "url": "https://www.nature.com/articles/s41467-019-08992-7#Fig1"
      },
      "paletteIds": [
        "chromosome-ideogram-default",
        "chromosome-ideogram-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "motif-pcc-facets",
      "title": "按基序分面的 PCC",
      "en": "Motif-stratified Pearson scatter",
      "category": "关系",
      "aliases": [
        "PCC",
        "分面相关",
        "motif",
        "DRACH",
        "non-DRACH",
        "pearson",
        "算法比较"
      ],
      "summary": "看总体相关是否由某个基序组主导。",
      "recipe": "按基序切分模拟配对点，逐组用原点计算 r 和 n。",
      "design": "所有轴范围与比例共享，面板左上角分别标注。",
      "caution": "只比较各面板可调用的同定义对象，别用相关替代一致性。",
      "paletteType": "categorical",
      "family": "pcc-scatter",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 7a",
        "title": "Comprehensive discovery of m6A sites in the human transcriptome at single-molecule resolution",
        "url": "https://www.nature.com/articles/s41467-025-67417-w#Fig7",
        "kind": "analogous"
      },
      "paletteIds": [
        "motif-pcc-facets-default",
        "motif-pcc-facets-alt"
      ],
      "domains": [
        "通用统计与表达",
        "测序与基因组",
        "算法与基准"
      ]
    },
    {
      "id": "splice-psi",
      "title": "外显子纳入率 PSI",
      "en": "Splice inclusion PSI",
      "category": "基因组",
      "aliases": [
        "PSI",
        "percent spliced in",
        "剪接",
        "外显子纳入率"
      ],
      "summary": "比较同一剪接事件在多个样本中的纳入比例。",
      "recipe": "根据模拟纳入和跳过支持量算每样本比例，再显示分组。",
      "design": "保留样本级观测与分母，百分比轴固定。",
      "caution": "不同转录本共享连接时不能简单做分母；无可调用 reads 不是 PSI=0。",
      "paletteType": "categorical",
      "family": "splice-psi",
      "source": {
        "journal": "Nature Communications",
        "year": 2025,
        "panel": "Fig. 6a,b",
        "title": "Single cell and spatial alternative splicing analysis with Nanopore long read sequencing",
        "url": "https://www.nature.com/articles/s41467-025-60902-2#Fig6"
      },
      "paletteIds": [
        "splice-psi-default",
        "splice-psi-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "read-quality-length",
      "title": "读长–读段质量图",
      "en": "Read length versus read quality",
      "category": "测序",
      "aliases": [
        "read Q",
        "Phred",
        "读长质量",
        "测序质控",
        "NanoPlot"
      ],
      "summary": "检查长读段是否集中在较低质量区。",
      "recipe": "将模拟读长与平均读段 Q 画在二维坐标，必要时用密度或阈值。",
      "design": "轴单位分开说明，不使用双纵轴代表两变量。",
      "caution": "单个 Q 不能解释错误类型，比较时统一过滤和 basecaller。",
      "paletteType": "sequential",
      "family": "read-quality-length",
      "source": {
        "journal": "Bioinformatics",
        "year": 2018,
        "panel": "Fig. 1e",
        "title": "NanoPack: visualizing and processing long-read sequencing data",
        "url": "https://doi.org/10.1093/bioinformatics/bty149"
      },
      "paletteIds": [
        "read-quality-length-default",
        "read-quality-length-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "cumulative-yield",
      "title": "累积测序产量",
      "en": "Cumulative sequencing yield",
      "category": "测序",
      "aliases": [
        "yield",
        "cumulative bases",
        "产量",
        "测序时长",
        "throughput",
        "累积曲线"
      ],
      "summary": "查看各次测序运行的碱基产量增长。",
      "recipe": "按时间排序，累积已产出的碱基量。",
      "design": "统一时间起点与单位。若平段代表停机或掉线，注明。",
      "caution": "累积总量是单调结果，不等于某时点的瞬时速度。",
      "paletteType": "categorical",
      "family": "cumulative-yield",
      "source": {
        "journal": "Bioinformatics",
        "year": 2018,
        "panel": "Fig. 1a",
        "title": "NanoPack: visualizing and processing long-read sequencing data",
        "url": "https://doi.org/10.1093/bioinformatics/bty149"
      },
      "paletteIds": [
        "cumulative-yield-default",
        "cumulative-yield-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "pore-occupancy",
      "title": "孔道状态堆积面积图",
      "en": "Pore state occupancy",
      "category": "测序",
      "aliases": [
        "pore",
        "occupancy",
        "MinKNOW",
        "堆积面积",
        "孔道状态"
      ],
      "summary": "随时间观察不同状态的孔道组成。",
      "recipe": "基于互斥的模拟状态画随时间变化的面积，保持总量守恒。",
      "design": "固定颜色与层顺序，区分有用状态与不可用状态。",
      "caution": "总孔道数和纳入分母必须说明，状态组成不等于数据质量。",
      "paletteType": "categorical",
      "family": "pore-occupancy",
      "source": {
        "journal": "Communications Biology",
        "year": 2023,
        "panel": "Fig. 1f",
        "title": "capTEs enables locus-specific dissection of transcriptional outputs from reference and nonreference transposable elements",
        "url": "https://www.nature.com/articles/s42003-023-05349-1#Fig1",
        "kind": "analogous"
      },
      "paletteIds": [
        "pore-occupancy-default",
        "pore-occupancy-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "perbase-quality",
      "title": "逐位置质量分位带",
      "en": "Per-position quality quantiles",
      "category": "测序",
      "aliases": [
        "FastQC",
        "per-base quality",
        "position",
        "IQR",
        "碱基质量"
      ],
      "summary": "定位读段中特定位置的质量下降或离散。",
      "recipe": "按位置汇总模拟的 Phred 中位数及四分位数。",
      "design": "分位带和中位线保持明显区分；标注带是 IQR。",
      "caution": "IQR 表示中间一半观测，不是均值的置信区间。",
      "paletteType": "categorical",
      "family": "perbase-quality",
      "source": {
        "journal": "BMC Genomics",
        "year": 2023,
        "panel": "Fig. 7a–c",
        "title": "CryoGrid-PIXUL-RNA: high throughput RNA isolation platform for tissue transcript analysis",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10408117/pdf/#page=11"
      },
      "paletteIds": [
        "perbase-quality-default",
        "perbase-quality-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "gene-body-profile",
      "title": "标准化基因体覆盖图",
      "en": "Scaled gene-body coverage",
      "category": "测序",
      "aliases": [
        "gene body",
        "coverage profile",
        "5 prime",
        "3 prime",
        "基因体覆盖"
      ],
      "summary": "检查从转录本 5′ 到 3′ 的覆盖偏倚。",
      "recipe": "按转录方向对齐，并把长度换算为可比较的相对位置。",
      "design": "在轴端明确 5′ 和 3′；写清归一化方案。",
      "caution": "相对覆盖不表示绝对表达，也不替代 isoform 层级的检查。",
      "paletteType": "categorical",
      "family": "gene-body-profile",
      "source": {
        "journal": "BMC Genomics",
        "year": 2023,
        "panel": "Fig. 7e–g",
        "title": "CryoGrid-PIXUL-RNA: high throughput RNA isolation platform for tissue transcript analysis",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10408117/pdf/#page=11"
      },
      "paletteIds": [
        "gene-body-profile-default",
        "gene-body-profile-alt"
      ],
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ]
    },
    {
      "id": "regional-ld",
      "title": "区域 LD 三角图",
      "en": "Triangular LD heatmap",
      "category": "基因组",
      "aliases": [
        "LD",
        "r2",
        "连锁不平衡",
        "三角矩阵",
        "haplotype"
      ],
      "summary": "展示相邻变异之间的成对连锁关系。",
      "recipe": "从模拟基因型计算成对 r²，画三角矩阵。",
      "design": "用 0–1 连续色阶，保持变异顺序和边界一致。",
      "caution": "真实分析要确认祖源、缺失处理和 SNP 定义，不从色块单独推出因果。",
      "paletteType": "sequential",
      "family": "regional-ld",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 6 (lower panels)",
        "title": "A GWAS in Latin Americans highlights the convergent evolution of lighter skin pigmentation in Eurasia",
        "url": "https://www.nature.com/articles/s41467-018-08147-0#Fig6"
      },
      "paletteIds": [
        "regional-ld-default",
        "regional-ld-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "bedmethyl-track",
      "title": "位点修饰比例轨道",
      "en": "Site methylation track",
      "category": "测序",
      "aliases": [
        "bedMethyl",
        "modkit",
        "修饰比例",
        "methylation track",
        "coverage",
        "no call"
      ],
      "summary": "沿基因组位置展示修饰比例和可调用性。",
      "recipe": "对模拟位点画比例、不确定度或覆盖提示，无调用位点保留独立符号。",
      "design": "共用基因组坐标；避免把缺失色与低比例混淆。",
      "caution": "0% 必须有可调用覆盖；缺失和过滤结果不是 0。",
      "paletteType": "categorical",
      "family": "bedmethyl-track",
      "source": {
        "journal": "Nature",
        "year": 2026,
        "panel": "Extended Data Fig. 9b (top)",
        "title": "Condensate dynamics drive adaptive mRNA regulation in cancer",
        "url": "https://www.nature.com/articles/s41586-026-11357-y.pdf#page=36"
      },
      "paletteIds": [
        "bedmethyl-track-default",
        "bedmethyl-track-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "titration-dose",
      "title": "已知混合比例定量图",
      "en": "Known-fraction titration",
      "category": "测序",
      "aliases": [
        "titration",
        "已知比例",
        "混合梯度",
        "m6A",
        "identity",
        "真值"
      ],
      "summary": "用可控的已知输入比例检查估计值的线性和偏差。",
      "recipe": "在固定合成比例档显示模拟估计及重复波动。",
      "design": "使用一致坐标和 y=x，明确区间是重复散布还是估计精度。",
      "caution": "混合梯度校准不能证明在天然样本、不同位点或条件均无偏。",
      "paletteType": "categorical",
      "family": "stoichiometry",
      "source": {
        "journal": "Nature Methods",
        "year": 2022,
        "panel": "Fig. 4g",
        "title": "Detection of m6A from direct RNA sequencing using a multiple instance learning framework",
        "url": "https://www.nature.com/articles/s41592-022-01666-1#Fig4"
      },
      "paletteIds": [
        "titration-dose-default",
        "titration-dose-alt"
      ],
      "familyTitle": "RNA 修饰比例校准",
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "cell-dot-matrix",
      "title": "单细胞标记基因点矩阵",
      "en": "Single-cell marker dot matrix",
      "category": "单细胞",
      "aliases": [
        "Seurat dotplot",
        "marker",
        "阳性率",
        "点矩阵",
        "single-cell dot plot"
      ],
      "summary": "同时比较各细胞群的表达覆盖率和平均量。",
      "recipe": "点面积编码模拟检测比例，颜色编码均值。",
      "design": "分别给出颜色与面积图例；说明均值对全细胞还是检测细胞。",
      "caution": "均值和阳性率是两件事，群体大小需另说明。",
      "paletteType": "sequential",
      "family": "cell-dot-matrix",
      "source": {
        "journal": "Nature Methods",
        "year": 2026,
        "panel": "Extended Data Fig. 1a",
        "title": "PANGEA: an integrated cell atlas across diverse biological contexts enables systematic profiling of multicellular responses in human diseases",
        "url": "https://www.nature.com/articles/s41592-026-03295-4.pdf#page=19"
      },
      "paletteIds": [
        "cell-dot-matrix-default",
        "cell-dot-matrix-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "spatial-expression",
      "title": "空间表达点位图",
      "en": "Spatial expression map",
      "category": "单细胞",
      "aliases": [
        "spatial",
        "spot gene expression",
        "空间转录组",
        "visium"
      ],
      "summary": "在保存空间位置的切片上找表达偏高的区域。",
      "recipe": "用模拟坐标画 spot，连续色表示模拟表达。",
      "design": "固定坐标比例和朝向，列明色阶范围。",
      "caution": "位置和色阶不足以确定细胞类型或空间因果。",
      "paletteType": "sequential",
      "family": "spatial-expression",
      "source": {
        "journal": "Scientific Data",
        "year": 2025,
        "panel": "Fig. 3b",
        "title": "A spatial transcriptomics dataset of pancreas sections in normal glucose tolerance and type 2 diabetic donors",
        "url": "https://www.nature.com/articles/s41597-025-05450-6#Fig3"
      },
      "paletteIds": [
        "spatial-expression-default",
        "spatial-expression-alt"
      ],
      "familyTitle": "空间表达与空间域",
      "domains": [
        "单细胞与空间组学",
        "成像与定量"
      ]
    },
    {
      "id": "spatial-domains",
      "title": "空间分区图",
      "en": "Spatial domain map",
      "category": "单细胞",
      "aliases": [
        "spatial domain",
        "空间分区",
        "切片",
        "tissue domains"
      ],
      "summary": "查看离散空间域在组织中的排列。",
      "recipe": "使用同类模拟 spot 坐标，以离散颜色编码区域。",
      "design": "图例直接列出域；跨图比较时共用朝向。",
      "caution": "聚类边界取决于方法与分辨率，不直接等于病理分界。",
      "paletteType": "categorical",
      "family": "spatial-expression",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 2c",
        "title": "PROST: quantitative identification of spatially variable genes and domain detection in spatial transcriptomics",
        "url": "https://www.nature.com/articles/s41467-024-44835-w#Fig2"
      },
      "paletteIds": [
        "spatial-domains-default",
        "spatial-domains-alt"
      ],
      "familyTitle": "空间表达与空间域",
      "domains": [
        "单细胞与空间组学",
        "成像与定量"
      ]
    },
    {
      "id": "pseudotime-trajectory",
      "title": "伪时间轨迹图",
      "en": "Pseudotime trajectory",
      "category": "单细胞",
      "aliases": [
        "trajectory",
        "pseudotime",
        "monocle",
        "伪时序",
        "分化"
      ],
      "summary": "沿模拟轨迹查看细胞顺序与分支。",
      "recipe": "以模拟伪时间色阶显示细胞，轨迹路径作为参考。",
      "design": "方向和起点要能辨认，避免用过多颜色。",
      "caution": "伪时间不是实验时钟，也不能单凭轨迹证明真实分化路径。",
      "paletteType": "sequential",
      "family": "pseudotime-trajectory",
      "source": {
        "journal": "Experimental & Molecular Medicine",
        "year": 2022,
        "panel": "Fig. 3a–c",
        "title": "Single-cell RNA sequencing analysis of human bone-marrow-derived mesenchymal stem cells and functional subpopulation identification",
        "url": "https://www.nature.com/articles/s12276-022-00749-5#Fig3"
      },
      "paletteIds": [
        "pseudotime-trajectory-default",
        "pseudotime-trajectory-alt"
      ],
      "familyTitle": "伪时间轨迹与表达",
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "pseudotime-heatmap",
      "title": "伪时间表达热图",
      "en": "Pseudotime heatmap",
      "category": "单细胞",
      "aliases": [
        "pseudotime",
        "伪时序热图",
        "动态基因",
        "ordering"
      ],
      "summary": "沿连续伪时间看基因模块的表达变化。",
      "recipe": "按伪时间排列模拟观测列，以标准化表达填色。",
      "design": "保持列顺序，不把按相似性重排后的图称为时序。",
      "caution": "行标准化不能比较基因间绝对表达；伪时间有估计误差。",
      "paletteType": "diverging",
      "family": "pseudotime-trajectory",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 5e",
        "title": "Identifying transposable element expression dynamics and heterogeneity during development at the single-cell level with a processing pipeline scTE",
        "url": "https://www.nature.com/articles/s41467-021-21808-x#Fig5"
      },
      "paletteIds": [
        "pseudotime-heatmap-default",
        "pseudotime-heatmap-alt"
      ],
      "familyTitle": "伪时间轨迹与表达",
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "velocity-field",
      "title": "细胞速度场示意",
      "en": "Cell velocity field illustration",
      "category": "单细胞",
      "aliases": [
        "RNA velocity",
        "箭头场",
        "vector field",
        "方向"
      ],
      "summary": "展示嵌入上局部方向信息的编码方法。",
      "recipe": "将纯模拟向量叠到模拟细胞嵌入，不拟合真实 velocity。",
      "design": "限制箭头密度，标明只是示意方向。",
      "caution": "箭头不是谱系证明，也不是该示例里推断出的 RNA velocity。",
      "paletteType": "categorical",
      "family": "velocity-field",
      "source": {
        "journal": "Nature Communications",
        "year": 2022,
        "panel": "Fig. 3a,b",
        "title": "UniTVelo: temporally unified RNA velocity reinforces single-cell trajectory inference",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9633790/pdf/#page=5",
        "kind": "analogous"
      },
      "paletteIds": [
        "velocity-field-default",
        "velocity-field-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "barcode-knee",
      "title": "条形码 UMI 膝点图",
      "en": "Barcode UMI knee plot",
      "category": "单细胞",
      "aliases": [
        "barcode rank",
        "knee",
        "UMI",
        "空液滴",
        "cell calling"
      ],
      "summary": "检查高计数与低计数条形码的分界。",
      "recipe": "按模拟 UMI 从高到低排名，以双对数轴显示。",
      "design": "注明候选阈值是示意，并显示坐标单位。",
      "caution": "膝点不是通用的细胞调用规则，低 RNA 含量细胞可能落在尾部。",
      "paletteType": "categorical",
      "family": "barcode-knee",
      "source": {
        "journal": "Nature Communications",
        "year": 2023,
        "panel": "Fig. 4b",
        "title": "spinDrop: a droplet microfluidic platform to maximise single-cell sequencing information content",
        "url": "https://www.nature.com/articles/s41467-023-40322-w#Fig4"
      },
      "paletteIds": [
        "barcode-knee-default",
        "barcode-knee-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ]
    },
    {
      "id": "composition-ternary",
      "title": "三元组成图",
      "en": "Ternary composition plot",
      "category": "组成",
      "aliases": [
        "ternary",
        "三元",
        "三角",
        "composition",
        "三组分"
      ],
      "summary": "对比样本在三种互斥组分之间的配比。",
      "recipe": "把三个加总为 1 的模拟比例变换到三角坐标。",
      "design": "三角三个顶点清楚标记；每个点对应一个样本。",
      "caution": "三份的总量守恒，因此三个比例不独立。",
      "paletteType": "categorical",
      "family": "composition-ternary",
      "source": {
        "journal": "Nature Communications",
        "year": 2022,
        "panel": "Fig. 1a",
        "title": "Identifying plant genes shaping microbiota composition in the barley rhizosphere",
        "url": "https://www.nature.com/articles/s41467-022-31022-y#Fig1"
      },
      "paletteIds": [
        "composition-ternary-default",
        "composition-ternary-alt"
      ],
      "domains": [
        "通用统计与表达",
        "生态与演化"
      ]
    },
    {
      "id": "pca-biplot",
      "title": "带变量载荷的 PCA 双标图",
      "en": "PCA biplot",
      "category": "多维",
      "aliases": [
        "PCA",
        "biplot",
        "loading",
        "载荷",
        "主成分双标"
      ],
      "summary": "同时看样本在主成分上的位置与变量方向。",
      "recipe": "在同一主成分平面画分数和经明确缩放的载荷矢量。",
      "design": "标签只保留部分贡献大的变量；说明箭头缩放。",
      "caution": "箭头长度不是原始效应量，样本-变量间距离也要按双标图缩放解读。",
      "paletteType": "categorical",
      "family": "pca",
      "source": {
        "journal": "Scientific Reports",
        "year": 2026,
        "panel": "Fig. 6",
        "title": "Enhancement of essential oil yield and quality of basil (Ocimum basilicum L.) via intercropping system, AMF and PGPR",
        "url": "https://www.nature.com/articles/s41598-026-39446-y#Fig6"
      },
      "paletteIds": [
        "pca-biplot-default",
        "pca-biplot-alt"
      ],
      "familyTitle": "PCA 分布与载荷",
      "domains": [
        "通用统计与表达",
        "生态与演化"
      ]
    },
    {
      "id": "taxa-treemap",
      "title": "分类群组成矩形树图",
      "en": "Taxon treemap",
      "category": "生态",
      "aliases": [
        "treemap",
        "矩形树图",
        "taxonomy",
        "占比",
        "分类群"
      ],
      "summary": "以面积显示分类组成和从属层级。",
      "recipe": "将模拟分类的互斥比重映射到矩形面积。",
      "design": "少量颜色辅助分上层类群；小矩形不强塞标签。",
      "caution": "只有互斥份额才能正确加总。面积比较接近时用条形更准确。",
      "paletteType": "categorical",
      "family": "taxa-treemap",
      "source": {
        "journal": "npj Biofilms and Microbiomes",
        "year": 2024,
        "panel": "Fig. 5a",
        "title": "The gut microbiota modulate locomotion via vagus-dependent glucagon-like peptide-1 signaling",
        "url": "https://www.nature.com/articles/s41522-024-00477-w#Fig5"
      },
      "paletteIds": [
        "taxa-treemap-default",
        "taxa-treemap-alt"
      ],
      "domains": [
        "生态与演化"
      ]
    },
    {
      "id": "interaction-network",
      "title": "共现网络图",
      "en": "Weighted co-occurrence network",
      "category": "生态",
      "aliases": [
        "network",
        "cooccurrence",
        "共现",
        "边权",
        "网络"
      ],
      "summary": "展示模拟对象之间的共现权重和群落连接。",
      "recipe": "节点代表对象，边宽代表模拟共现权重；布局用于阅读。",
      "design": "控制标注和边密度；说明筛选阈值。",
      "caution": "共现和布局距离不能解释为直接机制或因果。",
      "paletteType": "categorical",
      "family": "interaction-network",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 3a",
        "title": "Identifying and validating PLAU as a potential prognostic biomarker for PDAC",
        "url": "https://www.nature.com/articles/s41598-025-97629-5#Fig3"
      },
      "paletteIds": [
        "interaction-network-default",
        "interaction-network-alt"
      ],
      "domains": [
        "生态与演化"
      ]
    },
    {
      "id": "expression-beeswarm",
      "title": "表达分箱点堆图",
      "en": "Binned expression dot plot",
      "category": "分布",
      "aliases": [
        "beeswarm",
        "蜂群",
        "expression",
        "防重叠",
        "原始点"
      ],
      "summary": "保留分组表达的每个观测值，同时减少覆盖。",
      "recipe": "旧版 geom_dotplot() 按表达值分箱（binwidth 0.20），再堆叠各组点；点的垂直位置是分箱坐标。",
      "design": "点数适中时使用；各组共用数值尺度。",
      "caution": "每点对应一个观测，但 y 位置不是原始精确数值。需保留原始 y 值时使用重绘的蜂群图。",
      "paletteType": "categorical",
      "family": "boxplot",
      "source": {
        "journal": "Communications Biology",
        "year": 2021,
        "panel": "Fig. 5a",
        "title": "Elevating CDCA3 levels in non-small cell lung cancer enhances sensitivity to platinum-based chemotherapy",
        "url": "https://www.nature.com/articles/s42003-021-02136-8#Fig5"
      },
      "paletteIds": [
        "expression-beeswarm-default",
        "expression-beeswarm-alt"
      ],
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ]
    },
    {
      "id": "response-waterfall",
      "title": "个体响应瀑布图",
      "en": "Response waterfall",
      "category": "临床",
      "aliases": [
        "waterfall",
        "response",
        "个体变化",
        "RECIST",
        "最佳变化"
      ],
      "summary": "按个体排序显示某个连续终点的变化方向与幅度。",
      "recipe": "以模拟样本为独立条，正负相对同一基准。",
      "design": "保留 0 线，若加参考门槛说明其用途。",
      "caution": "这是连续响应示例，阈值不构成真实疗效分类。",
      "paletteType": "categorical",
      "family": "response-waterfall",
      "source": {
        "journal": "Communications Medicine",
        "year": 2026,
        "panel": "Fig. 2a",
        "title": "Fruquintinib plus sintilimab in advanced cervical cancer: an open-label, multicentre, phase 2 study",
        "url": "https://www.nature.com/articles/s43856-026-01572-z#Fig2"
      },
      "paletteIds": [
        "response-waterfall-default",
        "response-waterfall-alt"
      ],
      "domains": [
        "临床与生存"
      ]
    },
    {
      "id": "clinical-swimmer",
      "title": "随访泳道图",
      "en": "Clinical swimmer plot",
      "category": "临床",
      "aliases": [
        "swimmer",
        "follow-up",
        "泳道",
        "临床时间线",
        "随访"
      ],
      "summary": "浏览每个对象的观察时间、事件发生与仍在随访状态。",
      "recipe": "每位模拟对象一条时间带，事件和删失用不同符号。",
      "design": "注明计时起点、截止点和符号意义。",
      "caution": "观察长短不是疗效；失访不能当作未发生事件。",
      "paletteType": "categorical",
      "family": "clinical-swimmer",
      "source": {
        "journal": "Communications Medicine",
        "year": 2026,
        "panel": "Fig. 2b",
        "title": "Fruquintinib plus sintilimab in advanced cervical cancer: an open-label, multicentre, phase 2 study",
        "url": "https://www.nature.com/articles/s43856-026-01572-z#Fig2"
      },
      "paletteIds": [
        "clinical-swimmer-default",
        "clinical-swimmer-alt"
      ],
      "domains": [
        "临床与生存"
      ]
    },
    {
      "id": "response-spider",
      "title": "个体随访轨迹图",
      "en": "Longitudinal response spider",
      "category": "临床",
      "aliases": [
        "spider plot",
        "longitudinal",
        "随访轨迹",
        "个体反应"
      ],
      "summary": "查看个体响应怎样随时间分化，而不只读均值。",
      "recipe": "每个模拟个体的已观测时点按时间连线。",
      "design": "个体线淡一些；对关键参考线采用不同线型。",
      "caution": "与雷达图不同；末尾缺点表示未观测，不能补零当恢复。",
      "paletteType": "categorical",
      "family": "response-spider",
      "source": {
        "journal": "Communications Medicine",
        "year": 2026,
        "panel": "Fig. 2c",
        "title": "Fruquintinib plus sintilimab in advanced cervical cancer: an open-label, multicentre, phase 2 study",
        "url": "https://www.nature.com/articles/s43856-026-01572-z#Fig2"
      },
      "paletteIds": [
        "response-spider-default",
        "response-spider-alt"
      ],
      "domains": [
        "临床与生存"
      ]
    },
    {
      "id": "ligand-dose-response",
      "title": "剂量–响应曲线",
      "en": "Ligand dose response",
      "category": "趋势",
      "aliases": [
        "dose response",
        "EC50",
        "log dose",
        "sigmoid",
        "药效"
      ],
      "summary": "检查响应随剂量升高的饱和趋势。",
      "recipe": "对模拟剂量–响应观测拟合曲线，说明拟合形式与剂量变换。",
      "design": "保留重复点或误差表达，标清使用对数轴。",
      "caution": "对数坐标无法包含零剂量；范围内拟合不能直接外推。",
      "paletteType": "categorical",
      "family": "ligand-dose-response",
      "source": {
        "journal": "Scientific Reports",
        "year": 2017,
        "panel": "Fig. 5a",
        "title": "A new electro-optical approach for conductance measurement: an assay for the study of drugs acting on ligand-gated ion channels",
        "url": "https://www.nature.com/articles/srep44843#Fig5"
      },
      "paletteIds": [
        "ligand-dose-response-default",
        "ligand-dose-response-alt"
      ],
      "domains": [
        "通用统计与表达",
        "分子与生化实验"
      ]
    },
    {
      "id": "plate-qc",
      "title": "微孔板质控热图",
      "en": "Microplate QC heatmap",
      "category": "实验质控",
      "aliases": [
        "plate",
        "96-well",
        "well QC",
        "微孔板",
        "空间质控"
      ],
      "summary": "沿实际行列位置检查边缘效应或局部异常。",
      "recipe": "将模拟测量按孔位绘成 8×12 热图。",
      "design": "保留 A–H 与 1–12 方位；不要按相似性重排行列。",
      "caution": "孔位模式提示排查，不直接证明污染或实验失败。",
      "paletteType": "sequential",
      "family": "plate-qc",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 2 (upper plot)",
        "title": "shinyMBA: a novel R shiny application for quality control of the multiplex bead assay for serosurveillance studies",
        "url": "https://www.nature.com/articles/s41598-024-57652-4#Fig2"
      },
      "paletteIds": [
        "plate-qc-default",
        "plate-qc-alt"
      ],
      "domains": [
        "分子与生化实验"
      ]
    },
    {
      "id": "pr-by-coverage",
      "title": "按覆盖分层的 PR 曲线",
      "en": "PR by read coverage",
      "category": "算法评估",
      "aliases": [
        "PRC",
        "AUPRC",
        "AP",
        "覆盖分层",
        "coverage",
        "修饰评估",
        "算法比较"
      ],
      "summary": "检查读段深度变化下的识别表现。",
      "recipe": "按模拟覆盖分层计算 PR，并保留每层 n 与阳性率基线。",
      "design": "统一坐标；把每层的背景阳性率与模型曲线分开。",
      "caution": "基线受标签比例影响，跨层 AP 变化不一定由覆盖本身导致。",
      "paletteType": "categorical",
      "family": "precision-recall",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 5b",
        "title": "Comprehensive discovery of m6A sites in the human transcriptome at single-molecule resolution",
        "url": "https://www.nature.com/articles/s41467-025-67417-w#Fig5"
      },
      "paletteIds": [
        "pr-by-coverage-default",
        "pr-by-coverage-alt"
      ],
      "familyTitle": "PR 曲线及分层评估",
      "domains": [
        "算法与基准",
        "测序与基因组"
      ]
    },
    {
      "id": "decision-curve",
      "title": "决策净获益曲线",
      "en": "Decision curve analysis",
      "category": "算法评估",
      "aliases": [
        "DCA",
        "decision curve",
        "net benefit",
        "treat all",
        "净获益",
        "算法比较"
      ],
      "summary": "看不同决策阈值下模型相对于基线的净获益。",
      "recipe": "用模拟二分类预测和真实标签，在阈值处计算加权的 TP 与 FP。",
      "design": "同时标示 treat-all 与 treat-none，避免绘制端点上的无定义代价。",
      "caution": "净获益依赖阈值效用和适用人群，不是临床建议或证据替代。",
      "paletteType": "categorical",
      "family": "decision-curve",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 5a–b",
        "title": "Development and validation of a machine learning-based nomogram for survival prediction of patients with hilar cholangiocarcinoma after curative-intent resection",
        "url": "https://www.nature.com/articles/s41598-025-10329-y#Fig5"
      },
      "paletteIds": [
        "decision-curve-default",
        "decision-curve-alt"
      ],
      "domains": [
        "算法与基准",
        "临床与生存"
      ]
    },
    {
      "id": "residual-diagnostic",
      "title": "残差–拟合值诊断图",
      "en": "Residuals versus fitted",
      "category": "算法评估",
      "aliases": [
        "residual",
        "残差",
        "fitted",
        "回归诊断",
        "heteroscedastic",
        "算法比较"
      ],
      "summary": "检查拟合偏差和方差随拟合值变化的趋势。",
      "recipe": "对模拟数据实际拟合回归，画残差与预测值。",
      "design": "保留 y=0 参考，可用温和平滑线描述结构。",
      "caution": "图上看不出规律并不证明所有模型假设成立。",
      "paletteType": "categorical",
      "family": "residual-diagnostic",
      "source": {
        "journal": "Nature Medicine",
        "year": 2026,
        "panel": "Extended Data Fig. 1",
        "title": "Implementation and effectiveness of a care process to prioritize weight management in primary care: a stepped-wedge cluster-randomized trial",
        "url": "https://www.nature.com/articles/s41591-025-04051-5.pdf#page=11"
      },
      "paletteIds": [
        "residual-diagnostic-default",
        "residual-diagnostic-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "split-diagram",
      "title": "分组训练–验证–测试图",
      "en": "Grouped holdout diagram",
      "category": "算法评估",
      "aliases": [
        "holdout",
        "cross validation",
        "split",
        "数据泄漏",
        "拆分",
        "算法比较"
      ],
      "summary": "说明独立样本如何分配到训练、验证和测试。",
      "recipe": "用离散块显示模拟来源组到拆分集合的映射。",
      "design": "测试集和调参区视觉上分开，按来源而不是行数强调独立性。",
      "caution": "同患者、同分子重复和同来源技术批次不要跨集合泄漏。",
      "paletteType": "categorical",
      "family": "split-diagram",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 3a",
        "title": "Deep representation learning of chemical-induced transcriptional profile for phenotype-based drug discovery",
        "url": "https://www.nature.com/articles/s41467-024-49620-3#Fig3"
      },
      "paletteIds": [
        "split-diagram-default",
        "split-diagram-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "feature-coefficients",
      "title": "特征系数与区间",
      "en": "Feature coefficient intervals",
      "category": "算法评估",
      "aliases": [
        "coefficients",
        "回归系数",
        "特征权重",
        "interval",
        "置信区间",
        "算法比较"
      ],
      "summary": "比较模型各特征与响应的估计关联方向和不确定性。",
      "recipe": "对模拟数据拟合模型并显示系数点和估计区间。",
      "design": "0 参考线、特征尺度和区间方法都要标注。",
      "caution": "系数不是因果，强相关变量会使单个系数不稳定。",
      "paletteType": "categorical",
      "family": "feature-coefficients",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 4e",
        "title": "Integrative analysis of signaling and metabolic pathways, immune infiltration patterns, and machine learning-based diagnostic model construction in major depressive disorder",
        "url": "https://www.nature.com/articles/s41598-025-97623-x#Fig4"
      },
      "paletteIds": [
        "feature-coefficients-default",
        "feature-coefficients-alt"
      ],
      "domains": [
        "算法与基准"
      ]
    },
    {
      "id": "variant-circos",
      "title": "环形区段与连线图",
      "en": "Genomic Circos-style links",
      "category": "基因组",
      "aliases": [
        "circos",
        "环图",
        "染色体连接",
        "chord",
        "基因组"
      ],
      "summary": "在基因组区段之间显示模拟连接的分布。",
      "recipe": "用圆弧表示区段，弦连接有模拟关系的两个位置。",
      "design": "限制弦密度并说明连接和区段各自的含义。",
      "caution": "弦不表示因果或已验证的结构变异。",
      "paletteType": "categorical",
      "family": "variant-circos",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 4a",
        "title": "Establishment, characterization, and genetic profiling of patient-derived osteosarcoma cells from a patient with retinoblastoma",
        "url": "https://www.nature.com/articles/s41598-024-60628-z.pdf#page=8"
      },
      "paletteIds": [
        "variant-circos-default",
        "variant-circos-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "kmer-position-bubble",
      "title": "位置–k-mer 气泡图",
      "en": "Position–k-mer bubble matrix",
      "category": "测序",
      "aliases": [
        "kmer",
        "k-mer bubble",
        "位置偏差",
        "连续概率",
        "motif"
      ],
      "summary": "让位置、序列类别、观测量与比例同时可读。",
      "recipe": "行列为模拟类别和窗口位置；面积编码计数，颜色编码比例。",
      "design": "色阶和面积分开给图例，保持各位置的分母说明。",
      "caution": "小样本的高比例可能不可靠；不能仅凭大点称效应强。",
      "paletteType": "sequential",
      "family": "kmer-position-bubble",
      "source": {
        "journal": "Communications Biology",
        "year": 2026,
        "panel": "Fig. 5b,e",
        "title": "Machine and Deep Learning Reveal Sequence Determinants Encoding Bivalent Histone Modifications",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13057473/pdf/#page=7",
        "kind": "analogous"
      },
      "paletteIds": [
        "kmer-position-bubble-default",
        "kmer-position-bubble-alt"
      ],
      "domains": [
        "测序与基因组"
      ]
    },
    {
      "id": "discoveries-cumulative",
      "title": "修饰位点发现累积曲线",
      "en": "Cumulative modification-site discovery",
      "category": "基因组",
      "aliases": [
        "site saturation",
        "发现饱和",
        "read 下采样",
        "m6A",
        "累积位点",
        "累积曲线"
      ],
      "summary": "看追加 reads 还能发现多少新位点。",
      "recipe": "取各批首先发现的位点，按累积 reads 统计并集。",
      "design": "同图标读数与累积独立位点，斜率表示追加读数的边际发现量。",
      "caution": "与每个深度独立调用不同，累积并集只增不减；不要把位点数当作准确性。",
      "source": {
        "journal": "Briefings in Bioinformatics",
        "year": 2024,
        "panel": "Fig. 6a",
        "title": "Benchmarking of computational methods for m6A profiling with Nanopore direct RNA sequencing",
        "url": "https://academic.oup.com/bib/article/25/2/bbae001/7590315",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "测序与基因组"
      ],
      "family": "discoveries-cumulative",
      "paletteIds": [
        "discoveries-cumulative-default",
        "discoveries-cumulative-alt"
      ]
    },
    {
      "id": "nelson-aalen",
      "title": "Nelson–Aalen 累积风险",
      "en": "Nelson–Aalen cumulative hazard",
      "category": "临床",
      "aliases": [
        "Nelson Aalen",
        "累积风险",
        "hazard",
        "删失",
        "累积曲线"
      ],
      "summary": "观察发生速率怎样随随访累积。",
      "recipe": "在每个事件时刻用事件数除以风险集大小，再按时间求和。",
      "design": "保留阶梯形，与累积发生概率的图分开。",
      "caution": "累积 hazard 不是概率，可以大于 1；删失个体从后续风险集移除。",
      "source": {
        "journal": "BMJ Open Gastroenterology",
        "year": 2025,
        "panel": "Supplementary Fig. S3",
        "title": "Monitoring for 5-aminosalicylate nephrotoxicity in adults with inflammatory bowel disease: prognostic model development and validation using data from the Clinical Practice Research Datalink",
        "url": "https://bmjopengastro.bmj.com/content/bmjgast/12/1/e001627/DC1/embed/inline-supplementary-material-1.pdf#page=5"
      },
      "paletteType": "categorical",
      "family": "cumulative-incidence",
      "domains": [
        "临床与生存"
      ],
      "paletteIds": [
        "nelson-aalen-default",
        "nelson-aalen-alt"
      ],
      "familyTitle": "随访累积事件与风险"
    },
    {
      "id": "competing-stacked-cif",
      "title": "竞争风险堆叠累积发生率",
      "en": "Stacked competing-risk cumulative incidence",
      "category": "临床",
      "aliases": [
        "competing risk",
        "stacked CIF",
        "累积发生率",
        "竞争风险",
        "Aalen Johansen",
        "累积曲线"
      ],
      "summary": "同时表示多种互斥的首次事件与无事件状态。",
      "recipe": "用 Aalen–Johansen 递推估计两类事件的累积发生量，剩余为无事件概率。",
      "design": "各色带厚度代表一种结局的概率，始终加总为一。",
      "caution": "不能把竞争事件直接按普通删失处理，再分别用 1−KM 相加。",
      "source": {
        "journal": "Statistics in Medicine",
        "year": 2019,
        "panel": "Fig. 5",
        "title": "Investigating hospital heterogeneity with a competing risks frailty model",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6587741/pdf/#page=11"
      },
      "paletteType": "categorical",
      "family": "cumulative-incidence",
      "domains": [
        "临床与生存"
      ],
      "paletteIds": [
        "competing-stacked-cif-default",
        "competing-stacked-cif-alt"
      ],
      "familyTitle": "随访累积事件与风险"
    },
    {
      "id": "cumulative-coverage",
      "title": "覆盖均匀度累积份额图",
      "en": "Cumulative coverage evenness",
      "category": "基因组",
      "aliases": [
        "Lorenz",
        "coverage uniformity",
        "累积分布",
        "覆盖均匀度",
        "累积曲线"
      ],
      "summary": "比较 reads 是否集中在少数基因组窗口。",
      "recipe": "对等长窗口的覆盖量降序排序，累加并除以各库总量。",
      "design": "使用均匀覆盖对角线；越向左上弯越集中。",
      "caution": "未覆盖窗口也要保留；这不是按 reads 逐步增加的物种稀释曲线。",
      "source": {
        "journal": "Nature Methods",
        "year": 2016,
        "panel": "Fig. 2b",
        "title": "Simul-seq: combined DNA and RNA sequencing for whole-genome and transcriptome profiling",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5734913/#F2"
      },
      "paletteType": "categorical",
      "domains": [
        "测序与基因组"
      ],
      "family": "cumulative-coverage",
      "paletteIds": [
        "cumulative-coverage-default",
        "cumulative-coverage-alt"
      ]
    },
    {
      "id": "det-curve",
      "title": "检测误差权衡曲线（DET）",
      "en": "Detection error trade-off",
      "category": "算法评估",
      "aliases": [
        "DET",
        "FNR",
        "FPR",
        "漏检",
        "误报",
        "detection error",
        "算法比较"
      ],
      "summary": "直观看降低漏检会付出多少额外误报。",
      "recipe": "从同一组预测分数扫阈值，计算假阳性率和假阴性率。",
      "design": "双轴都是错误率，左下为优；这个示例用线性坐标。",
      "caution": "注明坐标变换与范围；阈值从验证集选，不用测试集反复调参。",
      "source": {
        "journal": "Frontiers in Genetics",
        "year": 2013,
        "panel": "Fig. 2d",
        "title": "On protocols and measures for the validation of supervised methods for the inference of biological networks",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3848415/#F2"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "det-curve",
      "paletteIds": [
        "det-curve-default",
        "det-curve-alt"
      ]
    },
    {
      "id": "runtime-memory",
      "title": "运行时间–峰值内存",
      "en": "Runtime versus peak memory",
      "category": "算法评估",
      "aliases": [
        "runtime",
        "RAM",
        "scalability",
        "内存",
        "运行时间",
        "资源曲线",
        "算法比较"
      ],
      "summary": "选择资源受限的分析工具时同时考虑耗时和峰值内存。",
      "recipe": "固定输入和硬件配置，对多次运行取中位数。",
      "design": "横轴耗时使用对数尺度；左下表示资源消耗更低。",
      "caution": "注明机器、线程、加速设备、输入和计时边界；不可混合失败运行。",
      "source": {
        "journal": "Computational and Structural Biotechnology Journal",
        "year": 2025,
        "panel": "Fig. 2g",
        "title": "macpie: Scalable workflow for high-throughput transcriptomic profiling",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12664655/pdf/#page=3"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "runtime-memory",
      "paletteIds": [
        "runtime-memory-default",
        "runtime-memory-alt"
      ]
    },
    {
      "id": "ablation-effect",
      "title": "消融实验配对差值",
      "en": "Paired ablation effects",
      "category": "算法评估",
      "aliases": [
        "ablation",
        "消融",
        "paired AP",
        "差值区间",
        "置信区间",
        "算法比较"
      ],
      "summary": "对比移除模块后性能变化，而不只看几根高低接近的柱。",
      "recipe": "按同一随机种子/数据划分配对，绘制去掉模块减去完整模型的平均 AP 差和区间。",
      "design": "零线是性能无差；明确显示差值方向。",
      "caution": "如果重复共享测试集，只能描述这些重复下的变化，不能替代独立数据集不确定性。",
      "source": {
        "journal": "PLOS Computational Biology",
        "year": 2026,
        "panel": "Fig. 2b–c",
        "title": "Structure-aware deep learning enhances m6A prediction and reveals cell type-associated RNA structural signatures",
        "url": "https://journals.plos.org/ploscompbiol/article/file?id=10.1371%2Fjournal.pcbi.1014649&type=printable#page=8",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "ablation-effect",
      "paletteIds": [
        "ablation-effect-default",
        "ablation-effect-alt"
      ]
    },
    {
      "id": "threshold-metrics",
      "title": "阈值–性能与保留率",
      "en": "Performance and coverage versus threshold",
      "category": "算法评估",
      "aliases": [
        "threshold scan",
        "cutoff",
        "召回率",
        "保留率",
        "F1",
        "Precision",
        "算法比较"
      ],
      "summary": "同一阈值同时改变精确率、召回率以及高置信调用量。",
      "recipe": "从模拟分数扫阈值，记录 precision、recall、F1 与高置信两端保留比例。",
      "design": "共用横轴，分两面板，留出阈值线只为示意。",
      "caution": "模型比较要明确正类定义和分母；先冻结阈值再看测试集。",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 2c",
        "title": "Comprehensive benchmarking of tools for nanopore-based detection of DNA methylation",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13490465/pdf/#page=5",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "threshold-sweep",
      "paletteIds": [
        "threshold-metrics-default",
        "threshold-metrics-alt"
      ],
      "familyTitle": "阈值扫描与调用保留率"
    },
    {
      "id": "learning-epoch",
      "title": "训练–验证学习曲线",
      "en": "Training and validation learning curve",
      "category": "算法评估",
      "aliases": [
        "learning curve",
        "epoch",
        "validation loss",
        "训练曲线",
        "过拟合",
        "算法比较"
      ],
      "summary": "诊断训练损失下降但验证损失回升的阶段。",
      "recipe": "用同一评估损失绘训练与验证，标出验证最小点。",
      "design": "两条曲线使用同一纵轴；最优轮次标在验证曲线上。",
      "caution": "用于选轮次的是验证集；测试集仅在冻结设置后报告。",
      "source": {
        "journal": "Bioinformatics Advances",
        "year": 2026,
        "panel": "Fig. 5a–c",
        "title": "DeepBCTPred: deep learning-based prediction of bladder cancer tissues from endoscopic images",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13140682/pdf/#page=13"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "learning-epoch",
      "paletteIds": [
        "learning-epoch-default",
        "learning-epoch-alt"
      ]
    },
    {
      "id": "depth-concordance",
      "title": "降采样一致性与可调用位点",
      "en": "Downsampling concordance and callability",
      "category": "基因组",
      "aliases": [
        "downsampling",
        "depth",
        "coverage",
        "callability",
        "相关",
        "降采样"
      ],
      "summary": "揭示低深度下相关仍高，但可以比较的位点变少。",
      "recipe": "根据模拟位点深度和下采样比例获得读数；PCC 仅使用该深度与全量的共有位点。",
      "design": "两个上下共享回读比例的面板分别报告 Pearson r 与共有位点数。",
      "caution": "深度改变样本集合，不能仅凭 r 推断相同可调用面或精度。",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 7a",
        "title": "Best practices for differential accessibility analysis in single-cell epigenomics",
        "url": "https://www.nature.com/articles/s41467-024-53089-5#Fig7",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "测序与基因组"
      ],
      "family": "depth-concordance",
      "paletteIds": [
        "depth-concordance-default",
        "depth-concordance-alt"
      ]
    },
    {
      "id": "error-rate-ecdf",
      "title": "每条读段错误率 ECDF",
      "en": "Read error-rate empirical CDF",
      "category": "分布",
      "aliases": [
        "ECDF",
        "cumulative distribution",
        "测序错误率",
        "累积分布",
        "累积曲线"
      ],
      "summary": "读出错误率不超过任一给定阈值的读段占比。",
      "recipe": "以每条读段的合成错误率为统计单位，计算经验累积分布。",
      "design": "用阶梯曲线强调经验分布；同图明确两组数据的单位。",
      "caution": "这里分母是读段数，不是碱基数；两种加权方式不可混用。",
      "source": {
        "journal": "PLOS ONE",
        "year": 2011,
        "panel": "Fig. 2",
        "title": "Error and Error Mitigation in Low-Coverage Genome Assemblies",
        "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0017034#pone-0017034-g002",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "测序与基因组"
      ],
      "family": "ecdf",
      "paletteIds": [
        "error-rate-ecdf-default",
        "error-rate-ecdf-alt"
      ],
      "familyTitle": "经验累积分布（ECDF）"
    },
    {
      "id": "batch-robustness",
      "title": "按留出批次比较性能",
      "en": "Held-out batch robustness",
      "category": "算法评估",
      "aliases": [
        "batch effect",
        "leave one batch out",
        "held-out",
        "domain shift",
        "批次泛化",
        "算法比较"
      ],
      "summary": "显示总体均值可能掩盖的跨批次性能差别。",
      "recipe": "每批用未参与该折训练的数据评估两个模型；按批次连接同测试样本的点。",
      "design": "报告批次与评估指标，并突出同批可配对的对照。",
      "caution": "AP 受正类占比影响；不要把不同批次的 AP 差直接归因于批次漂移。",
      "source": {
        "journal": "Genome Biology",
        "year": 2019,
        "panel": "Fig. 8a",
        "title": "CellFishing.jl: an ultrafast and scalable cell search method for single-cell RNA sequencing",
        "url": "https://link.springer.com/article/10.1186/s13059-019-1639-x/figures/8",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准"
      ],
      "family": "batch-robustness",
      "paletteIds": [
        "batch-robustness-default",
        "batch-robustness-alt"
      ]
    },
    {
      "id": "species-area",
      "title": "物种–面积关系图",
      "en": "Species–area relationship",
      "category": "生态",
      "aliases": [
        "SAR",
        "species area",
        "物种丰富度",
        "面积",
        "log log"
      ],
      "summary": "比较不同区域的物种丰富度如何随调查面积变化。",
      "recipe": "模拟独立区域面积与物种计数，在对数空间拟合共同斜率。",
      "design": "轴单位和对数变换写清；点与线型都区分区域。",
      "caution": "不把嵌套样地当独立重复；不要把幂律外推到远超观测面积。",
      "paletteType": "categorical",
      "family": "species-area",
      "source": {
        "journal": "PNAS",
        "year": 2014,
        "panel": "Fig. 1, upper panels",
        "title": "Functional biogeography of oceanic islands and the scaling of functional diversity in the Azores",
        "url": "https://www.pnas.org/content/pnas/111/38/13709.full.pdf#page=3",
        "kind": "exact"
      },
      "domains": [
        "生态与演化"
      ],
      "paletteIds": [
        "species-area-default",
        "species-area-alt"
      ]
    },
    {
      "id": "growth-curves",
      "title": "重复生长曲线",
      "en": "Growth curves with replicates",
      "category": "实验",
      "aliases": [
        "growth kinetics",
        "OD",
        "growth curves",
        "生长",
        "生物重复",
        "光密度"
      ],
      "summary": "同时看各独立重复与平均生长轨迹。",
      "recipe": "两组各六条合成 OD 曲线；在同一时间网格求均值。",
      "design": "用透明细线保留个体变异，加粗均值线；组间线型不同。",
      "caution": "各时间点不是独立重复；光密度也不是活细胞计数。",
      "paletteType": "categorical",
      "family": "growth-curves",
      "source": {
        "journal": "PLOS ONE",
        "year": 2015,
        "panel": "Fig. 1",
        "title": "Protocols and Programs for High-Throughput Growth and Aging Phenotyping in Yeast",
        "url": "https://doi.org/10.1371/journal.pone.0119807.g001",
        "kind": "analogous"
      },
      "domains": [
        "微生物与培养"
      ],
      "paletteIds": [
        "growth-curves-default",
        "growth-curves-alt"
      ]
    },
    {
      "id": "frap-recovery",
      "title": "FRAP 荧光恢复曲线",
      "en": "FRAP recovery curve",
      "category": "成像",
      "aliases": [
        "FRAP",
        "photobleaching",
        "fluorescence recovery",
        "光漂白",
        "归一荧光"
      ],
      "summary": "比较漂白后局部荧光恢复的速度与幅度。",
      "recipe": "独立重复用各自预漂白均值归一，按时刻求均值与 t CI。",
      "design": "标出漂白时刻，漂白前后不强连线；区间注明为点态。",
      "caution": "本图不估计真实扩散系数或移动组分，也不把带当预测范围。",
      "paletteType": "categorical",
      "family": "frap-recovery",
      "source": {
        "journal": "Current Protocols",
        "year": 2026,
        "panel": "Fig. 2C",
        "title": "Analysis of Protein and Lipid Dynamics Using Confocal Fluorescence Recovery After Photobleaching",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12801101/pdf/#page=9",
        "kind": "exact"
      },
      "domains": [
        "成像与定量"
      ],
      "paletteIds": [
        "frap-recovery-default",
        "frap-recovery-alt"
      ]
    },
    {
      "id": "qpcr-amplification",
      "title": "qPCR 扩增曲线",
      "en": "qPCR amplification with Cq",
      "category": "实验",
      "aliases": [
        "qPCR",
        "PCR",
        "Cq",
        "Ct",
        "amplification",
        "无模板对照"
      ],
      "summary": "看信号是否越阈，并显示示意 Cq。",
      "recipe": "模拟两条扩增曲线与不跨阈对照；用相邻点插值求 Cq。",
      "design": "共同阈值下标过线点，未过线保留无 Cq 而非硬填。",
      "caution": "演示值不是诊断、模板浓度或实际测序试验数据。",
      "paletteType": "categorical",
      "family": "qpcr-amplification",
      "source": {
        "journal": "Bioinformatics",
        "year": 2020,
        "panel": "Fig. 1",
        "title": "Autoregressive modeling and diagnostics for qPCR amplification",
        "url": "https://academic.oup.com/bioinformatics/article/36/22-23/5386/6007255",
        "kind": "exact"
      },
      "domains": [
        "分子与生化实验"
      ],
      "paletteIds": [
        "qpcr-amplification-default",
        "qpcr-amplification-alt"
      ]
    },
    {
      "id": "fluorescence-aligned",
      "title": "事件对齐荧光轨迹",
      "en": "Event-aligned fluorescence traces",
      "category": "成像",
      "aliases": [
        "photometry",
        "GCaMP",
        "peri-event",
        "fluorescence",
        "事件对齐",
        "轨迹"
      ],
      "summary": "对齐重复荧光轨迹，分辨响应方向与持续时间。",
      "recipe": "生成 15 条独立轨迹，各减自身事件前均值，再求时刻均值。",
      "design": "事件零点用细虚线；保留低透明个体轨迹与加粗平均线。",
      "caution": "同一轨迹内各时间点不是独立样本。",
      "paletteType": "categorical",
      "family": "fluorescence-aligned",
      "source": {
        "journal": "Nature Neuroscience",
        "year": 2023,
        "panel": "Fig. 2c,d",
        "title": "Pyramidal cell types drive functionally distinct cortical activity patterns during decision-making",
        "url": "https://www.nature.com/articles/s41593-022-01245-9#Fig2",
        "kind": "analogous"
      },
      "domains": [
        "成像与定量"
      ],
      "paletteIds": [
        "fluorescence-aligned-default",
        "fluorescence-aligned-alt"
      ]
    },
    {
      "id": "enzyme-kinetics",
      "title": "米氏酶动力学",
      "en": "Michaelis–Menten kinetics",
      "category": "实验",
      "aliases": [
        "Michaelis Menten",
        "Km",
        "Vmax",
        "enzyme",
        "初始速率",
        "底物"
      ],
      "summary": "从初始速率与底物水平的关系显示饱和趋势。",
      "recipe": "拟合模拟初始速率的米氏方程，并显示 Km、Vmax。",
      "design": "区分测量点、拟合曲线、半最大与渐近参考。",
      "caution": "Km 是当前模型参数，不直接等同于结合常数；示例非实验建议。",
      "paletteType": "categorical",
      "family": "enzyme-kinetics",
      "source": {
        "journal": "Analytical Chemistry",
        "year": 2013,
        "panel": "Fig. 5C",
        "title": "A Fully Unsupervised Compartment-on-Demand Platform for Precise Nanoliter Assays of Time-Dependent Steady-State Enzyme Kinetics and Inhibition",
        "url": "https://doi.org/10.1021/ac400480z",
        "kind": "exact"
      },
      "domains": [
        "分子与生化实验"
      ],
      "paletteIds": [
        "enzyme-kinetics-default",
        "enzyme-kinetics-alt"
      ]
    },
    {
      "id": "flow-quadrant",
      "title": "流式四象限门控",
      "en": "Flow cytometry quadrants",
      "category": "实验",
      "aliases": [
        "flow cytometry",
        "quadrant",
        "gating",
        "FACS",
        "流式",
        "门控",
        "双阳性"
      ],
      "summary": "读双标记事件及其各象限占比。",
      "recipe": "模拟事件用两条固定阈值分区；共同分母下计算四个百分比。",
      "design": "保持方形边框、相同轴空间和醒目但不遮点的门线。",
      "caution": "真实门控应由相应对照支持，不能直接套演示阈值。",
      "paletteType": "categorical",
      "family": "flow-quadrant",
      "source": {
        "journal": "Scientific Reports",
        "year": 2026,
        "panel": "Fig. 7",
        "title": "Fabrication of hybrid PCL-Chitosan/PVA nanofibers by hybrid electrospinning for Local melanoma skin cancer therapy",
        "url": "https://www.nature.com/articles/s41598-026-60308-0_reference.pdf#page=40",
        "kind": "exact"
      },
      "domains": [
        "流式细胞术"
      ],
      "paletteIds": [
        "flow-quadrant-default",
        "flow-quadrant-alt"
      ]
    },
    {
      "id": "flow-overlays",
      "title": "流式荧光分布叠图",
      "en": "Flow fluorescence overlays",
      "category": "实验",
      "aliases": [
        "flow histogram",
        "FACS",
        "density overlay",
        "流式",
        "荧光强度",
        "未染对照"
      ],
      "summary": "比较未染色对照和各样本在单标记上的荧光分布。",
      "recipe": "采用共同带宽作三个密度曲线，每条面积相同。",
      "design": "低透明填色保留重叠，线型显示不同样本。",
      "caution": "密度峰高不代表绝对细胞数；同一变换下比较。",
      "paletteType": "categorical",
      "family": "flow-overlays",
      "source": {
        "journal": "Microorganisms",
        "year": 2020,
        "panel": "Fig. 1–2",
        "title": "Monitoring the Functionality and Stress Response of Yeast Cells Using Flow Cytometry",
        "url": "https://www.mdpi.com/2076-2607/8/4/619#fig_body_display_microorganisms-08-00619-f001",
        "kind": "analogous"
      },
      "domains": [
        "流式细胞术"
      ],
      "paletteIds": [
        "flow-overlays-default",
        "flow-overlays-alt"
      ]
    },
    {
      "id": "emsa-densitometry",
      "title": "凝胶泳道峰面积图",
      "en": "EMSA lane densitometry",
      "category": "实验",
      "aliases": [
        "EMSA",
        "densitometry",
        "gel band",
        "泳道",
        "灰度分析",
        "峰面积"
      ],
      "summary": "把泳道灰度峰值与待积分区域分开。",
      "recipe": "合成三条迁移强度剖面；按共同窗口积分，报告慢带面积占比。",
      "design": "分面共享纵轴；只在积分窗口内上色。",
      "caution": "真实定量须说明背景、饱和和拖尾处理；本图不是凝胶照片。",
      "paletteType": "categorical",
      "family": "emsa-densitometry",
      "source": {
        "journal": "PLOS ONE",
        "year": 2014,
        "panel": "Fig. 5",
        "title": "The ‘Densitometric Image Analysis Software’ and Its Application to Determine Stepwise Equilibrium Constants from Electrophoretic Mobility Shift Assays",
        "url": "https://doi.org/10.1371/journal.pone.0085146.g005",
        "kind": "analogous"
      },
      "domains": [
        "分子与生化实验"
      ],
      "paletteIds": [
        "emsa-densitometry-default",
        "emsa-densitometry-alt"
      ]
    },
    {
      "id": "colony-count",
      "title": "菌落空间计数图",
      "en": "Spatial colony counts",
      "category": "实验",
      "aliases": [
        "colony counts",
        "plate counts",
        "colony detection",
        "菌落",
        "计数",
        "培养皿"
      ],
      "summary": "在等面积观察区里核对对象数量及空间分布。",
      "recipe": "四个盘在相同坐标范围内显示模拟检测对象和总数。",
      "design": "点面积用共同尺度；不要因画布大小变化而误读密度。",
      "caution": "模拟点不作活菌浓度估算，也不演示遮盖目标的识别算法。",
      "paletteType": "categorical",
      "family": "colony-count",
      "source": {
        "journal": "PLOS ONE",
        "year": 2025,
        "panel": "Fig. 1",
        "title": "MCount: An automated colony counting tool for high-throughput microbiology",
        "url": "https://doi.org/10.1371/journal.pone.0311242.g001",
        "kind": "analogous"
      },
      "domains": [
        "微生物与培养"
      ],
      "paletteIds": [
        "colony-count-default",
        "colony-count-alt"
      ]
    },
    {
      "id": "inhibition-zone",
      "title": "区域直径测量示意",
      "en": "Inhibition-zone diameter schematic",
      "category": "实验",
      "aliases": [
        "zone diameter",
        "disk diffusion",
        "抑菌圈",
        "直径",
        "径向测量"
      ],
      "summary": "显示圆形测量区域的边界与边到边直径。",
      "recipe": "同尺度绘制两个纯模拟圆盘，以双箭头标模拟直径。",
      "design": "两个示意图用相同的空间尺度，标明单位。",
      "caution": "不包含试剂、菌种、试验条件或判读阈值。",
      "paletteType": "categorical",
      "family": "inhibition-zone",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 2a",
        "title": "AI-based mobile application to fight antibiotic resistance",
        "url": "https://www.nature.com/articles/s41467-021-21187-3#Fig2",
        "kind": "analogous"
      },
      "domains": [
        "微生物与培养"
      ],
      "paletteIds": [
        "inhibition-zone-default",
        "inhibition-zone-alt"
      ]
    },
    {
      "id": "microscopy-line-profile",
      "title": "显微双通道线剖面",
      "en": "Two-channel microscopy line profile",
      "category": "成像",
      "aliases": [
        "line scan",
        "intensity profile",
        "fluorescence",
        "显微",
        "线剖面",
        "双通道"
      ],
      "summary": "比较同一空间扫描线上的双通道强度。",
      "recipe": "模拟两个通道沿同一条路径的强度变化。",
      "design": "轴和单位统一，两线采用可区分颜色和线型。",
      "caution": "共峰不自动证明共定位、相互作用或分子结合。",
      "paletteType": "categorical",
      "family": "microscopy-line-profile",
      "source": {
        "journal": "Communications Biology",
        "year": 2025,
        "panel": "Panel f (PDF p.27)",
        "title": "Evaluation and experimental monitoring of calcium in plasma membrane inner nanoscale cytoplasm regions",
        "url": "https://www.nature.com/articles/s42003-025-09381-1_reference.pdf#page=27",
        "kind": "analogous"
      },
      "domains": [
        "成像与定量"
      ],
      "paletteIds": [
        "microscopy-line-profile-default",
        "microscopy-line-profile-alt"
      ]
    },
    {
      "id": "spike-raster",
      "family": "spike-raster",
      "title": "神经放电栅格图",
      "en": "Spike raster across trials",
      "category": "神经与成像",
      "paletteType": "categorical",
      "familyTitle": "重复试次的放电与时变速率",
      "familyPrimary": true,
      "compareDataset": "simulated-spike-trials-v1",
      "aliases": [
        "spike raster",
        "raster plot",
        "神经脉冲",
        "放电栅格",
        "事件栅格",
        "spiking",
        "神经活动"
      ],
      "summary": "逐试次看刺激前后 spike 的时间位置和变异。",
      "recipe": "每条竖记号对应同一模拟神经元在某试次的 spike；全部试次相对刺激开始对齐。",
      "design": "对上幅摘要图保留同一时间窗。用虚线表示刺激 0 ms，与事件短线区分。",
      "caution": "这是模拟点过程；一个行不是一个不同神经元。没有 spike 的时段不表示失去记录。",
      "source": {
        "journal": "Nature Communications",
        "year": 2020,
        "panel": "Fig. 1c (top)",
        "title": "Superior colliculus modulates cortical coding of somatosensory information",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7125203/#Fig1"
      },
      "domains": [
        "神经科学"
      ],
      "paletteIds": [
        "spike-raster-default",
        "spike-raster-alt"
      ]
    },
    {
      "id": "peri-stimulus-hist",
      "family": "spike-raster",
      "title": "刺激对齐放电直方图（PSTH）",
      "en": "Peristimulus time histogram (PSTH)",
      "category": "神经与成像",
      "paletteType": "categorical",
      "familyTitle": "重复试次的放电与时变速率",
      "compareDataset": "simulated-spike-trials-v1",
      "aliases": [
        "PSTH",
        "peri stimulus",
        "peri-stimulus",
        "放电速率",
        "刺激对齐",
        "神经直方图",
        "事件直方图"
      ],
      "summary": "把栅格中同一批模拟事件汇总为随刺激时间变化的平均放电率。",
      "recipe": "用共同 25 ms 箱，对同一批试次的每箱事件数除以试次数及箱宽（秒）。",
      "design": "Y 轴写 spikes/s/trial，准确注明箱宽、试次数和刺激开始。",
      "caution": "箱宽影响峰形。平均速率不是单试次活跃率，也不能替代神经元重复间的不确定度。",
      "source": {
        "journal": "Nature Communications",
        "year": 2020,
        "panel": "Fig. 1c (bottom)",
        "title": "Superior colliculus modulates cortical coding of somatosensory information",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7125203/#Fig1"
      },
      "domains": [
        "神经科学"
      ],
      "paletteIds": [
        "peri-stimulus-hist-default",
        "peri-stimulus-hist-alt"
      ]
    },
    {
      "id": "segmentation-overlay",
      "family": "segmentation-overlay",
      "title": "成像分割轮廓叠图",
      "en": "Image segmentation contour overlay",
      "category": "神经与成像",
      "paletteType": "categorical",
      "aliases": [
        "mask overlay",
        "segmentation mask",
        "Cellpose",
        "分割掩膜",
        "细胞轮廓",
        "成像",
        "强度网格"
      ],
      "summary": "把已知分割轮廓叠到同一张模拟强度网格，检查边缘与弱信号处。",
      "recipe": "用可编辑灰度单元显示模拟像素强度，同时叠加解析对象轮廓及标签；不运行自动分割。",
      "design": "保留等轴比例；轮廓与底图有明度对比；不要用不透明填充盖住原始信号。",
      "caution": "这是已知模拟轮廓，而非算法准确度。真实图需正确处理像素大小、图像配准与饱和。",
      "source": {
        "journal": "Nature Methods",
        "year": 2021,
        "panel": "Fig. 3",
        "title": "Cellpose: a generalist algorithm for cellular segmentation",
        "url": "https://www.nature.com/articles/s41592-020-01018-x#Fig3"
      },
      "domains": [
        "成像与定量"
      ],
      "paletteIds": [
        "segmentation-overlay-default",
        "segmentation-overlay-alt"
      ]
    },
    {
      "id": "pedigree",
      "family": "pedigree",
      "title": "家系关系图",
      "en": "Illustrative three-generation pedigree",
      "category": "遗传学",
      "paletteType": "categorical",
      "aliases": [
        "pedigree",
        "家系图",
        "遗传谱系",
        "familial segregation",
        "谱系",
        "世代",
        "affected"
      ],
      "summary": "记录三代模拟家系的亲缘结构和已知状态，不在图上判断遗传方式。",
      "recipe": "从明确的父母和个体 ID 建相伴线、子代竖线和同胞横线；形状区分示例记录的性别，填色标状态。",
      "design": "从上到下展示世代；保留独立的形状与状态图例。在研究数据中按期刊规定处理未测、未知及隐私。",
      "caution": "示例为虚构关系。小家系外观不证明显性、隐性或致病变异；非测量的性状不能标为阴性。",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 1a",
        "title": "Variants in the proteasome regulator PSMF1 cause a phenotypic spectrum from parkinsonism to perinatal lethality",
        "url": "https://www.nature.com/articles/s41467-026-71351-w#Fig1"
      },
      "domains": [
        "遗传与基因表达"
      ],
      "paletteIds": [
        "pedigree-default",
        "pedigree-alt"
      ]
    },
    {
      "id": "segregation-ratio",
      "family": "segregation-ratio",
      "title": "孟德尔分离比对照图",
      "en": "Observed and expected segregation counts",
      "category": "遗传学",
      "paletteType": "categorical",
      "aliases": [
        "segregation ratio",
        "Mendelian ratio",
        "1:2:1",
        "基因型计数",
        "遗传分离",
        "孟德尔",
        "expected counts"
      ],
      "summary": "把模拟子代的观察基因型数量与预设孟德尔比例的期望值并排比较。",
      "recipe": "在 Aa × Aa 示例中用同一子代总数乘 1:2:1 基因型概率，按基因型分开画观察与期望计数。",
      "design": "Y 轴从 0 开始并显示计数；期望标成理论值而不是第二批测量。图注明总 N。",
      "caution": "条高差不是显著性；真实实验需要确定模型、计分阶段及是否缺失。一个基因型未经检测不能当作零。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2020,
        "panel": "Fig. 2a",
        "title": "Non-Mendelian inheritance during inbreeding of Cav3.2 and Cav2.3 deficient mice",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7532468/pdf/#page=5"
      },
      "domains": [
        "遗传与基因表达"
      ],
      "paletteIds": [
        "segregation-ratio-default",
        "segregation-ratio-alt"
      ]
    },
    {
      "id": "segregation-distortion",
      "family": "segregation-distortion",
      "title": "标记传递比例偏离图",
      "en": "Marker transmission distortion",
      "category": "遗传学",
      "paletteType": "categorical",
      "aliases": [
        "segregation distortion",
        "transmission ratio distortion",
        "遗传偏分离",
        "标记频率",
        "testcross",
        "孟德尔传递"
      ],
      "summary": "沿两个模拟染色体查看子代标记传递比例何处偏离理论 0.5。",
      "recipe": "模拟一倍杂合测交的成对子代标记计数；每点用观察的 B 等位基因传递比例，误差线为逐点 Wilson 区间。",
      "design": "并排染色体共用 Y 轴；虚线标先验 0.5，区间与点代表不同统计量。",
      "caution": "逐点区间未做连锁或多重检验调整，不能据此认定选择、驱动或因果位点。",
      "source": {
        "journal": "Heredity",
        "year": 2019,
        "panel": "Fig. 2a",
        "title": "Transmission ratio distortion is frequent in Arabidopsis thaliana controlled crosses",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6169738/#Fig2"
      },
      "domains": [
        "遗传与基因表达"
      ],
      "paletteIds": [
        "segregation-distortion-default",
        "segregation-distortion-alt"
      ]
    },
    {
      "id": "site-species-accumulation",
      "family": "site-species-accumulation",
      "title": "按样点的物种累积曲线",
      "en": "Site-based species accumulation",
      "category": "生态演化",
      "paletteType": "categorical",
      "aliases": [
        "species accumulation",
        "样点累积",
        "site accumulation",
        "物种累积曲线",
        "样本数",
        "richness by site",
        "累积曲线"
      ],
      "summary": "检查增加独立调查样点时，累积检出的物种数有没有趋于饱和。",
      "recipe": "每个样点保留完整的出现/缺失行，随机重排样点后累积并集；对 240 个排列求均值和逐点分位带。",
      "design": "横轴用调查样点数而不是 reads 或个体数。标明色带是排列间差异。",
      "caution": "不与同库按 reads 抽取的稀释曲线混称，不外推最终总物种数，也不把置换带当作总体置信区间。",
      "source": {
        "journal": "Journal of Animal Ecology",
        "year": 2003,
        "panel": "Fig. 1a,b",
        "title": "The species-accumulation curve and estimation of species richness",
        "url": "https://besjournals.onlinelibrary.wiley.com/doi/10.1046/j.1365-2656.2003.00748.x"
      },
      "domains": [
        "生态与演化"
      ],
      "paletteIds": [
        "site-species-accumulation-default",
        "site-species-accumulation-alt"
      ]
    },
    {
      "id": "isotopic-niche",
      "family": "isotopic-niche",
      "title": "稳定同位素生态位图",
      "en": "Stable isotope niche ellipses",
      "category": "生态演化",
      "paletteType": "categorical",
      "aliases": [
        "isotopic niche",
        "稳定同位素",
        "生态位",
        "delta 13C",
        "delta 15N",
        "standard ellipse",
        "SIBER",
        "营养关系"
      ],
      "summary": "在碳、氮同位素空间对照不同组的中心和分布形态。",
      "recipe": "点用模拟个体值；用每组协方差的 Mahalanobis 半径 1 标准椭圆显示分布范围。",
      "design": "使用明示的原始同位素单位，而不是将距离投影成 PCoA。点形和轮廓色区分组。",
      "caution": "标准椭圆不是均值置信区间，且示例没有小样本校正或贝叶斯模型。重叠不证明竞争。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2017,
        "panel": "Fig. 3b",
        "title": "Ocean acidification as a driver of community simplification via the collapse of higher-order and rise of lower-order consumers",
        "url": "https://www.nature.com/articles/s41598-017-03802-w.pdf#page=4"
      },
      "domains": [
        "生态与演化"
      ],
      "paletteIds": [
        "isotopic-niche-default",
        "isotopic-niche-alt"
      ]
    },
    {
      "id": "phylo-tip-trait",
      "family": "phylo-tip-trait",
      "title": "系统树与末端性状并排图",
      "en": "Tree with aligned tip traits",
      "category": "生态演化",
      "paletteType": "categorical",
      "aliases": [
        "phylogenetic trait",
        "tip trait",
        "phylo trait",
        "树旁性状",
        "系统树联合图",
        "末端属性",
        "comparative biology"
      ],
      "summary": "在同一顺序中把模拟分类单元的亲缘结构与测量性状并排对照。",
      "recipe": "用模拟性状距离作平均链接树，按树末端顺序对齐独立给定的另一性状条形。条形共用零基线和单位。",
      "design": "把树和性状测量轴分开；末端名称只写一遍，横向顺序明确。",
      "caution": "树由模拟距离得到。性状与树的聚集外观不能替代系统发育比较统计，也不能推断演化时间。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 1",
        "title": "Maximum lifespan and brain size in mammals are associated with gene family size expansion related to immune system functions",
        "url": "https://www.nature.com/articles/s41598-025-98786-3.pdf#page=3"
      },
      "domains": [
        "生态与演化"
      ],
      "paletteIds": [
        "phylo-tip-trait-default",
        "phylo-tip-trait-alt"
      ]
    },
    {
      "id": "haplotype-network",
      "family": "haplotype-network",
      "title": "单倍型差异网络",
      "en": "Haplotype minimum-spanning network",
      "category": "生态演化",
      "paletteType": "categorical",
      "aliases": [
        "haplotype network",
        "单倍型网",
        "haplotype",
        "Hamming",
        "minimum spanning",
        "突变步数",
        "谱系网络"
      ],
      "summary": "比较模拟单倍型之间的最小连接关系和样本计数。",
      "recipe": "用 0/1 模拟位点差异计算 Hamming 距离，以 Prim 算法选择一棵最小生成树。连线数字为差异位点数，节点点面积按样本数。",
      "design": "从二维布局中读连接与标签数字，不按图上几何距离计算突变步骤。用大小图例给样本数。",
      "caution": "最小树遇到相同权重可有多个解；连边不证明祖先方向、历史重组或实际传播。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 2a",
        "title": "The biogeographic patterns of the olive fly and its primary symbiont Candidatus Erwinia dacicola across the distribution area of the olive tree",
        "url": "https://www.nature.com/articles/s41598-024-73055-x.pdf#page=5"
      },
      "domains": [
        "生态与演化"
      ],
      "paletteIds": [
        "haplotype-network-default",
        "haplotype-network-alt"
      ]
    },
    {
      "id": "pressure-volume-loop",
      "family": "pressure-volume-loop",
      "title": "心室压力–容积环",
      "en": "Ventricular pressure–volume loop",
      "category": "生理节律",
      "paletteType": "categorical",
      "aliases": [
        "pressure volume loop",
        "PV loop",
        "压力容积环",
        "压力-容积",
        "心室",
        "hemodynamics",
        "循环环"
      ],
      "summary": "把同一个示意心动周期中的容积和压力一起查看，而不是混成时间曲线。",
      "recipe": "用四段连续示意路径表示充盈、等容收缩、射血和等容舒张；箭头沿构造顺序。",
      "design": "横轴 mL、纵轴 mmHg，条件采用同一坐标范围和可分辨线型。",
      "caution": "示意数据不能用于诊断、估算射血分数或代表治疗效应。实际 PV 需已校准的同步测量。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2021,
        "panel": "Fig. 1a",
        "title": "Right versus left ventricular remodeling in heart failure due to chronic volume overload",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8384875/#Fig1"
      },
      "domains": [
        "行为与生理"
      ],
      "paletteIds": [
        "pressure-volume-loop-default",
        "pressure-volume-loop-alt"
      ]
    },
    {
      "id": "circadian-actogram",
      "family": "circadian-actogram",
      "title": "双日昼夜活动图",
      "en": "Double-plotted circadian actogram",
      "category": "生理节律",
      "paletteType": "categorical",
      "aliases": [
        "actogram",
        "double plotted",
        "双日活动图",
        "昼夜节律",
        "circadian",
        "locomotor activity",
        "行为时相"
      ],
      "summary": "在每行连续展示两个日周期，用来读活动相位的跨日漂移。",
      "recipe": "以 30 min 产生模拟活动计数，每一行把第 d 日放在左侧、d+1 日重复显示在右侧；同一计数缩放。",
      "design": "标清 24 小时连接处，每日用同样的单位和幅度比例。强度以竖线高度表示。",
      "caution": "重复的右半图不是新观测，绘图的漂移来自模拟，不能凭图假定周期统计成立。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2025,
        "panel": "Fig. 2 (left)",
        "title": "Evidence for endogenous rhythmicity in cirral activity of the intertidal barnacle Fistulobalanus albicostatus",
        "url": "https://www.nature.com/articles/s41598-025-27889-8.pdf#page=4"
      },
      "domains": [
        "行为与生理"
      ],
      "paletteIds": [
        "circadian-actogram-default",
        "circadian-actogram-alt"
      ]
    },
    {
      "id": "caller-tp-fp",
      "title": "变异检测真阳性–假阳性",
      "en": "Variant calls: true versus false positives",
      "aliases": [
        "variant caller",
        "SNV",
        "indel",
        "TP",
        "FP",
        "阈值",
        "算法比较"
      ],
      "summary": "比较变异检测器在误报预算相同的条件下能找到多少真变异。",
      "recipe": "对模拟真值扫置信阈值，将 SNV 与 indel 分开。",
      "design": "用原始计数做横纵轴，同一面板共享真值和评估范围。",
      "caution": "横轴 FP 是计数，不是 FPR；跨数据集要先统一可评估范围。",
      "paletteType": "categorical",
      "source": {
        "journal": "bioRxiv（预印本）",
        "year": 2026,
        "panel": "Supplementary Fig. S1a–b",
        "title": "Open-source, Hardware-Independent GPU Acceleration for Scalable Nanopore Basecalling with Slorado and Openfish",
        "url": "https://www.biorxiv.org/content/10.64898/2026.03.25.714356v2.full.pdf#page=20"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "测序与基因组"
      ],
      "paletteIds": [
        "caller-tp-fp-default",
        "caller-tp-fp-alt"
      ],
      "family": "caller-tp-fp"
    },
    {
      "id": "mapper-identity-recall",
      "title": "比对一致性与定位召回",
      "en": "Mapping identity versus recall",
      "aliases": [
        "MAPQ",
        "aligner",
        "mapping recall",
        "identity",
        "定位召回",
        "算法比较"
      ],
      "summary": "统计提高 MAPQ 时比对结果更纯但召回可能降低。",
      "recipe": "原始模拟读段不变，依据 MAPQ 逐级保留，分别计算正确定位比例与保留者序列一致性。",
      "design": "召回分母固定；平均一致性只在选中比对上计算。",
      "caution": "身份一致性不是位置是否正确，也不是 mapping precision。",
      "paletteType": "categorical",
      "source": {
        "journal": "Nucleic Acids Research",
        "year": 2020,
        "panel": "Fig. 2a,b",
        "title": "Sensitive alignment using paralogous sequence variants improves long-read mapping and variant calling in segmental duplications",
        "url": "https://academic.oup.com/nar/article/48/19/e114/5920427",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "测序与基因组"
      ],
      "paletteIds": [
        "mapper-identity-recall-default",
        "mapper-identity-recall-alt"
      ],
      "family": "mapper-identity-recall"
    },
    {
      "id": "alignment-identity-coverage",
      "title": "比对一致性–查询覆盖率",
      "en": "Alignment identity versus query coverage",
      "aliases": [
        "alignment",
        "coverage",
        "query",
        "identity",
        "局部比对",
        "比对覆盖",
        "算法比较"
      ],
      "summary": "区分全长高一致性的比对与仅在一小段高度相似的读段。",
      "recipe": "横轴记录比对区段的匹配比例，纵轴记录已经比对的查询比例。",
      "design": "不把短局部匹配和全长匹配压成一个分数。",
      "caution": "比对 identity 的分母及 gap 计法会随工具变化。",
      "paletteType": "categorical",
      "source": {
        "journal": "eLife",
        "year": 2025,
        "panel": "Fig. 3b",
        "title": "OpenSpliceAI provides an efficient modular implementation of SpliceAI enabling easy retraining across nonhuman species",
        "url": "https://cdn.elifesciences.org/articles/107454/elife-107454-v1.pdf#page=7",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "测序与基因组"
      ],
      "paletteIds": [
        "alignment-identity-coverage-default",
        "alignment-identity-coverage-alt"
      ],
      "family": "alignment-identity-coverage"
    },
    {
      "id": "variant-errors-context",
      "title": "按基因组区域拆分变异误差",
      "en": "Variant errors by genomic context",
      "aliases": [
        "context",
        "homopolymer",
        "repeat",
        "FPR",
        "FNR",
        "分层错误",
        "算法比较"
      ],
      "summary": "比较不同基因组背景下漏报与误报，避免只看全局均值。",
      "recipe": "按各层真阳性和真阴性定义分别计算错判比例。",
      "design": "分开画 FPR 和 FNR，分母不要写反。",
      "caution": "1−Precision 是 FDR 不是 FPR；高度重叠的区域层不会组成可相加总量。",
      "paletteType": "categorical",
      "source": {
        "journal": "Nature Communications",
        "year": 2024,
        "panel": "Fig. 4c",
        "title": "The GIAB genomic stratifications resource for human reference genomes",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11489684/pdf/#page=7",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "测序与基因组"
      ],
      "paletteIds": [
        "variant-errors-context-default",
        "variant-errors-context-alt"
      ],
      "family": "variant-errors-context"
    },
    {
      "id": "benchmark-metric-tile",
      "title": "多指标工具对比矩阵",
      "en": "Multi-metric benchmark tiles",
      "aliases": [
        "heatmap",
        "benchmark table",
        "metric matrix",
        "多指标",
        "算法矩阵",
        "算法比较"
      ],
      "summary": "一图对照性能、耗时、内存等不同单位的指标。",
      "recipe": "色阶在每一列内归一化，单元格保留带单位的原始数值。",
      "design": "色强表示本列相对好坏，不代表不同指标可直接相减。",
      "caution": "提前注明最低更优的指标及缺失结果，不要拿色值做总分。",
      "paletteType": "sequential",
      "source": {
        "journal": "Genome Biology",
        "year": 2026,
        "panel": "Fig. 3a",
        "title": "scArchon: a scalable benchmarking framework for assessing single-cell perturbation models",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13162514/pdf/#page=7",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较"
      ],
      "paletteIds": [
        "benchmark-metric-tile-default",
        "benchmark-metric-tile-alt"
      ],
      "family": "benchmark-metric-tile"
    },
    {
      "id": "de-power-size",
      "title": "差异分析检出率与样本量",
      "en": "Differential expression power versus replication",
      "aliases": [
        "DE",
        "power",
        "replicates",
        "DESeq",
        "统计功效",
        "差异表达",
        "算法比较"
      ],
      "summary": "展示增加生物学重复对差异分析检出率的影响。",
      "recipe": "模拟计数和差异真值，按生物学重复数重复评估与校正。",
      "design": "展示检测率随样本数的改变；横轴明确每组重复数。",
      "caution": "模拟功效随效应、离散度与样本质量变化，不是固定的样本量处方。",
      "paletteType": "categorical",
      "source": {
        "journal": "RNA",
        "year": 2016,
        "panel": "Fig. 1b",
        "title": "How many biological replicates are needed in an RNA-seq experiment and which differential expression tool should you use?",
        "url": "https://rnajournal.cshlp.org/content/22/6/839/F1",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "遗传与基因表达"
      ],
      "paletteIds": [
        "de-power-size-default",
        "de-power-size-alt"
      ],
      "family": "de-power-size"
    },
    {
      "id": "tool-failures-stratum",
      "title": "按覆盖层拆分工具失败",
      "en": "Tool failures by coverage stratum",
      "aliases": [
        "coverage",
        "failure rate",
        "timeout",
        "missing",
        "失败率",
        "分层",
        "算法比较"
      ],
      "summary": "拆开无调用、比对不足等失败原因，显示其随覆盖度变化。",
      "recipe": "每层用相同数量输入作为分母，给每个对象分配一个结局。",
      "design": "固定类别定义，比例相加可回到每层全部输入。",
      "caution": "失败不是预测阴性；没有共同分母就不要直接并排比较百分比。",
      "paletteType": "categorical",
      "source": {
        "journal": "Nature Communications",
        "year": 2019,
        "panel": "Fig. 2a–c",
        "title": "Sequencing of human genomes with nanopore technology",
        "url": "https://www.nature.com/articles/s41467-019-09637-5.pdf#page=4",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较"
      ],
      "paletteIds": [
        "tool-failures-stratum-default",
        "tool-failures-stratum-alt"
      ],
      "family": "tool-failures-stratum"
    },
    {
      "id": "motif-ap-benchmark",
      "title": "按基序比较 AP 与阳性基线",
      "en": "Motif-stratified AP with prevalence baselines",
      "aliases": [
        "motif",
        "DRACH",
        "m6A",
        "AP",
        "阳性占比",
        "共同可调用",
        "算法比较"
      ],
      "summary": "检查总体 AP 的差异是否集中在特定的 RNA 修饰基序。",
      "recipe": "只在同一基序的共同可评分对象上分别重算 AP 与阳性占比。",
      "design": "两模型得分配对连线，同图保留阳性比例和样本数。",
      "caution": "基序之间的 AP 受阳性比例影响；未调用不是阴性。",
      "paletteType": "categorical",
      "source": {
        "journal": "Nature Methods",
        "year": 2025,
        "panel": "Fig. 4a",
        "title": "Uncalled4 improves nanopore DNA and RNA modification detection via fast and accurate signal alignment",
        "url": "https://www.nature.com/articles/s41592-025-02631-4#Fig4",
        "kind": "analogous"
      },
      "category": "算法评估",
      "domains": [
        "算法与基准",
        "生信工具比较",
        "测序与基因组"
      ],
      "paletteIds": [
        "motif-ap-benchmark-default",
        "motif-ap-benchmark-alt"
      ],
      "family": "motif-ap-benchmark"
    },
    {
      "id": "nn-data-efficiency",
      "title": "神经网络样本效率",
      "en": "Neural network data efficiency",
      "category": "算法评估",
      "aliases": [
        "sample efficiency",
        "data efficiency",
        "label budget",
        "训练样本量",
        "数据效率",
        "算法比较"
      ],
      "summary": "比较达到目标性能要用多少训练样本。",
      "recipe": "在同一固定测试集中，比较不同训练样本量的模拟测量；画重复均值与标准差。",
      "design": "使用实际样本数作横轴，并标明对数尺度与误差棒口径。",
      "caution": "不同训练量应共享相同测试集；±SD 是重复波动，不是置信区间。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2024,
        "panel": "Fig. 5a",
        "title": "scPRAM accurately predicts single-cell gene expression perturbation response based on attention mechanism",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11076148/pdf/#page=9"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-data-efficiency-default",
        "nn-data-efficiency-alt"
      ],
      "family": "nn-data-efficiency"
    },
    {
      "id": "nn-seed-stability",
      "title": "随机种子波动与配对排名",
      "en": "Neural model stability across seeds",
      "category": "算法评估",
      "aliases": [
        "seed",
        "random initialization",
        "reproducibility",
        "随机种子",
        "稳定性",
        "算法比较"
      ],
      "summary": "快速发现平均改进是否被少数随机种子支撑。",
      "recipe": "不同模型使用相同的采样划分；按成对种子连接模型得分。",
      "design": "用半透明细线表示每对种子，空心大点单独标模型均值。",
      "caution": "同一编号的不同初始化不是天然配对；配对来自共享实验划分/重采样。",
      "source": {
        "journal": "Nature Communications",
        "year": 2026,
        "panel": "Fig. 2c",
        "title": "Robust and interpretable prediction of gene markers and cell types from spatial transcriptomics data",
        "url": "https://www.nature.com/articles/s41467-026-68487-0.pdf#page=6",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-seed-stability-default",
        "nn-seed-stability-alt"
      ],
      "family": "nn-seed-stability"
    },
    {
      "id": "nn-paired-bootstrap",
      "title": "同一测试集的配对自举差值",
      "en": "Paired bootstrap model differences",
      "category": "算法评估",
      "aliases": [
        "bootstrap",
        "paired",
        "delta AP",
        "模型配对",
        "cluster bootstrap",
        "算法比较"
      ],
      "summary": "在同一测试样本上估算模型差异的不确定性。",
      "recipe": "按测试样本有放回重采样，始终一起取两个模型预测；重算成对 AP 差。",
      "design": "横轴是候选减基线；以零线和区间比较三类模拟评估任务。",
      "caution": "同一受试者有多条记录时，应按独立受试者或适当分组重采样，不能把记录视为独立。",
      "source": {
        "journal": "Frontiers in Oncology",
        "year": 2026,
        "panel": "Fig. 6",
        "title": "Prediction of pathological complete response after neoadjuvant therapy in breast cancer using pretreatment core biopsy pathology reports: a pathology-report-driven model with exploratory clinical-laboratory fusion",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13649482/pdf/#page=11"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-paired-bootstrap-default",
        "nn-paired-bootstrap-alt"
      ],
      "family": "nn-paired-bootstrap"
    },
    {
      "id": "nn-cross-domain-matrix",
      "title": "跨域迁移性能矩阵",
      "en": "Cross-domain transfer matrix",
      "category": "算法评估",
      "aliases": [
        "OOD",
        "out of domain",
        "domain transfer",
        "external validation",
        "跨域",
        "外部验证",
        "算法比较"
      ],
      "summary": "一眼比较跨数据来源泛化以及迁移方向不对称。",
      "recipe": "只用对应训练域的模型，分别在三个来源的固定独立测试集上估分。",
      "design": "行是训练域，列是评估域；实线边框强调同域。",
      "caution": "不同测试域的难度、阳性占比与标注质量可能不同；不要把所有差异都归因于领域漂移。",
      "source": {
        "journal": "Nature Medicine",
        "year": 2024,
        "panel": "Extended Data Fig. 1a,b",
        "title": "Generative models improve fairness of medical classifiers under distribution shifts",
        "url": "https://www.nature.com/articles/s41591-024-02838-6.pdf#page=18",
        "kind": "analogous"
      },
      "paletteType": "sequential",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-cross-domain-matrix-default",
        "nn-cross-domain-matrix-alt"
      ],
      "family": "nn-cross-domain-matrix"
    },
    {
      "id": "nn-noise-robustness",
      "title": "神经网络的输入扰动鲁棒性",
      "en": "Robustness across input corruptions",
      "category": "算法评估",
      "aliases": [
        "corruption",
        "noise",
        "robustness",
        "压力测试",
        "dropout",
        "扰动",
        "算法比较"
      ],
      "summary": "区分模型对不同输入破坏模式的敏感性。",
      "recipe": "给同一固定合成测试集施加有序扰动；两类扰动分别分面。",
      "design": "零强度保留干净对照，共用两面板纵轴。",
      "caution": "人工扰动不是外部验证；不同 perturbation 的强度单位不要合并。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2024,
        "panel": "Fig. 5b",
        "title": "scPRAM accurately predicts single-cell gene expression perturbation response based on attention mechanism",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11076148/pdf/#page=9",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-noise-robustness-default",
        "nn-noise-robustness-alt"
      ],
      "family": "nn-noise-robustness"
    },
    {
      "id": "nn-compute-frontier",
      "title": "算力–准确度与帕累托前沿",
      "en": "Compute–accuracy Pareto frontier",
      "category": "算法评估",
      "aliases": [
        "FLOPs",
        "parameters",
        "compute",
        "pareto",
        "准确度",
        "参数量",
        "算法比较"
      ],
      "summary": "在准确度接近时帮助选择计算量更少的模型。",
      "recipe": "横轴是同输入下的理论 FLOPs，纵轴是同测试集 AUROC；参数量另用点大小表达。",
      "design": "突出非支配解，不连接被支配配置；清楚区分测量量和模型属性。",
      "caution": "FLOPs 不能当延迟；注明输入尺寸、精度、是否将 MAC 按 2 FLOPs 计。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2026,
        "panel": "Fig. 2",
        "title": "GUANinE v1.1 reveals complementarity of supervised and genomic language models",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13501288/#Fig2",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-compute-frontier-default",
        "nn-compute-frontier-alt"
      ],
      "family": "nn-compute-frontier"
    },
    {
      "id": "nn-architecture-factorial",
      "title": "神经网络模块交互对比",
      "en": "Architecture module interaction plot",
      "category": "算法评估",
      "aliases": [
        "architecture",
        "architecture comparison",
        "encoder",
        "backbone",
        "decoder",
        "factorial",
        "模块交互",
        "算法比较"
      ],
      "summary": "比较同一种解码头在不同编码器中是否保持收益。",
      "recipe": "用三类合成编码器分别搭配两种解码头，显示相同训练划分下的重复均值与 SD。",
      "design": "同一解码头以线连接；线条不平行提示交互，但不等于统计显著。",
      "caution": "输入、训练预算、模型规模和评估样本应匹配；模块结果不能外推到未测试数据。",
      "source": {
        "journal": "Genome Biology",
        "year": 2023,
        "panel": "Fig. 3a–e",
        "title": "Comprehensive benchmark and architectural analysis of deep learning models for nanopore sequencing basecalling",
        "url": "https://link.springer.com/article/10.1186/s13059-023-02903-2/figures/3",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-architecture-factorial-default",
        "nn-architecture-factorial-alt"
      ],
      "family": "nn-architecture-factorial"
    },
    {
      "id": "nn-loss-scaling",
      "title": "神经网络规模扩展曲线",
      "en": "Neural scaling with training compute",
      "category": "算法评估",
      "aliases": [
        "scaling law",
        "compute scaling",
        "loss scaling",
        "算力扩展",
        "训练损失尺度",
        "算法比较"
      ],
      "summary": "观察增加训练算力时，验证损失是否出现收益递减。",
      "recipe": "用合成训练算力和次幂关系演示两类模型随预算扩展。",
      "design": "保留每个训练预算的评估点；画对数横轴及可判断趋势的纵轴，不外推。",
      "caution": "小范围视觉线性不能保证尺度律；训练预算与单次推理 FLOPs 是不同量。",
      "source": {
        "journal": "arXiv（预印本）",
        "year": 2020,
        "panel": "Fig. 1 (left)",
        "title": "Scaling Laws for Neural Language Models",
        "url": "https://arxiv.org/pdf/2001.08361#page=2"
      },
      "paletteType": "categorical",
      "domains": [
        "算法与基准",
        "神经网络比较"
      ],
      "paletteIds": [
        "nn-loss-scaling-default",
        "nn-loss-scaling-alt"
      ],
      "family": "nn-loss-scaling"
    },
    {
      "id": "transcript-genomic",
      "title": "转录本结构图：真实坐标",
      "en": "Transcript models on a true genomic scale",
      "summary": "把同一基因的异构体放在同一基因组坐标轴上，比较外显子跳跃、不同起止和 CDS。",
      "recipe": "正式画图优先用 rtracklayer 读 GTF/GFF，ggtranscript 的 geom_range() 与 geom_intron() 画外显子及内含子。下载示例用 ggplot2 + svglite 直接画模拟数据。",
      "design": "外显子对齐；CDS 画深色粗框，非 CDS 外显子画浅色细框，内含子用细灰线和方向箭头。少量异构体按生物问题排序。",
      "caution": "真实坐标图用同版本的基因组及注释，保留 transcript ID 的版本和链方向。GTF 与 BED 的坐标起点不同；留意反链转录方向。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2022,
        "panel": "Fig. 1",
        "title": "ggtranscript: an R package for the visualization and interpretation of transcript isoforms using ggplot2",
        "url": "https://doi.org/10.1093/bioinformatics/btac409",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "isoform",
        "transcript structure",
        "exon",
        "GTF",
        "ggtranscript",
        "转录本",
        "异构体",
        "外显子",
        "基因结构"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "transcript-genomic-default",
        "transcript-genomic-alt"
      ],
      "family": "transcript-genomic",
      "familyTitle": "转录本结构与位点标注",
      "compareDataset": "simulated-transcript-models-v1",
      "familyPrimary": true
    },
    {
      "id": "transcript-compressed",
      "title": "转录本结构图：压缩内含子",
      "en": "Transcript models with shared intron compression",
      "summary": "内含子远长于外显子时，保留同一基因的版式、放大外显子差异。",
      "recipe": "可用 ggtranscript::shorten_gaps()。示例脚本用统一分段变换，仅压缩所有异构体均为非外显子的间隙，外显子宽度不变。",
      "design": "全图只用一套压缩映射；图下注明压缩、不按真实距离，图中标出被压缩处。",
      "caution": "压缩图适合解释结构，不适合读真实基因组距离；如果叠加修饰、峰或覆盖，必须先让它们经过同一坐标变换。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2022,
        "panel": "Fig. 1",
        "title": "ggtranscript: an R package for the visualization and interpretation of transcript isoforms using ggplot2",
        "url": "https://doi.org/10.1093/bioinformatics/btac409",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "isoform",
        "transcript structure",
        "exon",
        "GTF",
        "ggtranscript",
        "转录本",
        "异构体",
        "外显子",
        "基因结构"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "transcript-compressed-default",
        "transcript-compressed-alt"
      ],
      "family": "transcript-genomic",
      "familyTitle": "转录本结构与位点标注",
      "compareDataset": "simulated-transcript-models-v1"
    },
    {
      "id": "transcript-modification-overlay",
      "title": "转录本结构图：叠加修饰位点",
      "en": "Transcript models with an isoform-level site overlay",
      "summary": "用同一个基因组位点对齐不同异构体，展示已获得的修饰比例与可调用 reads。",
      "recipe": "用 ggtranscript 底图叠加 ggplot2 点和标签；涉及 RNA-seq 覆盖、BAM 或多个基因组区间时，也可用 Gviz 的 GeneRegionTrack 与 plotTracks。示例用 ggplot2 + svglite。",
      "design": "所有 isoform 共用坐标；只突出目标位点，标修饰比例和可调用 n。未测量标 Not quantified，不画成 0%。",
      "caution": "同一基因组位置在不同成熟转录本的序列上下文可不同。先核对参考版本、链和剪接后序列，再比较同口径可调用 reads；这张图使用模拟数值。 论文中的 ANKRD10 为独立实测示例，这里的数字与结构均为模拟，不是论文数据。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2024,
        "panel": "Fig. 1F",
        "title": "R2Dtool: integration and visualization of isoform-resolved RNA features",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11338438/figure/btae495-F1/",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "isoform",
        "transcript structure",
        "exon",
        "GTF",
        "ggtranscript",
        "转录本",
        "异构体",
        "外显子",
        "基因结构",
        "ANKRD10",
        "R2Dtool"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "transcript-modification-overlay-default",
        "transcript-modification-overlay-alt"
      ],
      "family": "transcript-genomic",
      "familyTitle": "转录本结构与位点标注"
    },
    {
      "id": "network-tf-signed",
      "title": "有符号的转录因子调控网络",
      "en": "Signed transcriptional regulation",
      "summary": "预测哪一个转录因子调控哪些基因，以及激活、抑制或方向未定。",
      "recipe": "从 regulator、target、sign 和 weight 的边表生成分层图。生产数据可用 igraph + ggraph；模板用 base R 生成可编辑 SVG。",
      "design": "菱形表示 TF，圆角框表示靶基因；箭头、T 端和虚线分别表示激活、抑制、符号未定。",
      "caution": "转录组模型推断的符号不是实验验证，表达相关不能直接赋予方向；没有推断机制时不要写成直接结合。",
      "source": {
        "journal": "BMC Systems Biology",
        "year": 2013,
        "panel": "Fig. 2",
        "title": "Network component analysis provides quantitative insights on an Arabidopsis transcription factor-gene regulatory network",
        "url": "https://link.springer.com/article/10.1186/1752-0509-7-126/figures/2",
        "kind": "analogous"
      },
      "category": "关系",
      "domains": [
        "遗传与基因表达",
        "互作与基因调控"
      ],
      "aliases": [
        "GRN",
        "gene regulatory network",
        "TF",
        "target",
        "转录因子",
        "调控网络",
        "靶基因",
        "互作",
        "互作与调控网络",
        "interaction network",
        "互作与调控"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "network-tf-signed-default",
        "network-tf-signed-alt"
      ],
      "family": "network-tf-signed",
      "familyTitle": "有符号的转录因子调控网络",
      "familyPrimary": true
    },
    {
      "id": "network-cell-communication",
      "title": "细胞间通信网络：同尺度双条件",
      "en": "Ligand-receptor communication across conditions",
      "summary": "固定发送与接收细胞的位置，对照两种条件下同一条信号通路的推断通信强度。",
      "recipe": "整理 condition、sender、receiver、weight；固定两面板坐标与边宽换算。CellChat 可用于实际数据推断，模板用 base R 绘制模拟通路。",
      "design": "发送者与接收者分列，箭头显示方向；两面板用同一映射及图例，便于横向比较。",
      "caution": "配体和受体表达结合先验得到的分数不是实际接触或分子流量；比较时需统一细胞类型、通路和处理方式。",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 5e,h",
        "title": "Inference and analysis of cell-cell communication using CellChat",
        "url": "https://www.nature.com/articles/s41467-021-21246-9/figures/5",
        "kind": "analogous"
      },
      "category": "关系",
      "domains": [
        "单细胞与空间组学",
        "互作与基因调控"
      ],
      "aliases": [
        "CellChat",
        "通讯",
        "通信",
        "配体",
        "受体",
        "互作",
        "ligand",
        "receptor",
        "细胞互作",
        "互作与调控网络",
        "interaction network",
        "互作与调控"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "network-cell-communication-default",
        "network-cell-communication-alt"
      ],
      "family": "network-cell-communication",
      "familyTitle": "细胞间通信网络：同尺度双条件",
      "familyPrimary": true
    },
    {
      "id": "network-complex-overlap",
      "title": "蛋白复合体共享亚基网络",
      "en": "Shared-subunit network of protein complexes",
      "summary": "把蛋白复合体作为节点，从成员清单计算共享亚基，识别复合体之间的联系。",
      "recipe": "输入 complex、subunit 的成员表；用交集计数或二分图投影建无向边。模板用 base R，节点面积正比于复合体成员数。",
      "design": "小网络旁边列成员清单；线宽区分共享数量，所有边无向。",
      "caution": "这是复合体间的成员重叠，不是蛋白–蛋白直接结合。绝对重叠数受复合体大小影响；换成 Jaccard 时必须换图例。",
      "source": {
        "journal": "Nature",
        "year": 2002,
        "panel": "Fig. 4",
        "title": "Functional organization of the yeast proteome by systematic analysis of protein complexes",
        "url": "https://www.nature.com/articles/415141a/figures/4",
        "kind": "analogous"
      },
      "category": "关系",
      "domains": [
        "分子与生化实验",
        "互作与基因调控"
      ],
      "aliases": [
        "蛋白质",
        "互作",
        "复合体",
        "shared subunit",
        "PPI",
        "complex",
        "成员投影",
        "互作与调控网络",
        "interaction network",
        "互作与调控"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "network-complex-overlap-default",
        "network-complex-overlap-alt"
      ],
      "family": "network-complex-overlap",
      "familyTitle": "蛋白复合体共享亚基网络",
      "familyPrimary": true
    },
    {
      "id": "network-coexpression-tom",
      "title": "基因共表达网络：拓扑重叠矩阵",
      "en": "Topological overlap and coexpression modules",
      "summary": "将基因按共享表达邻居聚类，用热图、树和模块色条一起显示。",
      "recipe": "按样本计算基因相关并构造有符号邻接矩阵，再算 TOM、用 1−TOM 平均联接聚类；可用 WGCNA，模板用 base R 实现。",
      "design": "两轴严格用同一排列，顶部画对应树；矩阵颜色表示 TOM，离散色条独立标模块。",
      "caution": "无向共表达不是调控因果或物理互作。模板固定软阈值 6 和 3 组作演示，不是普适参数。",
      "source": {
        "journal": "BMC Bioinformatics",
        "year": 2008,
        "panel": "Fig. 2C",
        "title": "WGCNA: an R package for weighted correlation network analysis",
        "url": "https://link.springer.com/article/10.1186/1471-2105-9-559/figures/2",
        "kind": "analogous"
      },
      "category": "矩阵",
      "domains": [
        "遗传与基因表达",
        "互作与基因调控"
      ],
      "aliases": [
        "WGCNA",
        "TOM",
        "module",
        "共表达",
        "共表达网络",
        "拓扑重叠",
        "基因调控",
        "互作",
        "互作与调控网络",
        "interaction network",
        "互作与调控"
      ],
      "paletteType": "sequential",
      "paletteIds": [
        "network-coexpression-tom-default",
        "network-coexpression-tom-alt"
      ],
      "family": "network-coexpression-tom",
      "familyTitle": "基因共表达网络：拓扑重叠矩阵",
      "familyPrimary": true
    },
    {
      "id": "transcript-half-zoom",
      "title": "镜像半外显子与局部放大图",
      "en": "Mirrored exon tracks",
      "summary": "两个相似转录本共享基线；用外显子上下半轨对照，局部放大剪接差异。",
      "recipe": "真实注释可用 ggtranscript::geom_half_range() 加 ggforce::facet_zoom()；本例在 base R 绘制，缩放窗口不压缩坐标。",
      "design": "全局用同一轴；框选 500–700 bp，放大后 35 bp 的差异可见。",
      "caution": "上下两半是不同转录本，不表示方向或表达量；局部刻度与总览不同。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2022,
        "panel": "Fig. 1B",
        "title": "ggtranscript: an R package for the visualization and interpretation of transcript isoforms using ggplot2",
        "url": "https://doi.org/10.1093/bioinformatics/btac409",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "half",
        "range",
        "isoform",
        "zoom",
        "exon",
        "splice",
        "供体",
        "受体",
        "剪接"
      ],
      "family": "transcript-genomic",
      "familyTitle": "转录本结构与位点标注",
      "paletteType": "categorical",
      "paletteIds": [
        "transcript-half-zoom-default",
        "transcript-half-zoom-alt"
      ],
      "familyPrimary": false
    },
    {
      "id": "isoform-domain-usage",
      "title": "异构体结构域与使用率联合图",
      "en": "Isoform structure and usage",
      "summary": "将结构差异和异构体在两组中的使用比例放在同一行。",
      "recipe": "真实切换分析可用 IsoformSwitchAnalyzeR::switchPlot()；模拟示例用 base R 绘制。",
      "design": "用单一强调色突出结构域；使用率与长度分开标尺，两组直接标百分比。",
      "caution": "使用率以同一基因的所有异构体为分母；结构域预测不证明活性变化。",
      "source": {
        "journal": "NAR Genomics and Bioinformatics",
        "year": 2023,
        "panel": "Fig. 1A",
        "title": "Most protein domains exist as variants with distinct functions across cells, tissues and diseases",
        "url": "https://academic.oup.com/nargab/article/5/3/lqad084/7279033",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "isoform",
        "switch",
        "protein",
        "domains",
        "STK4",
        "expression",
        "外显子",
        "蛋白结构域",
        "表达占比"
      ],
      "family": "isoform-domain-usage",
      "familyTitle": "异构体结构与表达",
      "paletteType": "categorical",
      "paletteIds": [
        "isoform-domain-usage-default",
        "isoform-domain-usage-alt"
      ],
      "familyPrimary": true
    },
    {
      "id": "cotranscriptional-shape",
      "title": "共转录 SHAPE 反应性三角热图",
      "en": "Cotranscriptional reactivity",
      "summary": "对齐不同新生 RNA 长度下的逐核苷酸反应性。",
      "recipe": "以 nascent_length、position、reactivity 长表作图；可用 ggplot2::geom_tile() 配合 geom_col()，本例用 base R。",
      "design": "左侧长短行拼成三角图，右侧抽取 15、23、36 nt 的谱，用相同纵尺度。",
      "caution": "纵轴是已转录的分子长度而不是时间；未转录部分不能补零。",
      "source": {
        "journal": "Nature Structural & Molecular Biology",
        "year": 2016,
        "panel": "Fig. 2b",
        "title": "Cotranscriptional folding of a riboswitch at nucleotide resolution",
        "url": "https://www.nature.com/articles/nsmb.3316/figures/2",
        "kind": "analogous"
      },
      "category": "实验",
      "domains": [
        "分子与生化实验",
        "测序与基因组"
      ],
      "aliases": [
        "SHAPE",
        "RNA",
        "folding",
        "reactivity",
        "核苷酸",
        "共转录",
        "折叠"
      ],
      "family": "cotranscriptional-shape",
      "familyTitle": "共转录结构探测",
      "paletteType": "sequential",
      "paletteIds": [
        "cotranscriptional-shape-default",
        "cotranscriptional-shape-alt"
      ],
      "familyPrimary": true
    },
    {
      "id": "mutate-map-matrix",
      "title": "突变–探测响应矩阵",
      "en": "Mutate-and-map response matrix",
      "summary": "按突变位置与探测位置展示不对称的逐位点响应。",
      "recipe": "可用 ggplot2::geom_tile() 标 Z 分数，再以空框叠加独立配对注释；本例用 base R。",
      "design": "用以零为中心的色阶；边框用于外部参考配对，不与反应性颜色混用。",
      "caution": "矩阵不是相关性矩阵，轴的作用不同；响应不证明两个位点直接配对。",
      "source": {
        "journal": "Nature Chemistry",
        "year": 2011,
        "panel": "Fig. 3a",
        "title": "A two-dimensional mutate-and-map strategy for non-coding RNA structure",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3725140/#F3",
        "kind": "analogous"
      },
      "category": "实验",
      "domains": [
        "分子与生化实验",
        "测序与基因组"
      ],
      "aliases": [
        "mutate",
        "and",
        "map",
        "mutation",
        "probing",
        "matrix",
        "RNA",
        "SHAPE",
        "Z-score"
      ],
      "family": "mutate-map-matrix",
      "familyTitle": "突变与探测响应",
      "paletteType": "diverging",
      "paletteIds": [
        "mutate-map-matrix-default",
        "mutate-map-matrix-alt"
      ],
      "familyPrimary": true
    },
    {
      "id": "rna-evidence-arcs",
      "title": "RNA 配对预测与实验证据双弧图",
      "en": "RNA pairing and experimental evidence",
      "summary": "在同一 RNA 轴上下分别画预测配对与实验支持，以观察吻合或冲突。",
      "recipe": "先生成各对核苷酸间的半椭圆路径，再用 ggplot2::geom_path()；本例用 base R。",
      "design": "上弧宽度编码模型配对概率，下弧宽度编码独立实验支持；两者使用不同色及单独标注。",
      "caution": "模拟实验支持是任意单位；这不是从 DANCE-MaP 数据估计 PAIR 分数，两类数值不能互换。",
      "source": {
        "journal": "Molecular Cell",
        "year": 2022,
        "panel": "Fig. 3C",
        "title": "Discovery of a large-scale, cell-state-responsive allosteric switch in the 7SK RNA using DANCE-MaP",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9081252/",
        "kind": "analogous"
      },
      "category": "实验",
      "domains": [
        "分子与生化实验",
        "测序与基因组"
      ],
      "aliases": [
        "RNA",
        "pairing",
        "PAIR",
        "DANCE",
        "MaP",
        "evidence",
        "arc",
        "secondary",
        "structure",
        "核苷酸",
        "配对"
      ],
      "family": "rna-evidence-arcs",
      "familyTitle": "RNA 配对证据",
      "paletteType": "categorical",
      "paletteIds": [
        "rna-evidence-arcs-default",
        "rna-evidence-arcs-alt"
      ],
      "familyPrimary": true
    },
    {
      "id": "metatranscript-tested-sites",
      "title": "转录本分区修饰位点比例图",
      "en": "Modification sites along transcript regions",
      "summary": "将 5′ UTR、CDS、3′ UTR 各压到等宽区段，对比分箱后阳性位点比例。",
      "recipe": "R2Dtool 的 plotMetaTranscript 提供相近画法；R 可按成熟转录本区段分箱算 positive/tested。",
      "design": "用三个等宽色带和分界线标出不同区域；未测箱在连线中断开。",
      "caution": "不是每个位点修饰 reads 比例的均值；不同区段的真实长度并不相等。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2024,
        "panel": "Fig. 1G",
        "title": "R2Dtool: integration and visualization of isoform-resolved RNA features",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11338438/figure/btae495-F1/",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "m6A",
        "metagene",
        "metatranscript",
        "R2Dtool",
        "modification",
        "stoichiometry",
        "UTR"
      ],
      "family": "metatranscript-tested-sites",
      "familyTitle": "转录本分区与剪接距离",
      "paletteType": "categorical",
      "paletteIds": [
        "metatranscript-tested-sites-default",
        "metatranscript-tested-sites-alt"
      ],
      "familyPrimary": true
    },
    {
      "id": "metajunction-tested-sites",
      "title": "剪接点两侧的修饰位点比例",
      "en": "Modification sites near splice junctions",
      "summary": "分别以最近上游和下游剪接点为参照，按距离汇总可测位置中的阳性比例。",
      "recipe": "R2Dtool 的 plotMetaJunction 为参考；R 以匹配的转录本注释和链方向计算距离，再按箱汇总。",
      "design": "两面板使用相同的距离和百分比尺度；零可测位点的距离不连线。",
      "caution": "两组不是配对重复，未知不能当作阴性。横轴是沿转录本的 nt 而非基因组跨度。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2024,
        "panel": "Fig. 1H",
        "title": "R2Dtool: integration and visualization of isoform-resolved RNA features",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11338438/figure/btae495-F1/",
        "kind": "analogous"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "m6A",
        "exon",
        "junction",
        "R2Dtool",
        "tested",
        "site",
        "metajunction",
        "splicing",
        "distance"
      ],
      "family": "metatranscript-tested-sites",
      "familyTitle": "转录本分区与剪接距离",
      "paletteType": "categorical",
      "paletteIds": [
        "metajunction-tested-sites-default",
        "metajunction-tested-sites-alt"
      ],
      "familyPrimary": false
    },
    {
      "id": "rank-probability",
      "title": "自助重采样名次概率图",
      "en": "Bootstrap rank probabilities",
      "category": "多维",
      "aliases": [
        "排名分布",
        "bootstrap",
        "challengeR",
        "算法比较"
      ],
      "summary": "同一批测试病例对各方法配对重采样；图例用模拟的排名频率。",
      "recipe": "同一批测试病例对各方法配对重采样；图例用模拟的排名频率。",
      "design": "圆面积按频率缩放，文字补充小概率。",
      "caution": "名次概率不是预测准确率；同一次重采样必须保留方法间配对。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2021,
        "panel": "Fig. 5",
        "title": "Methods and open-source toolkit for analyzing and visualizing challenge results",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7841186/#Fig5",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "rank-probability-default",
        "rank-probability-alt"
      ],
      "family": "rank-probability",
      "familyTitle": "自助重采样名次概率图",
      "familyPrimary": true,
      "domains": [
        "生信工具比较",
        "神经网络比较"
      ]
    },
    {
      "id": "rank-sensitivity",
      "title": "排名规则敏感性图",
      "en": "Ranking rule sensitivity",
      "category": "关系",
      "aliases": [
        "名次交叉",
        "bump chart",
        "challengeR",
        "算法比较"
      ],
      "summary": "比较同一批方法按不同规则得到的名次。",
      "recipe": "比较同一批方法按不同规则得到的名次。",
      "design": "将第 1 名置于顶部，用线连接同一算法。",
      "caution": "横轴是离散规则，不是时间或连续变量。",
      "source": {
        "journal": "Scientific Reports",
        "year": 2021,
        "panel": "Fig. 4",
        "title": "Methods and open-source toolkit for analyzing and visualizing challenge results",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7841186/#Fig4",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "rank-sensitivity-default",
        "rank-sensitivity-alt"
      ],
      "family": "rank-sensitivity",
      "familyTitle": "排名规则敏感性图",
      "familyPrimary": true,
      "domains": [
        "生信工具比较",
        "神经网络比较"
      ]
    },
    {
      "id": "group-pooled-agreement",
      "title": "分组与合并预测一致性散点图",
      "en": "Grouped and pooled prediction agreement",
      "category": "关系",
      "aliases": [
        "PCC",
        "DRACH",
        "motif",
        "模型比较",
        "预测实测"
      ],
      "summary": "分别画组内与合并的预测/实测散点，并各自计算 PCC。",
      "recipe": "分别画组内与合并的预测/实测散点，并各自计算 PCC。",
      "design": "用等比例方框和统一范围，叠加对角线。",
      "caution": "总体 PCC 可能受组间差异驱动；相关性不能代替校准。",
      "source": {
        "journal": "Genome Biology",
        "year": 2023,
        "panel": "Fig. 4E",
        "title": "Current sequence-based models capture gene expression determinants in promoters but mostly ignore distal enhancers",
        "url": "https://link.springer.com/article/10.1186/s13059-023-02899-9/figures/4",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "group-pooled-agreement-default",
        "group-pooled-agreement-alt"
      ],
      "family": "group-pooled-agreement",
      "familyTitle": "分组与合并预测一致性散点图",
      "familyPrimary": true,
      "domains": [
        "生信工具比较",
        "神经网络比较"
      ]
    },
    {
      "id": "input-window-ablation",
      "title": "输入窗口长度消融图",
      "en": "Input context ablation",
      "category": "关系",
      "aliases": [
        "消融",
        "输入长度",
        "神经网络",
        "算法比较"
      ],
      "summary": "改变保留的输入窗口，用同一个训练完成的模型和测试集比较性能。",
      "recipe": "改变保留的输入窗口，用同一个训练完成的模型和测试集比较性能。",
      "design": "以折线强调临近窗长的增益，两类评估分别标注。",
      "caution": "输入遮蔽不等于按不同窗口重新训练；两种实验应分别说明。",
      "source": {
        "journal": "Genome Biology",
        "year": 2023,
        "panel": "Fig. 3A",
        "title": "Current sequence-based models capture gene expression determinants in promoters but mostly ignore distal enhancers",
        "url": "https://link.springer.com/article/10.1186/s13059-023-02899-9/figures/3",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "input-window-ablation-default",
        "input-window-ablation-alt"
      ],
      "family": "input-window-ablation",
      "familyTitle": "输入窗口长度消融图",
      "familyPrimary": true,
      "domains": [
        "生信工具比较",
        "神经网络比较"
      ]
    },
    {
      "id": "ablation-interaction",
      "title": "两组件消融交互图",
      "en": "Two-component ablation interaction",
      "category": "关系",
      "aliases": [
        "四格消融",
        "AP",
        "ablation",
        "interaction",
        "算法比较"
      ],
      "summary": "对照基础、A、B、A+B 四种设置；比较加 A 在有无 B 时的收益。",
      "recipe": "对照基础、A、B、A+B 四种设置；比较加 A 在有无 B 时的收益。",
      "design": "两条线斜率的差即 AP 尺度上的交互；这里用模拟值演示方向翻转。",
      "caution": "四种预测须在相同位点评估；需要不确定性时做成对重采样。",
      "source": {
        "journal": "BMC Bioinformatics",
        "year": 2024,
        "panel": "Fig. 4C",
        "title": "A deep learning framework for predicting disease-gene associations with functional modules and graph augmentation",
        "url": "https://link.springer.com/article/10.1186/s12859-024-05841-3#Sec12",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "ablation-interaction-default",
        "ablation-interaction-alt"
      ],
      "family": "ablation-interaction",
      "familyTitle": "两组件消融交互图",
      "familyPrimary": true,
      "domains": [
        "生信工具比较",
        "神经网络比较"
      ]
    },
    {
      "id": "circular-node-interaction",
      "title": "圆周点线互作网络",
      "en": "Circular node-link interaction network",
      "summary": "圆点是蛋白，颜色表示功能组，大小保持一致。",
      "recipe": "igraph::graph_from_data_frame() 把边表变成无向图，layout_in_circle() 按功能组固定圆周顺序；plot.igraph() 直接画出图对象。",
      "design": "圆点是蛋白，颜色表示功能组，大小保持一致；圆内细线表示互作，灰线和组内同色线分开。",
      "caution": "顺序仅为了避免交叉，不代表基因组或物理距离；模拟边表示无向关系，不是激活或抑制。正经 PPI 数据需注明证据来源和阈值。",
      "source": {
        "journal": "Molecular Cancer",
        "year": 2014,
        "panel": "Fig. 5A",
        "title": "Aberrant gene expression in mucosa adjacent to tumor reveals a molecular crosstalk in colon cancer",
        "url": "https://molecular-cancer.biomedcentral.com/counter/pdf/10.1186/1476-4598-13-46#page=10",
        "kind": "analogous"
      },
      "category": "关系",
      "domains": [
        "互作与基因调控",
        "遗传与基因表达"
      ],
      "aliases": [
        "圆周排点",
        "圆上点连线",
        "圆图",
        "PPI",
        "圆形互作网络",
        "circular network",
        "点线互作",
        "蛋白互作",
        "igraph",
        "互作与调控",
        "svglite",
        "专用绘图包",
        "互作与调控"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "circular-node-interaction-default",
        "circular-node-interaction-alt"
      ],
      "family": "circular-node-interaction",
      "familyTitle": "圆周点线互作网络",
      "familyPrimary": true,
      "packages": [
        "igraph",
        "svglite"
      ],
      "rPackages": [
        "igraph",
        "svglite"
      ]
    },
    {
      "id": "weighted-interaction-chord",
      "title": "加权互作和弦图",
      "en": "Weighted interaction chord diagram",
      "summary": "色带按发送组着色，接收组用中性色。",
      "recipe": "把发送者 × 接收者的非负贡献写成矩阵，用 circlize::chordDiagram() 将权重映射为带宽；按行、列总和计算两侧扇区。",
      "design": "色带按发送组着色，接收组用中性色；同一套权重比例绘制每条带。不同于圆周点线图，外圈扇区不是等大节点。",
      "caution": "示例是模拟的通信权重，不是实测分子数。每条带在两端都占空间，不要把两侧扇区总和当作独立证据量。",
      "source": {
        "journal": "npj Systems Biology and Applications",
        "year": 2025,
        "panel": "Fig. 4A–C",
        "title": "Mapping fusion-driven cell reprogramming through integrative single-cell computational frameworks",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12824289/pdf/#page=5",
        "kind": "analogous"
      },
      "category": "关系",
      "domains": [
        "互作与基因调控",
        "单细胞与空间组学"
      ],
      "aliases": [
        "和弦图",
        "弦图",
        "circos",
        "配体受体",
        "weighted chord",
        "细胞通讯",
        "扇区",
        "宽带",
        "circlize",
        "互作与调控",
        "svglite",
        "专用绘图包",
        "互作与调控"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "weighted-interaction-chord-default",
        "weighted-interaction-chord-alt"
      ],
      "family": "weighted-interaction-chord",
      "familyTitle": "加权互作和弦图",
      "familyPrimary": true,
      "packages": [
        "circlize",
        "svglite"
      ],
      "rPackages": [
        "circlize",
        "svglite"
      ]
    },
    {
      "id": "heatmap-complex-split",
      "title": "双向分块聚类热图",
      "en": "Dual-split annotated heatmap",
      "category": "矩阵",
      "aliases": [
        "ComplexHeatmap",
        "circlize",
        "分块热图",
        "行切分",
        "列切分",
        "组内聚类",
        "批次",
        "表达矩阵",
        "heatmap",
        "heatmap annotation",
        "svglite",
        "专用绘图包"
      ],
      "summary": "按基因程序划分行、按样本条件划分列，分块内显示聚类树，上方标记批次。",
      "recipe": "用 ComplexHeatmap::Heatmap 的 row_split 和 column_split 同时切分行列；HeatmapAnnotation 添加批次条，circlize::colorRamp2 将行 Z 分数映射到发散色阶。模拟数据可直接替换。",
      "design": "行列切片明确标出归属；只在各分块内聚类，批次用单独的中性色图例，表达色阶固定为 −2 到 2。",
      "caution": "分块是预设标签，不是聚类发现。逐行标准化不能比较基因绝对表达，低方差行也可能显得有规律。配色在 ±2 外饱和，聚类仍使用未截断的行 Z 分数。",
      "source": {
        "journal": "ComplexHeatmap 官方手册",
        "year": "",
        "panel": "章节 2.7.2",
        "title": "Split by categorical variables",
        "url": "https://jokergoo.github.io/ComplexHeatmap-reference/book/a-single-heatmap.html#split-by-categorical-variables",
        "kind": "method"
      },
      "paletteType": "diverging",
      "paletteIds": [
        "heatmap-complex-split-default",
        "heatmap-complex-split-alt"
      ],
      "family": "heatmap",
      "familyTitle": "表达矩阵热图",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ],
      "rPackages": [
        "ComplexHeatmap",
        "circlize",
        "svglite"
      ]
    },
    {
      "id": "forest-random-effects",
      "title": "随机效应森林图：合并效应与预测区间",
      "en": "Random-effects meta-analysis forest plot",
      "category": "临床",
      "aliases": [
        "metafor",
        "REML",
        "Knapp-Hartung",
        "Meta 分析",
        "置信区间",
        "预测区间",
        "forest plot",
        "svglite",
        "专用绘图包"
      ],
      "summary": "区分各研究的置信区间、合并平均效应和新研究真实效应的预测区间。",
      "recipe": "用 metafor::rma() 拟合模拟 log(HR) 与标准误，指定 REML 和 Knapp–Hartung；用 metafor::forest() 绘制各研究效应、合并菱形和预测区间。",
      "design": "HR 在对数坐标上绘制，轴标签还原为 HR，无效线为 1；合并菱形和预测区间线分开标注。",
      "caution": "预测区间不是合并均值的置信区间。研究数少时异质性估计和预测区间不稳定；本例为模拟数据。",
      "source": {
        "journal": "metafor 官方文档",
        "panel": "forest.rma()",
        "title": "Forest plots for rma objects",
        "url": "https://wviechtb.github.io/metafor/reference/forest.rma.html",
        "kind": "method"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "forest-random-effects-default",
        "forest-random-effects-alt"
      ],
      "family": "forest",
      "familyPrimary": false,
      "domains": [
        "临床与生存",
        "通用统计与表达"
      ],
      "rPackages": [
        "metafor",
        "svglite"
      ]
    },
    {
      "id": "volcano-repel",
      "title": "重点基因标注火山图",
      "en": "Volcano with repelled gene labels",
      "category": "差异",
      "aliases": [
        "ggrepel",
        "repel",
        "排斥标签",
        "基因标注",
        "火山土",
        "差异表达",
        "DEG",
        "RNA-seq",
        "fold change",
        "log2FC",
        "FDR",
        "ggplot2",
        "svglite",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "在同一组火山图上读出两侧证据最强的基因，不必从点云中反查。",
      "recipe": "在原有 1,600 个模拟基因中先做全体 BH 校正；通过双阈值后，上调和下调各按校正 P 值取最小的三个，以 ggrepel 标注。",
      "design": "标签分别向左、向右引出，保持阈值与色标不变；减淡背景，不改变任何基因坐标。",
      "caution": "标注是预先声明的排名规则，不表示基因具有最高生物学重要性。真实项目可改为预设关注名单。",
      "source": {
        "journal": "Nature Communications",
        "year": 2021,
        "panel": "Fig. 2a",
        "title": "Programmable human histone phosphorylation",
        "url": "https://www.nature.com/articles/s41467-021-21188-2.pdf#page=4"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "volcano-repel-default",
        "volcano-repel-alt"
      ],
      "family": "volcano",
      "familyTitle": "差异信号：火山图",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ],
      "rPackages": [
        "ggplot2",
        "ggrepel",
        "svglite"
      ],
      "redrawOf": "volcano"
    },
    {
      "id": "ridgeline-quantiles",
      "title": "带四分位标记的山脊密度图",
      "en": "Ridgelines with quartile markers",
      "category": "分布",
      "aliases": [
        "ggridges",
        "IQR",
        "median",
        "四分位",
        "山脊线",
        "ridgeline",
        "ridge plot",
        "joyplot",
        "山峦",
        "分组密度",
        "ggplot2",
        "svglite",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "比较不同阶段的分布形状，同时用短横线读出每组中间一半观测值的范围。",
      "recipe": "沿用原有 4 × 350 个观测和相同核密度（带宽 0.34、网格与高度缩放相同），用 ggridges 绘制，再添加原始观测的中位数和四分位距。",
      "design": "在每条山脊基线放一条 Q1–Q3 线与中位点，既保留峰形，也能对齐各阶段的位置。",
      "caution": "四分位距描述样本分布，不是中位数的置信区间。山脊高度使用共享缩放，不表示样本量。",
      "source": {
        "journal": "Nature Communications",
        "year": 2023,
        "panel": "Fig. 4",
        "title": "Independent rediploidization masks shared whole genome duplication",
        "url": "https://www.nature.com/articles/s41467-023-38714-z.pdf#page=7"
      },
      "paletteType": "categorical",
      "family": "density",
      "paletteIds": [
        "ridgeline-quantiles-default",
        "ridgeline-quantiles-alt"
      ],
      "familyTitle": "核密度分布",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ],
      "rPackages": [
        "ggplot2",
        "ggridges",
        "svglite"
      ],
      "redrawOf": "ridgeline"
    },
    {
      "id": "expression-exact-swarm",
      "title": "保留原始数值的表达蜂群图",
      "en": "Exact-value expression beeswarm",
      "category": "分布",
      "aliases": [
        "ggbeeswarm",
        "未分箱",
        "beeswarm scatter",
        "精确纵坐标",
        "beeswarm",
        "蜂群",
        "expression",
        "防重叠",
        "原始点",
        "ggplot2",
        "svglite",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "看清每个样本的原始表达值，尤其适合比较窄峰和离群点。",
      "recipe": "沿用原图的三组 44、51、49 个模拟观测。用 ggbeeswarm 横向避让，不像旧版点堆图按 0.20 分箱；数值轴保持原值。",
      "design": "在组名下方标样本数，空心轮廓把密集的点分开；深色短横线是组中位数。",
      "caution": "蜂群横向宽度不是取样密度估计。此例为独立分组，没有受试者配对或显著性检验。",
      "paletteType": "categorical",
      "family": "boxplot",
      "source": {
        "journal": "Communications Biology",
        "year": 2021,
        "panel": "Fig. 5a",
        "title": "Elevating CDCA3 levels in non-small cell lung cancer enhances sensitivity to platinum-based chemotherapy",
        "url": "https://www.nature.com/articles/s42003-021-02136-8#Fig5"
      },
      "paletteIds": [
        "expression-exact-swarm-default",
        "expression-exact-swarm-alt"
      ],
      "domains": [
        "通用统计与表达",
        "遗传与基因表达"
      ],
      "familyPrimary": false,
      "rPackages": [
        "ggplot2",
        "ggbeeswarm",
        "svglite"
      ],
      "familyTitle": "分组分布与统计摘要",
      "redrawOf": "expression-beeswarm"
    },
    {
      "id": "isoform-alluvial-ggalluvial",
      "title": "转录本组成：固定顺序流带",
      "en": "Isoform shares with labelled alluvia",
      "category": "单细胞",
      "aliases": [
        "alluvial",
        "Sankey",
        "isoform",
        "转录本流图",
        "组成流图",
        "剪接",
        "百分比分层",
        "异构体组成",
        "流带对照",
        "ggalluvial",
        "ggplot2",
        "scales",
        "systemfonts",
        "svglite",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "三种条件沿用同一组模拟计数，固定异构体的颜色和上下顺序，直接在条内读出各自占比。",
      "recipe": "ggalluvial::geom_alluvium() 计算同一异构体的带状位置，geom_stratum() 叠上实色分层；每列先按自己的计数总和归一化。",
      "design": "以深色块标出观测位置，柔和色带只连接相同异构体，条件下方注明分母。",
      "caution": "连线不表示同一分子转化或迁移。结果是描述性比例，不能从这些总数推断个体间变异；显示的百分比经四舍五入。",
      "paletteType": "categorical",
      "family": "isoform-alluvial",
      "source": {
        "journal": "ggalluvial 官方文档",
        "year": "",
        "panel": "geom_alluvium()",
        "title": "Alluvia across strata",
        "url": "https://corybrunson.github.io/ggalluvial/reference/geom_alluvium.html",
        "kind": "method"
      },
      "paletteIds": [
        "isoform-alluvial-ggalluvial-default",
        "isoform-alluvial-ggalluvial-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ],
      "familyPrimary": false,
      "rPackages": [
        "ggalluvial",
        "ggplot2",
        "scales",
        "systemfonts",
        "svglite"
      ],
      "redrawOf": "isoform-alluvial",
      "compareDataset": "simulated-isoform-alluvial-counts-v1"
    },
    {
      "id": "transcript-ggtranscript",
      "title": "转录本结构：全长与外显子放大",
      "en": "Transcript models with an exon detail",
      "summary": "同一组模拟转录本，上图看全长，下图放大 3.05–3.75 kb，分清 A 与 C 的外显子左边界，以及 B 的外显子跳跃。",
      "recipe": "ggtranscript::geom_intron() 为有方向的内含子绘线，geom_range() 用不同高度叠加外显子和 CDS；coord_cartesian() 在不重写坐标的情况下截取细节。",
      "design": "全长图以低饱和底色框定下图窗口；两图内部都保留线性的真实间距。编码区用饱和色，其他外显子用浅色和细框。",
      "caution": "上下两图倍率不同，不要比较跨图的物理长度。这里的坐标是模拟位点相对坐标，链为正向，不是真实基因注释。",
      "source": {
        "journal": "Bioinformatics",
        "year": 2022,
        "panel": "Fig. 1 / method",
        "title": "ggtranscript: an R package for the visualization and interpretation of transcript isoforms using ggplot2",
        "url": "https://doi.org/10.1093/bioinformatics/btac409",
        "kind": "method"
      },
      "category": "基因组",
      "domains": [
        "测序与基因组",
        "遗传与基因表达"
      ],
      "aliases": [
        "isoform",
        "transcript structure",
        "exon",
        "GTF",
        "ggtranscript",
        "转录本",
        "异构体",
        "外显子",
        "基因结构",
        "转录本外显子局部放大",
        "局部放大图",
        "内含子",
        "geom_range",
        "geom_intron",
        "ggplot2",
        "systemfonts",
        "svglite",
        "重绘对照",
        "专用绘图包"
      ],
      "paletteType": "categorical",
      "paletteIds": [
        "transcript-ggtranscript-default",
        "transcript-ggtranscript-alt"
      ],
      "family": "transcript-genomic",
      "familyTitle": "转录本结构与位点标注",
      "compareDataset": "simulated-transcript-models-v1",
      "familyPrimary": false,
      "rPackages": [
        "ggtranscript",
        "ggplot2",
        "systemfonts",
        "svglite"
      ],
      "redrawOf": "transcript-genomic"
    },
    {
      "id": "paired-effect-patchwork",
      "title": "配对前后与均差置信区间",
      "en": "Paired observations and mean difference",
      "category": "差异",
      "aliases": [
        "paired t-test",
        "配对检验",
        "差值CI",
        "patchwork",
        "paired CI",
        "ggplot2",
        "svglite",
        "systemfonts",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "同时看同一个体的配对变化，以及平均差有多大、估计有多准。",
      "recipe": "沿用旧版 18 对模拟观测。按样本 ID 合并，使用双侧配对 t 检验与成对均差 95% CI；用 patchwork 把原始配对和差值合成一图。",
      "design": "左边是浅线连接的原始数据；右边的半透明点是个体差值，菱形和线表示均差及其 95% CI，虚线是零效应。",
      "caution": "t 区间针对平均差、不是单个样本的变化范围；检查配对差分布和独立性，不要对技术重复当独立生物样本。",
      "source": {
        "journal": "Physiological Reports",
        "year": 2020,
        "panel": "Fig. 2a–d",
        "title": "A pilot study assessing reliability and age-related differences in coherence during walking",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7048377/pdf/#page=8",
        "kind": "analogous"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "paired-effect-patchwork-default",
        "paired-effect-patchwork-alt"
      ],
      "family": "paired-before-after",
      "familyPrimary": false,
      "rPackages": [
        "patchwork",
        "ggplot2",
        "svglite",
        "systemfonts"
      ],
      "domains": [
        "遗传与基因表达",
        "通用统计与表达"
      ],
      "redrawOf": "paired-before-after"
    },
    {
      "id": "upset-complex",
      "title": "UpSet 交集图：独立矩阵与集合总量",
      "en": "UpSet with distinct intersections and set sizes",
      "category": "集合",
      "aliases": [
        "ComplexUpset",
        "UpSet",
        "交集",
        "集合",
        "精确交集",
        "ggplot2",
        "patchwork",
        "svglite",
        "systemfonts",
        "重绘对照",
        "专用绘图包"
      ],
      "summary": "把每组集合总量、各精确交集与成员关系放在共享对齐的三块画布里。",
      "recipe": "沿用旧图同一组模拟集合成员表；用 ComplexUpset::upset(mode='distinct') 计算排他交集，并显示每个集合的总量。",
      "design": "上方柱图计交集，左侧横条计集合总量，底部矩阵用相连实点标出参与集合；矩阵不借用负数计数轴。",
      "caution": "每列只统计恰好属于这些标记集合的元素；与包含额外集合的 inclusive intersection 不同。示例显示全部 10 个非空交集。",
      "source": {
        "journal": "ComplexUpset 作者文档",
        "panel": "UpSet examples",
        "title": "ComplexUpset examples",
        "url": "https://krassowski.github.io/complex-upset/articles/Examples_R.html",
        "kind": "method"
      },
      "paletteType": "categorical",
      "paletteIds": [
        "upset-complex-default",
        "upset-complex-alt"
      ],
      "family": "upset",
      "familyPrimary": false,
      "rPackages": [
        "ComplexUpset",
        "ggplot2",
        "patchwork",
        "svglite",
        "systemfonts"
      ],
      "domains": [
        "通用统计与表达",
        "测序与基因组"
      ],
      "redrawOf": "upset"
    },
    {
      "id": "histogram-outline",
      "title": "细黑边直方图",
      "en": "Black-outline histogram",
      "category": "分布",
      "aliases": [
        "读长",
        "read length",
        "分箱",
        "binwidth",
        "frequency",
        "黑边",
        "描边",
        "黑线边框",
        "black outline",
        "重绘对照"
      ],
      "summary": "快速检查读长或覆盖度的主体范围、偏斜和长尾。",
      "recipe": "将连续量按等宽区间分箱，每根柱子表示该区间的记录数。 在 geom_histogram() 中用 colour 设定边线，fill 设定填充；不改变分箱。",
      "design": "保留 160 nt 箱宽、中位数标线与计数。相邻箱仍然相接；细黑线只标出箱边界。",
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
      ],
      "family": "histogram",
      "familyTitle": "分箱频数分布",
      "familyPrimary": false,
      "domains": [
        "通用统计与表达"
      ],
      "redrawOf": "histogram",
      "rPackages": [
        "ggplot2",
        "svglite",
        "systemfonts"
      ]
    },
    {
      "id": "composition-bar-outline",
      "title": "细黑边横向比例条形图",
      "en": "Black-outline horizontal share bars",
      "category": "组成",
      "aliases": [
        "horizontal bar",
        "占比条形",
        "百分比",
        "组成比较",
        "bar chart",
        "构成",
        "黑边",
        "描边",
        "黑线边框",
        "black outline",
        "重绘对照"
      ],
      "summary": "用共享基线和长度比较同一总体的各类占比。",
      "recipe": "与饼图和环形图使用同一组计数，计算各类占比后按大小排序。 在 geom_col() 中分别设置 colour 和 fill。",
      "design": "保留共享零基线和百分比。给每根横条加细黑边，浅色填充也能看清轮廓。",
      "caution": "必须交代分母。不能拿分母不同的百分比当绝对数量比较。",
      "paletteType": "categorical",
      "family": "pie-composition",
      "source": {
        "journal": "Nature Communications",
        "year": 2016,
        "panel": "Fig. 3c",
        "title": "DNA hydroxymethylation controls cardiomyocyte gene expression in development and hypertrophy",
        "url": "https://www.nature.com/articles/ncomms12418#Fig3"
      },
      "paletteIds": [
        "composition-bar-default",
        "composition-bar-alt"
      ],
      "familyTitle": "单组构成的三种画法",
      "familyPrimary": false,
      "compareDataset": "single-sample-composition-demo",
      "domains": [
        "通用统计与表达"
      ],
      "redrawOf": "composition-bar",
      "rPackages": [
        "ggplot2",
        "svglite",
        "systemfonts",
        "scales"
      ]
    },
    {
      "id": "stacked-composition-outline",
      "title": "细黑边细胞组成堆积图",
      "en": "Black-outline stacked cell composition",
      "category": "单细胞",
      "aliases": [
        "stacked bar",
        "cell composition",
        "细胞比例",
        "100%堆积",
        "nuclei",
        "组成",
        "黑边",
        "描边",
        "黑线边框",
        "black outline",
        "重绘对照"
      ],
      "summary": "展示每个样本中各类细胞所占比例。",
      "recipe": "每个柱为一个样本，按该样本总纳入细胞数归一至 100%，保留组别和分母说明。 在 geom_col() 中分别设置 colour 和 fill。",
      "design": "保留分组、样本分母与百分比。用更细的黑线分隔堆积色块，避免压住较薄的色块。",
      "caution": "细胞不是独立生物学重复；组成数据变化也可能来自捕获和质控偏差。",
      "paletteType": "categorical",
      "family": "stacked-composition",
      "source": {
        "journal": "Scientific Reports",
        "year": 2024,
        "panel": "Fig. 1f",
        "title": "Single-cell transcriptomics in MI identify Slc25a4 as a new modulator of mitochondrial malfunction and apoptosis-associated cardiomyocyte subcluster",
        "url": "https://www.nature.com/articles/s41598-024-59975-8#Fig1"
      },
      "paletteIds": [
        "stacked-composition-default",
        "stacked-composition-alt"
      ],
      "domains": [
        "单细胞与空间组学"
      ],
      "familyPrimary": false,
      "redrawOf": "stacked-composition",
      "rPackages": [
        "ggplot2",
        "svglite",
        "systemfonts",
        "scales"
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
    },
    {
      "id": "ma-default",
      "name": "MA 图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#A5B0BD",
        "#BB4260"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ma-alt",
      "name": "MA 图 · 备选",
      "type": "categorical",
      "colors": [
        "#BAC1CB",
        "#187D77"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "umap-default",
      "name": "UMAP 分群图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "umap-alt",
      "name": "UMAP 分群图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ecdf-default",
      "name": "经验累积分布图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ecdf-alt",
      "name": "经验累积分布图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ridgeline-default",
      "name": "山脊密度图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#168579",
        "#E9A23B",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ridgeline-alt",
      "name": "山脊密度图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#2F86B3",
        "#49A89A",
        "#CE7530"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "raincloud-default",
      "name": "雨云图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "raincloud-alt",
      "name": "雨云图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "hexbin-default",
      "name": "六边形分箱 · 默认配色",
      "type": "sequential",
      "colors": [
        "#3F357E",
        "#2E7192",
        "#159E88",
        "#86CF62",
        "#F4CF35"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "hexbin-alt",
      "name": "六边形分箱 · 备选",
      "type": "sequential",
      "colors": [
        "#13384C",
        "#146D8B",
        "#238FAD",
        "#7AC7CF",
        "#F6C652"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "correlation-default",
      "name": "相关矩阵 · 默认配色",
      "type": "diverging",
      "colors": [
        "#325AA1",
        "#FAFAF8",
        "#CE4739"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "correlation-alt",
      "name": "相关矩阵 · 备选",
      "type": "diverging",
      "colors": [
        "#18786E",
        "#FAFBF7",
        "#98376A"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "dendrogram-default",
      "name": "层次聚类树 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "dendrogram-alt",
      "name": "层次聚类树 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "kmer-logo-default",
      "name": "序列 Logo · 默认配色",
      "type": "categorical",
      "colors": [
        "#168579",
        "#4167B1",
        "#DD8C31",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "kmer-logo-alt",
      "name": "序列 Logo · 备选",
      "type": "categorical",
      "colors": [
        "#49A89A",
        "#2F86B3",
        "#CE7530",
        "#8B419A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "upset-default",
      "name": "UpSet 交集图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#213C6C"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "upset-alt",
      "name": "UpSet 交集图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#195852"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "survival-default",
      "name": "Kaplan–Meier 曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "survival-alt",
      "name": "Kaplan–Meier 曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "forest-default",
      "name": "森林图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "forest-alt",
      "name": "森林图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "volcano-facet-default",
      "name": "分面火山图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#BAC2CD",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "volcano-facet-alt",
      "name": "分面火山图 · 备选",
      "type": "categorical",
      "colors": [
        "#167E79",
        "#BDC5CE",
        "#A2386F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "heatmap-block-default",
      "name": "带分组条的热图 · 默认配色",
      "type": "diverging",
      "colors": [
        "#325AA1",
        "#FAFAF8",
        "#CE4739"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "heatmap-block-alt",
      "name": "带分组条的热图 · 备选",
      "type": "diverging",
      "colors": [
        "#18786E",
        "#FAFBF7",
        "#98376A"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "histogram-step-default",
      "name": "阶梯直方图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "histogram-step-alt",
      "name": "阶梯直方图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "density-facet-default",
      "name": "分面核密度图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "density-facet-alt",
      "name": "分面核密度图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "density-contours-default",
      "name": "等高线密度散点图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#9188B5",
        "#5D64A1",
        "#2D577E",
        "#123650"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "density-contours-alt",
      "name": "等高线密度散点图 · 备选",
      "type": "sequential",
      "colors": [
        "#B99070",
        "#A05A46",
        "#893737",
        "#642940"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "precision-recall-default",
      "name": "PR 曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "precision-recall-alt",
      "name": "PR 曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "roc-default",
      "name": "ROC 曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "roc-alt",
      "name": "ROC 曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "calibration-default",
      "name": "校准曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#718094"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "calibration-alt",
      "name": "校准曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#718094"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "threshold-sweep-default",
      "name": "阈值扫描 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "threshold-sweep-alt",
      "name": "阈值扫描 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "benchmark-paired-default",
      "name": "配对模型基准 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "benchmark-paired-alt",
      "name": "配对模型基准 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "confusion-matrix-default",
      "name": "混淆矩阵 · 默认配色",
      "type": "sequential",
      "colors": [
        "#F3F6FA",
        "#90B4D4",
        "#255587"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "confusion-matrix-alt",
      "name": "混淆矩阵 · 备选",
      "type": "sequential",
      "colors": [
        "#ECF6F2",
        "#79B6AD",
        "#236F69"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "speed-accuracy-default",
      "name": "速度与性能权衡 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "speed-accuracy-alt",
      "name": "速度与性能权衡 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ci-ribbon-default",
      "name": "置信带折线图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#677E8F",
        "#513584"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ci-ribbon-alt",
      "name": "置信带折线图 · 备选",
      "type": "categorical",
      "colors": [
        "#2A7B74",
        "#94476F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "smooth-ci-default",
      "name": "平滑趋势与置信带 · 默认配色",
      "type": "categorical",
      "colors": [
        "#513584"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "smooth-ci-alt",
      "name": "平滑趋势与置信带 · 备选",
      "type": "categorical",
      "colors": [
        "#23776E"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pcc-scatter-default",
      "name": "PCC 方形散点 · 默认配色",
      "type": "categorical",
      "colors": [
        "#3B6A9F",
        "#8A96A4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pcc-scatter-alt",
      "name": "PCC 方形散点 · 备选",
      "type": "categorical",
      "colors": [
        "#327E72",
        "#9BA6AD"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pcc-hexbin-default",
      "name": "PCC 方形密度散点 · 默认配色",
      "type": "sequential",
      "colors": [
        "#DBE7F1",
        "#80A7C8",
        "#356599",
        "#203D6E"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "pcc-hexbin-alt",
      "name": "PCC 方形密度散点 · 备选",
      "type": "sequential",
      "colors": [
        "#DCEDE8",
        "#93C5B4",
        "#368778",
        "#215655"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "bland-altman-default",
      "name": "Bland–Altman 一致性图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#354B73",
        "#A1AEBE"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "bland-altman-alt",
      "name": "Bland–Altman 一致性图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#195852",
        "#98A8A1"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "manhattan-default",
      "name": "曼哈顿图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4368A6",
        "#8AADC5",
        "#C04C64"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "manhattan-alt",
      "name": "曼哈顿图 · 备选",
      "type": "categorical",
      "colors": [
        "#287B71",
        "#91B8AA",
        "#8A478D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "qq-plot-default",
      "name": "GWAS Q–Q 图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4368A6",
        "#DFE8F2",
        "#90A0B4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "qq-plot-alt",
      "name": "GWAS Q–Q 图 · 备选",
      "type": "categorical",
      "colors": [
        "#287B71",
        "#DFEFE9",
        "#899E97"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "coverage-track-default",
      "name": "测序覆盖度轨道 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D05A49",
        "#3E4D63"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "coverage-track-alt",
      "name": "测序覆盖度轨道 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6",
        "#3E4D63"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "sashimi-default",
      "name": "Sashimi 剪接图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D05A49",
        "#3E4D63"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "sashimi-alt",
      "name": "Sashimi 剪接图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6",
        "#3E4D63"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "gsea-default",
      "name": "GSEA 运行富集曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#286F75",
        "#AECFD2",
        "#47576D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "gsea-alt",
      "name": "GSEA 运行富集曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#76519A",
        "#D4CAE4",
        "#47576D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "current-trace-default",
      "name": "纳米孔电流轨迹 · 默认配色",
      "type": "categorical",
      "colors": [
        "#3B638F",
        "#B04C65",
        "#E9F0F7"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "current-trace-alt",
      "name": "纳米孔电流轨迹 · 备选",
      "type": "categorical",
      "colors": [
        "#247770",
        "#934975",
        "#E8F4F1"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "stoichiometry-default",
      "name": "修饰比例定量对照 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4269AF",
        "#64788D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "stoichiometry-alt",
      "name": "修饰比例定量对照 · 备选",
      "type": "categorical",
      "colors": [
        "#217F75",
        "#71827D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "atactss-default",
      "name": "ATAC TSS 富集 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D05A49"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "atactss-alt",
      "name": "ATAC TSS 富集 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "feature-umap-default",
      "name": "单基因 Feature UMAP · 默认配色",
      "type": "sequential",
      "colors": [
        "#E8ECF1",
        "#9BBBDD",
        "#3179B9",
        "#193C72"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "feature-umap-alt",
      "name": "单基因 Feature UMAP · 备选",
      "type": "sequential",
      "colors": [
        "#F0EDF3",
        "#C2AED7",
        "#8154AA",
        "#402466"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "stacked-composition-default",
      "name": "细胞组成堆积图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95A45",
        "#178378",
        "#B290C8"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "stacked-composition-alt",
      "name": "细胞组成堆积图 · 备选",
      "type": "categorical",
      "colors": [
        "#315B81",
        "#B55A84",
        "#D38B35",
        "#8DB5A1"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "rarefaction-default",
      "name": "稀释曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#178378"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "rarefaction-alt",
      "name": "稀释曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#6A4998",
        "#B56B28",
        "#2882A9"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ecology-ordination-default",
      "name": "PCoA 群落排序 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ecology-ordination-alt",
      "name": "PCoA 群落排序 · 备选",
      "type": "categorical",
      "colors": [
        "#6A4998",
        "#B56B28",
        "#2882A9"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "isoform-alluvial-default",
      "name": "转录本组成流图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95A45",
        "#178378"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "isoform-alluvial-alt",
      "name": "转录本组成流图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#3687AE"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "read-nx-default",
      "name": "读长累积 Nx 曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "read-nx-alt",
      "name": "读长累积 Nx 曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "venn-two-default",
      "name": "双集合 Venn 图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#517DB3",
        "#BE6D59"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "venn-two-alt",
      "name": "双集合 Venn 图 · 备选",
      "type": "categorical",
      "colors": [
        "#3C927F",
        "#98639E"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "venn-three-default",
      "name": "三集合 Venn 图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#517DB3",
        "#BE6D59",
        "#329384"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "venn-three-alt",
      "name": "三集合 Venn 图 · 备选",
      "type": "categorical",
      "colors": [
        "#7E61A6",
        "#C7894C",
        "#338AA1"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pie-composition-default",
      "name": "饼图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#88B6D6",
        "#E7AD72",
        "#80BBA9",
        "#C0A6D4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pie-composition-alt",
      "name": "饼图 · 备选",
      "type": "categorical",
      "colors": [
        "#8BB8AE",
        "#D7A2BB",
        "#E5C381",
        "#9DAED5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "donut-composition-default",
      "name": "环形图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#88B6D6",
        "#E7AD72",
        "#80BBA9",
        "#C0A6D4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "donut-composition-alt",
      "name": "环形图 · 备选",
      "type": "categorical",
      "colors": [
        "#8BB8AE",
        "#D7A2BB",
        "#E5C381",
        "#9DAED5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "composition-bar-default",
      "name": "横向比例条形图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#88B6D6",
        "#E7AD72",
        "#80BBA9",
        "#C0A6D4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "composition-bar-alt",
      "name": "横向比例条形图 · 备选",
      "type": "categorical",
      "colors": [
        "#8BB8AE",
        "#D7A2BB",
        "#E5C381",
        "#9DAED5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "lollipop-variants-default",
      "name": "蛋白变异棒棒糖图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "lollipop-variants-alt",
      "name": "蛋白变异棒棒糖图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cumulative-incidence-default",
      "name": "竞争风险累积发生曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cumulative-incidence-alt",
      "name": "竞争风险累积发生曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "waterfall-mutations-default",
      "name": "OncoPrint 变异矩阵 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95A45",
        "#168578"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "waterfall-mutations-alt",
      "name": "OncoPrint 变异矩阵 · 备选",
      "type": "categorical",
      "colors": [
        "#654A92",
        "#CD7733",
        "#2E88AA"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "paired-before-after-default",
      "name": "配对前后图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95A45"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "paired-before-after-alt",
      "name": "配对前后图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "abundance-rank-default",
      "name": "秩–丰度曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "abundance-rank-alt",
      "name": "秩–丰度曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "radial-phylogeny-default",
      "name": "径向聚类树 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "radial-phylogeny-alt",
      "name": "径向聚类树 · 备选",
      "type": "categorical",
      "colors": [
        "#6A4998",
        "#B56B28",
        "#2882A9"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "regional-gwas-default",
      "name": "区域关联图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#DDE7F1",
        "#6592B9",
        "#224B77",
        "#B2435C"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "regional-gwas-alt",
      "name": "区域关联图 · 备选",
      "type": "sequential",
      "colors": [
        "#DEEEE8",
        "#6EAA9A",
        "#205B52",
        "#914875"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "chromosome-ideogram-default",
      "name": "染色体示意图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#D6E0EB",
        "#8FA7C2",
        "#456386",
        "#BA475D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "chromosome-ideogram-alt",
      "name": "染色体示意图 · 备选",
      "type": "categorical",
      "colors": [
        "#D6E8DF",
        "#8BB3A5",
        "#3D7466",
        "#934A87"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "motif-pcc-facets-default",
      "name": "按基序分面的 PCC · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#92A3B5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "motif-pcc-facets-alt",
      "name": "按基序分面的 PCC · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#9D9AA8"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "splice-psi-default",
      "name": "外显子纳入率 PSI · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "splice-psi-alt",
      "name": "外显子纳入率 PSI · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "read-quality-length-default",
      "name": "读长–读段质量图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "read-quality-length-alt",
      "name": "读长–读段质量图 · 备选",
      "type": "sequential",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "cumulative-yield-default",
      "name": "累积测序产量 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cumulative-yield-alt",
      "name": "累积测序产量 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#C8793B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pore-occupancy-default",
      "name": "孔道状态堆积面积图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#377F86",
        "#AFC7D9",
        "#D6DBE4"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pore-occupancy-alt",
      "name": "孔道状态堆积面积图 · 备选",
      "type": "categorical",
      "colors": [
        "#7656A2",
        "#B5AED0",
        "#D9D9E0"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "perbase-quality-default",
      "name": "逐位置质量分位带 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#9CB6D5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "perbase-quality-alt",
      "name": "逐位置质量分位带 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8FBDB3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "gene-body-profile-default",
      "name": "标准化基因体覆盖图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "gene-body-profile-alt",
      "name": "标准化基因体覆盖图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "regional-ld-default",
      "name": "区域 LD 三角图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#F0F3F8",
        "#829BC8",
        "#344D84"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "regional-ld-alt",
      "name": "区域 LD 三角图 · 备选",
      "type": "sequential",
      "colors": [
        "#F1F6F4",
        "#85B5A8",
        "#23594F"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "bedmethyl-track-default",
      "name": "位点修饰比例轨道 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#687D98"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "bedmethyl-track-alt",
      "name": "位点修饰比例轨道 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#767088"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "titration-dose-default",
      "name": "已知混合比例定量图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#8C9BAD"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "titration-dose-alt",
      "name": "已知混合比例定量图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#A08CA1"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cell-dot-matrix-default",
      "name": "单细胞标记基因点矩阵 · 默认配色",
      "type": "sequential",
      "colors": [
        "#e9f0f8",
        "#a9cce7",
        "#4489c4",
        "#143e79"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "cell-dot-matrix-alt",
      "name": "单细胞标记基因点矩阵 · 备选",
      "type": "sequential",
      "colors": [
        "#f1eaf4",
        "#ceb4d9",
        "#9665ae",
        "#542b74"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "spatial-expression-default",
      "name": "空间表达点位图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#edf3f4",
        "#b7d9e8",
        "#5294be",
        "#173e70"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "spatial-expression-alt",
      "name": "空间表达点位图 · 备选",
      "type": "sequential",
      "colors": [
        "#f1ecf5",
        "#cfb8da",
        "#9c6cac",
        "#542d75"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "spatial-domains-default",
      "name": "空间分区图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "spatial-domains-alt",
      "name": "空间分区图 · 备选",
      "type": "categorical",
      "colors": [
        "#69509A",
        "#CA7B31",
        "#328FB3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pseudotime-trajectory-default",
      "name": "伪时间轨迹图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#e5f3ec",
        "#a2d5bc",
        "#397f83",
        "#163442"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "pseudotime-trajectory-alt",
      "name": "伪时间轨迹图 · 备选",
      "type": "sequential",
      "colors": [
        "#fff1c8",
        "#edb879",
        "#ac5c85",
        "#502c72"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "pseudotime-heatmap-default",
      "name": "伪时间表达热图 · 默认配色",
      "type": "diverging",
      "colors": [
        "#335AA0",
        "#F9FAF8",
        "#C6473D"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "pseudotime-heatmap-alt",
      "name": "伪时间表达热图 · 备选",
      "type": "diverging",
      "colors": [
        "#14786A",
        "#FAFBF7",
        "#A13F73"
      ],
      "url": "https://www.nature.com/articles/s41467-020-19160-7#Fig6",
      "usage": "中心代表 0 或有意义的基准；两端有对应的正负尺度。"
    },
    {
      "id": "velocity-field-default",
      "name": "细胞速度场示意 · 默认配色",
      "type": "categorical",
      "colors": [
        "#A8BDCF",
        "#4D8BB4",
        "#236686",
        "#183E65"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "velocity-field-alt",
      "name": "细胞速度场示意 · 备选",
      "type": "categorical",
      "colors": [
        "#C4AECF",
        "#9A70AB",
        "#633D85",
        "#3A2A69"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "barcode-knee-default",
      "name": "条形码 UMI 膝点图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "barcode-knee-alt",
      "name": "条形码 UMI 膝点图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "composition-ternary-default",
      "name": "三元组成图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "composition-ternary-alt",
      "name": "三元组成图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pca-biplot-default",
      "name": "带变量载荷的 PCA 双标图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pca-biplot-alt",
      "name": "带变量载荷的 PCA 双标图 · 备选",
      "type": "categorical",
      "colors": [
        "#69509A",
        "#CA7B31",
        "#328FB3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "taxa-treemap-default",
      "name": "分类群组成矩形树图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#376994",
        "#91547F",
        "#3C7866"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "taxa-treemap-alt",
      "name": "分类群组成矩形树图 · 备选",
      "type": "categorical",
      "colors": [
        "#58558D",
        "#AE5A46",
        "#27828B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "interaction-network-default",
      "name": "共现网络图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "interaction-network-alt",
      "name": "共现网络图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "expression-beeswarm-default",
      "name": "表达蜂群图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "expression-beeswarm-alt",
      "name": "表达蜂群图 · 备选",
      "type": "categorical",
      "colors": [
        "#69509A",
        "#CA7B31",
        "#328FB3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "response-waterfall-default",
      "name": "个体响应瀑布图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#9FAFBF",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "response-waterfall-alt",
      "name": "个体响应瀑布图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#A2ADAD",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "clinical-swimmer-default",
      "name": "随访泳道图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "clinical-swimmer-alt",
      "name": "随访泳道图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "response-spider-default",
      "name": "个体随访轨迹图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "response-spider-alt",
      "name": "个体随访轨迹图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ligand-dose-response-default",
      "name": "剂量–响应曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#9DB5CF"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ligand-dose-response-alt",
      "name": "剂量–响应曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#92BEB6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "plate-qc-default",
      "name": "微孔板质控热图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#E7EFF7",
        "#8EAAD0",
        "#304E84"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "plate-qc-alt",
      "name": "微孔板质控热图 · 备选",
      "type": "sequential",
      "colors": [
        "#E6F3ED",
        "#85B7A7",
        "#235D55"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "pr-by-coverage-default",
      "name": "按覆盖分层的 PR 曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pr-by-coverage-alt",
      "name": "按覆盖分层的 PR 曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "decision-curve-default",
      "name": "决策净获益曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#617389"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "decision-curve-alt",
      "name": "决策净获益曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6",
        "#718080"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "residual-diagnostic-default",
      "name": "残差–拟合值诊断图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "residual-diagnostic-alt",
      "name": "残差–拟合值诊断图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "split-diagram-default",
      "name": "分组训练–验证–测试图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#98B8D6",
        "#99C4AD",
        "#D4AC83"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "split-diagram-alt",
      "name": "分组训练–验证–测试图 · 备选",
      "type": "categorical",
      "colors": [
        "#A9A1CC",
        "#85B6BD",
        "#C6B484"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "feature-coefficients-default",
      "name": "特征系数与区间 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "feature-coefficients-alt",
      "name": "特征系数与区间 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "variant-circos-default",
      "name": "环形区段与连线图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579",
        "#946CAF"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "variant-circos-alt",
      "name": "环形区段与连线图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3",
        "#4A9E8A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "kmer-position-bubble-default",
      "name": "位置–k-mer 气泡图 · 默认配色",
      "type": "sequential",
      "colors": [
        "#DCE7F6",
        "#84A9CB",
        "#2A5184"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "kmer-position-bubble-alt",
      "name": "位置–k-mer 气泡图 · 备选",
      "type": "sequential",
      "colors": [
        "#E1F0EB",
        "#84BBAC",
        "#235E53"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "discoveries-cumulative-default",
      "name": "修饰位点发现累积曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "discoveries-cumulative-alt",
      "name": "修饰位点发现累积曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nelson-aalen-default",
      "name": "Nelson–Aalen 累积风险 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nelson-aalen-alt",
      "name": "Nelson–Aalen 累积风险 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "competing-stacked-cif-default",
      "name": "竞争风险堆叠累积发生率 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "competing-stacked-cif-alt",
      "name": "竞争风险堆叠累积发生率 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cumulative-coverage-default",
      "name": "覆盖均匀度累积份额图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "cumulative-coverage-alt",
      "name": "覆盖均匀度累积份额图 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "det-curve-default",
      "name": "检测误差权衡曲线（DET） · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "det-curve-alt",
      "name": "检测误差权衡曲线（DET） · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "runtime-memory-default",
      "name": "运行时间–峰值内存 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "runtime-memory-alt",
      "name": "运行时间–峰值内存 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ablation-effect-default",
      "name": "消融实验配对差值 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ablation-effect-alt",
      "name": "消融实验配对差值 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "threshold-metrics-default",
      "name": "阈值–性能与保留率 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "threshold-metrics-alt",
      "name": "阈值–性能与保留率 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "learning-epoch-default",
      "name": "训练–验证学习曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "learning-epoch-alt",
      "name": "训练–验证学习曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "depth-concordance-default",
      "name": "降采样一致性与可调用位点 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "depth-concordance-alt",
      "name": "降采样一致性与可调用位点 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "error-rate-ecdf-default",
      "name": "每条读段错误率 ECDF · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "error-rate-ecdf-alt",
      "name": "每条读段错误率 ECDF · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "batch-robustness-default",
      "name": "按留出批次比较性能 · 默认配色",
      "type": "categorical",
      "colors": [
        "#315D96",
        "#B24935",
        "#167D74",
        "#815595"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "batch-robustness-alt",
      "name": "按留出批次比较性能 · 备选",
      "type": "categorical",
      "colors": [
        "#684498",
        "#AA5F15",
        "#137C73",
        "#536D31"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "species-area-default",
      "name": "物种–面积关系图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "species-area-alt",
      "name": "物种–面积关系图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "growth-curves-default",
      "name": "重复生长曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#435FA8",
        "#B94962"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "growth-curves-alt",
      "name": "重复生长曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#238578",
        "#8A579E"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "frap-recovery-default",
      "name": "FRAP 荧光恢复曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#513584",
        "#7B8897"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "frap-recovery-alt",
      "name": "FRAP 荧光恢复曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#23776E",
        "#7F899C"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "qpcr-amplification-default",
      "name": "qPCR 扩增曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#168579",
        "#A05F71"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "qpcr-amplification-alt",
      "name": "qPCR 扩增曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#788786"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "fluorescence-aligned-default",
      "name": "事件对齐荧光轨迹 · 默认配色",
      "type": "categorical",
      "colors": [
        "#513584",
        "#A897C3",
        "#74849A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "fluorescence-aligned-alt",
      "name": "事件对齐荧光轨迹 · 备选",
      "type": "categorical",
      "colors": [
        "#23776E",
        "#99BDB3",
        "#7D8E9C"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "enzyme-kinetics-default",
      "name": "米氏酶动力学 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#9CB5D8",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "enzyme-kinetics-alt",
      "name": "米氏酶动力学 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#A3CABB",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "flow-quadrant-default",
      "name": "流式四象限门控 · 默认配色",
      "type": "categorical",
      "colors": [
        "#98A7B7",
        "#4167B1",
        "#168579",
        "#AA4C66"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "flow-quadrant-alt",
      "name": "流式四象限门控 · 备选",
      "type": "categorical",
      "colors": [
        "#9BA9AA",
        "#7254A7",
        "#C27F4B",
        "#247A86"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "flow-overlays-default",
      "name": "流式荧光分布叠图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "flow-overlays-alt",
      "name": "流式荧光分布叠图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "emsa-densitometry-default",
      "name": "凝胶泳道峰面积图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#513584",
        "#C9BDDE",
        "#6C7990"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "emsa-densitometry-alt",
      "name": "凝胶泳道峰面积图 · 备选",
      "type": "categorical",
      "colors": [
        "#23776E",
        "#B1D3C9",
        "#7D8A93"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "colony-count-default",
      "name": "菌落空间计数图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "colony-count-alt",
      "name": "菌落空间计数图 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "inhibition-zone-default",
      "name": "区域直径测量示意 · 默认配色",
      "type": "categorical",
      "colors": [
        "#A5BECE",
        "#425C77",
        "#98586D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "inhibition-zone-alt",
      "name": "区域直径测量示意 · 备选",
      "type": "categorical",
      "colors": [
        "#ACCEC0",
        "#2F6D61",
        "#855D90"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "microscopy-line-profile-default",
      "name": "显微双通道线剖面 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "microscopy-line-profile-alt",
      "name": "显微双通道线剖面 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "spike-raster-default",
      "name": "神经放电栅格图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#28446d",
        "#ba574a"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "spike-raster-alt",
      "name": "神经放电栅格图 · 备选",
      "type": "categorical",
      "colors": [
        "#2c675e",
        "#974a80"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "peri-stimulus-hist-default",
      "name": "刺激对齐放电直方图（PSTH） · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#ba574a"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "peri-stimulus-hist-alt",
      "name": "刺激对齐放电直方图（PSTH） · 备选",
      "type": "categorical",
      "colors": [
        "#2c675e",
        "#974a80"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segmentation-overlay-default",
      "name": "成像分割轮廓叠图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246969",
        "#9c4251",
        "#694c98",
        "#95701e"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segmentation-overlay-alt",
      "name": "成像分割轮廓叠图 · 备选",
      "type": "categorical",
      "colors": [
        "#315793",
        "#b35929",
        "#317546",
        "#984378"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pedigree-default",
      "name": "家系关系图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#3866a1",
        "#ffffff"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pedigree-alt",
      "name": "家系关系图 · 备选",
      "type": "categorical",
      "colors": [
        "#8e477d",
        "#ffffff"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segregation-ratio-default",
      "name": "孟德尔分离比对照图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4672A8",
        "#ABB9C7"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segregation-ratio-alt",
      "name": "孟德尔分离比对照图 · 备选",
      "type": "categorical",
      "colors": [
        "#1C7D72",
        "#C2B2CF"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segregation-distortion-default",
      "name": "标记传递比例偏离图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#426BAD",
        "#AD6259"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "segregation-distortion-alt",
      "name": "标记传递比例偏离图 · 备选",
      "type": "categorical",
      "colors": [
        "#267A6D",
        "#935075"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "site-species-accumulation-default",
      "name": "按样点的物种累积曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "site-species-accumulation-alt",
      "name": "按样点的物种累积曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "isotopic-niche-default",
      "name": "稳定同位素生态位图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "isotopic-niche-alt",
      "name": "稳定同位素生态位图 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "phylo-tip-trait-default",
      "name": "系统树与末端性状并排图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4671AB",
        "#C15D4D"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "phylo-tip-trait-alt",
      "name": "系统树与末端性状并排图 · 备选",
      "type": "categorical",
      "colors": [
        "#257A6C",
        "#97507B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "haplotype-network-default",
      "name": "单倍型差异网络 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4775B2",
        "#C16B52"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "haplotype-network-alt",
      "name": "单倍型差异网络 · 备选",
      "type": "categorical",
      "colors": [
        "#398879",
        "#A95F91"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pressure-volume-loop-default",
      "name": "心室压力–容积环 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "pressure-volume-loop-alt",
      "name": "心室压力–容积环 · 备选",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "circadian-actogram-default",
      "name": "双日昼夜活动图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#3e65a1",
        "#8090a2"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "circadian-actogram-alt",
      "name": "双日昼夜活动图 · 备选",
      "type": "categorical",
      "colors": [
        "#276e60",
        "#9c8398"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "caller-tp-fp-default",
      "name": "变异检测真阳性–假阳性 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "caller-tp-fp-alt",
      "name": "变异检测真阳性–假阳性 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "mapper-identity-recall-default",
      "name": "比对一致性与定位召回 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "mapper-identity-recall-alt",
      "name": "比对一致性与定位召回 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "alignment-identity-coverage-default",
      "name": "比对一致性–查询覆盖率 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#CF705E"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "alignment-identity-coverage-alt",
      "name": "比对一致性–查询覆盖率 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#9E5B9E"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "variant-errors-context-default",
      "name": "按基因组区域拆分变异误差 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "variant-errors-context-alt",
      "name": "按基因组区域拆分变异误差 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "benchmark-metric-tile-default",
      "name": "多指标工具对比矩阵 · 默认配色",
      "type": "sequential",
      "colors": [
        "#EDF2F8",
        "#8CA8C8",
        "#304E80"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "benchmark-metric-tile-alt",
      "name": "多指标工具对比矩阵 · 备选",
      "type": "sequential",
      "colors": [
        "#ECF4EF",
        "#8BBBAF",
        "#245C57"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "de-power-size-default",
      "name": "差异分析检出率与样本量 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "de-power-size-alt",
      "name": "差异分析检出率与样本量 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#CE7530",
        "#2F86B3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "tool-failures-stratum-default",
      "name": "按覆盖层拆分工具失败 · 默认配色",
      "type": "categorical",
      "colors": [
        "#8FB4CC",
        "#D49C7F",
        "#9D80BC",
        "#ECF0F5"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "tool-failures-stratum-alt",
      "name": "按覆盖层拆分工具失败 · 备选",
      "type": "categorical",
      "colors": [
        "#6BAF9D",
        "#CE97AD",
        "#BA9F72",
        "#EBF0F0"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "motif-ap-benchmark-default",
      "name": "按基序比较 AP 与阳性基线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#596C84"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "motif-ap-benchmark-alt",
      "name": "按基序比较 AP 与阳性基线 · 备选",
      "type": "categorical",
      "colors": [
        "#168579",
        "#8944A6",
        "#5A6F69"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-data-efficiency-default",
      "name": "神经网络样本效率 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-data-efficiency-alt",
      "name": "神经网络样本效率 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-seed-stability-default",
      "name": "随机种子波动与配对排名 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-seed-stability-alt",
      "name": "随机种子波动与配对排名 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-paired-bootstrap-default",
      "name": "同一测试集的配对自举差值 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-paired-bootstrap-alt",
      "name": "同一测试集的配对自举差值 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-cross-domain-matrix-default",
      "name": "跨域迁移性能矩阵 · 默认配色",
      "type": "sequential",
      "colors": [
        "#E9EFF7",
        "#7CABC8",
        "#234F7A"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "nn-cross-domain-matrix-alt",
      "name": "跨域迁移性能矩阵 · 备选",
      "type": "sequential",
      "colors": [
        "#F5EDD9",
        "#D59B4F",
        "#874F24"
      ],
      "url": "https://ggplot2.tidyverse.org/reference/scale_viridis.html",
      "usage": "适用于从低到高、没有特殊中点的密度与数值。色卡为参考锚点。"
    },
    {
      "id": "nn-noise-robustness-default",
      "name": "神经网络的输入扰动鲁棒性 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-noise-robustness-alt",
      "name": "神经网络的输入扰动鲁棒性 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-compute-frontier-default",
      "name": "算力–准确度与帕累托前沿 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-compute-frontier-alt",
      "name": "算力–准确度与帕累托前沿 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-architecture-factorial-default",
      "name": "神经网络模块交互对比 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-architecture-factorial-alt",
      "name": "神经网络模块交互对比 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-loss-scaling-default",
      "name": "神经网络规模扩展曲线 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D61A2",
        "#AB4939",
        "#16756E",
        "#83579F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "nn-loss-scaling-alt",
      "name": "神经网络规模扩展曲线 · 备选",
      "type": "categorical",
      "colors": [
        "#664A91",
        "#9A5B18",
        "#136A91",
        "#59703A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "transcript-genomic-default",
      "name": "转录本结构图：真实坐标 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D5D85",
        "#DDE7EE",
        "#933F28"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "transcript-genomic-alt",
      "name": "转录本结构图：真实坐标 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#E0DEEA",
        "#9E4F13"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "transcript-compressed-default",
      "name": "转录本结构图：压缩内含子 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D5D85",
        "#DDE7EE",
        "#933F28"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "transcript-compressed-alt",
      "name": "转录本结构图：压缩内含子 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#E0DEEA",
        "#9E4F13"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "transcript-modification-overlay-default",
      "name": "转录本结构图：叠加修饰位点 · 默认配色",
      "type": "categorical",
      "colors": [
        "#2D5D85",
        "#DDE7EE",
        "#933F28"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "transcript-modification-overlay-alt",
      "name": "转录本结构图：叠加修饰位点 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#E0DEEA",
        "#9E4F13"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "深色表 CDS，浅色细框表非 CDS 外显子；琥珀色仅用于额外位点。"
    },
    {
      "id": "network-tf-signed-default",
      "name": "有符号的转录因子调控网络 · 默认",
      "type": "categorical",
      "colors": [
        "#14796F",
        "#B65633",
        "#64778A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "三色分别表示正、负与未知符号，线端冗余编码。"
    },
    {
      "id": "network-tf-signed-alt",
      "name": "有符号的转录因子调控网络 · 备选",
      "type": "categorical",
      "colors": [
        "#5065A3",
        "#AA5724",
        "#667785"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "三色分别表示正、负与未知符号，线端冗余编码。"
    },
    {
      "id": "network-cell-communication-default",
      "name": "细胞间通信网络：同尺度双条件 · 默认",
      "type": "categorical",
      "colors": [
        "#307B99",
        "#AB6040",
        "#6D7B88"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "边采用发送侧色；另一色描接收者边框。"
    },
    {
      "id": "network-cell-communication-alt",
      "name": "细胞间通信网络：同尺度双条件 · 备选",
      "type": "categorical",
      "colors": [
        "#6E6099",
        "#3C7B68",
        "#6D7B88"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "边采用发送侧色；另一色描接收者边框。"
    },
    {
      "id": "network-complex-overlap-default",
      "name": "蛋白复合体共享亚基网络 · 默认",
      "type": "categorical",
      "colors": [
        "#497C99",
        "#7E573F",
        "#64778A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "第一色用于无向边，第二色用于复合体描边。"
    },
    {
      "id": "network-complex-overlap-alt",
      "name": "蛋白复合体共享亚基网络 · 备选",
      "type": "categorical",
      "colors": [
        "#7770A2",
        "#337A6C",
        "#64778A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "第一色用于无向边，第二色用于复合体描边。"
    },
    {
      "id": "network-coexpression-tom-default",
      "name": "基因共表达网络：拓扑重叠矩阵 · 默认",
      "type": "sequential",
      "colors": [
        "#31698E",
        "#AE6346",
        "#4E8C74"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "矩阵由浅灰渐变至首色；模块另用三种离散色。"
    },
    {
      "id": "network-coexpression-tom-alt",
      "name": "基因共表达网络：拓扑重叠矩阵 · 备选",
      "type": "sequential",
      "colors": [
        "#625394",
        "#AC782D",
        "#30808A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "矩阵由浅灰渐变至首色；模块另用三种离散色。"
    },
    {
      "id": "transcript-half-zoom-default",
      "name": "镜像半外显子与局部放大图 · 默认",
      "type": "categorical",
      "colors": [
        "#305D81",
        "#AE5845",
        "#75609A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "全局用同一轴；框选 500–700 bp，放大后 35 bp 的差异可见。"
    },
    {
      "id": "transcript-half-zoom-alt",
      "name": "镜像半外显子与局部放大图 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#287C73",
        "#AD5B28"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "全局用同一轴；框选 500–700 bp，放大后 35 bp 的差异可见。"
    },
    {
      "id": "isoform-domain-usage-default",
      "name": "异构体结构域与使用率联合图 · 默认",
      "type": "categorical",
      "colors": [
        "#305D81",
        "#AE5845",
        "#75609A"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用单一强调色突出结构域；使用率与长度分开标尺，两组直接标百分比。"
    },
    {
      "id": "isoform-domain-usage-alt",
      "name": "异构体结构域与使用率联合图 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#287C73",
        "#AD5B28"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用单一强调色突出结构域；使用率与长度分开标尺，两组直接标百分比。"
    },
    {
      "id": "cotranscriptional-shape-default",
      "name": "共转录 SHAPE 反应性三角热图 · 默认",
      "type": "sequential",
      "colors": [
        "#F2F3F2",
        "#6E9BB2",
        "#183B58"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "左侧长短行拼成三角图，右侧抽取 15、23、36 nt 的谱，用相同纵尺度。"
    },
    {
      "id": "cotranscriptional-shape-alt",
      "name": "共转录 SHAPE 反应性三角热图 · 备选",
      "type": "sequential",
      "colors": [
        "#F2F3F2",
        "#9C81AE",
        "#482959"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "左侧长短行拼成三角图，右侧抽取 15、23、36 nt 的谱，用相同纵尺度。"
    },
    {
      "id": "mutate-map-matrix-default",
      "name": "突变–探测响应矩阵 · 默认",
      "type": "diverging",
      "colors": [
        "#3D7290",
        "#F7F7F7",
        "#AF543F"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用以零为中心的色阶；边框用于外部参考配对，不与反应性颜色混用。"
    },
    {
      "id": "mutate-map-matrix-alt",
      "name": "突变–探测响应矩阵 · 备选",
      "type": "diverging",
      "colors": [
        "#4A897E",
        "#F7F7F7",
        "#815B95"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用以零为中心的色阶；边框用于外部参考配对，不与反应性颜色混用。"
    },
    {
      "id": "rna-evidence-arcs-default",
      "name": "RNA 配对预测与实验证据双弧图 · 默认",
      "type": "categorical",
      "colors": [
        "#305D81",
        "#AE5845"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "上弧宽度编码模型配对概率，下弧宽度编码独立实验支持；两者使用不同色及单独标注。"
    },
    {
      "id": "rna-evidence-arcs-alt",
      "name": "RNA 配对预测与实验证据双弧图 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#287C73"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "上弧宽度编码模型配对概率，下弧宽度编码独立实验支持；两者使用不同色及单独标注。"
    },
    {
      "id": "metatranscript-tested-sites-default",
      "name": "转录本分区修饰位点比例图 · 默认",
      "type": "categorical",
      "colors": [
        "#305D81",
        "#E5EAF0",
        "#D9E5EC"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用三个等宽色带和分界线标出不同区域；未测箱在连线中断开。"
    },
    {
      "id": "metatranscript-tested-sites-alt",
      "name": "转录本分区修饰位点比例图 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#E5EAF0",
        "#D9E5EC"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "用三个等宽色带和分界线标出不同区域；未测箱在连线中断开。"
    },
    {
      "id": "metajunction-tested-sites-default",
      "name": "剪接点两侧的修饰位点比例 · 默认",
      "type": "categorical",
      "colors": [
        "#305D81",
        "#AE5845"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "两面板使用相同的距离和百分比尺度；零可测位点的距离不连线。"
    },
    {
      "id": "metajunction-tested-sites-alt",
      "name": "剪接点两侧的修饰位点比例 · 备选",
      "type": "categorical",
      "colors": [
        "#62538B",
        "#287C73"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "两面板使用相同的距离和百分比尺度；零可测位点的距离不连线。"
    },
    {
      "id": "rank-probability-default",
      "name": "自助重采样名次概率图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246189",
        "#8E4F79",
        "#A2511F",
        "#547136"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "rank-probability-alt",
      "name": "自助重采样名次概率图 · 备选",
      "type": "categorical",
      "colors": [
        "#635193",
        "#B05532",
        "#1A746E",
        "#62646B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "rank-sensitivity-default",
      "name": "排名规则敏感性图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246189",
        "#8E4F79",
        "#A2511F",
        "#547136"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "rank-sensitivity-alt",
      "name": "排名规则敏感性图 · 备选",
      "type": "categorical",
      "colors": [
        "#635193",
        "#B05532",
        "#1A746E",
        "#62646B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "group-pooled-agreement-default",
      "name": "分组与合并预测一致性散点图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246189",
        "#8E4F79",
        "#A2511F",
        "#547136"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "group-pooled-agreement-alt",
      "name": "分组与合并预测一致性散点图 · 备选",
      "type": "categorical",
      "colors": [
        "#635193",
        "#B05532",
        "#1A746E",
        "#62646B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "input-window-ablation-default",
      "name": "输入窗口长度消融图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246189",
        "#8E4F79",
        "#A2511F",
        "#547136"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "input-window-ablation-alt",
      "name": "输入窗口长度消融图 · 备选",
      "type": "categorical",
      "colors": [
        "#635193",
        "#B05532",
        "#1A746E",
        "#62646B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "ablation-interaction-default",
      "name": "两组件消融交互图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#246189",
        "#8E4F79",
        "#A2511F",
        "#547136"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "ablation-interaction-alt",
      "name": "两组件消融交互图 · 备选",
      "type": "categorical",
      "colors": [
        "#635193",
        "#B05532",
        "#1A746E",
        "#62646B"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "在白底使用，方法或条件按一致顺序着色。"
    },
    {
      "id": "circular-node-interaction-default",
      "name": "圆周点线互作网络 · 默认配色",
      "type": "categorical",
      "colors": [
        "#316891",
        "#BD6044",
        "#5A846D"
      ],
      "url": "https://r.igraph.org/reference/layout_in_circle.html",
      "usage": "彩色区分三个功能组；跨组关系用灰色。"
    },
    {
      "id": "circular-node-interaction-alt",
      "name": "圆周点线互作网络 · 备选",
      "type": "categorical",
      "colors": [
        "#715895",
        "#16817C",
        "#B26728"
      ],
      "url": "https://r.igraph.org/reference/layout_in_circle.html",
      "usage": "彩色区分三个功能组；跨组关系用灰色。"
    },
    {
      "id": "weighted-interaction-chord-default",
      "name": "加权互作和弦图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#316891",
        "#BD6044",
        "#5A846D",
        "#9BA8B6"
      ],
      "url": "https://jokergoo.github.io/circlize_book/book/the-chorddiagram-function.html",
      "usage": "按发送组给色带着色；接收组的扇区用中性灰。"
    },
    {
      "id": "weighted-interaction-chord-alt",
      "name": "加权互作和弦图 · 备选",
      "type": "categorical",
      "colors": [
        "#715895",
        "#16817C",
        "#B26728",
        "#9BA8B6"
      ],
      "url": "https://jokergoo.github.io/circlize_book/book/the-chorddiagram-function.html",
      "usage": "按发送组给色带着色；接收组的扇区用中性灰。"
    },
    {
      "id": "heatmap-complex-split-default",
      "name": "表达热图：双向分块 · 蓝红",
      "type": "diverging",
      "colors": [
        "#245681",
        "#F7F7F4",
        "#A74232"
      ],
      "url": "https://jokergoo.github.io/ComplexHeatmap-reference/book/a-single-heatmap.html#colors",
      "usage": "主色阶显示行内 Z 分数，零值用浅色，批次标签另设两种灰色。"
    },
    {
      "id": "heatmap-complex-split-alt",
      "name": "表达热图：双向分块 · 紫绿",
      "type": "diverging",
      "colors": [
        "#166C66",
        "#FAF9F3",
        "#943C72"
      ],
      "url": "https://jokergoo.github.io/ComplexHeatmap-reference/book/a-single-heatmap.html#colors",
      "usage": "主色阶显示行内 Z 分数，零值用浅色，批次标签另设两种灰色。"
    },
    {
      "id": "forest-random-effects-default",
      "name": "随机效应森林图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#215D79",
        "#293543",
        "#536272"
      ],
      "url": "https://wviechtb.github.io/metafor/reference/forest.rma.html",
      "usage": "用形状区分研究点与合并菱形，用线型编码预测区间。"
    },
    {
      "id": "forest-random-effects-alt",
      "name": "随机效应森林图 · 备选配色",
      "type": "categorical",
      "colors": [
        "#785693",
        "#293543",
        "#536272"
      ],
      "url": "https://wviechtb.github.io/metafor/reference/forest.rma.html",
      "usage": "用形状区分研究点与合并菱形，用线型编码预测区间。"
    },
    {
      "id": "volcano-repel-default",
      "name": "重点基因标注火山图 · 默认配色",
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
      "id": "volcano-repel-alt",
      "name": "重点基因标注火山图 · 备选",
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
      "id": "ridgeline-quantiles-default",
      "name": "带四分位标记的山脊密度图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#168579",
        "#E9A23B",
        "#D95342"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "ridgeline-quantiles-alt",
      "name": "带四分位标记的山脊密度图 · 备选",
      "type": "categorical",
      "colors": [
        "#67489B",
        "#2F86B3",
        "#49A89A",
        "#CE7530"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "expression-exact-swarm-default",
      "name": "保留原始数值的表达蜂群图 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95342",
        "#168579"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "expression-exact-swarm-alt",
      "name": "保留原始数值的表达蜂群图 · 备选",
      "type": "categorical",
      "colors": [
        "#69509A",
        "#CA7B31",
        "#328FB3"
      ],
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color",
      "usage": "分组或方法对比。多组时辅以点形或线型。"
    },
    {
      "id": "isoform-alluvial-ggalluvial-default",
      "name": "转录本组成：固定顺序流带 · 蓝赭绿",
      "type": "categorical",
      "colors": [
        "#315B76",
        "#A74B33",
        "#386B61"
      ],
      "url": "https://corybrunson.github.io/ggalluvial/reference/geom_alluvium.html",
      "usage": "以深色块标出观测位置，柔和色带只连接相同异构体，条件下方注明分母。"
    },
    {
      "id": "isoform-alluvial-ggalluvial-alt",
      "name": "转录本组成：固定顺序流带 · 紫棕蓝",
      "type": "categorical",
      "colors": [
        "#584981",
        "#8F5527",
        "#286784"
      ],
      "url": "https://corybrunson.github.io/ggalluvial/reference/geom_alluvium.html",
      "usage": "以深色块标出观测位置，柔和色带只连接相同异构体，条件下方注明分母。"
    },
    {
      "id": "transcript-ggtranscript-default",
      "name": "转录本结构：全长与外显子放大 · 青蓝与沙色",
      "type": "categorical",
      "colors": [
        "#24677A",
        "#CBD7DF",
        "#F6EACE"
      ],
      "url": "https://dzhang32.github.io/ggtranscript/reference/geom_range.html",
      "usage": "全长图以低饱和底色框定下图窗口；两图内部都保留线性的真实间距。编码区用饱和色，其他外显子用浅色和细框。"
    },
    {
      "id": "transcript-ggtranscript-alt",
      "name": "转录本结构：全长与外显子放大 · 紫灰与浅绿",
      "type": "categorical",
      "colors": [
        "#69518B",
        "#DCCFE0",
        "#E7EFE5"
      ],
      "url": "https://dzhang32.github.io/ggtranscript/reference/geom_range.html",
      "usage": "全长图以低饱和底色框定下图窗口；两图内部都保留线性的真实间距。编码区用饱和色，其他外显子用浅色和细框。"
    },
    {
      "id": "paired-effect-patchwork-default",
      "name": "配对差值 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#D95A45"
      ],
      "url": "https://patchwork.data-imaginist.com/",
      "usage": "与旧版同一前后配色，差值复用 After 色。"
    },
    {
      "id": "paired-effect-patchwork-alt",
      "name": "配对差值 · 备选配色",
      "type": "categorical",
      "colors": [
        "#18786E",
        "#A23C70"
      ],
      "url": "https://patchwork.data-imaginist.com/",
      "usage": "与旧版同一前后配色，差值复用 After 色。"
    },
    {
      "id": "upset-complex-default",
      "name": "UpSet 专用重绘 · 默认配色",
      "type": "categorical",
      "colors": [
        "#4167B1",
        "#213C6C"
      ],
      "url": "https://krassowski.github.io/complex-upset/articles/Examples_R.html",
      "usage": "沿用原版蓝色，用独立宽条区分集合总量。"
    },
    {
      "id": "upset-complex-alt",
      "name": "UpSet 专用重绘 · 备选配色",
      "type": "categorical",
      "colors": [
        "#168579",
        "#195852"
      ],
      "url": "https://krassowski.github.io/complex-upset/articles/Examples_R.html",
      "usage": "沿用原版青色，用独立宽条区分集合总量。"
    }
  ],
  "domainGroups": [
    [
      "分子与组学",
      [
        "测序与基因组",
        "单细胞与空间组学",
        "遗传与基因表达",
        "互作与基因调控"
      ]
    ],
    [
      "细胞与实验",
      [
        "成像与定量",
        "分子与生化实验",
        "微生物与培养",
        "流式细胞术"
      ]
    ],
    [
      "个体、群体与临床",
      [
        "神经科学",
        "行为与生理",
        "生态与演化",
        "临床与生存"
      ]
    ],
    [
      "通用分析",
      [
        "算法与基准",
        "生信工具比较",
        "神经网络比较",
        "通用统计与表达"
      ]
    ]
  ]
};
