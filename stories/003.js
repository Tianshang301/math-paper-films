/* ============================================================
   第 003 期 · 准黎曼猜想（The Quasi-Riemann Hypothesis）
   分镜脚本：每期只需替换本文件，复用 engine.js + player.js
   依据：openai/math · The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf
   ============================================================ */
window.STORY = {
  id:'003',
  duration:180,
  hudTitle:'论文讲解 · 003',
  hudEn:'PAPER EXPLAINER · NUMBER THEORY',
  hudMarks:[[0,'1896'],[12,'1859 — 2026'],[32,'7/8'],[54,'β*'],[78,'c n³'],[102,'11/12'],[126,'7/8'],[152,'OPEN']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',            en:'',                          meta:'',                   line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'问题从何而来', en:'THE QUESTION',              meta:'1859 — 2026 · 临界带', line1:'为什么需要一条统一的零点禁区'},
    {t:32,  tag:'第二幕', roman:'II', title:'主定理',       en:'THE MAIN THEOREM',          meta:'Theorem 1.1 · Re s > 7/8', line1:'一整条固定半平面，被清空'},
    {t:54,  tag:'第三幕', roman:'III',title:'共同原理',     en:'COMMON CONTINUATION',       meta:'Section 2 · 幂次节省', line1:'两个阶段共用的判别准则'},
    {t:78,  tag:'第四幕', roman:'IV', title:'完整三次和',   en:'COMPLETED CUBIC SUM',       meta:'F = Q(√−3) · c n³',   line1:'两种精确表示，一个零点探测器'},
    {t:102, tag:'第五幕', roman:'V',  title:'第一阶段',     en:'PART I · ELEVEN TWELFTHS',  meta:'Re s > 11/12',       line1:'平衡的尺度，首次固定半平面'},
    {t:126, tag:'第六幕', roman:'VI', title:'第二阶段',     en:'PART II · SEVEN EIGHTHS',   meta:'Re s > 7/8',         line1:'素数补偿与两条矩估计'},
    {t:152, tag:'尾声',  roman:'VII',title:'意义与边界',   en:'EPILOGUE',                  meta:'统一排除 · 仍未终结', line1:'它证明了什么，又没有证明什么'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[32.3,960,540,56],[54.3,960,540,48],
         [78.3,960,540,48],[102.3,960,540,48],[126.3,960,540,56],[152.3,960,540,48]],
  cues:[
    {t:0.7,end:5.6,zh:'1896 年，Hadamard 与 de la Vallée Poussin 证明 ζ(s) 在 Re s = 1 上无零点，由此得到素数定理。',
     en:'In 1896, Hadamard and de la Vallée Poussin proved ζ(s) ≠ 0 on Re s = 1, yielding the prime number theorem.'},
    {t:5.8,end:11.6,zh:'但此后一百多年，没人能证明：在 1 的左侧，存在一条对所有高度统一成立的零点禁区。',
     en:'For over a century, no one could exclude a fixed half-plane to the left of Re s = 1, uniformly at all heights.'},

    {t:15.8,end:20.8,zh:'黎曼猜想说：ζ(s) 的非平凡零点全在 Re s = 1/2 上。它至今仍未解决。',
     en:'The Riemann Hypothesis puts all nontrivial zeros on Re s = 1/2. It remains open.'},
    {t:21.0,end:26.0,zh:'经典的无零点区域会随着导子与高度升高而贴近 Re s = 1，还可能允许一个例外实零点。',
     en:'Classical zero-free regions shrink toward Re s = 1 as conductor or height grows, and may allow an exceptional real zero.'},
    {t:26.2,end:31.6,zh:'准黎曼猜只想问一件更弱的事：是否存在某个 σ₀ < 1，使 ζ(s) 在 Re s > σ₀ 内没有零点？',
     en:'The quasi-Riemann hypothesis asks something weaker: is there σ₀ < 1 with ζ(s) ≠ 0 for Re s > σ₀?'},

    {t:35.8,end:40.6,zh:'这篇手稿给出肯定答案：σ₀ 可以取 7/8。',
     en:'This manuscript answers yes: one may take σ₀ = 7/8.'},
    {t:40.8,end:48.0,zh:'Theorem 1.1：Q(√−3) 上所有有限阶 Hecke L 函数、以及所有 Dirichlet L 函数（含 ζ），在 Re s > 7/8 无零点；主特征在 s = 1 的极点除外。',
     en:'Theorem 1.1: every finite-order Hecke L-function over Q(√−3) and every Dirichlet L-function, including ζ, is zero-free for Re s > 7/8, apart from the principal pole at s = 1.'},
    {t:48.2,end:53.6,zh:'注意边界：Re s = 7/8 不含在内；(7/8, 1) 中的例外实零点被排除；但黎曼猜想所要求的 1/2 仍远未触及。',
     en:'The boundary Re s = 7/8 is excluded; exceptional real zeros in (7/8, 1) are ruled out; RH at Re s = 1/2 is still far away.'},

    {t:57.8,end:63.8,zh:'设 β* 是 Re s ≥ 1/2 中所有 Hecke 特征零点实部的上确界。若 β* > σ₀，就要把目标函数 1/L(s, η) 统一向左延拓过一段正距离。',
     en:'Let β* be the supremum of real parts of Hecke-character zeros in Re s ≥ 1/2. If β* > σ₀, every target 1/L(s, η) must continue left of β* by a uniform positive distance.'},
    {t:64.0,end:70.0,zh:'第 2 节给出判别准则：比较一个归一化特征和，与一个含 1/$L_F(s, \\eta)$ 的 Mellin 积分；两者只需幂次节省的差。',
     en:'Section 2 compares a normalized character sum with a Mellin integral containing 1/$L_F(s, \\eta)$, requiring only a power saving in their difference.'},
    {t:70.2,end:77.6,zh:'两个阶段共用这条原理，但取不同的仿射幂：第一阶段 $C_I(s)$ = s − 2/3，第二阶段 $C_{II}(s)$ = s − 11/16。指数余量必须与目标特征无关。',
     en:'Both stages share this principle with different affine powers: $C_I(s)$ = s − 2/3 and $C_{II}(s)$ = s − 11/16. The exponent margins must be independent of η.'},

    {t:81.8,end:88.0,zh:'取 F = Q(√−3)，整数环 O。证明使用六次剩余特征，并把三次 theta 系数的指标补全为 c n³，保留完整的立方因子 n³。',
     en:'For F = Q(√−3) with ring of integers O, sextic residue characters complete cubic theta coefficients to indices c n³, keeping the full cubic factor n³.'},
    {t:88.2,end:94.2,zh:'这个完整和恰有两种表示：反射变换处理 theta 系数并保留特征的零值；Poisson 求和把非零频率变成 u a⁶，其中 u 无六次因子。',
     en:'The completed sum has two exact representations: reflection transforms theta coefficients while retaining character zeros; Poisson summation yields frequencies u a⁶ with u sixth-power-free.'},
    {t:94.4,end:101.6,zh:'最关键的一行是 u = 1：对应的 Hecke L 函数商中，正好出现目标函数的倒数 1/$L_F(s, \\eta)$——这就是零点探测器。',
     en:'For the principal row u = 1, the quotient of Hecke L-functions contains precisely 1/$L_F(s, \\eta)$ — the zero detector.'},

    {t:105.8,end:112.0,zh:'第一阶段两个平均尺度都取 $Z^{1/2}$。反射侧用二次大筛法、平面可加大筛法与 Cauchy–Schwarz 得到低估计。',
     en:'In Part I both averaging scales are $Z^{1/2}$. The reflected side yields the low estimate via quadratic and planar additive large sieves with Cauchy–Schwarz.'},
    {t:112.2,end:118.6,zh:'Poisson 侧：若某行对应的有限特征族在探测底线上方有零点，零点探测器就给出两个大的 Dirichlet 多项式，再用六次大筛法限制这类行的数量。',
     en:'On the Poisson side, any row whose finite character family has a zero above the detector floor produces two large Dirichlet polynomials; a sextic large sieve bounds such rows.'},
    {t:118.8,end:125.6,zh:'主行单独处理，其留数给出目标 Mellin 积分的非零常数倍。于是先证出固定半平面 Re s > 11/12。',
     en:'The principal row is treated separately and gives a nonzero scalar multiple of the target Mellin integral. This first establishes the fixed half-plane Re s > 11/12.'},

    {t:129.8,end:136.0,zh:'第二阶段不改变支撑与算术恒等式，而是引入素数补偿，消去一个多余的 Euler 因子，并把两个平均尺度改为不对称。',
     en:'Part II keeps the support and arithmetic identities, but adds prime compensation to cancel an unwanted Euler factor and makes the two scales asymmetric.'},
    {t:136.2,end:142.6,zh:'高估计现在需要用到零点探测器提供的两个多项式：带理想 Möbius 系数的逆多项式，以及不带系数的普通多项式。',
     en:'The high estimate now uses both polynomials from the detector: an inverse polynomial with ideal Möbius coefficients and a plain polynomial without them.'},
    {t:142.8,end:151.6,zh:'两条矩估计分别需要独立归纳：带素因子的二阶矩、短素因子的四阶矩。最终把边界从 11/12 推到 7/8。',
     en:'Two separate inductions bound the second and fourth moments with prime factors, pushing the boundary from 11/12 to 7/8.'},

    {t:155.8,end:162.0,zh:'为什么重要：这是对全部高度与导子统一成立的排除，直接排除了 Landau–Siegel 例外实零点，并影响算术级数中的素数分布。',
     en:'Why it matters: the exclusion is uniform in height and conductor, ruling out Landau–Siegel exceptional zeros and bearing on primes in arithmetic progressions.'},
    {t:162.2,end:168.0,zh:'同一家族还有一篇 11/12 的替代证明（有人工协助），以及关于一致排除 Landau–Siegel 零点的伴随手稿。',
     en:'The family also contains an alternate, human-assisted proof of the 11/12 half-plane and a companion manuscript on uniform exclusion of Landau–Siegel zeros.'},
    {t:168.2,end:175.2,zh:'这篇 7/8 结果已有 Lean 形式化，覆盖 ζ、Dirichlet L 函数与 Hecke 族；但黎曼猜想本身依然开放。',
     en:'The 7/8 result has Lean formalizations for ζ, Dirichlet L-functions, and the Hecke family; the Riemann Hypothesis itself remains open.'},
    {t:175.4,end:179.8,zh:'来源：openai/math · 原始研究数据，未经同行评议。署名与优先权以数学社群为准。',
     en:'Source: openai/math · raw research data, not peer-reviewed. Credit and precedence are deferred to the mathematical community.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.16*fadeIn(lt,0,.7);
      ctx.font=`400 420px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('7/8',420,540);ctx.restore();
      txt('论文讲解 · 003',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      const p=fadeIn(lt,.2,.7);
      line(760,318,1160,318,1,C.ink,.35*p);
      titleRise('准黎曼猜想',960,460,104,lt,.15,{ls:.06});
      txt2('THE QUASI-RIEMANN HYPOTHESIS',960,528,{size:24,color:C.soft,ls:6,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(680,580,560,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('数论 · Theorem 1.1 · 2026 年 9 月 30 日',960,619,{size:23,align:'center',alpha:mp});
      txt2('从 Re s = 1 到 Re s > 7/8',960,714,{size:30,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 问题 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      drawStrip(cl,{x:280,y:170,w:1120,h:520,title:'临界带  0 ≤ Re s ≤ 1'});
      // 经典无零点区域：随高度贴向 Re s = 1
      ctx.save();const p=fadeIn(cl,1.0,.8);ctx.globalAlpha=p;
      const sx=v=>280+v*1120;
      ctx.beginPath();ctx.moveTo(sx(1),170);
      for(let i=0;i<=40;i++){
        const yy=170+i/40*520, hs=clamp(1-.16/Math.log(2+i*.5),.72,.99);
        ctx.lineTo(sx(hs),yy);
      }
      ctx.lineTo(sx(1),690);ctx.closePath();
      ctx.fillStyle='rgba(46,90,102,.10)';ctx.fill();
      ctx.strokeStyle=C.teal;ctx.lineWidth=2;ctx.stroke();
      txt2('经典无零点区域随高度贴向 Re s = 1',sx(.56),272,{size:20,color:C.teal,weight:700});
      circle(sx(.985),330,7,{fill:C.accent,alpha:.8});
      txt2('可能的例外实零点',sx(.985)-20,312,{size:17,color:C.accent,align:'right'});
      ctx.restore();
      cardFrame(1440,240,390,210,cl,2.6,{accent:true,label:'QUASI-RIEMANN'});
      mtex(String.raw`\exists\,\sigma_0<1\,?`,1635,374,{size:46,color:C.accent,align:'center',alpha:fadeIn(cl,3.0,.6)});
      txt2('对所有高度统一成立',1635,418,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.6)});
    }},
    /* 第二幕 · 主定理 */
    {t0:32,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      drawStrip(cl,{x:170,y:170,w:1080,h:520,boundary:7/8,boundaryLabel:'7/8',regionTop:7/8,
        regionLabel:'零禁止区 · Re s > 7/8',title:'Theorem 1.1 · 零点的统一禁区'});
      cardFrame(1310,170,460,520,cl,1.4,{accent:true,label:'THREE FAMILIES'});
      const items=[
        [String.raw`\zeta(s)`,'Riemann zeta 函数'],
        [String.raw`L(s,\chi)`,'所有 Dirichlet L 函数'],
        [String.raw`L_F(s,\eta)`,'Q(√−3) 上有限阶 Hecke L 函数']
      ];
      items.forEach((it,i)=>{
        const a=fadeIn(cl,1.8+i*.65,.55);
        mtex(it[0],1340,270+i*118,{size:36,color:C.accent,alpha:a});
        txt2(it[1],1340,308+i*118,{size:19,color:C.soft,alpha:a});
        if(i<2)line(1340,340+i*118,1730,340+i*118,1,C.line,1,a);
      });
      mtex(String.raw`\text{主特征在 }s=1\text{ 的极点除外}`,1340,626,{size:18,color:C.soft,alpha:fadeIn(cl,4.0,.6)});
      txt2('边界 7/8 不含 · 例外实零点被排除 · RH (1/2) 仍开放',960,748,
        {size:22,color:C.accent,align:'center',alpha:fadeIn(cl,4.6,.6)});
    }},
    /* 第三幕 · 共同原理 */
    {t0:54,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      mtex(String.raw`\text{设 }\beta^*=\sup\{\operatorname{Re}\rho:L_F(\rho,\eta)=0,\ \operatorname{Re}\rho\ge\tfrac12\}`,960,190,
        {size:28,align:'center',alpha:fadeIn(cl,.3,.6)});
      rect(220,240,1480,200,{fill:'rgba(246,239,223,.75)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,.8,.6)});
      line(300,340,1620,340,2,C.ink,.6,fadeIn(cl,1,.6));
      const bx=1240, p=fadeIn(cl,1.4,.7);
      line(bx,250,bx,430,3,C.accent,p);
      mtex(String.raw`\beta^*`,bx,240,{size:26,color:C.accent,align:'center',alpha:p});
      arrow(bx-20,340,420,340,cl,2.0,{color:C.accent,lw:3});
      txt2('统一向左延拓过一段正距离',820,306,{size:22,color:C.accent,weight:700,align:'center',alpha:fadeIn(cl,2.4,.6)});
      mtex(String.raw`\text{目标：}1/L_F(s,\eta)\text{ 的解析延拓}`,1460,390,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,2.4,.6)});
      formulaCard(220,480,680,190,'','Part I · 第一阶段幂次',cl,1.9);
      mtex(String.raw`C_{\mathrm I}(s)=s-\tfrac23`,560,584,{size:38,align:'center',alpha:fadeIn(cl,1.9,.6)});
      formulaCard(1020,480,680,190,'','Part II · 第二阶段幂次',cl,2.4,{accent:true});
      mtex(String.raw`C_{\mathrm{II}}(s)=s-\tfrac{11}{16}`,1360,584,{size:38,align:'center',alpha:fadeIn(cl,2.4,.6)});
      mtex(String.raw`\text{归一化特征和}\ \approx\ \text{含 }1/L_F(s,\eta)\text{ 的 Mellin 积分}\quad\text{只需幂次节省，指数余量独立于 }\eta`,960,740,
        {size:20,color:C.soft,align:'center',alpha:fadeIn(cl,4.4,.6)});
    }},
    /* 第四幕 · 完整三次和 */
    {t0:78,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      rect(710,160,500,104,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`\text{完整三次和 · 指标 }c\,n^3`,960,224,{size:30,align:'center',alpha:fadeIn(cl,.3,.5)});
      arrow(800,275,480,360,cl,1.1);
      arrow(1120,275,1440,360,cl,1.1);
      cardFrame(160,360,660,210,cl,1.5,{label:'REPRESENTATION A'});
      txt2('反射 / Reflection',190,442,{size:30,weight:700,alpha:fadeIn(cl,1.8,.5)});
      txt2('变换 theta 系数，保留特征零值',190,492,{size:21,color:C.soft,alpha:fadeIn(cl,2.1,.5)});
      txt2('导出二次型能量与反射行界',190,528,{size:21,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      cardFrame(1100,360,660,210,cl,1.5,{label:'REPRESENTATION B'});
      txt2('Poisson 求和',1130,442,{size:30,weight:700,alpha:fadeIn(cl,1.8,.5)});
      txt2('非零频率形如 u a⁶',1130,492,{size:21,color:C.soft,alpha:fadeIn(cl,2.1,.5)});
      txt2('u 为无六次因子的行参数',1130,528,{size:21,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      rect(510,630,900,120,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,3.2,.6)});
      rect(510,630,6,120,{fill:C.accent,alpha:fadeIn(cl,3.2,.6)});
      mtex(String.raw`u=1\quad\longrightarrow\quad 1/L_F(s,\eta)`,960,694,{size:36,color:C.accent,align:'center',alpha:fadeIn(cl,3.5,.6)});
      txt2('主行 · 零点探测器',960,736,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,3.8,.6)});
    }},
    /* 第五幕 · 第一阶段 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      stepCard(160,190,760,370,'01','反射侧 · Reflected',
        '两个平均尺度同为 √Z。反射行分离为完整 theta 行与可加多项式；二次大筛法与平面可加大筛法控制均方，Cauchy–Schwarz 合成低估计。',cl,.3);
      stepCard(1000,190,760,370,'02','Poisson 侧 · Poisson',
        '零点探测器在底线上方选出大逆多项式；去掉素因子平方部分后，对无平方因子部分施加六次大筛法，限制「坏行」数量。',cl,.9);
      arrow(920,375,1000,375,cl,1.8);
      rect(560,610,800,130,{fill:'rgba(246,239,223,.9)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,2.6,.6)});
      mtex(String.raw`\operatorname{Re}s>11/12`,960,684,{size:50,color:C.accent,align:'center',alpha:fadeIn(cl,2.9,.6)});
      txt2('主行留数 = 非零常数 × 目标 Mellin 积分',960,724,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.2,.6)});
    }},
    /* 第六幕 · 第二阶段 */
    {t0:126,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      txt2('从 11/12 推进到 7/8',960,175,{size:28,weight:700,align:'center',alpha:fadeIn(cl,.2,.5)});
      line(280,232,1640,232,3,C.ink,.5,fadeIn(cl,.4,.6));
      const a11=280+(1-11/12)/.5*1360, a78=280+(1-7/8)/.5*1360;
      line(a78,232,a11,232,10,C.accent,fadeIn(cl,.9,.6));
      txt2('11/12',a11,210,{size:24,color:C.soft,align:'center'});
      txt2('7/8',a78,210,{size:24,color:C.accent,weight:700,align:'center'});
      arrow(a11,268,a78,268,cl,1.2,{color:C.accent,lw:2});
      cardFrame(160,330,620,290,cl,1.5,{accent:true,label:'KEY CHANGE'});
      txt2('素数补偿 · 不对称尺度',190,420,{size:29,weight:700,alpha:fadeIn(cl,1.8,.5)});
      const ls=wrapLines('选取特定素因子做局部补偿，消去多余 Euler 因子；Mellin 幂次改为 s − 11/16。',560,20);
      ls.forEach((s,i)=>txt(s,190,472+i*32,{size:20,color:C.soft,alpha:fadeIn(cl,2.0,.5)}));
      stepCard(840,330,450,290,'A','二阶矩','逆多项式 × 互不相交素集求和；两次有限 Poisson 变换缩短行区间。',cl,2.0,{accent:true});
      stepCard(1320,330,450,290,'B','四阶矩','短素因子的四阶矩估计；与二阶矩各自独立归纳。',cl,2.6);
      rect(560,655,800,110,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,3.6,.6)});
      mtex(String.raw`\operatorname{Re}s>7/8`,960,726,{size:50,color:C.accent,align:'center',alpha:fadeIn(cl,3.9,.6)});
    }},
    /* 尾声 */
    {t0:152,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      txt2('所有高度与导子统一成立',960,180,{size:30,weight:700,align:'center',alpha:fadeIn(cl,.2,.5)});
      // 三条水平位置条
      const rows=[['1/2','黎曼猜想 · 仍未证明',1/2,C.teal],
                  ['7/8','本文主定理 · 已证明',7/8,C.accent],
                  ['1','经典无零点线 · 1896',1,C.ink]];
      rows.forEach((r,i)=>{
        const y=235+i*74,a=fadeIn(cl,.5+i*.35,.5);
        txt2(r[0],300,y+8,{size:30,weight:900,color:r[3],align:'right',f:NUMF,alpha:a});
        line(340,y,1640,y,1,C.line,1,a);
        const px=340+(1-r[2])/.5*1300;
        circle(px,y,8,{fill:r[3],alpha:a});
        txt2(r[1],px+(i===2?18:18),y-12,{size:19,color:C.soft,align:'left',alpha:a});
      });
      const boxes=[['统一排除','排除 Landau–Siegel 例外实零点，适用于全部高度与导子'],
                   ['Lean 形式化','OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re 等三项声明'],
                   ['研究边界','原始研究数据，非同行评议；黎曼猜想本身依然开放']];
      boxes.forEach((b,i)=>{
        const x=160+i*540;
        cardFrame(x,490,510,190,cl,2.0+i*.35,{accent:i===1});
        txt2(b[0],x+28,552,{size:27,weight:700,alpha:fadeIn(cl,2.2+i*.35,.5)});
        const ls=wrapLines(b[1],454,19);
        ls.forEach((s,j)=>txt(s,x+28,600+j*30,{size:19,color:C.soft,alpha:fadeIn(cl,2.4+i*.35,.5)}));
      });
      txt2('openai/math  ·  003 · The Quasi-Riemann Hypothesis',960,748,
        {size:20,color:C.soft,align:'center',ls:2,alpha:fadeIn(cl,3.6,.6)});
    }}
  ]
};
