/* ============================================================
   第 005 期 · Catalan 常数无理性（Catalan's constant is irrational）
   依据：openai/math · preprints/Catalans-constant-is-irrational-September-24-2026/paper.pdf
   ============================================================ */
window.STORY = {
  id:'005',
  duration:180,
  hudTitle:'论文讲解 · 005',
  hudEn:'PAPER EXPLAINER · NUMBER THEORY',
  hudMarks:[[0,'G = β(2)'],[12,'A·G − B → 0'],[34,'β(2)…β(10)'],[56,'Δₙ = 48N'],[82,'3 keys'],[108,'Lₙ'],[136,'−2.29084'],[160,'irrational']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',              en:'',                          meta:'',                          line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'为什么难',       en:'WHY IT IS HARD',            meta:'整数线性形式 · 分母代价',     line1:'收敛不够：清分母后衰减会消失'},
    {t:34,  tag:'第二幕', roman:'II', title:'历史与家族',     en:'FAMILY RESULTS',            meta:'Rivoal–Zudilin → Lai–Zhou',  line1:'五个候选，却不是 β(2)'},
    {t:56,  tag:'第三幕', roman:'III',title:'行列式策略',     en:'THE DETERMINANT STRATEGY',  meta:'n = 48N · ζ(2) 消去',        line1:'分母下界 vs 积分上界'},
    {t:82,  tag:'第四幕', roman:'IV', title:'三个关键',       en:'THREE INGREDIENTS',         meta:'Chebyshev 行 · 素尺度非零 · 实位', line1:'让两条界真正可比'},
    {t:108, tag:'第五幕', roman:'V',  title:'数值矛盾',       en:'THE CONTRADICTION',         meta:'−2.29084 vs −2.290939875',  line1:'两个极限界不可能同时成立'},
    {t:136, tag:'第六幕', roman:'VI', title:'推论与边界',     en:'CONSEQUENCES & SCOPE',      meta:'双曲体积 · Lean 形式化',     line1:'定性无理，而非度量'},
    {t:160, tag:'尾声',  roman:'VII',title:'来源与核验',     en:'SOURCES',                   meta:'openai/math · 005',         line1:'原始研究数据'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[136.3,960,540,48],[160.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:'Catalan 常数 G = 1 − 1/3² + 1/5² − 1/7² + ⋯ = β(2) = L(2, χ₋₄)，约等于 0.915965。它是最简单的偶 beta 值。',
     en:'Catalan’s constant G = 1 − 1/3² + 1/5² − 1/7² + ⋯ = β(2) = L(2, χ₋₄) ≈ 0.915965. It is the simplest even value of the Dirichlet beta function.'},
    {t:6.0,end:11.6,zh:'奇数 beta 值是 π 的奇次幂的有理倍数；偶数 beta 值却完全不同。这篇 2026 年 9 月 24 日的手稿证明：G 是无理数。',
     en:'Odd beta values are rational multiples of odd powers of π; even values are entirely different. This manuscript, dated 24 September 2026, proves that G is irrational.'},

    {t:15.8,end:21.8,zh:'要证一个数的无理性，标准判据是构造非零整系数线性形式 $A_m$ G − $B_m$ → 0。注意：只让有理商 $B_m/A_m$ 收敛到 G 是不够的。',
     en:'To prove irrationality one needs nonzero integer linear forms $A_m$ G − $B_m$ → 0. Note: convergence of the rational quotients $B_m/A_m$ to G alone does not suffice.'},
    {t:22.0,end:27.8,zh:'乘以 $A_m$ 会吞掉衰减。Apéry 与 Beukers 对 ζ(2)、ζ(3) 成功，是因为解析衰减扛得住清分母；而 Zudilin 为 G 构造的 Apéry 型递推，整形式并不趋零。',
     en:'Multiplying by $A_m$ can wipe out the decay. Apéry and Beukers succeed for ζ(2) and ζ(3) because analytic decay survives clearing denominators; Zudilin’s Apéry-like recurrences for G produce integer forms that do not tend to zero.'},
    {t:28.0,end:33.6,zh:'分母本身成了问题的一部分：Rivoal 与 Krattenthaler–Rivoal 给出超几何分母界，但代价仍太大。2-adic 类比 G₂ 已证无理，可实恒等式里多出一个 π² 项。',
     en:'Denominators became part of the problem: Rivoal and Krattenthaler–Rivoal proved hypergeometric denominator bounds, still too costly. The 2-adic analogue G₂ is known to be irrational, but the real identity carries an extra π² term.'},

    {t:37.8,end:44.0,zh:'家族结果：Rivoal 与 Zudilin 证明无穷多个偶数 beta 值无理，并至少有一个 β(2), …, β(14) 无理；Zudilin 把范围缩到 β(12) 以内六个，Lai–Zhou 再缩到五个。',
     en:'Family results: Rivoal and Zudilin proved infinitely many even beta values are irrational, and at least one of β(2), …, β(14) is irrational; Zudilin reduced this to six values through β(12), and Lai–Zhou to five.'},
    {t:44.2,end:50.2,zh:'但这些都是「家族」结论：不指明 β(2) 本身。Fischler 给出 Dirichlet L 值的定量无理性与线性无关结果，同样不定位单个 β(2)。',
     en:'But these are family statements: they do not single out β(2). Fischler gives quantitative irrationality and linear independence for families of Dirichlet L-values, again without identifying β(2).'},
    {t:50.4,end:55.8,zh:'核心障碍始终是清分母之后衰减消失——这正是本手稿要正面解决的对象。',
     en:'The persistent obstruction is the loss of decay after clearing denominators — exactly what this manuscript attacks directly.'},

    {t:59.8,end:66.4,zh:'证明策略是行列式。构造大小 n = 48N 的行列式 $\\Delta_N$，其元素由两个初等核的矩组合而成；每个矩都是 1、G、ζ(2) 的有理线性组合。',
     en:'The strategy is determinantal. Build a determinant $\\Delta_N$ of size n = 48N whose entries combine moments of two elementary kernels; each moment is a rational linear combination of 1, G and ζ(2).'},
    {t:66.6,end:73.2,zh:'多项式行选成高阶 Taylor 接触：两类行中两个指定表达式有相同的初始 Taylor 系数，于是每个元素里的 ζ(2) 项被消去。一旦假设 G ∈ Q，所有元素都是有理数，$\\Delta_N$ ∈ Q。',
     en:'Polynomial rows have high Taylor contact: two prescribed expressions have identical initial Taylor coefficients, cancelling ζ(2) in every entry. Under the hypothesis G ∈ Q all entries are rational, so $\\Delta_N$ ∈ Q.'},
    {t:73.4,end:81.6,zh:'对非零有理数，绝对值由素赋值决定：分母界给出 log|$\\Delta_N$| 的下界，同一行列式的积分公式给出上界。N 增大时两界不相容，就是矛盾。',
     en:'For a nonzero rational, absolute value is governed by prime valuations: denominator bounds give a lower bound for log|$\\Delta_N$|, and an integral formula for the same determinant gives an upper bound. As N grows, they become incompatible.'},

    {t:85.8,end:92.2,zh:'三个关键让比较可行。第一，整 Chebyshev 行同时给出 Taylor 接触与整除性；在相关大奇素数处要分别控制 p² 与 p 两层分母，只做第一层消去不够。',
     en:'Three features make the comparison work. First, integral Chebyshev rows give both Taylor contact and divisibility; at large odd primes both the p² and p denominator layers must be controlled, and first-layer cancellation alone would not suffice.'},
    {t:92.4,end:99.2,zh:'第二，非零性是算术的：取 N = p 为足够大的素数，Frobenius 与两组多项式基把增长中的矩阵归约成三个固定有理矩阵，用精确有限证书证明它们非零，得到无界素数序列上的非零行列式。',
     en:'Second, nonvanishing is arithmetic: for N = p a sufficiently large prime, Frobenius and two polynomial bases reduce the growing matrix to three fixed rational matrices; an exact finite certificate proves them nonzero, giving nonzero determinants along an unbounded prime sequence.'},
    {t:99.4,end:107.8,zh:'第三，实位估计兼顾有理参数化的两支：有界全纯插值控制一类构型，Hadamard 界处理另一类；对数核用 Chebyshev 展开化成二次和与两个一元函数，显式有理试验系数严格认证全部驻点。',
     en:'Third, the real estimate handles both branches of the rational parametrization: a bounded holomorphic interpolant controls one range, a Hadamard bound the other; a Chebyshev expansion of the logarithmic kernel reduces to quadratic sums and two one-variable functions, certified by explicit rational trial coefficients.'},

    {t:111.8,end:118.4,zh:'把两边写成同一个归一化量：$L_N$ = log|$\\Delta_N$| / (48N)² − ½ log 2。',
     en:'Both estimates are phrased in one normalized quantity: $L_N$ = log|$\\Delta_N$| / (48N)² − ½ log 2.'},
    {t:118.6,end:125.6,zh:'在 G ∈ Q 的假设下，Proposition 3.4 给出：沿任意非零行列式序列，lim inf $L_N$ > −2.29084；Proposition 4.1 保证存在 N 为素数的这样的序列。',
     en:'Under G ∈ Q, Proposition 3.4 gives lim inf $L_N$ > −2.29084 along every sequence of nonzero determinants, and Proposition 4.1 supplies such a sequence with N prime.'},
    {t:125.8,end:135.8,zh:'另一方面，Proposition 7.1 独立给出 lim sup $L_N$ ≤ −2.290939875 < −2.2909。一个要求最终大于 −2.29084，一个要求不超过 −2.2909，两条不等式不相容——G 不可能是有理数。证明只给定性无理，不给无理度量。',
     en:'Independently, Proposition 7.1 gives lim sup $L_N$ ≤ −2.290939875 < −2.2909. One says eventually above −2.29084, the other at most −2.2909: the inequalities are incompatible, so G is not rational. The proof is qualitative; it gives no irrationality measure.'},

    {t:139.8,end:146.0,zh:'论证中唯一的素数分布输入是普通素数定理；所需加权推论在文内局部证明。所有常数可以依赖假设的有理值 G，但绝不依赖 N 或积分点。',
     en:'The only prime-distribution input is the ordinary prime number theorem; the weighted consequence is proved locally. Constants may depend on the hypothetical rational value of G, but never on N or on the integration points.'},
    {t:146.2,end:152.2,zh:'论文第 8 节还推出：恰有两个尖点的可定向、完备、有限体积双曲三维流形的最小体积是无理数，某些算术双曲体积也一样。',
     en:'Section 8 also deduces that the minimum volume of an orientable complete finite-volume hyperbolic three-manifold with exactly two cusps is irrational, as are certain arithmetic hyperbolic volumes.'},
    {t:152.4,end:159.8,zh:'该结果已有 Lean 形式化文档（lean/docs/005.md，Comparator 挑战 Catalan.lean）；Sun 也同时宣布了同一定性结论，本文未使用其任何结果。',
     en:'The result has a Lean formalization (lean/docs/005.md, comparator challenge Catalan.lean); Sun has also announced the same qualitative statement, and no result of that preprint is used here.'},

    {t:163.8,end:169.4,zh:'小结：三件事对齐才成立——Taylor 接触消去 ζ(2)、素数尺度上的算术非零性、以及实位两侧的定量估计。',
     en:'In summary, three things align: Taylor contact cancelling ζ(2), arithmetic nonvanishing at prime scales, and quantitative real-place estimates on both branches.'},
    {t:169.6,end:175.2,zh:'定性的无理不等于度量：G 的无理性指数或逼近速度，仍是这个证明没有回答的问题。',
     en:'Qualitative irrationality is not a measure: irrationality exponents or approximation rates for G remain unanswered by this proof.'},
    {t:175.4,end:179.8,zh:'来源：openai/math · 005 · 原始研究数据，非同行评议。',
     en:'Source: openai/math · 005 · raw research data, not peer-reviewed.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.14*fadeIn(lt,0,.7);
      ctx.font=`italic 400 420px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('G',420,540);ctx.restore();
      txt('论文讲解 · 005',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Catalan 常数无理',960,458,90,lt,.15,{ls:.04});
      txt2('CATALAN’S CONSTANT IS IRRATIONAL',960,524,{size:22,color:C.soft,ls:5,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(640,576,640,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('005 · 数论 · Dirichlet beta 值 · 2026-09-24',960,615,{size:22,align:'center',alpha:mp});
      mtex(String.raw`G=\beta(2)=L(2,\chi_{-4})\approx 0.915965\ \text{是无理数}`,960,712,{size:27,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 为什么难 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      cardFrame(160,180,760,210,cl,.3,{label:'THE NUMBER'});
      mtex(String.raw`G=\sum_{j\ge0}\frac{(-1)^j}{(2j+1)^2}=\beta(2)=L(2,\chi_{-4})`,190,300,{size:27,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`\text{奇数 beta 值}\in\mathbf Q\cdot\pi^{\mathrm{odd}}\quad\cdot\quad\text{偶数值是另一类问题}`,190,356,{size:18,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      cardFrame(990,180,760,210,cl,1.0,{accent:true,label:'WHAT IS NEEDED'});
      mtex(String.raw`A_m\,G-B_m\ \longrightarrow\ 0`,1020,290,{size:32,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`A_m,B_m\in\mathbf Z\text{，且形式非零}`,1020,340,{size:19,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('只要求 B/A → G 不够：乘 A 会吞掉衰减',1020,376,{size:17,color:C.accent,alpha:fadeIn(cl,1.6,.5)});
      // 分母代价条
      rect(160,470,1590,230,{fill:'rgba(246,239,223,.7)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.0,.5)});
      txt2('为什么 G 特别难',190,522,{size:25,weight:700,alpha:fadeIn(cl,2.2,.5)});
      const items=[
        ['Apéry / Beukers','ζ(2), ζ(3)：解析衰减扛得住清分母 ✓'],
        ['Zudilin 递推','Apéry 型构造：整形式不趋零 ✗'],
        ['Rivoal · K.–Rivoal','超几何分母界：代价仍太大 ✗'],
        ['2-adic 类比 G₂','已证无理，但实恒等式多出 π² 项']
      ];
      items.forEach((it,i)=>{
        const x=190+i*390,a=fadeIn(cl,2.4+i*.25,.5);
        txt2(it[0],x,590,{size:22,weight:700,color:i===0?C.teal:C.accent,alpha:a});
        const ls=wrapLines(it[1],350,17);
        ls.forEach((s,j)=>txt(s,x,630+j*26,{size:17,color:C.soft,alpha:a}));
      });
    }},
    /* 第二幕 · 历史与家族 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      txt2('家族结果：无穷多个偶 beta 值无理，但不定位 β(2)',960,190,{size:27,weight:700,align:'center',alpha:fadeIn(cl,.2,.5)});
      // 嵌套缩减条
      const steps=[
        ['Rivoal · Zudilin','至少一个 β(2),…,β(14) 无理',14,160],
        ['Zudilin','缩到 β(12) 以内：6 个候选',6,565],
        ['Lai–Zhou','5 个候选：β(2),β(4),β(6),β(8),β(10)',5,970],
        ['本手稿','β(2) 单独无理 ✓',1,1375]
      ];
      steps.forEach((s,i)=>{
        const a=fadeIn(cl,.7+i*.75,.5);
        rect(s[3],280,375,170,{fill:i===3?'rgba(181,72,44,.08)':'rgba(246,239,223,.85)',stroke:i===3?C.accent:C.line,lw:i===3?1.8:1.2,alpha:a});
        txt2(s[0],s[3]+22,336,{size:23,weight:700,color:i===3?C.accent:C.ink,alpha:a});
        const ls=wrapLines(s[1],330,18);
        ls.forEach((t,j)=>txt(t,s[3]+22,388+j*30,{size:18,color:C.soft,alpha:a}));
        if(i<3)txt2('→',s[3]+390,376,{size:30,weight:900,align:'center',alpha:a});
      });
      txt2('Fischler：Dirichlet L 值的定量无理性与线性无关 · 同样不定位单个值',960,520,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,3.4,.5)});
      txt2('共同障碍：清分母之后，衰减消失',960,598,{size:28,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.9,.5)});
      txt2('本手稿不靠「缩小候选集合」，而是为 G 单独构造一个行列式',960,652,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,4.3,.5)});
    }},
    /* 第三幕 · 行列式策略 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 矩阵示意
      const gx=180,gy=200,cs=32;
      for(let i=0;i<8;i++)for(let j=0;j<8;j++){
        const a=fadeIn(cl,.3+(i+j)*.04,.4);
        rect(gx+j*cs,gy+i*cs,cs-2,cs-2,{fill:(i+j)%3===0?'rgba(181,72,44,.20)':'rgba(46,39,33,.10)',alpha:a});
      }
      mtex(String.raw`\Delta_N`,gx+128,gy+cs*8+30,{size:30,align:'center',alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`n=48N`,gx+128,gy+cs*8+58,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,.8,.5)});
      // 右侧构造
      cardFrame(560,190,620,150,cl,.8,{label:'ENTRIES'});
      mtex(String.raw`\text{矩}\in\operatorname{span}_{\mathbf Q}\{1,\,G,\,\zeta(2)\}`,590,272,{size:25,alpha:fadeIn(cl,1.0,.5)});
      txt2('两个初等核的矩',590,312,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      cardFrame(1210,190,540,150,cl,1.3,{accent:true,label:'TAYLOR CONTACT'});
      txt2('ζ(2) 项消去',1240,268,{size:30,weight:900,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('整 Chebyshev 行 · 初始 Taylor 系数相同',1240,310,{size:17,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      arrow(900,340,900,392,cl,1.8);
      rect(560,400,1190,90,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\text{假设 }G\in\mathbf Q\ \Rightarrow\ \text{所有元素}\in\mathbf Q\ \Rightarrow\ \Delta_N\in\mathbf Q`,960,458,{size:27,align:'center',alpha:fadeIn(cl,2.2,.5)});
      // 两边夹
      cardFrame(180,530,760,140,cl,2.6,{label:'LOWER BOUND'});
      mtex(String.raw`\text{分母界（素赋值）}\ \Rightarrow\ \log|\Delta_N|>\text{下界}`,210,626,{size:22,alpha:fadeIn(cl,2.8,.5)});
      cardFrame(990,530,760,140,cl,2.9,{label:'UPPER BOUND'});
      mtex(String.raw`\text{同一行列式的积分公式}\ \Rightarrow\ \log|\Delta_N|<\text{上界}`,1020,626,{size:20,alpha:fadeIn(cl,3.1,.5)});
      mtex(String.raw`N\to\infty\text{ 时两界不相容}\quad\Rightarrow\quad\text{矛盾}`,960,724,{size:24,color:C.accent,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }},
    /* 第四幕 · 三个关键 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      const keys=[
        ['①','整 Chebyshev 行','Taylor 接触 + 整除性；大奇素数处分别控制 p² 与 p 两层分母','只有第一层消去不够'],
        ['②','素数尺度上的非零性','N = p 大素数；Frobenius + 两组多项式基 ⇒ 三个固定有理矩阵；精确有限证书','不靠正性：行列式是混合带符号的'],
        ['③','实位两侧的定量估计','有界全纯插值（节点可接近）· Hadamard 界 · 对数核 Chebyshev 展开','显式有理试验系数认证全部驻点']
      ];
      keys.forEach((k,i)=>{
        const x=150+i*540,a=fadeIn(cl,.4+i*.6,.5);
        rect(x,186,510,400,{fill:'rgba(246,239,223,.85)',stroke:i===1?C.accent:C.line,lw:i===1?1.8:1.2,alpha:a});
        rect(x,186,5,400,{fill:C.accent,alpha:a});
        txt2(k[0],x+26,258,{size:34,color:C.accent,weight:700,f:NUMF,alpha:a});
        txt2(k[1],x+26,312,{size:26,weight:700,alpha:a});
        const ls=wrapLines(k[2],450,19);
        ls.forEach((s,j)=>txt(s,x+26,366+j*30,{size:19,color:C.soft,alpha:a}));
        txt2(k[3],x+26,540,{size:18,color:C.accent,alpha:a});
        if(i<2)arrow(x+510,386,x+540,386,cl,1.6+i*.4,{color:C.soft});
      });
      txt2('唯一的素数分布输入：普通素数定理（加权推论在文内局部证明）',960,676,{size:22,weight:700,align:'center',alpha:fadeIn(cl,2.8,.5)});
      txt2('常数可依赖假设的 G ∈ Q，但绝不依赖 N 或积分点',960,730,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.2,.5)});
    }},
    /* 第五幕 · 数值矛盾 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      rect(240,170,1440,110,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`L_N=\log|\Delta_N|/(48N)^2-\tfrac12\log 2`,960,246,{size:36,align:'center',alpha:fadeIn(cl,.5,.5)});
      // 数轴对比
      const y=420;
      line(240,y,1680,y,2,C.ink,.5,fadeIn(cl,.8,.5));
      const xHi=660,xLo=1260;
      const a1=fadeIn(cl,1.2,.5),a2=fadeIn(cl,1.6,.5);
      // 矛盾区间
      rect(xHi,y-96,xLo-xHi,96,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1,alpha:fadeIn(cl,2.0,.5)});
      txt2('不可能同时落入',(xHi+xLo)/2,y-40,{size:22,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,2.2,.5)});
      txt2('下界要求 > −2.29084，上界要求 ≤ −2.2909',(xHi+xLo)/2,y-72,{size:17,color:C.soft,align:'center',alpha:fadeIn(cl,2.2,.5)});
      // 上界标记
      circle(xHi,y,9,{fill:C.teal,alpha:a1});
      txt2('上界 ≤ −2.2909',xHi,y+46,{size:22,color:C.teal,align:'right',weight:700,alpha:a1});
      mtex(String.raw`\text{Proposition 7.1：}\limsup\le -2.290939875`,xHi,y+78,{size:15,color:C.soft,align:'right',alpha:a1});
      // 下界标记
      circle(xLo,y,9,{fill:C.accent,alpha:a2});
      txt2('下界 > −2.29084',xLo,y+46,{size:22,color:C.accent,align:'left',weight:700,alpha:a2});
      mtex(String.raw`\text{Proposition 3.4：}\liminf> -2.29084`,xLo,y+78,{size:15,color:C.soft,align:'left',alpha:a2});
      cardFrame(160,520,760,170,cl,1.9,{label:'PROPOSITION 3.4 · 4.1'});
      mtex(String.raw`\liminf L_N>-2.29084`,190,632,{size:31,color:C.accent,alpha:fadeIn(cl,2.1,.5)});
      txt2('沿每个非零行列式序列；且有 N 为素数的序列',190,664,{size:17,color:C.soft,alpha:fadeIn(cl,2.1,.5)});
      cardFrame(990,520,760,170,cl,2.4,{label:'PROPOSITION 7.1'});
      mtex(String.raw`\limsup L_N\le -2.290939875`,1020,624,{size:27,color:C.teal,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`<-2.2909\quad\text{与左侧不相容}\ \Rightarrow\ G\notin\mathbf Q`,1020,664,{size:18,alpha:fadeIn(cl,2.8,.5)});
    }},
    /* 第六幕 · 推论与边界 */
    {t0:136,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      cardFrame(160,190,760,360,cl,.3,{label:'CONSEQUENCES'});
      txt2('第 8 节的其他推论',190,278,{size:28,weight:700,alpha:fadeIn(cl,.5,.5)});
      const lines1=['恰有两个尖点的可定向、完备、有限体积双曲三维流形：其最小体积是无理数','某些算术双曲体积也是无理数'];
      lines1.forEach((l,i)=>{
        const ls=wrapLines('◈ '+l,690,21);
        ls.forEach((s,j)=>txt(s,190,340+i*96+j*30,{size:21,color:C.soft,alpha:fadeIn(cl,.9+i*.4,.5)}));
      });
      cardFrame(990,190,760,360,cl,1.2,{accent:true,label:'FORMALIZATION & PRIORITY'});
      txt2('Lean 形式化',1020,278,{size:28,weight:700,alpha:fadeIn(cl,1.4,.5)});
      txt2('lean/docs/005.md · Comparator 挑战 Catalan.lean',1020,322,{size:19,f:MONOF,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('同一定性结论',1020,394,{size:24,weight:700,alpha:fadeIn(cl,1.8,.5)});
      const ls2=wrapLines('Sun 也宣布了证明；本文没有使用该预印本的任何结果。',700,19);
      ls2.forEach((s,j)=>txt(s,1020,436+j*30,{size:19,color:C.soft,alpha:fadeIn(cl,2.0,.5)}));
      txt2('边界：只证定性无理，不给出无理性指数或逼近速度的界',960,626,{size:23,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,2.8,.5)});
    }},
    /* 尾声 · 来源与核验 */
    {t0:160,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      txt2('三件事同时对齐',960,200,{size:30,weight:700,align:'center',alpha:fadeIn(cl,.3,.5)});
      const three=[['①','Taylor 接触','消去 ζ(2)：G 为有理数时，行列式成为有理数'],
                   ['②','算术非零性','素数尺度上的有限证书：三个固定有理矩阵'],
                   ['③','实位两侧估计','插值 + Hadamard；Chebyshev 展开与有理试验系数']];
      three.forEach((c,i)=>{
        const x=160+i*540,a=fadeIn(cl,.6+i*.4,.5);
        rect(x,250,510,150,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,250,5,150,{fill:C.accent,alpha:a});
        txt2(c[0]+'  '+c[1],x+26,312,{size:25,weight:700,alpha:a});
        const ls=wrapLines(c[2],450,18);
        ls.forEach((s,j)=>txt(s,x+26,362+j*28,{size:18,color:C.soft,alpha:a}));
      });
      mtex(String.raw`\Rightarrow\ -2.29084<\liminf L_N\le\limsup L_N\le -2.290939875\ \Rightarrow\ \text{矛盾}`,960,486,
        {size:22,color:C.accent,align:'center',alpha:fadeIn(cl,2.4,.5)});
      txt2('openai/math · 005 · Catalan’s constant is irrational · 2026-09-24',960,600,
        {size:20,color:C.soft,align:'center',ls:1,alpha:fadeIn(cl,3.0,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,690,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.4,.5)});
    }}
  ]
};
