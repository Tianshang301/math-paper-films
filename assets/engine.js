/* ============================================================
   纸上数学纪录片 · 通用渲染引擎
   纸面视觉系统 + 确定性 render(t) 时间函数
   ============================================================ */
"use strict";
const W = 1920, H = 1080;
const C = {
  paper:'#F1E8D7', paperDeep:'#E4D6BB', paper2:'#EAE0C8',
  ink:'#2E2721', soft:'rgba(46,39,33,.62)', faint:'rgba(46,39,33,.4)',
  line:'rgba(46,39,33,.28)', accent:'#B5482C', teal:'#2E5A66', warm:'#C9822F'
};
const FONT = `Georgia,'Times New Roman','Noto Serif SC','Source Han Serif SC','Songti SC','STSong','SimSun',serif`;
const NUMF = `Georgia,'Times New Roman',serif`;
const MONOF = `Consolas,Menlo,'Courier New',monospace`;

const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,p)=>a+(b-a)*p;
const mod=(a,b)=>((a%b)+b)%b;
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const easeOutCubic=p=>1-Math.pow(1-p,3);
const easeInOutCubic=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const fadeIn=(lt,t0,dur)=>easeOutCubic(clamp((lt-t0)/dur,0,1));
const segA=(lt,a,b,fi=.45,fo=.3)=>clamp((lt-a)/fi,0,1)*clamp((b-lt)/fo,0,1);
const cu=(lt,t0,dur,target)=>Math.round(target*easeOutCubic(clamp((lt-t0)/dur,0,1)));

let ctx=null;
function initEngine(canvas){
  ctx=canvas.getContext('2d');
  makeNoise();makeVignette();
  initMath();initSub();
  return ctx;
}

/* ---------- KaTeX 公式层 ----------
   画布排不了 TeX：公式由 KaTeX 排成 HTML，绝对定位在画布之上的矢量层里，
   每帧由 tex() 按分镜时间同步透明度；未被当帧触及的公式自动隐藏。 */
