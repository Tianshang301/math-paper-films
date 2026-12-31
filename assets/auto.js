/* ============================================================
   自动讲解版 · 由 AUTO_DATA 生成确定性分镜
   数据：data/catalog.json（overview.tex + CONTENTS.md + lean/docs）
   ============================================================ */
"use strict";

/* ---------- 术语词典：把摘要里的数学对象映射为中文关键词 ---------- */
const TERM_DICT = [
  [/Tate[–-]Shafarevich/gi, 'Tate–Shafarevich 群', 'Tate–Shafarevich group'],
  [/Birch[–-]Swinnerton[–-]Dyer|BSD/gi, 'BSD 猜想', 'BSD'],
  [/Langlands/gi, 'Langlands 纲领', 'Langlands'],
  [/Galois representations?/gi, '伽罗瓦表示', 'Galois representation'],
  [/elliptic curves?/gi, '椭圆曲线', 'elliptic curve'],
  [/abelian variet(?:y|ies)/gi, '阿贝尔簇', 'abelian variety'],
  [/Shimura variet(?:y|ies)/gi, 'Shimura 簇', 'Shimura variety'],
  [/modular curves?/gi, '模曲线', 'modular curve'],
  [/modular forms?/gi, '模形式', 'modular form'],
  [/automorphic/gi, '自守表示', 'automorphic'],
  [/Hecke/gi, 'Hecke 算子', 'Hecke'],
  [/Selmer/gi, 'Selmer 群', 'Selmer group'],
  [/Dirichlet/gi, 'Dirichlet', 'Dirichlet'],
  [/L-functions?/gi, 'L 函数', 'L-function'],
  [/zeta function|\\zeta|Riemann zeta/gi, 'ζ 函数', 'zeta function'],
  [/Diophantine/gi, '丢番图方程', 'Diophantine'],
  [/rational points?/gi, '有理点', 'rational point'],
  [/Hodge/gi, 'Hodge 理论', 'Hodge'],
  [/Calabi[–-]Yau/gi, 'Calabi–Yau 流形', 'Calabi–Yau'],
  [/Ricci/gi, 'Ricci 曲率', 'Ricci'],
  [/Monge[–-]Amp[èe]re/gi, 'Monge–Ampère 方程', 'Monge–Ampère'],
  [/Navier[–-]Stokes/gi, 'Navier–Stokes 方程', 'Navier–Stokes'],
  [/Schr[öo]dinger/gi, 'Schrödinger 方程', 'Schrödinger'],
  [/C\*?-algebras?/gi, 'C*-代数', 'C*-algebra'],
  [/von Neumann/gi, 'von Neumann 代数', 'von Neumann'],
  [/operator/gi, '算子', 'operator'],
  [/cohomology/gi, '上同调', 'cohomology'],
  [/homotopy/gi, '同伦', 'homotopy'],
  [/manifolds?/gi, '流形', 'manifold'],
  [/hyperbolic/gi, '双曲', 'hyperbolic'],
  [/dynamical systems?/gi, '动力系统', 'dynamical system'],
  [/ergodic/gi, '遍历论', 'ergodic'],
  [/random/gi, '随机', 'random'],
  [/entropy/gi, '熵', 'entropy'],
  [/quantum/gi, '量子', 'quantum'],
  [/graph/gi, '图', 'graph'],
  [/matroid/gi, '拟阵', 'matroid'],
  [/Ramsey/gi, 'Ramsey 理论', 'Ramsey'],
  [/additive combinatorics/gi, '加性组合', 'additive combinatorics'],
  [/Fourier/gi, '傅里叶分析', 'Fourier'],
  [/p-adic/gi, 'p-进', 'p-adic'],
  [/primes?/gi, '素数', 'prime'],
  [/polynomials?/gi, '多项式', 'polynomial'],
  [/schemes?/gi, '概形', 'scheme'],
  [/curvature/gi, '曲率', 'curvature'],
  [/singularit(?:y|ies)/gi, '奇点', 'singularity'],
  [/torsion/gi, '挠元', 'torsion'],
  [/isogen(?:y|ies)/gi, '同源', 'isogeny'],
  [/partial differential equations?|PDEs?/gi, '偏微分方程', 'PDE'],
  [/C(?:ategory|ategories)/gi, '范畴', 'category'],
  [/kernel/gi, '核', 'kernel'],
];

