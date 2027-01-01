# math-paper-films · 纸上数学 · 论文讲解

把 [openai/math](https://github.com/openai/math) 中的数学手稿做成**同风格的纸上纪录片式讲解片**：无配音、中英双语字幕、1920×1080 Canvas 逐帧确定性渲染，可拖动、可按章节跳转。

- 展映厅：https://tianshang301.github.io/math-paper-films/
- 第 001 期 · Milne 有理猜想：https://tianshang301.github.io/math-paper-films/episodes/001.html
- 第 002 期 · 完整 BSD 公式：https://tianshang301.github.io/math-paper-films/episodes/002.html
- 第 003 期 · 准黎曼猜想：https://tianshang301.github.io/math-paper-films/episodes/003.html
- 第 004 期 · Q 上的希尔伯特第十问题：https://tianshang301.github.io/math-paper-films/episodes/004.html
- 第 005 期 · Catalan 常数无理：https://tianshang301.github.io/math-paper-films/episodes/005.html
- 第 006 期 · Goldfeld 猜想：https://tianshang301.github.io/math-paper-films/episodes/006.html
- 第 007 期 · Chowla 猜想：https://tianshang301.github.io/math-paper-films/episodes/007.html
- 第 008 期 · Deligne–Drinfeld 猜想：https://tianshang301.github.io/math-paper-films/episodes/008.html
- 第 009 期 · 函数域重建：https://tianshang301.github.io/math-paper-films/episodes/009.html
- 第 010 期 · 无限制 pro-模性：https://tianshang301.github.io/math-paper-films/episodes/010.html

## 结构

```
index.html            展映厅
episodes/001.html     第 001 期播放页
episodes/002.html     第 002 期播放页
episodes/003.html     第 003 期播放页
episodes/004.html     第 004 期播放页
episodes/005.html     第 005 期播放页
episodes/006.html     第 006 期播放页
episodes/007.html     第 007 期播放页
episodes/008.html     第 008 期播放页
episodes/009.html     第 009 期播放页
episodes/010.html     第 010 期播放页
stories/001.js        分镜脚本（章节、双语字幕、Canvas 场景）
stories/002.js
stories/003.js
stories/004.js
stories/005.js
stories/006.js
stories/007.js
stories/008.js
stories/009.js
stories/010.js
assets/paper.css      纸面视觉皮肤
assets/engine.js      通用渲染引擎与图解组件（含 KaTeX 公式层）
assets/player.js      通用播放器（进度、章节刻度、字幕切换、讲稿跳转）
assets/katex/         KaTeX 0.19.8（katex.min.js / katex.min.css / fonts/*.woff2，本地化）
build.py              把单期页面内联为可离线双击打开的单文件
preview/              单文件离线版（自动生成）
```

## 数学公式（KaTeX）

Canvas 本身排不了 TeX，所以公式由 **KaTeX** 排成 HTML，放在画布之上的矢量层里（`.mathlayer` / `.mathspace`，1920×1080 坐标系随舞台等比缩放）：

- 页面在 `<head>` 引入 `../assets/katex/katex.min.css`，在 `.stage` 里放 `<div class="mathlayer" id="mathLayer"><div class="mathspace" id="mathSpace"></div></div>`，并在 `engine.js` 之前加载 `katex.min.js`。
- 分镜脚本里用 `mtex(String.raw`...`, x, y, {size, color, align, alpha})` 画公式行；坐标与原 `txt2` 的基线习惯一致。公式随当帧 `alpha` 淡入，未被当前帧引用的公式会自动隐藏，章节墨扫转场期间整层遮住。
- 中文与公式混排时放进 `\text{...}`（如 `\exists\ \text{奇 }N\supseteq\{\cdots\}`）。
- `build.py` 内联样式表时会把 KaTeX 字体内联为 data URI，离线单文件同样可显示公式。
- 第 010 期是首个接入 KaTeX 的样板；001–009 已按同一规则回改完毕，目前 001–010 的公式行全部由 KaTeX 排版。

## 新增一期

1. 复制 `stories/003.js` 为 `stories/00X.js`，按论文原文改写 `chapters / cues / scenes / beats`。
2. 复制 `episodes/003.html` 为 `episodes/00X.html`，替换标题、脚本引用与原文链接。
3. `python build.py 00X` 生成单文件离线版；本地验证后提交推送即可。

## 内容声明

内容依据 openai/math 一手手稿整理。原仓库说明这些手稿属于「原始研究数据」而非同行评议论文，部分未形式化结果可能存在问题；署名与优先权以数学社群为准。原仓库采用 Apache-2.0 许可，本站点为非官方讲解与展示。