const MATH_K=0.94;
let mathLayer=null,mathSpace=null;
const mathItems=new Map();
let mathFrameId=0;
let subLayer=null,subSpace=null,subBox=null,subZh=null,subEn=null,subKey='',subCache=new Map();
function fitMath(){
  if(mathSpace&&mathLayer){const st=mathLayer.parentElement;if(st)mathSpace.style.transform=`scale(${st.clientWidth/W})`;}
  if(subSpace&&subLayer){const st=subLayer.parentElement;if(st)subSpace.style.transform=`scale(${st.clientWidth/W})`;}
}
function initMath(){
  mathLayer=document.getElementById('mathLayer');
  mathSpace=document.getElementById('mathSpace');
  window.addEventListener('resize',fitMath);
  fitMath();
}
function mathBegin(){mathFrameId++;}
function mathEnd(t,sweepTimes){
  if(!mathSpace)return;
  for(const it of mathItems.values()){
    if(it.frame!==mathFrameId){it.el.style.visibility='hidden';it.el.style.opacity=0;}
  }
  // 章节墨扫转场期间遮住公式层
  let occ=false;
  for(const tc of sweepTimes||[]){if(t>=tc-.85&&t<=tc+.55){occ=true;break;}}
  mathSpace.style.opacity=occ?'0':'1';
}
function tex(str,x,y,o={}){
  if(!mathSpace||typeof katex==='undefined')return;
  const{size=26,color=C.ink,align='left',alpha=1,display=false,dy=0,pad=0}=o;
  const px=Math.round(size*MATH_K*100)/100;
  const key=`${x}|${(y+dy).toFixed(1)}|${px}|${align}|${color}|${display?1:0}|${str}`;
  let it=mathItems.get(key);
  if(!it){
    const el=document.createElement('span');el.className='mathitem';
    el.style.left=x+'px';el.style.top=(y+dy)+'px';
    el.style.fontSize=px+'px';el.style.color=color;
    try{
      katex.render(str,el,{displayMode:display,throwOnError:false,strict:'ignore',trust:true});
    }catch(e){el.textContent=str;}
    const tx=align==='center'?'-50%':align==='right'?'-100%':'0';
    el.style.transform=`translate(${tx},-50%)`;
    mathSpace.appendChild(el);
    it={el,frame:0};
    mathItems.set(key,it);
  }
  if(it.frame!==mathFrameId){it.el.style.visibility='visible';it.frame=mathFrameId;}
  it.el.style.opacity=clamp(alpha,0,1);
}
/* 以文字基线 y 为参照调用 KaTeX（与 txt2 的位置习惯一致） */
function mtex(str,x,y,o={}){
  tex(str,x,y-Math.round((o.size||26)*0.34),o);
}
function setF(size,weight=400,f=FONT){ctx.font=`${weight} ${size}px ${f}`;}
function tracked(str,x,y,ls,align='left'){
  const chars=[...str],ws=chars.map(c=>ctx.measureText(c).width);
  const total=ws.reduce((s,w)=>s+w,0)+ls*(chars.length-1);
  let cx=align==='center'?x-total/2:align==='right'?x-total:x;
  chars.forEach((c,i)=>{ctx.fillText(c,cx,y);cx+=ws[i]+ls;});
}
function txt2(str,x,y,o={}){
  const{size=28,weight=400,color=C.ink,align='left',ls=0,alpha=1,f=FONT}=o;
  ctx.save();ctx.globalAlpha*=alpha;setF(size,weight,f);
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';
  if(ls)tracked(str,x,y,ls,align);else ctx.fillText(str,x,y);
  ctx.restore();
}
const txt=(str,x,y,o)=>txt2(str,x,y,o);
function line(x1,y1,x2,y2,w=1,color=C.ink,alpha=1){
  ctx.save();ctx.globalAlpha*=alpha;ctx.strokeStyle=color;ctx.lineWidth=w;
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();
}
function circle(x,y,r,o={}){
  const{fill=null,stroke=null,lw=1,alpha=1}=o;
  ctx.save();ctx.globalAlpha*=alpha;ctx.beginPath();ctx.arc(x,y,Math.max(0.1,r),0,7);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
  ctx.restore();
}
function rrPath(x,y,w,h,r){
  r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function rect(x,y,w,h,o={}){
  const{fill=null,stroke=null,lw=1,alpha=1,r=0}=o;
  ctx.save();ctx.globalAlpha*=alpha;rrPath(x,y,w,h,r);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
  ctx.restore();
}
function num(val,x,y,size,o={}){
  const{color=C.ink,align='center',weight=900,alpha=1,f=NUMF}=o;
  ctx.save();ctx.globalAlpha*=alpha;ctx.font=`${weight} ${size}px ${f}`;
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';
  ctx.fillText(val,x,y);ctx.restore();
}
function titleRise(str,x,y,size,lt,t0,o={}){
  const{align='center',ls=.08,weight=900,color=C.ink,dur=.55,gap=.07}=o;
  const base=ctx.globalAlpha;
  const chars=[...str];setF(size,weight);
  const ws=chars.map(c=>ctx.measureText(c).width);
  const total=ws.reduce((a,b)=>a+b,0)+ls*size*(chars.length-1);
  let cx=align==='center'?x-total/2:align==='right'?x-total:x;
  ctx.fillStyle=color;ctx.textAlign='left';ctx.textBaseline='alphabetic';
  chars.forEach((c,i)=>{
    const p=clamp((lt-t0-i*gap)/dur,0,1);
    if(p>0){const e=easeOutCubic(p);ctx.globalAlpha=base*e;ctx.fillText(c,cx,y+(1-e)*30);}
    cx+=ws[i]+ls*size;
  });
  ctx.globalAlpha=base;
}
function block(lt,a,b,fn){
  const al=segA(lt,a,b,.4,.25);
  if(al<=0)return;ctx.save();ctx.globalAlpha=al;fn();ctx.restore();
}

/* ---------- 纸面 / 尘埃 / 暗角 ---------- */
let noiseCv,vigCv;
function makeNoise(){
  noiseCv=document.createElement('canvas');noiseCv.width=noiseCv.height=512;
  const g=noiseCv.getContext('2d'),id=g.createImageData(512,512);
  for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;
    id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}
  g.putImageData(id,0,0);
}
function makeVignette(){
  vigCv=document.createElement('canvas');vigCv.width=W;vigCv.height=H;
  const g=vigCv.getContext('2d');
  const rg=g.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.95);
  rg.addColorStop(0,'rgba(96,74,44,0)');rg.addColorStop(1,'rgba(96,74,44,0.14)');
  g.fillStyle=rg;g.fillRect(0,0,W,H);
}
function drawPaper(t){
  ctx.fillStyle=C.paper;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.05;
  const ox=mod(t*7,512),oy=mod(t*3,512);
  for(let y=-oy;y<H;y+=512)for(let x=-ox;x<W;x+=512)ctx.drawImage(noiseCv,x,y);
  ctx.restore();ctx.drawImage(vigCv,0,0);
}
function drawDust(t){
  ctx.save();ctx.fillStyle=C.ink;
  for(let i=0;i<26;i++){
    const sx=(hash(i*3.7)*1.2-.1)*W,sy=(hash(i*9.1)*1.2-.1)*H;
    const vx=(hash(i*1.3)-.5)*22,vy=-(4+hash(i*2.9)*14);
    const x=mod(sx+vx*t,W*1.2)-W*.1,y=mod(sy+vy*t,H*1.2)-H*.1;
    ctx.globalAlpha=.05+hash(i*4.3)*.09;
    ctx.beginPath();ctx.arc(x,y,.9+hash(i*6.1)*1.6,0,7);ctx.fill();
  }
  ctx.restore();
}
function drawBeats(t,beats){
  for(const[bt,bx,by,n]of beats||[]){
    if(t<bt-.1||t>bt+2.3)continue;
    for(let i=0;i<n;i++){
      const r1=hash(i*13.7+bt*31),r2=hash(i*7.1+bt*17),r3=hash(i*3.3+bt*7),
            r4=hash(i*11.9+bt*3),r5=hash(i*5.7+bt*29);
      const birth=bt+r1*.16,life=.7+r2*.9,age=t-birth;
      if(age<0||age>life)continue;
      const k=age/life,ang=r3*Math.PI*2,d=(90+r4*330)*age*(1-.5*k);
      const x=bx+Math.cos(ang)*d,y=by+Math.sin(ang)*d-30*k*k;
      ctx.save();ctx.globalAlpha=Math.pow(1-k,1.7)*.85;
      ctx.fillStyle=r5>.72?C.accent:C.ink;
      ctx.beginPath();ctx.arc(x,y,(2+r5*3.4)*(1-.5*k),0,7);ctx.fill();ctx.restore();
    }
  }
}
function drawSweep(t,times){
  for(const tc of times){
    const a=tc-.85,b=tc+.55;
    if(t<a||t>b)continue;
    let x0=0,x1=W;
    if(t<tc)x1=W*easeInOutCubic((t-a)/.85);
    else x0=W*easeInOutCubic((t-tc)/.55);
    if(x1<=x0)continue;
    const ph=tc*7.3;
    const wob=y=>34*Math.sin(y*.011+ph)+16*Math.sin(y*.037+ph*1.7);
    ctx.save();ctx.globalAlpha=.97;ctx.fillStyle=C.paperDeep;
    ctx.beginPath();ctx.moveTo(x0,-10);
    for(let y=-10;y<=H+10;y+=26)ctx.lineTo(x1+wob(y),y);
    for(let y=H+10;y>=-10;y-=26)ctx.lineTo(x0-wob(y)*.6,y);
    ctx.closePath();ctx.fill();ctx.restore();
  }
}
function curChapter(t,chapters){
  let c=chapters[0];for(const ch of chapters)if(t>=ch.t)c=ch;return c;
}
function chapLabelOf(ch){return ch.title?`${ch.tag} · ${ch.title}`:ch.tag;}
function drawHUD(t,story){
  let a=fadeIn(t,.2,1.6);
  if(t>story.duration-4)a*=clamp((story.duration-t)/4,0,1);
  if(a<=.01)return;
  ctx.save();ctx.globalAlpha=a;
  line(90,88,W-90,88,1,C.ink,.3);line(90,H-88,W-90,H-88,1,C.ink,.3);
  txt(story.hudTitle,90,62,{size:24,weight:900});
  setF(24,900);const hudW=ctx.measureText(story.hudTitle).width;
  txt2(story.hudEn,90+hudW+28,61,{size:13,color:C.soft,ls:3.5});
  const mark=story.hudMarks||[];let idx=0;
  for(let i=0;i<mark.length;i++)if(t>=mark[i][0])idx=i;
  if(mark.length){
    const[mt,label]=mark[idx];
    ctx.save();ctx.beginPath();ctx.rect(W-620,8,530,80);ctx.clip();
    ctx.font=`900 46px ${NUMF}`;ctx.fillStyle=C.ink;ctx.textAlign='right';ctx.textBaseline='alphabetic';
    if(idx>0&&t-mt<.5){
      const p=easeInOutCubic((t-mt)/.5);
      ctx.globalAlpha=1-p;ctx.fillText(mark[idx-1][1],W-90,66-p*46);
      ctx.globalAlpha=p;ctx.fillText(label,W-90,110-p*46);
    }else{ctx.globalAlpha=1;ctx.fillText(label,W-90,66);}
    ctx.restore();
  }
  const ch=curChapter(t,story.chapters);
  txt(chapLabelOf(ch),90,H-52,{size:21,color:C.soft,ls:2});
  const mm=String(Math.floor(t/60)).padStart(2,'0'),ss=String(Math.floor(t%60)).padStart(2,'0'),
        ff=String(Math.floor((t%1)*30)).padStart(2,'0');
  txt2(`${mm}:${ss}:${ff}`,W-90,H-52,{size:20,color:C.soft,align:'right',f:MONOF});
  ctx.restore();
}

