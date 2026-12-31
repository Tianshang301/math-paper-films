# math-paper-films · 纸上数学 · 论文讲解

把 [openai/math](https://github.com/openai/math) 中的数学手稿做成**纸上纪录片式讲解片**：无配音、中英双语字幕、1920×1080 Canvas 逐帧确定性渲染，可拖动、可按章节跳转。

- 展映厅：https://tianshang301.github.io/math-paper-films/
- 全部影片（382 部，可搜索 / 按学科筛选 / 只看 Lean 文档）：https://tianshang301.github.io/math-paper-films/catalog.html

## 覆盖范围

| 类型 | 数量 | 说明 |
|---|---|---|
| 人工精讲版 | 5 部（001–005） | 读论文原文后撰写分镜：问题、主定理、证明结构、边界；含公式卡与专题图解 |
| 自动讲解版 | 377 部 | 由 `overview.tex` 条目 + `CONTENTS.md` 摘要 + `lean/docs` 状态自动生成分镜；中文为导读提示，数学陈述保留英文原文摘要 |
| 合计 | **382 部** | 覆盖当前快照全部 382 个结果家族 / 764 篇手稿 / 17 个学科 / 255 份 Lean 文档 |

> 上游目录会更新：当前快照（2026-12-31）编号到 387，其中 045 / 061 / 070 / 123 / 163 为空号。重新运行数据管道即可同步新增家族。

## 结构

```
index.html               展映厅（精讲版入口 + 片库入口）
catalog.html             全部影片目录（读 data/catalog.js，支持检索 / 学科 / Lean 筛选）
episodes/NNN.html        每期播放页（001–005 精讲版，其余自动讲解版）
stories/NNN.js           001–005：手写分镜脚本；其余：AUTO_DATA（标题、摘要、元数据）
assets/paper.css         纸面视觉皮肤
assets/engine.js         通用渲染引擎与图解组件
assets/auto.js           自动讲解版分镜生成器（由 AUTO_DATA 生成 4 幕 / 双语字幕 / 图解）
assets/player.js         通用播放器
data/catalog.json        解析后的完整目录（供构建与二次开发）
data/catalog.js          前端目录数据
tools/build_data.py      拉取并解析 overview.tex / CONTENTS.md / formalization.yaml / lean/docs
tools/tex2uni.py         LaTeX → Unicode 纯文本
tools/generate_auto.py   批量生成自动讲解版页面与剧本
tools/check_story.js     无浏览器渲染自检（逐帧跑完全部 377 期）
build.py                 把单期页面内联为可离线双击打开的单文件
preview/                 单文件离线版（自动生成）
```

## 重新生成 / 同步上游

```bash
python tools/build_data.py                    # 重新解析上游目录 → data/catalog.json
python tools/generate_auto.py                 # 重新生成 377 部自动讲解版
python tools/generate_auto.py 006 014         # 只重做指定期
node tools/check_story.js                     # 全量渲染自检（约 1 分钟）
python build.py 006                           # 生成单文件离线版
```

## 新增一部人工精讲版

1. 复制 `stories/003.js` 为 `stories/NNN.js`，按论文原文改写 `chapters / cues / scenes / beats`。
2. 复制 `episodes/003.html` 为 `episodes/NNN.html`，替换标题、脚本引用与原文链接（去掉 `auto.js` 引用，保留 `engine.js` / `player.js`）。
3. `python build.py NNN` 生成单文件离线版；截图核对后提交推送。

## 内容声明

内容依据 openai/math 一手手稿整理。原仓库说明这些手稿属于「原始研究数据」而非同行评议论文，部分未形式化结果可能存在问题；署名与优先权以数学社群为准。自动讲解版仅做摘要导读，不构成数学正确性背书。原仓库采用 Apache-2.0 许可，本站点为非官方讲解与展示。
