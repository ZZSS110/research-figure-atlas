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
install.packages(c("ggplot2", "svglite"))
```

`r/` 存放独立示例；`plots/` 存放预渲染 SVG；`data.js` 存放条目、配色与论文出处。可在 Inkscape 等软件中编辑 SVG 文字。重新生成后的字体与排版可能受本机字体影响。
