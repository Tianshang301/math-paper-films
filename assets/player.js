/* ============================================================
   通用播放器 UI · 章节刻度 / 双语字幕切换 / 讲稿跳转
   ============================================================ */
"use strict";
function mountPlayer(story){
  const cv=document.getElementById('cv');
  initEngine(cv);
  const btnPlay=document.getElementById('btnPlay'),
        icoPlay=document.getElementById('icoPlay'),icoPause=document.getElementById('icoPause'),
        timeLabel=document.getElementById('timeLabel'),track=document.getElementById('track'),
        trackFill=document.getElementById('trackFill'),trackThumb=document.getElementById('trackThumb'),
        chapLabel=document.getElementById('chapLabel');
  const D=story.duration;
  document.getElementById('totalTime').textContent=fmtTime(D);
  let tCur=0,playing=false,seeking=false,lastTs=performance.now();
  function fmtTime(s){const m=String(Math.floor(s/60)).padStart(2,'0'),z=String(Math.floor(s%60)).padStart(2,'0');return `${m}:${z}`;}
  function setPlaying(p){
    playing=p;
    icoPlay.style.display=p?'none':'block';
    icoPause.style.display=p?'block':'none';
  }
  function syncUI(){
    const p=tCur/D*100;
    trackFill.style.width=p+'%';trackThumb.style.left=p+'%';
    timeLabel.textContent=fmtTime(tCur);
    chapLabel.textContent=chapLabelOf(curChapter(tCur,story.chapters));
  }
  function seek(v){tCur=clamp(v,0,D);render(tCur,story);syncUI();}
  function frame(ts){
    if(playing){
      tCur+=Math.min(.05,(ts-lastTs)/1000);
      if(tCur>=D){tCur=D;setPlaying(false);}
      render(tCur,story);syncUI();
    }
    lastTs=ts;requestAnimationFrame(frame);
  }
  btnPlay.addEventListener('click',()=>{if(tCur>=D)tCur=0;setPlaying(!playing);});
  document.addEventListener('keydown',e=>{
    if(e.code==='Space'){e.preventDefault();if(tCur>=D)tCur=0;setPlaying(!playing);}
    if(e.code==='ArrowLeft')seek(tCur-5);
    if(e.code==='ArrowRight')seek(tCur+5);
  });
  function seekFromEvent(e){
    const r=track.getBoundingClientRect();
    seek(clamp((e.clientX-r.left)/r.width,0,1)*D);
  }
  track.addEventListener('pointerdown',e=>{seeking=true;track.setPointerCapture(e.pointerId);seekFromEvent(e);});
  track.addEventListener('pointermove',e=>{if(seeking)seekFromEvent(e);});
  track.addEventListener('pointerup',()=>seeking=false);
  story.chapters.forEach(ch=>{
    const tick=document.createElement('div');
    tick.className='tick';tick.style.left=(ch.t/D*100)+'%';
    tick.title=chapLabelOf(ch);
    tick.addEventListener('pointerdown',e=>{e.stopPropagation();seek(ch.t+.01);});
    track.appendChild(tick);
  });
  // 字幕模式
  const seg=document.getElementById('segSub');
  if(seg){
    seg.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      seg.querySelectorAll('button').forEach(x=>x.classList.remove('on'));
      b.classList.add('on');window.__subMode=b.dataset.v;render(tCur,story);
    });
  }
  // 讲稿列表
  const list=document.getElementById('scriptList');
  if(list){
    story.cues.forEach(c=>{
      const li=document.createElement('li');li.dataset.t=c.t;
      li.innerHTML=`<span class="ts">${fmtTime(c.t)}</span><div><div class="zh"></div><div class="en"></div></div>`;
      li.querySelector('.zh').textContent=c.zh;
      li.querySelector('.en').textContent=c.en;
      li.addEventListener('click',()=>{seek(c.t+.01);window.scrollTo({top:0,behavior:'smooth'});});
      list.appendChild(li);
    });
  }
  // 章节目录
  const chList=document.getElementById('chapterList');
  if(chList){
    story.chapters.forEach(ch=>{
      const li=document.createElement('li');li.dataset.t=ch.t;
      li.innerHTML=`<span class="ts">${fmtTime(ch.t)}</span><div><div class="zh"></div><div class="en"></div></div>`;
      li.querySelector('.zh').textContent=`${ch.tag} · ${ch.title}`;
      li.querySelector('.en').textContent=`${ch.en} — ${ch.meta||''}`;
      li.addEventListener('click',()=>{seek(ch.t+.01);window.scrollTo({top:0,behavior:'smooth'});});
      chList.appendChild(li);
    });
  }
  const qT=parseFloat(new URLSearchParams(location.search).get('t')||'0');
  if(!isNaN(qT)&&qT>0)seek(qT);else{render(0,story);syncUI();}
  // KaTeX 字体加载完成后重排一帧，避免首帧回退字形
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{render(tCur,story);}catch(e){}});
  requestAnimationFrame(frame);
  // 暴露给外部调试
  window.__player={seek,get t(){return tCur;}};
}

window.fmtTime=s=>{const m=String(Math.floor(s/60)).padStart(2,'0'),z=String(Math.floor(s%60)).padStart(2,'0');return `${m}:${z}`;};