/* ---------- 中英双语字幕（HTML 图层，支持 $...$ 行内公式） ----------
   字幕文本用 $...$ 包裹 TeX，交给 KaTeX 与中文混排；外层坐标系与公式层一致，
   随舞台等比缩放。字幕框、双语两行、淡入淡出沿用原 Canvas 版的版式。 */
function htmlEscape(s){
  return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
function texInline(md){
  try{
    if(typeof katex!=='undefined'){
      return katex.renderToString(md,{displayMode:false,throwOnError:true,strict:'ignore',trust:true});
    }
  }catch(e){}
  return '<span class="texraw">'+htmlEscape('$'+md+'$')+'</span>';
}
function richText(str){
  str=String(str==null?'':str);
  if(subCache.has(str))return subCache.get(str);
  // 以未转义的 $ 分隔行内公式；\$ 视为字面美元符
  const parts=str.split(/(?<!\\)\$/);
  let html='';
  if(parts.length===1){html=htmlEscape(str.replace(/\\\$/g,'$'));}
  else{
    parts.forEach((p,i)=>{
      if(i%2===0)html+=htmlEscape(p.replace(/\\\$/g,'$'));
      else html+=texInline(p);
    });
  }
  if(subCache.size>600)subCache.clear();
  subCache.set(str,html);
  return html;
}
window.renderRich=richText;
window.__fitLayers=fitMath;
function initSub(){
  const st=document.getElementById('cv')&&document.getElementById('cv').parentElement;
  if(!st)return;
  subLayer=document.createElement('div');subLayer.className='sublayer';subLayer.id='subLayer';
  subSpace=document.createElement('div');subSpace.className='subspace';subSpace.id='subSpace';
  subBox=document.createElement('div');subBox.className='subbox';
  subZh=document.createElement('div');subZh.className='zh';
  subEn=document.createElement('div');subEn.className='en';
  subBox.appendChild(subZh);subBox.appendChild(subEn);
  subSpace.appendChild(subBox);subLayer.appendChild(subSpace);st.appendChild(subLayer);
  fitMath();
}

/* ---------- 中英双语字幕（旧 Canvas 版，保留作无 sublayer 时的后备） ---------- */
function wrapLines(str,maxW,size,weight=400,f=FONT){
  setF(size,weight,f);
  const words=str.split(/(\s+)/);
  const lines=[];let cur='';
  const flush=()=>{if(cur.trim())lines.push(cur.trim());cur='';};
  for(let w of words){
    if(!w)continue;
    const test=cur+w;
    if(ctx.measureText(test).width<=maxW){cur=test;continue;}
    if(cur.trim()){flush();if(/^\s+$/.test(w))continue;}
    // 单个 token 超宽：逐字切分
    if(ctx.measureText(w).width>maxW){
      for(const ch of [...w]){
        if(ctx.measureText(cur+ch).width>maxW){flush();cur=ch;}
        else cur+=ch;
      }
    }else cur=w.trimStart();
  }
  flush();return lines;
}
function drawSubtitle(t,story){
  let cue=null;
  for(const c of story.cues)if(t>=c.t&&t<c.end)cue=c;
  if(subBox){
    const mode=window.__subMode||'both';
    let al=0;
    if(cue)al=clamp((t-cue.t)/.28,0,1)*clamp((cue.end-t)/.28,0,1);
    subBox.style.opacity=al.toFixed(3);
    if(!cue||al<=.001)return;
    const key=mode+'|'+cue.zh+'|'+cue.en;
    if(key!==subKey){
      subKey=key;
      const showZh=(mode==='both'||mode==='zh'),showEn=(mode==='both'||mode==='en');
      subBox.style.display='flex';
      subZh.style.display=showZh?'block':'none';
      subEn.style.display=showEn?'block':'none';
      subZh.innerHTML=showZh?richText(cue.zh):'';
      subEn.innerHTML=(showEn&&cue.en)?richText(cue.en):'';
      subBox.classList.remove('tight','tighter');
      // 版面自适应：超出字幕框高度就逐级缩小字号
      if(subBox.scrollHeight>198)subBox.classList.add('tight');
      if(subBox.scrollHeight>198)subBox.classList.add('tighter');
    }
    return;
  }
  const mode=window.__subMode||'both';
  const al=clamp((t-cue.t)/.28,0,1)*clamp((cue.end-t)/.28,0,1);
  if(al<=.01)return;
  ctx.save();ctx.globalAlpha=al;
  rect(90,792,W-180,180,{fill:'rgba(241,232,215,.94)',stroke:C.line,lw:1});
  rect(90,792,5,180,{fill:C.accent});
  // 自适应字号：优先单行，过长再降字号，仍过长才换行
  function fit(str,maxW,sizes,weight){
    for(const s of sizes){setF(s,weight);if(ctx.measureText(str).width<=maxW)return s;}
    return sizes[sizes.length-1];
  }
  let zs=31,zh=[];
  if(mode==='both'||mode==='zh'){
    zs=fit(cue.zh,1660,[31,30,29,28,27,26],600);
    zh=wrapLines(cue.zh,1660,zs,600);
  }
  let es=21,en=[];
  if(mode==='both'||mode==='en'){
    es=fit(cue.en,1660,[21,20,19,18],400);
    en=wrapLines(cue.en,1660,es,400);
  }
  const zl=zh.length,el=en.length,zGap=Math.round(zs*1.24),eGap=Math.round(es*1.3);
  if(zl){
    const zy=el?(zl>1?838:864):(zl>1?854:884);
    zh.forEach((s,i)=>txt(s,W/2,zy+i*zGap,{size:zs,weight:600,align:'center'}));
  }
  if(el){
    const ey=zl?838+(zl-1)*zGap+zGap+16:(el>1?862:890);
    en.forEach((s,i)=>txt(s,W/2,ey+i*eGap,{size:es,color:C.soft,align:'center',f:FONT}));
  }
  ctx.restore();
}

/* ---------- 章节大标题板 ---------- */
function chapterPlate(lt,ch){
  const bx=860;
  ctx.save();ctx.globalAlpha=.15*fadeIn(lt,.1,1);
  ctx.font=`400 400px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.strokeText(ch.roman,400,520);
  ctx.restore();
  txt(ch.tag,bx,300,{size:22,color:C.accent,weight:700,ls:7});
  const lp=fadeIn(lt,.55,.8);
  if(lp>0)line(bx,326,bx+300*easeOutCubic(lp),326,1,C.ink,.35);
  titleRise(ch.title,bx,456,100,lt,.35,{align:'left',ls:.05});
  txt2(ch.en,bx,516,{size:22,color:C.soft,ls:6});
  const mp=fadeIn(lt,1.05,.6);
  if(mp>0&&ch.meta){
    ctx.save();ctx.globalAlpha=mp;setF(24);
    const w=ctx.measureText(ch.meta).width+64;
    rrPath(bx,550,w,56,4);ctx.strokeStyle=C.ink;ctx.lineWidth=1.2;ctx.stroke();
    ctx.restore();
    txt2(ch.meta,bx+32,588,{size:24,alpha:mp});
  }
  const l2=fadeIn(lt,1.5,.7);
  if(l2>0&&ch.line1)txt2(ch.line1,bx,672,{size:30,color:C.soft,alpha:l2});
}

/* ---------- 数学讲解专用图形组件 ---------- */
function cardFrame(x,y,w,h,lt,t0,{accent=false,label=''}={}){
  const a=fadeIn(lt,t0,.5);
  if(a<=0)return;
  rect(x,y,w,h,{fill:'rgba(246,239,223,.75)',stroke:C.line,lw:1.2,alpha:a});
  if(accent)rect(x,y,5,h,{fill:C.accent,alpha:a});
  if(label)txt2(label,x+26,y+42,{size:18,color:C.accent,weight:700,ls:3,alpha:a});
}
/* 复平面临界带：0 ≤ Re s ≤ 1 */
function drawStrip(lt,{x=340,y=180,w=1240,h=540,boundary=null,boundaryLabel=null,showRH=true,showZeros=true,
                      regionTop=null,regionLabel='',title=''}={}){
  const a=fadeIn(lt,.2,.6);
  ctx.save();ctx.globalAlpha=a;
  const sx=v=>x+v*w, sy=v=>y+v*h;
  rect(x,y,w,h,{fill:'rgba(228,214,187,.45)',stroke:C.line,lw:1.2});
  // 带内浅色分区
  rect(sx(.5),y,w*.5,h,{fill:'rgba(241,232,215,.6)'});
  if(regionTop!==null){
    const rw=(1-regionTop)*w;
    rect(sx(regionTop),y,rw,h,{fill:'rgba(181,72,44,.09)'});
    const p=fadeIn(lt,1.5,.7);
    line(sx(regionTop),y,sx(regionTop),y+h*p,3,C.accent,p);
    txt2(regionLabel||`Re s > ${regionTop}`,sx(1)-12,y+38,{size:17,color:C.accent,weight:700,align:'right',alpha:p});
  }
  if(boundary!==null){
    const p=fadeIn(lt,1.2,.7);
    line(sx(boundary),y,sx(boundary),y+h*p,2.5,C.accent,p);
    txt2(`Re s = ${boundaryLabel||boundary}`,sx(boundary)-14,y+h-18,{size:22,color:C.accent,align:'right',weight:700,alpha:p});
  }
  if(showRH){
    ctx.save();ctx.setLineDash([10,10]);
    line(sx(.5),y,sx(.5),y+h,1.6,C.teal,.85);ctx.restore();
    txt2('RH  Re s = 1/2',sx(.5)+14,y+38,{size:20,color:C.teal,weight:700});
  }
  line(sx(1),y,sx(1),y+h,2.2,C.ink,.75);
  if(regionTop===null)txt2('Re s = 1',sx(1)-14,y+38,{size:20,align:'right',weight:700});
  txt2('0',sx(0),y+h+34,{size:20,color:C.soft,align:'center'});
  txt2('1/2',sx(.5),y+h+34,{size:20,color:C.soft,align:'center'});
  txt2('1',sx(1),y+h+34,{size:20,color:C.soft,align:'center'});
  txt2('Im s ↑',x-22,y+34,{size:18,color:C.soft,align:'right'});
  // 极点 s = 1
  circle(sx(1),y+h*.5,7,{fill:C.ink,alpha:.8});
  txt2('s = 1 极点',sx(1)-18,y+h*.5+30,{size:17,color:C.soft,align:'right'});
  if(showZeros){
    for(let i=0;i<20;i++){
      const zx=.52+hash(i*3.1)*.46, zy=.12+hash(i*7.7)*.78;
      const forbidden=boundary!==null&&zx>boundary;
      const p=fadeIn(lt,1.8+i*.04,.45);
      ctx.save();ctx.globalAlpha=a*p*(forbidden?.12:.65);
      circle(sx(zx),sy(zy),5,{fill:forbidden?C.accent:C.ink});
      ctx.restore();
    }
  }
  if(title)txt2(title,x,y-28,{size:24,weight:700,ls:2});
  ctx.restore();
}
/* 公式卡 */
function formulaCard(x,y,w,h,main,sub,lt,t0,{accent=false,mainSize=64}={}){
  const a=fadeIn(lt,t0,.6);
  if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;
  rect(x,y,w,h,{fill:'rgba(246,239,223,.9)',stroke:accent?C.accent:C.line,lw:accent?1.8:1.2});
  if(accent)rect(x,y,w,5,{fill:C.accent});
  num(main,x+w/2,y+h*.55,mainSize,{color:accent?C.accent:C.ink});
  if(sub)txt2(sub,x+w/2,y+h-28,{size:20,color:C.soft,align:'center',ls:1});
  ctx.restore();
}
/* 步骤卡 + 连线 */
function stepCard(x,y,w,h,numStr,title,body,lt,t0,{accent=false}={}){
  const a=fadeIn(lt,t0,.55);
  if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;
  rect(x,y,w,h,{fill:'rgba(246,239,223,.82)',stroke:C.line,lw:1.2});
  rect(x,y,4,h,{fill:accent?C.accent:C.ink});
  txt2(numStr,x+22,y+44,{size:22,color:C.accent,weight:700,f:NUMF});
  txt2(title,x+22,y+84,{size:27,weight:700});
  if(body){
    const ls=wrapLines(body,w-44,20,400);
    ls.forEach((s,i)=>txt(s,x+22,y+126+i*30,{size:20,color:C.soft}));
  }
  ctx.restore();
}
/* 箭头 */
function arrow(x1,y1,x2,y2,lt,t0,{color=C.ink,lw=2}={}){
  const p=fadeIn(lt,t0,.5);
  if(p<=0)return;
  const ex=lerp(x1,x2,p),ey=lerp(y1,y2,p);
  ctx.save();ctx.globalAlpha=p;
  line(x1,y1,ex,ey,lw,color,.8);
  const ang=Math.atan2(y2-y1,x2-x1);
  line(ex,ey,ex-14*Math.cos(ang-.45),ey-14*Math.sin(ang-.45),lw,color,.8);
  line(ex,ey,ex-14*Math.cos(ang+.45),ey-14*Math.sin(ang+.45),lw,color,.8);
  ctx.restore();
}

/* ---------- 总渲染入口 ---------- */
function render(t,story){
  t=clamp(t,0,story.duration);
  mathBegin();
  drawPaper(t);drawDust(t);drawBeats(t,story.beats);
  let sc=story.scenes[0];
  for(const s of story.scenes)if(t>=s.t0)sc=s;
  sc.draw(t-sc.t0,t);
  const sweepTimes=story.chapters.slice(1).map(c=>c.t);
  drawSweep(t,sweepTimes);
  mathEnd(t,sweepTimes);
  drawHUD(t,story);
  drawSubtitle(t,story);
}
