# 科研绘图库 R 绘图包审核

扫描根提交 `b31bd6c` 的 175 个图例目录条目及各自的默认配色 R 脚本；不把脚本静态扫描当成全部逐图视觉验收。155 个脚本中检测到 ggplot2，其余 20 个使用专用包、其他绘图方式或直接输出 SVG。具体见 [完整 TSV](R-PACKAGE-AUDIT.tsv)。

## 已重绘（原版保留）

- [重点基因标注火山图](https://zzss110.github.io/research-figure-atlas/#plot/volcano-repel)：`ggplot2`, `ggrepel`, `svglite`。原版 `volcano`。
- [带四分位标记的山脊密度图](https://zzss110.github.io/research-figure-atlas/#plot/ridgeline-quantiles)：`ggplot2`, `ggridges`, `svglite`。原版 `ridgeline`。
- [保留原始数值的表达蜂群图](https://zzss110.github.io/research-figure-atlas/#plot/expression-exact-swarm)：`ggplot2`, `ggbeeswarm`, `svglite`。原版 `expression-beeswarm`。
- [转录本组成：固定顺序流带](https://zzss110.github.io/research-figure-atlas/#plot/isoform-alluvial-ggalluvial)：`ggalluvial`, `ggplot2`, `scales`, `systemfonts`, `svglite`。原版 `isoform-alluvial`。
- [转录本结构：全长与外显子放大](https://zzss110.github.io/research-figure-atlas/#plot/transcript-ggtranscript)：`ggtranscript`, `ggplot2`, `systemfonts`, `svglite`。原版 `transcript-genomic`。
- [配对前后与均差置信区间](https://zzss110.github.io/research-figure-atlas/#plot/paired-effect-patchwork)：`patchwork`, `ggplot2`, `svglite`, `systemfonts`。原版 `paired-before-after`。
- [UpSet 交集图：独立矩阵与集合总量](https://zzss110.github.io/research-figure-atlas/#plot/upset-complex)：`ComplexUpset`, `ggplot2`, `patchwork`, `svglite`, `systemfonts`。原版 `upset`。

## 候选与改进理由

| 原图 ID | 推荐包或工具 | 明确收益 |
|---|---|---|
| `volcano-facet` | [ggrepel](https://slowkow.com/ggrepel/reference/geom_text_repel.html) | 分面保持共同轴，重点标签单独避让。 |
| `pca-biplot` | [ggrepel](https://slowkow.com/ggrepel/reference/geom_text_repel.html) | 保留 PCA 和载荷尺度，只优化文字避让。 |
| `raincloud` | [ggdist](https://mjskay.github.io/ggdist/reference/stat_halfeye.html) | 密度、原始点与区间分层，标注区间的统计对象。 |
| `benchmark-paired` | [patchwork](https://patchwork.data-imaginist.com/) | 展示同一数据集的方法差，独立标注不确定性。 |
| `nn-paired-bootstrap` | [ggdist](https://mjskay.github.io/ggdist/reference/geom_pointinterval.html) | 用 geom_pointinterval 显示事先计算的配对区间，不二次估计。 |
| `venn-two` | [ggVennDiagram](https://gaospecial.github.io/ggVennDiagram/) | 根据成员列表计算交集；不把圆面积读成数量。 |
| `venn-three` | [ggVennDiagram](https://gaospecial.github.io/ggVennDiagram/) | 根据成员列表计算交集；不把圆面积读成数量。 |
| `composition-ternary` | [ggtern](https://cran.r-project.org/package=ggtern) | 用三元坐标轴；检查三项总和和零分母。 |
| `transcript-half-zoom` | [ggtranscript / ggforce](https://dzhang32.github.io/ggtranscript/articles/ggtranscript.html) | 用半轨和可解释的局部放大；不要假称真实基因组绝对坐标。 |
| `transcript-compressed` | [ggtranscript](https://dzhang32.github.io/ggtranscript/reference/shorten_gaps.html) | 统一压缩规则，不能将压缩后的间距解释为真实 bp。 |
| `survival` | [ggsurvfit](https://www.danieldsjoberg.com/ggsurvfit/reference/add_risktable.html) | 保留删失与 CI，补齐与曲线共刻度的在险人数。 |
| `cumulative-incidence` | [ggsurvfit](https://www.danieldsjoberg.com/ggsurvfit/reference/ggcuminc.html) | 统一时间刻度并展示风险集；继续保留竞争风险估计。 |
| `taxa-treemap` | [treemapify](https://wilkox.org/treemapify/) | 把相同门的属分组，面积保持丰度比例，小格不硬塞标签。 |
| `phylo-tip-trait` | [ggtree](https://yulab-smu.top/treedata-book/chapter7.html) | 以 tip ID 对齐性状轨；给性状独立刻度。 |
| `waterfall-mutations` | [ComplexHeatmap](https://jokergoo.github.io/ComplexHeatmap-reference/book/oncoprint.html) | 用 oncoPrint 表达复合突变，独立标注未覆盖。 |
| `rank-probability` | [challengeR](https://github.com/wiesenfa/challengeR#4-perform-bootstrapping) | 从同一病例×方法的真实输入重算排名 bootstrap；现有矩阵是模拟展示。 |
| `rank-sensitivity` | [challengeR](https://github.com/wiesenfa/challengeR) | 从分数表真实计算不同规则的名次；比较时固定缺失和并列策略。 |

## 不要为了换包而重绘

- PR/ROC、ECDF、普通相关散点和趋势图继续用 ggplot2；不为了美观改变插值、分母、轴范围或阈值。
- 统计区间在明确单位和抽样方案后计算，图层只负责表达；SD、均值 CI、预测区间和配对差 CI 不混写。
- 已由合适专用包生成的序列 Logo、和弦图和复杂热图不重复迁移。
- 现有源图、测试集和配对关系优先。同组不同数据不能被标成同数据盲比。
