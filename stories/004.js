/* ============================================================
   第 004 期 · Q 上的希尔伯特第十问题（Hilbert's Tenth Problem over Q）
   依据：openai/math · preprints/Hilberts-tenth-problem-over-the-rational-numbers-October-6-2026/main.pdf
   ============================================================ */
window.STORY = {
  id:'004',
  duration:180,
  hudTitle:'论文讲解 · 004',
  hudEn:'PAPER EXPLAINER · LOGIC & NUMBER THEORY',
  hudMarks:[[0,'1900'],[12,'1961 — 1970'],[34,'H10(Q)'],[56,'Z ⊂ Q ?'],[80,'TESTS'],[106,'R, η'],[130,'h ≤ H·Mᶜ'],[154,'0′']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',             en:'',                           meta:'',                      line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'从 Z 到 Q',     en:'FROM Z TO Q',                meta:'1900 — 1970 · DPRM',    line1:'整数上早已不可判定，有理数上呢'},
    {t:34,  tag:'第二幕', roman:'II', title:'主定理',       en:'THE MAIN THEOREM',           meta:'Theorem 1.1 · Corollary 7.1', line1:'有理可解性，同样不可判定'},
    {t:56,  tag:'第三幕', roman:'III',title:'Q 上为何更难', en:'WHY Q IS HARDER',            meta:'Diophantine model · Mazur', line1:'不定义整数，改走紧致性'},
    {t:80,  tag:'第四幕', roman:'IV', title:'有限测试',     en:'FINITE TESTS',               meta:'Section 1.2 · 并行搜索', line1:'整数零点 ⇔ 每个测试通过'},
    {t:106, tag:'第五幕', roman:'V',  title:'紧致性与椭圆点',en:'COMPACTNESS & ELLIPTIC POINTS', meta:'R ⊂ Q* · η : R → *Z',  line1:'从零点到指标，再到乘法障碍'},
    {t:130, tag:'第六幕', roman:'VI', title:'局部比较',     en:'LOCAL COMPARISONS',          meta:'接触素数 · Weil 高度',   line1:'把比较搬到素数上去做'},
    {t:154, tag:'尾声',  roman:'VII',title:'组装与结论',   en:'ASSEMBLY & CONCLUSION',      meta:'Turing degree 0′',      line1:'从素数模式到不可判定'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,56],[56.3,960,540,48],
         [80.3,960,540,48],[106.3,960,540,48],[130.3,960,540,48],[154.3,960,540,56]],
  cues:[
    {t:0.6,end:5.5,zh:'1900 年，希尔伯特在巴黎列出 23 个问题。第十个问题问：是否存在有限步骤，判定整系数多项式方程有没有整数解？',
     en:'In 1900, Hilbert listed 23 problems in Paris. The tenth asked for a finite procedure deciding whether a polynomial equation with integer coefficients has an integer solution.'},
    {t:5.7,end:11.6,zh:'答案在 1970 年揭晓：不存在这样的算法。可若把「整数解」换成「有理数解」，问题又换了一副面貌。',
     en:'The answer came in 1970: no such algorithm exists. But if “integer solution” is replaced by “rational solution”, the problem takes a different shape.'},

    {t:15.8,end:21.6,zh:'戴维斯、普特南、罗宾逊在 1961 年证明：允许指数运算时，每个递归可枚举关系都能写成多项式可解性条件。',
     en:'Davis, Putnam, and Robinson showed in 1961 that, allowing exponentiation, every recursively enumerable relation is a polynomial solvability condition.'},
    {t:21.8,end:27.6,zh:'1970 年，马蒂亚塞维奇用斐波那契关系的迪奥芬廷描述补上增长条件，得到 DPRM 定理：整数上一切可枚举关系都是迪奥芬廷的。',
     en:'In 1970, Matiyasevich supplied the growth condition through a Diophantine description of a Fibonacci relation, yielding the DPRM theorem: every r.e. relation over the integers is Diophantine.'},
    {t:27.8,end:33.6,zh:'因此在 Z 上不可判定。换到 Q，枚举有理数元组只能确认「有解」，永远等不到「无解」的答案。',
     en:'Hence undecidability over Z. Over Q, enumerating rational tuples only confirms “has a solution”; a “no solution” answer never arrives.'},

    {t:37.8,end:43.6,zh:'这篇 2026 年 10 月 6 日的手稿给出否定答案：Theorem 1.1 —— 不存在算法判定整系数多项式在 Q 上是否有零点，变量个数也是输入的一部分。',
     en:'This manuscript, dated 6 October 2026, gives a negative answer: Theorem 1.1 — no algorithm decides whether an integral polynomial has a zero in Q, with the number of variables part of the input.'},
    {t:43.8,end:49.6,zh:'更强的是 Corollary 7.1：H10(Q) 的图灵度恰好是 0′，与停机问题相同；把输入限制到总次数不超过 4，结论依然成立。',
     en:'Corollary 7.1 is stronger: H10(Q) has Turing degree 0′, the degree of the halting problem; the result persists for total degree at most four.'},
    {t:49.8,end:55.7,zh:'即便只问 ∑ $q_i^2$ 是否有有理零点（每个 $q_i$ 次数不超过 2、项数不限），仍然不可判定。变量数、项数与系数高度都没有上界。',
     en:'Even deciding whether a sum of squares ∑ $q_i^2$ (each $q_i$ of degree ≤ 2, with arbitrarily many summands) vanishes in Q is undecidable. No bound is placed on variables, summands, or heights.'},

    {t:59.8,end:66.0,zh:'为什么 Q 上更难？把整数解问题搬过来的经典路线，是在 Q 中用纯存在公式定义出子环 Z，或构造整数算术的迪奥芬廷模型。',
     en:'Why is Q harder? The classical route is to define the subring Z inside Q by an existential formula, or to build a Diophantine model of integer arithmetic in Q.'},
    {t:66.2,end:72.4,zh:'可是 Z 在 Q 中是否迪奥芬廷可定义仍悬而未决。马祖尔猜想（有理点闭包的分支有限）一旦成立，就会排除这种定义与迪奥芬廷模型。',
     en:'Yet whether Z is Diophantine in Q remains open. Mazur’s conjecture on finitely many connected components would rule out such a definition and such a model.'},
    {t:72.6,end:79.6,zh:'已有的 Z 的定义都用了全称量词，如 Poonen 的公式与 Koenigsmann 的通用定义。本手稿完全不构造迪奥芬廷模型，改走紧致性与有限测试。',
     en:'Known definitions of Z use universal quantifiers, such as Poonen’s formula and Koenigsmann’s universal definition. This manuscript builds no Diophantine model at all; it uses compactness and finite tests.'},

    {t:83.8,end:90.0,zh:'对每个非常数整系数多项式 f，有效构造一串有限测试；每个测试只包含有限次「有理可解性」询问。',
     en:'For each nonconstant integral polynomial f, the proof effectively constructs a sequence of finite tests, each involving finitely many rational-solvability queries.'},
    {t:90.2,end:96.4,zh:'关键等价：f 在 Z 中有零点，当且仅当每一个测试都通过。整数零点会自动为全部测试提供见证。',
     en:'The key equivalence: f has an integer zero if and only if every test succeeds. An integer zero automatically supplies witnesses for all tests.'},
    {t:96.6,end:105.6,zh:'若存在有理解判定算法，就并行跑两路：一路枚举整数零点，一路枚举会失败的测试。两路必有一路先停——所以只需证明：无整数零点的 f 必有某个测试失败。',
     en:'Given a rational-solvability algorithm, run two searches in parallel: enumerate integer zeros, and enumerate failing tests. One must halt; so it suffices to prove that a failed test exists whenever f has no integer zero.'},

    {t:109.8,end:116.2,zh:'假设所有测试都通过。紧致性给出一个环 R 与零点 a = (a₁,…,aₙ)，R 嵌在有理域的初等扩张中，并携带整数、赋值、高度等全部数据。',
     en:'Suppose all tests succeed. Compactness gives a ring R and a zero a = (a₁,…,aₙ), embedded in an elementary extension of Q carrying integers, valuations, heights, and all auxiliary data.'},
    {t:116.4,end:122.6,zh:'测试给每个 a 配一个椭圆点 $T_a$，保持加法、非零则非单位；它们落在秩一椭圆群中 ZP 的转移副本里，于是每个 a 有唯一指标 η(a)。',
     en:'The tests attach an elliptic point $T_a$ to each a, compatible with addition and nonidentity for a ≠ 0; these lie in a transferred copy of ZP in a rank-one elliptic group, giving each a a unique index η(a).'},
    {t:122.8,end:129.6,zh:'η: R → *Z 单射、可加、η(1)=1，但不一定保乘法。这就是全部障碍：模型里的方程，还没有变成指标满足的方程。',
     en:'The map η: R → *Z is injective and additive with η(1)=1, but need not respect multiplication. That is the whole obstruction: the modeled equation is not yet an equation for the indices.'},

    {t:133.8,end:139.8,zh:'两把钥匙。主测试比较环元素与截断椭圆对数之商；共轭椭圆曲线上的第二比较，只依赖 η 的可加性补上控制。',
     en:'Two keys. The primary test compares a ring value with a quotient of truncated elliptic logarithms; a second comparison on the conjugate curve supplies control using only additivity of η.'},
    {t:140.0,end:146.2,zh:'在它们适用的素数处，每个 a 都被证明是整数，并与 η(a) 一致到指定精度。高度估计给出 P¹ 上的五个有理点，定义接触形式与接触素数 M(s)。',
     en:'Where they apply, each a is integral and agrees with η(a) to prescribed precision. A height estimate gives five rational points on P¹, defining contact forms and contact primes M(s).'},
    {t:146.4,end:153.6,zh:'核心不等式 $h(s)\\le H\\cdot M(s)^c$：绝对对数 Weil 高度被接触素数控制。每个环元素还能写成三个「斜率」分式之和，把比较搬到素数上去做。',
     en:'The key inequality $h(s)\\le H\\cdot M(s)^c$ bounds the absolute logarithmic Weil height by contact primes. Every ring element decomposes as a sum of three slopes, moving comparisons to primes.'},

    {t:157.8,end:164.0,zh:'最后一块拼图是素数模式定理：用带统一误差的初等筛法，为这些斜率表示找到所需素数，并让局部比较在每个接触素数处同时可用。',
     en:'The final piece is a prime-pattern theorem: an elementary upper sieve with uniform errors supplies the primes needed for the slope representations, making local comparisons available at every contact prime.'},
    {t:164.2,end:170.4,zh:'再加一条存在性条件控制有限集之外分母赋值的奇偶性，就得到：所有测试通过蕴含 f 有整数零点。于是有理可解性不可判定。',
     en:'With an existential condition controlling the parity of denominator valuations outside a fixed finite set, success of all tests implies an integer zero of f — and rational solvability is undecidable.'},
    {t:170.6,end:176.0,zh:'归结为：H10(Q) 与停机问题图灵等价；这一结论还给出四次型与平方和形式的受限不可判定性。',
     en:'In summary, H10(Q) is Turing equivalent to the halting problem, with restricted undecidability for quartics and sums of squares.'},
    {t:176.2,end:179.8,zh:'来源：openai/math · 原始研究数据，非同行评议；此结果目前未列入 Lean 形式化清单。',
     en:'Source: openai/math · raw research data, not peer-reviewed; not currently in the Lean formalization catalogue.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.15*fadeIn(lt,0,.7);
      ctx.font=`400 380px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('10',420,540);ctx.restore();
      txt('论文讲解 · 004',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('希尔伯特第十问题',960,458,96,lt,.15,{ls:.05});
      txt2('HILBERT’S TENTH PROBLEM OVER THE RATIONALS',960,524,{size:22,color:C.soft,ls:5,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(650,576,620,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('判定问题 · 1900 → 2026 · 有理数域',960,615,{size:23,align:'center',alpha:mp});
      txt2('在 Q 上，答案同样是否定的',960,712,{size:30,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 从 Z 到 Q */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      line(180,372,1740,372,3,C.ink,.5,fadeIn(cl,.2,.6));
      const nodes=[
        [250,'1900','Hilbert 第十问','整系数多项式方程，是否有整数解？',-1],
        [690,'1961','Davis–Putnam–Robinson','允许指数运算 → 可枚举关系可表为多项式',1],
        [1130,'1970','Matiyasevich','斐波那契关系补上增长条件 → DPRM 定理',-1],
        [1590,'2026','本手稿','把「整数」换成「有理数」，仍不可判定',1]
      ];
      nodes.forEach((n,i)=>{
        const a=fadeIn(cl,.5+i*.55,.55);
        circle(n[0],372,11,{fill:i===3?C.accent:C.ink,alpha:a});
        txt2(n[1],n[0],352-20,{size:34,weight:900,f:NUMF,align:'center',alpha:a,color:i===3?C.accent:C.ink});
        const y=n[4]<0?438:562;
        rect(n[0]-200,y-52,400,112,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        if(i===3)rect(n[0]-200,y-52,5,112,{fill:C.accent,alpha:a});
        txt2(n[2],n[0],y-10,{size:24,weight:700,align:'center',alpha:a});
        const ls=wrapLines(n[3],350,18);
        ls.forEach((s,j)=>txt(s,n[0],y+26+j*26,{size:18,color:C.soft,align:'center',alpha:a}));
      });
      txt2('DPRM：每个递归可枚举关系，都是迪奥芬廷的',960,742,{size:23,color:C.accent,weight:700,align:'center',alpha:fadeIn(cl,3.0,.6)});
    }},
    /* 第二幕 · 主定理 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      cardFrame(160,180,900,270,cl,.3,{accent:true,label:'THEOREM 1.1'});
      txt2('不存在判定算法',190,290,{size:44,weight:900,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`f\in\mathbf Z[X_1,\dots,X_n]\ \longrightarrow\ f\text{ 在 }\mathbf Q^n\text{ 是否有零点？}`,190,352,{size:25,alpha:fadeIn(cl,.8,.5)});
      txt2('变量个数 n 也是输入的一部分 · 常数多项式可直接判定',190,404,{size:20,color:C.soft,alpha:fadeIn(cl,1.1,.5)});
      cardFrame(1120,180,640,270,cl,1.0,{label:'COROLLARY 7.1'});
      num('0′',1180,300,78,{color:C.accent,alpha:fadeIn(cl,1.3,.5)});
      txt2('H10(Q) 的图灵度',1270,268,{size:22,weight:700,alpha:fadeIn(cl,1.3,.5)});
      txt2('= 停机问题的图灵度',1270,300,{size:20,color:C.soft,alpha:fadeIn(cl,1.3,.5)});
      txt2('受限输入仍不可判定：',1270,352,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      mtex(String.raw`\text{总次数}\le 4\ \cdot\ {\textstyle\sum}\,q_i^2\ \ (\deg q_i\le 2)`,1270,386,{size:19,alpha:fadeIn(cl,1.8,.5)});
      rect(160,520,1600,220,{fill:'rgba(246,239,223,.75)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.2,.5)});
      const cols=[['Z 上','H10(Z) 不可判定','枚举整数元组即可半可判定'],
                  ['Q 上','H10(Q) 不可判定','枚举有理数元组，只证半可判定'],
                  ['差距','0′ 的图灵度','「无解」永远无法靠枚举得到']];
      cols.forEach((c,i)=>{
        const x=160+i*533,a=fadeIn(cl,2.4+i*.4,.5);
        txt2(c[0],x+30,578,{size:26,weight:700,color:i===2?C.accent:C.ink,alpha:a});
        txt2(c[1],x+30,634,{size:23,alpha:a});
        txt2(c[2],x+30,684,{size:19,color:C.soft,alpha:a});
        if(i<2)line(x+533,545,x+533,712,1,C.line,1,a);
      });
    }},
    /* 第三幕 · 为什么 Q 上更难 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      cardFrame(160,190,720,420,cl,.3,{label:'CLASSICAL ROUTE'});
      txt2('经典路线：把 Z 搬进 Q',190,278,{size:30,weight:700,alpha:fadeIn(cl,.5,.5)});
      const l1=wrapLines('① 在 Q 中用纯存在公式定义子环 Z —— 尚悬而未决',660,21);
      l1.forEach((s,i)=>txt(s,190,336+i*30,{size:21,color:C.soft,alpha:fadeIn(cl,.8,.5)}));
      const l2=wrapLines('② 或构造整数算术的迪奥芬廷模型 —— 同样未知',660,21);
      l2.forEach((s,i)=>txt(s,190,412+i*30,{size:21,color:C.soft,alpha:fadeIn(cl,1.1,.5)}));
      rect(190,470,660,100,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,1.5,.5)});
      txt2('Mazur 猜想一旦成立，将排除 ① 与 ②',220,520,{size:21,color:C.accent,weight:700,alpha:fadeIn(cl,1.6,.5)});
      txt2('（有理点闭包只有有限个连通分支）',220,552,{size:18,color:C.soft,alpha:fadeIn(cl,1.7,.5)});
      cardFrame(960,190,800,420,cl,1.2,{accent:true,label:'THIS MANUSCRIPT'});
      txt2('本手稿：不构造模型',990,278,{size:30,weight:700,alpha:fadeIn(cl,1.4,.5)});
      const r1=wrapLines('已有的 Z 定义依赖全称量词：Poonen 的 ∀²∃⁷ 公式、Koenigsmann 的通用定义。',740,21);
      r1.forEach((s,i)=>txt(s,990,336+i*30,{size:21,color:C.soft,alpha:fadeIn(cl,1.7,.5)}));
      txt2('紧致性  +  有限测试  +  椭圆点指标 η',990,456,{size:25,weight:700,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      txt2('直接判定有理可解性，绕开 Z ⊂ Q 的定义问题',990,504,{size:20,color:C.soft,alpha:fadeIn(cl,2.2,.5)});
      arrow(880,400,960,400,cl,2.3,{color:C.accent,lw:3});
    }},
    /* 第四幕 · 有限测试 */
    {t0:80,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      rect(170,190,380,120,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      txt2('整系数多项式 f',360,264,{size:30,weight:900,align:'center',alpha:fadeIn(cl,.3,.5)});
      arrow(550,250,690,250,cl,.7);
      const tests=['T₁','T₂','T₃','…'];
      tests.forEach((s,i)=>{
        const x=700+i*150,a=fadeIn(cl,.8+i*.25,.45);
        rect(x,200,120,100,{fill:'rgba(246,239,223,.9)',stroke:C.line,lw:1.2,alpha:a});
        txt2(s,x+60,264,{size:30,weight:900,align:'center',f:NUMF,alpha:a});
      });
      txt2('有效生成 · 每个测试只含有限次有理可解性询问',1310,258,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      rect(170,360,1580,96,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,1.8,.5)});
      mtex(String.raw`f\text{ 有整数零点}\quad\Longleftrightarrow\quad\text{每一个测试都通过}`,960,422,{size:32,color:C.accent,align:'center',alpha:fadeIn(cl,2.0,.5)});
      // 并行搜索
      cardFrame(170,510,760,230,cl,2.4,{label:'SEARCH A'});
      txt2('枚举整数零点',200,604,{size:28,weight:700,alpha:fadeIn(cl,2.6,.5)});
      txt2('半可判定：找到即停，找不到一直等',200,654,{size:20,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
      cardFrame(990,510,760,230,cl,2.4,{label:'SEARCH B'});
      txt2('枚举会失败的测试',1020,604,{size:28,weight:700,alpha:fadeIn(cl,2.6,.5)});
      txt2('需要证明：无整数零点 ⇒ 某个测试必失败',1020,654,{size:20,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
    }},
    /* 第五幕 · 紧致性与椭圆点 */
    {t0:106,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      rect(190,180,1540,96,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`\text{假设所有测试通过}\ \Rightarrow\ \text{紧致性}\ \Rightarrow\ \text{环 }R\text{ 与零点 }a=(a_1,\dots,a_n)`,960,240,{size:24,align:'center',alpha:fadeIn(cl,.5,.5)});
      stepCard(190,320,730,200,'①','每个 a 配一个椭圆点 T(a)','保持加法 · a ≠ 0 则 T(a) 非单位 · 落在秩一椭圆群中 ZP 的转移副本',cl,1.0);
      stepCard(990,320,730,200,'②','唯一指标 η(a) ∈ *Z','T(a) = η(a)·P，T₁ = P；η 单射、可加、η(1) = 1',cl,1.5);
      rect(420,570,1080,156,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\text{障碍：}\eta(ab)\text{ 是否等于 }\eta(a)\cdot\eta(b)\ ?`,960,640,{size:30,color:C.accent,align:'center',alpha:fadeIn(cl,2.6,.5)});
      txt2('模型里的方程 f(a) = 0，还没有变成指标满足的方程',960,694,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,2.9,.5)});
    }},
    /* 第六幕 · 局部比较 */
    {t0:130,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      stepCard(170,190,760,210,'①','主测试 · Primary comparison','比较环元素与截断椭圆对数之商；对数可恢复指标的商，前提是它在该素数处整。',cl,.3);
      stepCard(990,190,760,210,'②','第二比较 · Conjugate curve','在共轭椭圆曲线上，仅用 η 的可加性补上控制，覆盖所有环元素。',cl,.8,{accent:true});
      formulaCard(420,450,1080,140,'','绝对对数 Weil 高度被接触素数控制（五个有理点定出接触形式）',cl,1.6,{accent:true});
      mtex(String.raw`h(s)\le H\cdot M(s)^{\,c}`,960,518,{size:40,color:C.accent,align:'center',alpha:fadeIn(cl,1.6,.6)});
      const primes=[2,37,101,211,307,401,503,601,709,809,907];
      primes.forEach((p,i)=>{
        const x=300+i*130,a=fadeIn(cl,2.2+i*.12,.5);
        const hot=i===4||i===7||i===9;
        rect(x-46,640,92,48,{fill:hot?'rgba(181,72,44,.12)':'rgba(246,239,223,.8)',stroke:hot?C.accent:C.line,lw:1.2,alpha:a});
        txt2(String(p),x,672,{size:20,weight:hot?700:400,align:'center',f:MONOF,color:hot?C.accent:C.soft,alpha:a});
      });
      txt2('接触素数 · 每个环元素 = 三个分式（斜率）之和 · 在所有接触素数处同时做局部比较',960,740,
        {size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 尾声 · 组装与结论 */
    {t0:154,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      const cards=[
        ['素数模式定理','初等筛法 + 统一误差 → 找到所需素数'],
        ['奇偶条件','控制有限集之外分母赋值的奇偶性'],
        ['三斜率表示','局部比较在每个接触素数处同时可用']
      ];
      cards.forEach((c,i)=>{
        const x=150+i*540,a=fadeIn(cl,.3+i*.4,.5);
        rect(x,190,500,150,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,190,5,150,{fill:C.accent,alpha:a});
        txt2(c[0],x+28,250,{size:26,weight:700,alpha:a});
        const ls=wrapLines(c[1],440,18);
        ls.forEach((s,j)=>txt(s,x+28,294+j*26,{size:18,color:C.soft,alpha:a}));
      });
      arrow(400,346,400,396,cl,1.6);
      arrow(960,346,960,396,cl,1.8);
      arrow(1520,346,1520,396,cl,2.0);
      rect(250,404,1420,104,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,2.2,.5)});
      txt2('所有测试通过  ⇒  f 在 Z 中有零点  ⇒  有理可解性不可判定',960,466,{size:28,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\mathrm{H10}(\mathbf Q)\equiv_T \mathbf 0'`,960,614,{size:52,color:C.ink,align:'center',alpha:fadeIn(cl,2.9,.5)});
      txt2('与停机问题图灵等价  ·  总次数 ≤ 4 与平方和形式同样成立',960,668,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,3.1,.5)});
      txt2('openai/math  ·  004  ·  Hilbert’s tenth problem over Q  ·  截至目录未列入 Lean 形式化清单',960,742,
        {size:19,color:C.soft,align:'center',ls:1,alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
