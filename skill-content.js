window.ATLAS_SKILL = {
  "title": "科研绘图 Skill",
  "description": "v0.1 · 用 R 把生物学与生物信息学结果做成可读、可复现、可编辑的论文图。默认英文图内文字、Arial 与白底；目标期刊的具体要求优先。",
  "items": [
    {
      "heading": "先定科学问题，再选图",
      "body": "一句话写清读者要比较什么，再确认观测单位、生物学重复、分组、分母和应显示的样本量。先问清关键缺口；没有真实数据时只用明确标注的模拟数据。",
      "bullets": [
        "分布：读长长尾用直方图；看阈值以下的比例用 ECDF；比较组内形状用箱线叠点、雨云或同带宽 KDE。",
        "关系：普通散点点形区分组；点太密用 Hexbin 或密度等高线，并标清统计量、分箱或带宽。",
        "差异：火山图看效应量与校正显著性；MA 图看效应量随表达量的变化；富集气泡图区分点面积与颜色的含义。",
        "结构：热图先选择是否做行 Z 标准化，说明聚类方向；相关矩阵写明方法；UMAP 看局部结构，不从簇面积或远距离推断丰度。",
        "集合和风险：UpSet 标明精确交集；KM 交代删失和在险人数；森林图给点估计、区间与无效线。"
      ]
    },
    {
      "heading": "把版式和配色当成统计编码",
      "body": "先按最终排版尺寸设计，而不是先出大图再缩小。可参考 Nature 单栏约 89 mm、双栏约 183 mm；普通标注在最终尺寸通常为 5–7 pt，具体以目标期刊为准。",
      "bullets": [
        "图内只用英文与 Arial；单位写在轴标题中，例如 Read length (nt)。保留必要的轴线、刻度和足够留白。",
        "分组用离散色并加点形或线型；连续量用单向色阶；有真实中点（如 0）的量才用发散色阶。缺失值与中点分开。",
        "同一组跨图保持同色，同一尺度跨面板保持同一范围。正文突出一个重点，不靠彩虹、阴影或一堆高亮抢注意力。"
      ]
    },
    {
      "heading": "用 R 留下可复现记录",
      "body": "从原始数据到图对象用脚本贯通。记录输入列、过滤、转换、阈值、各组 n、软件版本；只对模拟或抖动等随机步骤设种子。",
      "bullets": [
        "报告实际单位和分母；不把技术重复当生物学重复，不把无覆盖、未检出或缺失值当零。",
        "火山图校正应在全部入检对象上进行；比较模型时固定共同可评估样本并单列覆盖率，不把未返回分数当阴性。",
        "借鉴论文写明刊名/图号/链接，只复刻绘图结构，不复制原面板或暗示重现论文结论。"
      ]
    },
    {
      "heading": "交付绘图文件，再做图像验收",
      "body": "交付独立 R 脚本、可编辑 SVG、同版本 PNG 预览；优先修正信息错误，再调颜色或间距。",
      "bullets": [
        "使用 svglite 导出，保留真实 <text> 并设 fix_text_size = FALSE；不要用会把文字转为轮廓的输出路径。可另导 PDF，但验证字体和可编辑性再交付。",
        "运行脚本确认确实产出图，再按最终尺寸检查标签重叠和裁切。在 Inkscape 中改一个更长的轴标题测试，不只看能否打开。",
        "用 systemfonts 检查实际匹配字体。仅写 Arial 不代表本机已安装；如果用了度量相近的回退字体，注明。SVG 不嵌字体时，实际显示仍取决于读者系统。",
        "提供所选图型的理由、数据与统计假设，以及代码和预览；未核验项单独列出。"
      ]
    }
  ],
  "refs": [
    {
      "label": "Nature 制图规范",
      "url": "https://research-figure-guide.nature.com/figures/preparing-figures-our-specifications/"
    },
    {
      "label": "Nature 图版和输出尺寸",
      "url": "https://research-figure-guide.nature.com/figures/building-and-exporting-figure-panels/"
    },
    {
      "label": "svglite 字体与矢量输出",
      "url": "https://svglite.r-lib.org/articles/fonts.html"
    },
    {
      "label": "科研绘图图谱 · R 示例",
      "url": "https://zzss110.github.io/research-figure-atlas/"
    }
  ],
  "example": "用 R 绘制 [研究问题]。输入是 [文件、列名、单位、重复类型]，目标尺寸 [例如 89 mm]。先说明为何选此图、如何处理缺失值及分组；图内用英文和 Arial。输出可运行 R、可编辑 SVG、同版本 PNG 与检查结果。",
  "markdown": "---\nname: research-figure-design\ndescription: Design, implement, and check reproducible R figures for biology and bioinformatics, including chart selection, statistical encodings, journal-style typography, editable SVG, and palette choices.\n---\n\n# 科研绘图 Skill\n\nv0.1 · 用 R 把生物学与生物信息学结果做成可读、可复现、可编辑的论文图。默认英文图内文字、Arial 与白底；目标期刊的具体要求优先。\n\n## 先定科学问题，再选图\n\n一句话写清读者要比较什么，再确认观测单位、生物学重复、分组、分母和应显示的样本量。先问清关键缺口；没有真实数据时只用明确标注的模拟数据。\n\n- 分布：读长长尾用直方图；看阈值以下的比例用 ECDF；比较组内形状用箱线叠点、雨云或同带宽 KDE。\n- 关系：普通散点点形区分组；点太密用 Hexbin 或密度等高线，并标清统计量、分箱或带宽。\n- 差异：火山图看效应量与校正显著性；MA 图看效应量随表达量的变化；富集气泡图区分点面积与颜色的含义。\n- 结构：热图先选择是否做行 Z 标准化，说明聚类方向；相关矩阵写明方法；UMAP 看局部结构，不从簇面积或远距离推断丰度。\n- 集合和风险：UpSet 标明精确交集；KM 交代删失和在险人数；森林图给点估计、区间与无效线。\n\n## 把版式和配色当成统计编码\n\n先按最终排版尺寸设计，而不是先出大图再缩小。可参考 Nature 单栏约 89 mm、双栏约 183 mm；普通标注在最终尺寸通常为 5–7 pt，具体以目标期刊为准。\n\n- 图内只用英文与 Arial；单位写在轴标题中，例如 Read length (nt)。保留必要的轴线、刻度和足够留白。\n- 分组用离散色并加点形或线型；连续量用单向色阶；有真实中点（如 0）的量才用发散色阶。缺失值与中点分开。\n- 同一组跨图保持同色，同一尺度跨面板保持同一范围。正文突出一个重点，不靠彩虹、阴影或一堆高亮抢注意力。\n\n## 用 R 留下可复现记录\n\n从原始数据到图对象用脚本贯通。记录输入列、过滤、转换、阈值、各组 n、软件版本；只对模拟或抖动等随机步骤设种子。\n\n- 报告实际单位和分母；不把技术重复当生物学重复，不把无覆盖、未检出或缺失值当零。\n- 火山图校正应在全部入检对象上进行；比较模型时固定共同可评估样本并单列覆盖率，不把未返回分数当阴性。\n- 借鉴论文写明刊名/图号/链接，只复刻绘图结构，不复制原面板或暗示重现论文结论。\n\n## 交付绘图文件，再做图像验收\n\n交付独立 R 脚本、可编辑 SVG、同版本 PNG 预览；优先修正信息错误，再调颜色或间距。\n\n- 使用 svglite 导出，保留真实 <text> 并设 fix_text_size = FALSE；不要用会把文字转为轮廓的输出路径。可另导 PDF，但验证字体和可编辑性再交付。\n- 运行脚本确认确实产出图，再按最终尺寸检查标签重叠和裁切。在 Inkscape 中改一个更长的轴标题测试，不只看能否打开。\n- 用 systemfonts 检查实际匹配字体。仅写 Arial 不代表本机已安装；如果用了度量相近的回退字体，注明。SVG 不嵌字体时，实际显示仍取决于读者系统。\n- 提供所选图型的理由、数据与统计假设，以及代码和预览；未核验项单独列出。\n\n## 启动提示词\n\n> 用 R 绘制 [研究问题]。输入是 [文件、列名、单位、重复类型]，目标尺寸 [例如 89 mm]。先说明为何选此图、如何处理缺失值及分组；图内用英文和 Arial。输出可运行 R、可编辑 SVG、同版本 PNG 与检查结果。\n\n## 参考\n\n- [Nature 制图规范](https://research-figure-guide.nature.com/figures/preparing-figures-our-specifications/)\n- [Nature 图版和输出尺寸](https://research-figure-guide.nature.com/figures/building-and-exporting-figure-panels/)\n- [svglite 字体与矢量输出](https://svglite.r-lib.org/articles/fonts.html)\n- [科研绘图图谱 · R 示例](https://zzss110.github.io/research-figure-atlas/)\n"
};
