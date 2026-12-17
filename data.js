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
      "family": "pca",
      "familyTitle": "PCA 分布与载荷"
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
      ],
      "familyTitle": "PR 曲线及分层评估"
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
      ],
      "familyTitle": "全基因组与局部关联"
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
      ],
      "familyTitle": "RNA 修饰比例校准"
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
      "familyTitle": "全基因组与局部关联"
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
        "pearson"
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
      ]
    },
    {
      "id": "cumulative-yield",
      "title": "累计测序产量",
      "en": "Cumulative sequencing yield",
      "category": "测序",
      "aliases": [
        "yield",
        "cumulative bases",
        "产量",
        "测序时长",
        "throughput"
      ],
      "summary": "查看各次测序运行的碱基产量增长。",
      "recipe": "按时间排序，累计已产出的碱基量。",
      "design": "统一时间起点与单位。若平段代表停机或掉线，注明。",
      "caution": "累计总量是单调结果，不等于某时点的瞬时速度。",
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
      "familyTitle": "RNA 修饰比例校准"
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
      "familyTitle": "空间表达与空间域"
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
      "familyTitle": "空间表达与空间域"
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
      "familyTitle": "伪时间轨迹与表达"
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
      "familyTitle": "伪时间轨迹与表达"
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
      "familyTitle": "PCA 分布与载荷"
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
      ]
    },
    {
      "id": "expression-beeswarm",
      "title": "表达蜂群图",
      "en": "Expression beeswarm",
      "category": "分布",
      "aliases": [
        "beeswarm",
        "蜂群",
        "expression",
        "防重叠",
        "原始点"
      ],
      "summary": "保留分组表达的每个观测值，同时减少覆盖。",
      "recipe": "在不改变纵向数值的前提下横向排布模拟点。",
      "design": "点数适中时使用；各组共用数值尺度。",
      "caution": "横向偏移只用于显示，不是另一项测量。",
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
        "修饰评估"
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
      "familyTitle": "PR 曲线及分层评估"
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
        "净获益"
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
        "heteroscedastic"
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
        "拆分"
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
        "置信区间"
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
      "name": "累计测序产量 · 默认配色",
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
      "name": "累计测序产量 · 备选",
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
    }
  ]
};
