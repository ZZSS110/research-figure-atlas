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
      "family": "volcano"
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
      "family": "heatmap"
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
      "family": "density-scatter"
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
      "family": "histogram"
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
      "family": "density"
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
      "family": "radar"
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
      "family": "pca"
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
      "family": "boxplot"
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
      "family": "violin"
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
      "family": "dotplot"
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
        "cumulative"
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
      ]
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
      "family": "ridgeline",
      "paletteIds": [
        "ridgeline-default",
        "ridgeline-alt"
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
      "family": "raincloud",
      "paletteIds": [
        "raincloud-default",
        "raincloud-alt"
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
      "family": "hexbin",
      "paletteIds": [
        "hexbin-default",
        "hexbin-alt"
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
        "置信带"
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
    }
  ]
};
