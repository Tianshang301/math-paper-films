#!/usr/bin/env python3
"""由 data/catalog.json 批量生成自动讲解版：stories/NNN.js + episodes/NNN.html + data/catalog.js。
用法：python tools/generate_auto.py [起始编号 ...]
"""
import html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "catalog.json"
START = 6  # 001–005 为人工精讲版

EP_TPL = r"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{id} · {title} · 论文自动讲解</title>
<link rel="stylesheet" href="../assets/paper.css">
</head>
<body>
<div class="wrap">
  <div class="masthead">
    <h1>论文讲解 <em>·</em> {id} {titleHtml}</h1>
    <div class="sub">自动讲解版 · 纸上纪录片 / Canvas 逐帧渲染<br>横屏 1080P · 无配音 · 中英双语字幕 · 全片 1–2 分钟</div>
  </div>
  <div class="nav">
    <a href="../index.html">展映厅</a>
    <a href="../catalog.html">全部影片</a>
    {prevLink}
    <a class="cur" href="{id}.html">{id} · {shortTitleHtml}</a>
    {nextLink}
    <a href="https://github.com/openai/math" target="_blank" rel="noopener">原仓库 ↗</a>
  </div>

  <div class="frame">
    <div class="stage">
      <canvas id="cv" width="1920" height="1080"></canvas>
    </div>
    <div class="controls">
      <button class="pbtn" id="btnPlay" title="播放 / 暂停（空格）">
        <svg id="icoPlay" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>
        <svg id="icoPause" viewBox="0 0 24 24" style="display:none"><path d="M6 4h4.4v16H6zM13.6 4H18v16h-4.4z"/></svg>
      </button>
      <div class="time" id="timeLabel">00:00</div>
      <div class="track" id="track">
        <div class="track-fill" id="trackFill"></div>
        <div class="track-thumb" id="trackThumb"></div>
      </div>
      <div class="time dim" id="totalTime">--:--</div>
      <div class="chap-label" id="chapLabel">序幕</div>
    </div>
  </div>

  <section class="card">
    <h2>字幕显示</h2>
    <div class="hint">影片无配音。中文为导读提示，英文为手稿摘要原文；可切换为仅中文或仅英文。</div>
    <div class="row">
      <span class="lab">字 幕</span>
      <div class="seg" id="segSub">
        <button data-v="both" class="on">中英双语</button>
        <button data-v="zh">仅中文</button>
        <button data-v="en">仅英文</button>
      </div>
    </div>
  </section>

  <section class="card">
    <h2>章节目录</h2>
    <div class="hint">点击任意一幕，直接跳转到该段讲解。</div>
    <ul class="script-list" id="chapterList"></ul>
  </section>

  <section class="card">
    <h2>中英双语讲稿</h2>
    <div class="hint">点击任意一段，画面跳转到对应字幕。</div>
    <ul class="script-list" id="scriptList"></ul>
  </section>

  <section class="card">
    <h2>原文与核验</h2>
    <div class="hint">本片由目录条目与原文摘要自动生成；点击可核对原始表述。</div>
    <div class="meta-grid">
{metaItems}
    </div>
    <div class="disclaimer">
      来源仓库 README 说明：这些手稿是「原始研究数据」，而非经过打磨的正式学术论文；部分未形式化结果可能存在问题，署名与优先权完全交由数学社群判定。本片为<strong>自动讲解版</strong>：中文为导读提示，数学陈述保留英文原文摘要，仅作内容梳理，不构成数学正确性背书。原仓库采用 Apache-2.0 许可。
    </div>
  </section>

  <section class="card">
    <h2>原文摘要</h2>
    <div class="hint">该结果家族各篇手稿的英文摘要原文，保留原始表述以便核对。</div>
{abstractBlocks}
  </section>

  <footer>
    操作：<kbd>空格</kbd> 播放 / 暂停 · <kbd>←</kbd> <kbd>→</kbd> 快退 / 快进 5 秒 · 拖动进度条或点击章节刻度可任意定位，画面按时间纯函数重绘。
  </footer>
