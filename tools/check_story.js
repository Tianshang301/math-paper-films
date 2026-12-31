#!/usr/bin/env node
/* 无浏览器渲染自检：用假 Canvas 上下文跑完每期的全部时间轴，抓运行时异常。
   用法：node tools/check_story.js 006 014 382     （不带参数则检查全部 006–382） */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const engineSrc = fs.readFileSync(path.join(ROOT, 'assets/engine.js'), 'utf8');
const autoSrc = fs.readFileSync(path.join(ROOT, 'assets/auto.js'), 'utf8');

class CtxStub {
  constructor() { this.font = '10px serif'; }
  measureText(t) { const m = /(\d+(?:\.\d+)?)px/.exec(this.font); const sz = m ? +m[1] : 10; return { width: String(t).length * sz * 0.56 }; }
  createImageData(w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; }
  putImageData() {}
  createRadialGradient() { return { addColorStop() {} }; }
  drawImage() {}
  save() {} restore() {} beginPath() {} closePath() {} arc() {} fill() {} stroke() {}
  fillRect() {} strokeRect() {} moveTo() {} lineTo() {} arcTo() {} rect() {} clip() {}
  fillText() {} strokeText() {} setLineDash() {}
}

function makeGlobals() {
  const ctxStub = new CtxStub();
  const canvasStub = () => ({ width: 0, height: 0, getContext: () => ctxStub });
  const doc = { createElement: tag => (tag === 'canvas' ? canvasStub() : {}) };
  const win = { __subMode: 'both' };
  return { ctxStub, doc, win };
}

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const autoIds = catalog.families.map(f => f.id).filter(id => +id > 5);
const episodes = process.argv.slice(2).length ? process.argv.slice(2) : autoIds;

let fails = 0, checked = 0;
const durations = [];
for (const ep of episodes) {
  const g = makeGlobals();
  globalThis.window = g.win;
  globalThis.document = g.doc;
  const storySrc = fs.readFileSync(path.join(ROOT, 'stories', ep + '.js'), 'utf8');
  const code = '(function(){\n' + engineSrc + '\n' + storySrc + '\n' + autoSrc +
    '\n;globalThis.__render = render; globalThis.__init = initEngine; globalThis.__STORY = window.STORY;\n})();';
  try {
    vm.runInThisContext(code, { filename: ep + '.js' });
    const S = globalThis.__STORY;
    globalThis.__init({ getContext: () => g.ctxStub });
    const step = 0.5;
    for (let t = 0; t <= S.duration + 0.01; t += step) {
      globalThis.__render(t, S);
    }
    // 字幕结构检查
    for (const c of S.cues) {
      if (!(c.end > c.t)) throw new Error('bad cue timing at ' + c.t);
      if (!c.zh || !c.en) throw new Error('empty subtitle at ' + c.t);
    }
    durations.push(S.duration);
    checked++;
  } catch (e) {
    fails++;
    console.log('FAIL', ep, '::', e.message);
  }
}
if (durations.length) {
  console.log(`checked ${checked} episodes, failed ${fails}, duration ${Math.min(...durations)}–${Math.max(...durations)}s (avg ${(durations.reduce((a, b) => a + b, 0) / durations.length).toFixed(1)}s)`);
}
process.exit(fails ? 1 : 0);