function autoPickTerms(texts, limit = 6) {
  const hay = texts.join(' ');
  const out = [];
  for (const [re, zh, en] of TERM_DICT) {
    re.lastIndex = 0;
    if (re.test(hay) && !out.some(x => x.zh === zh)) out.push({ zh, en });
    if (out.length >= limit) break;
  }
  return out;
}

function autoSplitSents(text) {
  const out = [];
  let cur = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    cur += ch;
    if ('!?.'.includes(ch)) {
      const next = text[i + 1];
      if (/[0-9]/.test(text[i - 1] || '') && /[0-9]/.test(next || '')) continue;
      if (next === undefined || next === ' ' || next === '\n') {
        if (/(?:\be\.g|i\.e|et al|cf|resp|vs|No|Fig|Thm|Prop|Cor|Lem|Sec|approx|resp|Eq|Dr|Mr|Jr)\.$/i.test(cur.trim())) continue;
        const s = cur.trim();
        if (s) out.push(s);
        cur = '';
      }
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function autoChunk(texts, maxLen) {
  const chunks = [];
  let cur = '';
  for (const s of texts) {
    if (cur && cur.length + 1 + s.length > maxLen) { chunks.push(cur); cur = s; }
    else cur = cur ? cur + ' ' + s : s;
  }
  if (cur) chunks.push(cur);
  return chunks;
}

function autoClamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function autoDur(zh, en, a, b) {
  const byZh = (zh || '').length / 5.6, byEn = (en || '').length / 15.5;
  return autoClamp(Math.max(byZh, byEn), a, b);
}

function autoFit(text, maxW, maxH, sizes, maxLines, weight = 400, f = FONT) {
  let sz = sizes[sizes.length - 1], lines = null, lh = 0;
  for (const s of sizes) {
    const ls = wrapLines(text, maxW, s, weight, f);
    const l = Math.round(s * 1.36);
    if (ls.length * l <= maxH && ls.length <= maxLines) { sz = s; lines = ls; lh = l; break; }
  }
  if (!lines) {
    sz = sizes[sizes.length - 1]; lh = Math.round(sz * 1.36);
    lines = wrapLines(text, maxW, sz, weight, f).slice(0, maxLines);
    if (lines.length) {
      let last = lines[lines.length - 1];
      while (last.length > 4 && (() => { setF(sz, weight, f); return ctx.measureText(last + '…').width > maxW; })()) last = last.slice(0, -2);
      lines[lines.length - 1] = last + '…';
    }
  }
  return { sz, lines, lh };
}

function autoDateRange(a, b) {
  if (!a && !b) return '';
  if (a === b || !b) return a;
  if (!a) return b;
  return a.slice(5) + ' → ' + b.slice(5);
}

/* ============================================================
   分镜生成
   ============================================================ */
function buildAutoStory(D) {
  const mans = D.mans || [];
  const n = mans.length;
  const terms = autoPickTerms([D.title, D.desc].concat(mans.map(m => m.title + ' ' + m.abstract)));
  const termsZh = terms.map(t => t.zh);
  const termsEn = terms.map(t => t.en);
  const dateRange = autoDateRange(D.dateFrom, D.dateTo);
  const leanNote = D.hasLeanDoc ? 'Lean 文档 已提供' : 'Lean 文档 未见';

  const story = {
    id: D.id, auto: true, autoData: D,
    duration: 0,
    hudTitle: '论文讲解 · ' + D.id,
    hudEn: 'PAPER BRIEF · ' + D.disciplineEn,
    hudMarks: [],
    chapters: [], cues: [], beats: [], scenes: [],
  };

  let t = 0;
  function addChapter(o) { story.chapters.push(Object.assign({ t: +t.toFixed(2) }, o)); return story.chapters[story.chapters.length - 1]; }
  function addCue(t0, dur, zh, en) { story.cues.push({ t: +t0.toFixed(2), end: +(t0 + dur).toFixed(2), zh, en }); }

  /* ---------- 第一幕 · 片头 ---------- */
  const scene1 = { t0: 0, draw: null };
  const S1_DUR = 13.5;
  story.chapters.push({ t: 0, tag: '序幕', roman: '', title: '', en: '', meta: '', line1: '' });
  addCue(0.7, 5.0, `openai/math 第 ${D.id} 号结果，属${D.disciplineZh}。`, `${D.title}.`);
  addCue(5.9, autoClamp(S1_DUR - 6.5, 4.5, 7.5),
    `共 ${n} 篇手稿${D.hasLeanDoc ? '，附 Lean 形式化文档' : '，清单中未见 Lean 形式化文档'}；本片为自动讲解版。`,
    `A family of ${n} manuscript${n > 1 ? 's' : ''}${D.hasLeanDoc ? ', with a Lean formalization document' : ', no Lean formalization document listed'} — an auto-generated brief.`);
  scene1.draw = function (lt) {
    const a = fadeIn(lt, 0.1, 0.9);
    ctx.save(); ctx.globalAlpha = 0.07 * a;
    ctx.font = `400 430px ${NUMF}`; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText(D.id, W / 2, 470); ctx.restore();

    txt2('自动讲解版 · PAPER BRIEF', W / 2, 178, { size: 20, color: C.accent, weight: 700, ls: 7, align: 'center', alpha: fadeIn(lt, 0.15, 0.7) });
    const lp = fadeIn(lt, 0.55, 0.7);
    if (lp > 0) line(810, 200, 810 + 300 * easeOutCubic(lp), 200, 1, C.ink, 0.35);

    const fit = autoFit(D.title, 1520, 300, [86, 78, 70, 62, 56, 50, 45, 40], 4, 900);
    const blockH = fit.lines.length * fit.lh;
    const top = 432 - blockH / 2;
    fit.lines.forEach((ln, i) => {
      const p = clamp((lt - 0.5 - i * 0.1) / 0.6, 0, 1);
      if (p <= 0) return;
      const e = easeOutCubic(p);
      ctx.save(); ctx.globalAlpha = e;
      txt2(ln, W / 2, top + fit.sz * 0.82 + i * fit.lh + (1 - e) * 26, { size: fit.sz, weight: 900, align: 'center', ls: 0.5 });
      ctx.restore();
    });

    const dy = top + blockH + 30;
    const dp = fadeIn(lt, 1.15, 0.6);
    if (dp > 0) line(W / 2 - 220 * easeOutCubic(dp), dy, W / 2 + 220 * easeOutCubic(dp), dy, 1.2, C.ink, 0.4);

    const mp = fadeIn(lt, 1.45, 0.6);
    if (mp > 0) {
      const label = `${D.disciplineZh}  ·  ${D.disciplineEn}`;
      setF(24, 600); const tw = ctx.measureText(label).width + 64;
      rect(W / 2 - tw / 2, dy + 22, tw, 52, { stroke: C.ink, lw: 1.2, alpha: mp, r: 3 });
      txt2(label, W / 2, dy + 57, { size: 24, weight: 600, align: 'center', alpha: mp, ls: 1 });
    }
    const meta = `${n} 篇手稿${dateRange ? ' · ' + dateRange : ''} · ${leanNote}`;
    txt2(meta, W / 2, dy + 118, { size: 22, color: C.soft, align: 'center', alpha: fadeIn(lt, 1.65, 0.6), ls: 1 });
  };
  story.scenes.push(scene1);
  t = +S1_DUR.toFixed(2);

  /* ---------- 第二幕 · 结果陈述 ---------- */
  const chunks = autoChunk(autoSplitSents(D.desc || ''), 235);
  const ch2 = { tag: '第一幕', roman: 'I', title: '结果陈述', en: 'THE CLAIM', meta: `Result ${D.id} · 原文摘要`, line1: '这个结果家族证明了什么' };
  const cues2 = [];
  let tt = 0.6;
  chunks.forEach((c, i) => {
    const label = i === 0 ? '核心主张' : i === 1 ? '范围与条件' : i === 2 ? '进一步结论' : '原文续';
    const zh = i === 0
      ? `核心主张涉及：${termsZh.length ? termsZh.slice(0, 4).join('、') : D.disciplineZh}。原文如下。`
      : `${label}：仍据原文摘要。`;
    const dur = autoDur(zh, c, 4.2, 14);
    cues2.push({ off: tt, dur, zh, en: c, label, end: tt + c.length });
    tt += dur + 0.3;
  });
  let S2_DUR = 0.6 + cues2.reduce((s, c) => s + c.dur, 0) + (cues2.length - 1) * 0.3 + 0.5 + 0.9;
  const plate2 = S2_DUR >= 7.4;
  const off2 = plate2 ? 2.9 : 0.55;
  if (plate2) S2_DUR += 2.35;

  const s2Chapter = addChapter(Object.assign({}, ch2));
  cues2.forEach((c, i) => addCue(t + off2 + c.off, c.dur, c.zh, c.en));
  const T2 = t;
  const scene2 = { t0: T2, draw: null };
  const fullLinesCache = { key: '' };
  scene2.draw = function (lt, gt) {
    const dur = S2_DUR;
    if (plate2 && lt < 2.8) { chapterPlate(lt, s2Chapter); return; }
    const lt2 = lt - (plate2 ? 2.8 : 0);
    const x0 = 150, maxW = 1620, top = 196, maxH = 548;
    const fit = autoFit(D.desc || '', maxW, maxH, [42, 38, 34, 30, 28, 26, 24, 22, 20, 18, 17], 14, 500);
    const lh = Math.round(fit.sz * 1.5);
    const blockH = fit.lines.length * lh;
    const y0 = top + Math.max(0, (maxH - blockH) / 2) * 0.55 + fit.sz;

    // 当前叙述到哪一句
    let activeEnd = 0;
    const gtRel = gt - T2;
    cues2.forEach(c => { if (gtRel >= off2 + c.off) activeEnd = c.end; });

    txt2('原文结果陈述', x0, 148, { size: 18, color: C.accent, weight: 700, ls: 4 });
    line(x0, 163, x0 + 92, 163, 1.5, C.accent, 0.8);
    txt2(`RESULT STATEMENT · ${D.id}`, x0 + maxW, 148, { size: 14, color: C.soft, ls: 3, align: 'right' });

    let charAcc = 0;
    fit.lines.forEach((ln, i) => {
      const start = charAcc, end = charAcc + ln.length;
      charAcc = end + 1;
      const appeared = fadeIn(lt2, 0.25 + i * 0.12, 0.55);
      if (appeared <= 0) return;
      const inked = end <= activeEnd + 2;
      ctx.save();
      ctx.globalAlpha = appeared * (inked ? 1 : 0.36);
      txt2(ln, x0, y0 + i * lh, { size: fit.sz, weight: 500, color: C.ink });
      ctx.restore();
    });
  };
  story.scenes.push(scene2); t = +(t + S2_DUR).toFixed(2);

  /* ---------- 第三幕 · 手稿拆解 ---------- */
  const ch3 = { tag: '第二幕', roman: 'II', title: '手稿拆解', en: 'THE MANUSCRIPTS', meta: `${n} manuscript${n > 1 ? 's' : ''}`, line1: n > 1 ? '同一家族的成果，如何分工' : '单篇手稿的核心摘要' };
  const cues3 = [];
  const manCues = [];
  let t3 = 0.6;
  mans.forEach((m, k) => {
    const sents = autoSplitSents(m.abstract || '');
    let first = '';
    for (const s of sents) {
      if (first && first.length + 1 + s.length > 215) break;
      first = first ? first + ' ' + s : s;
      if (first.length >= 150) break;
    }
    const zh = `第 ${k + 1}/${n} 篇手稿${m.date ? ' · ' + m.date : ''}${m.title ? '：' + m.title : ''}。`;
    const dur = autoDur(zh, first, 4.6, 9.5);
    cues3.push({ off: t3, dur, zh, en: first, k });
    manCues.push({ start: t3, end: t3 + dur, k });
    t3 += dur + 0.35;
    // 摘要有余量且手稿数不多时，补一句
    const rest = sents.join(' ').slice(first.length).trim();
    if (n <= 3 && rest.length > 60) {
      const more = rest.slice(0, 200);
      const zh2 = `第 ${k + 1} 篇摘要续。`;
      const dur2 = autoDur(zh2, more, 4.0, 8.5);
      cues3.push({ off: t3, dur: dur2, zh: zh2, en: more, k });
      t3 += dur2 + 0.35;
    }
  });
  let S3_DUR = t3 + 0.9;
  const plate3 = S3_DUR >= 7.6;
  const off3 = plate3 ? 2.9 : 0.55;
  if (plate3) S3_DUR += 2.35;
  const s3Chapter = addChapter(Object.assign({}, ch3, { t }));
  cues3.forEach(c => addCue(t + off3 + c.off, c.dur, c.zh, c.en));
  const T3 = t;
  const scene3 = { t0: T3, draw: null };
  const SHOW = Math.min(n, 6);
  function cardGeo(k, i) {
    if (k === 1) return { x: 250, y: 172, w: 1420, h: 470 };
    if (k === 2) return { x: 170 + i * 810, y: 190, w: 770, h: 400 };
    if (k === 3) return { x: 165 + i * 540, y: 185, w: 510, h: 430 };
    if (k === 4) return { x: 180 + (i % 2) * 800, y: 168 + Math.floor(i / 2) * 272, w: 760, h: 248 };
    return { x: 168 + (i % 3) * 532, y: 168 + Math.floor(i / 3) * 272, w: 504, h: 248 };
  }
  scene3.draw = function (lt, gt) {
    if (plate3 && lt < 2.8) { chapterPlate(lt, s3Chapter); return; }
    const rel = gt - T3 - off3;
    let curK = 0;
    manCues.forEach(mc => { if (rel >= mc.start) curK = mc.k; });

    for (let i = 0; i < SHOW; i++) {
      const m = mans[i], g = cardGeo(SHOW, i);
      const enter = fadeIn(rel, 0.05 + i * 0.07, 0.45);
      if (enter <= 0) continue;
      const narrated = fadeIn(rel, manCues[i].start - 0.2, 0.45);
      const isCur = i === curK;
      ctx.save();
      ctx.globalAlpha = enter * (0.3 + 0.7 * narrated);
      rect(g.x, g.y, g.w, g.h, {
        fill: 'rgba(246,239,223,.85)',
        stroke: isCur ? C.accent : C.line, lw: isCur ? 1.8 : 1.1
      });
      rect(g.x, g.y, 4, g.h, { fill: isCur ? C.accent : C.ink, alpha: 0.55 + 0.45 * narrated });
      const pad = 24;
      const big = g.h >= 340;
      txt2(`${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, g.x + pad, g.y + 34, { size: 15, color: isCur ? C.accent : C.soft, weight: 700, ls: 2, f: NUMF });
      if (m.date) txt2(m.date, g.x + g.w - pad, g.y + 34, { size: 14, color: C.soft, align: 'right', f: MONOF });

      const hasAbs = big && SHOW <= 3;
      const titleMaxH = big ? (hasAbs ? 190 : 250) : 118;
      const tf = autoFit(m.title || '', g.w - pad * 2, titleMaxH, big ? [40, 36, 32, 28, 25, 22] : [25, 23, 21, 19, 17], big ? 4 : 3, 700);
      tf.lines.forEach((ln, j) => txt2(ln, g.x + pad, g.y + 74 + j * tf.lh, { size: tf.sz, weight: 700 }));

      const metaY = g.y + g.h - 56;
      // 标签
      txt2(i === 0 && n > 1 ? '主稿' : n > 1 ? '伴随手稿' : '手稿', g.x + pad, metaY, { size: 15, color: C.soft, ls: 1 });
      if (D.hasLeanDoc) txt2('LEAN ✓', g.x + g.w - pad, metaY, { size: 14, color: C.teal, weight: 700, align: 'right', ls: 1, f: MONOF });

      if (hasAbs) {
        const absTop = g.y + 74 + tf.lines.length * tf.lh + 14;
        const absMaxH = metaY - 24 - absTop;
        const absFit = autoFit(m.abstract || '', g.w - pad * 2, absMaxH, [19, 18, 17, 16, 15], 4, 400);
        absFit.lines.forEach((ln, j) => txt2(ln, g.x + pad, absTop + j * absFit.lh, { size: absFit.sz, color: C.soft }));
      }
      ctx.restore();
    }
    if (n > SHOW) {
      txt2(`另有 ${n - SHOW} 篇手稿，完整列表见页面下方「原文与核验」`, W / 2, 762, { size: 19, color: C.soft, align: 'center', alpha: fadeIn(lt, 0.8, 0.6) });
    }
  };
  story.scenes.push(scene3); t = +(t + S3_DUR).toFixed(2);

  /* ---------- 第四幕 · 方法与边界 ---------- */
  const ch4 = { tag: '第三幕', roman: 'III', title: '方法与边界', en: 'METHOD & LIMITS', meta: '自动讲解版 · 判读依据', line1: '这部影片依据什么、不覆盖什么' };
  const s4Chapter = addChapter(Object.assign({}, ch4, { t }));
  const c4a = autoDur('判读依据：手稿摘要、目录条目与元数据，另附 Lean 文档。', `Basis: ${n} manuscript abstracts, catalog metadata${D.hasLeanDoc ? ', and a Lean formalization document.' : '; no Lean formalization document is listed.'}`, 5.4, 8);
  const c4b = autoDur('关键词：' + (termsZh.join('、') || D.disciplineZh) + '。', 'Keywords: ' + (termsEn.join(', ') || D.disciplineEn), 5.0, 8.5);
  const c4c = autoDur('原仓库声明这些是原始研究数据、非同行评议；自动讲解版只做摘要导读，不构成正确性背书。', 'The source repository calls these raw research data, not peer-reviewed; this auto-brief is a guided summary, not an endorsement.', 6.4, 9.5);
  addCue(t + 2.95, c4a,
    `判读依据：${n} 篇手稿的摘要、目录条目与元数据${D.hasLeanDoc ? '，另有 Lean 形式化文档。' : '；清单中未见 Lean 形式化文档。'}`,
    `Basis: ${n} manuscript abstract${n > 1 ? 's' : ''}, catalog metadata${D.hasLeanDoc ? ', plus a Lean formalization document.' : '; no Lean formalization document is listed.'}`);
  addCue(t + 2.95 + c4a + 0.3, c4b,
    `关键词：${termsZh.join('、') || D.disciplineZh}。`,
    `Keywords: ${termsEn.join(', ') || D.disciplineEn}.`);
  addCue(t + 2.95 + c4a + 0.3 + c4b + 0.3, c4c,
    '原仓库声明这些是原始研究数据、非同行评议；自动讲解版只做摘要导读，不构成正确性背书。',
    'The source repository calls these raw research data, not peer-reviewed; this auto-brief is a guided summary, not an endorsement.');
  const S4_DUR = 2.95 + c4a + 0.3 + c4b + 0.3 + c4c + 0.9;

  const scene4 = { t0: t, draw: null };
  scene4.draw = function (lt) {
    if (lt < 2.8) { chapterPlate(lt, s4Chapter); return; }
    const lt2 = lt - 2.8;
    const cols = 3, gap = 26, x0 = 150, totalW = 1620;
    const cw = (totalW - gap * (cols - 1)) / cols, y = 176, chh = 520;
    const panels = [
      {
        label: '关键对象 · KEY OBJECTS',
        lines: (termsZh.length ? termsZh : [D.disciplineZh]).map(s => '· ' + s)
          .concat([`· 学科：${D.disciplineZh}`]),
        accent: true
      },
      {
        label: '证据基础 · EVIDENCE',
        lines: [
          `${n} 篇手稿`, dateRange ? `日期 ${dateRange}` : '', `Lean 文档：${D.hasLeanDoc ? '已提供' : '清单中未见'}`,
          `目录编号 ${D.id} / 382`, `摘要 ${mans.reduce((s, m) => s + (m.abstract || '').length, 0)} 字符`,
        ].filter(Boolean)
      },
      {
        label: '讲解边界 · LIMITS',
        lines: ['自动讲解版 = 元数据 + 原文摘要', '不含逐行证明拆解', '方法与细节请读原文 PDF', '原始研究数据 · 非同行评议']
      }
    ];
    panels.forEach((p, i) => {
      const x = x0 + i * (cw + gap);
      const a = fadeIn(lt2, 0.2 + i * 0.3, 0.55);
      if (a <= 0) return;
      rect(x, y, cw, chh, { fill: 'rgba(246,239,223,.8)', stroke: C.line, lw: 1.2, alpha: a });
      rect(x, y, 5, chh, { fill: p.accent ? C.accent : C.ink, alpha: a });
      txt2(p.label, x + 28, y + 46, { size: 16, color: C.accent, weight: 700, ls: 2.5, alpha: a });
      line(x + 28, y + 62, x + cw - 28, y + 62, 1, C.line, 1, a);
      let ly = y + 102;
      p.lines.forEach((ln, j) => {
        const la = fadeIn(lt2, 0.45 + i * 0.3 + j * 0.1, 0.5);
        if (la <= 0) return;
        const lf = autoFit(ln, cw - 56, 200, [23, 22, 21, 20, 19, 18, 17], 3, i === 0 ? 700 : 400);
        lf.lines.forEach((s, k) => {
          txt2(s, x + 28, ly + k * lf.lh, { size: lf.sz, weight: i === 0 ? 700 : 400, color: i === 0 ? C.ink : C.soft, alpha: a * la });
        });
        ly += lf.lines.length * lf.lh + 12;
      });
    });
    txt2(`openai/math  ·  ${D.id}  ·  ${D.disciplineEn}`, W / 2, 742, { size: 19, color: C.soft, align: 'center', ls: 3, alpha: fadeIn(lt2, 1.4, 0.6) });
  };
  story.scenes.push(scene4); t += S4_DUR;

  story.duration = +t.toFixed(1);
  story.hudMarks = [[0, D.id], [S1_DUR, '陈述'], [story.chapters[2].t, '手稿'], [story.chapters[3].t, '边界']];
  story.beats = story.chapters.slice(1).map(c => [+(c.t + 0.35).toFixed(2), 960, 470, 52]);
  return story;
}

window.buildAutoStory = buildAutoStory;
if (window.AUTO_DATA) window.STORY = buildAutoStory(window.AUTO_DATA);