</div>
<script src="../stories/{id}.js"></script>
<script src="../assets/engine.js"></script>
<script src="../assets/auto.js"></script>
<script src="../assets/player.js"></script>
<script>window.__subMode='both';mountPlayer(window.STORY);</script>
</body>
</html>
"""


def esc(s):
    return html.escape(s or '', quote=True)


def short_title(t, limit=34):
    return t if len(t) <= limit else t[:limit - 1].rstrip() + '…'


def main():
    cat = json.loads(DATA.read_text(encoding='utf-8'))
    fams = {f['id']: f for f in cat['families']}
    only = set(sys.argv[1:])
    stories_dir = ROOT / 'stories'
    eps_dir = ROOT / 'episodes'

    # 前端目录数据（供 catalog.html）
    slim = []
    for f in cat['families']:
        slim.append({
            'id': f['id'], 'title': f['title'], 'zh': f['disciplineZh'], 'en': f['disciplineEn'],
            'n': len(f['mans']), 'lean': bool(f['hasLeanDoc']),
            'from': f['dateFrom'], 'to': f['dateTo'],
            'kind': 'hand' if int(f['id']) <= 5 else 'auto',
            'd': (f['desc'][:190] + ('…' if len(f['desc']) > 190 else '')),
        })
    (ROOT / 'data' / 'catalog.js').write_text(
        'window.CATALOG = ' + json.dumps({'families': slim, 'generated': cat['generated']}, ensure_ascii=False, separators=(',', ':')) + ';\n',
        encoding='utf-8')

    made = 0
    all_ids = [f['id'] for f in cat['families']]
    for idx, f in enumerate(cat['families']):
        fid = f['id']
        if int(fid) < START:
            continue
        if only and fid not in only:
            continue
        payload = {
            'id': fid,
            'title': f['title'],
            'desc': f['desc'],
            'disciplineZh': f['disciplineZh'],
            'disciplineEn': f['disciplineEn'],
            'hasLeanDoc': bool(f['hasLeanDoc']),
            'dateFrom': f['dateFrom'],
            'dateTo': f['dateTo'],
            'mans': [{'title': m['title'], 'date': m['date'], 'abstract': m['abstract']} for m in f['mans']],
        }
        js = ('/* 自动讲解版 · ' + fid + ' · ' + f['title'].replace('*/', '') + '\n'
              '   数据源：data/catalog.json（overview.tex + CONTENTS.md + lean/docs） */\n'
              'window.AUTO_DATA = ' +
              json.dumps(payload, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026') +
              ';\n')
        (stories_dir / f'{fid}.js').write_text(js, encoding='utf-8')

        meta = []
        for k, m in enumerate(f['mans'], 1):
            meta.append(
                f'      <div class="meta-item"><b>手稿 {k} / {len(f["mans"])} · {esc(m["date"] or "日期未标注")}</b>\n'
                f'        <a href="{esc(m["url"])}" target="_blank" rel="noopener">{esc(m["title"])} ↗</a>\n'
                f'      </div>')
        links = [
            f'<a href="https://github.com/openai/math/blob/main/CONTENTS.md" target="_blank" rel="noopener">CONTENTS.md · {fid} ↗</a>',
            '<a href="https://github.com/openai/math/blob/main/lean/formalization.yaml" target="_blank" rel="noopener">formalization.yaml ↗</a>',
        ]
        if f['hasLeanDoc']:
            links.append(f'<a href="https://github.com/openai/math/blob/main/lean/docs/{fid}.md" target="_blank" rel="noopener">Lean 文档 {fid}.md ↗</a>')
        meta.append(
            '      <div class="meta-item"><b>目录与形式化</b>\n        ' + ' ·\n        '.join(links) +
            f'\n        <br>Lean 文档：{"已提供" if f["hasLeanDoc"] else "清单中未见"}\n      </div>')
        meta.append(
            '      <div class="meta-item"><b>影片信息</b>\n'
            f'        自动讲解版 · 第 {fid} 号结果 · {esc(f["disciplineZh"])} / {esc(f["disciplineEn"])}\n'
            f'        <br>{len(f["mans"])} 篇手稿{(" · " + esc(f["dateFrom"])) if f["dateFrom"] else ""}\n      </div>')

        blocks = []
        for k, m in enumerate(f['mans'], 1):
            blocks.append(
                f'    <div class="abstract-block">\n'
                f'      <div class="abs-head"><span class="abs-no">{k:02d}</span> {esc(m["title"])} '
                f'<a href="{esc(m["url"])}" target="_blank" rel="noopener">PDF ↗</a></div>\n'
                f'      <p>{esc(m["abstract"] or "（该手稿在目录中未附摘要）")}</p>\n'
                f'    </div>')

        prev_id = all_ids[idx - 1] if idx > 0 else None
        next_id = all_ids[idx + 1] if idx + 1 < len(all_ids) else None
        prev_link = f'<a href="{prev_id}.html">上一期 {prev_id}</a>' if prev_id else ''
        next_link = f'<a href="{next_id}.html">下一期 {next_id}</a>' if next_id else ''
        page = EP_TPL.format(
            id=fid, title=esc(f['title']), titleHtml=esc(f['title']), shortTitleHtml=esc(short_title(f['title'])),
            prevLink=prev_link, nextLink=next_link,
            metaItems='\n'.join(meta), abstractBlocks='\n'.join(blocks))
        (eps_dir / f'{fid}.html').write_text(page, encoding='utf-8')
        made += 1
    print('generated', made, 'auto episodes')


if __name__ == '__main__':
    main()
