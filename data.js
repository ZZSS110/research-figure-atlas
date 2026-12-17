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
      "familyPrimary": true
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
      "familyPrimary": true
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
      "familyPrimary": true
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
      "familyPrimary": true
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
      "familyPrimary": true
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
      "family": "boxplot",
      "familyTitle": "分组分布与统计摘要",
      "familyPrimary": true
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
      "familyPrimary": false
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
      ],
      "familyTitle": "UMAP 坐标与特征",
      "familyPrimary": true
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
      "family": "density",
      "paletteIds": [
        "ridgeline-default",
        "ridgeline-alt"
      ],
      "familyTitle": "核密度分布",
      "familyPrimary": false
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
      "familyPrimary": false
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
      "familyPrimary": false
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
      ],
      "familyTitle": "层次关系树",
      "familyPrimary": true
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
      ],
      "familyTitle": "集合交集：Venn 与 UpSet",
      "familyPrimary": false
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
      ],
      "familyTitle": "差异信号：火山图",
      "familyPrimary": false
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
      "familyPrimary": false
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
      "familyPrimary": false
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
      "familyPrimary": false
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
      "familyPrimary": false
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
      ]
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
      "familyPrimary": true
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
      "familyPrimary": false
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
        "prediction vs observed"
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
      "familyPrimary": true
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
        "预测比较"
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
      "familyPrimary": false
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
      "familyPrimary": true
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
      "familyPrimary": false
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
      "recipe": "沿预先排序的模拟基因逐个累计命中与未命中的权重，展示运行富集分数和命中刻线。",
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
      "familyPrimary": false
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
        "物种丰度"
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
      ]
    },
    {
      "id": "read-nx",
      "title": "读长累计 Nx 曲线",
      "en": "Read-length Nx curve",
      "category": "测序",
      "aliases": [
        "Nx",
        "N50",
        "read lengths",
        "累计碱基",
        "测序质控",
        "length distribution"
      ],
      "summary": "比较不同样本的长读段对总碱基产量的贡献。",
      "recipe": "读段按长度降序排列，累计其碱基数；Nx 是达到总碱基数 x% 时对应的读长。",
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
      "familyPrimary": true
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
      "familyPrimary": false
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
      "compareDataset": "single-sample-composition-demo"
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
      "compareDataset": "single-sample-composition-demo"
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
      "compareDataset": "single-sample-composition-demo"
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
        "生存"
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
      ]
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
      "familyPrimary": false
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
      "name": "读长累计 Nx 曲线 · 默认配色",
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
      "name": "读长累计 Nx 曲线 · 备选",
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
    }
  ]
};
