/* ============================================================
   第 006 期 · Goldfeld 猜想：二次扭转的解析密度与平均秩
   依据：
     preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026/paper.pdf
     preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/paper.pdf
   ============================================================ */
window.STORY = {
  id:'006',
  duration:180,
  hudTitle:'论文讲解 · 006',
  hudEn:'PAPER EXPLAINER · NUMBER THEORY',
  hudMarks:[[0,'= 1/2'],[12,'D(X)'],[34,'3 threads'],[56,'2-converse'],[82,'binary twists'],[108,'E[2] cases'],[136,'tail ≤ C/R'],[160,'density one']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',            en:'',                     meta:'',                                   line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'两个猜想',     en:'THE TWO CONJECTURES',  meta:'密度面向 · 平均面向',                  line1:'密度为零的集合仍可能把平均拉偏'},
    {t:34,  tag:'第二幕', roman:'II', title:'三条来路',     en:'THREE THREADS',        meta:'解析密度 · Selmer 统计 · 逆命题',        line1:'每条此前都带着附加条件'},
    {t:56,  tag:'第三幕', roman:'III',title:'主定理',       en:'THE TWO THEOREMS',     meta:'2-逆命题 · 解析密度 · 有限判据',         line1:'不加任何附加假设'},
    {t:82,  tag:'第四幕', roman:'IV', title:'证明策略',     en:'STRATEGY OF THE CONVERSE', meta:'二元扭转族 · 行列式坐标 · 有界插值',  line1:'把非零性搬回缺失的顶点 0'},
    {t:108, tag:'第五幕', roman:'V',  title:'两种剩余情形', en:'TWO RESIDUAL CASES',   meta:'E[2] 可约 · E[2] 不可约',              line1:'图论规则 对比 F₂ 上的对称矩阵'},
    {t:136, tag:'第六幕', roman:'VI', title:'从密度到平均', en:'FROM DENSITY TO MEAN', meta:'尾部估计 · mollifier · 导数阶随高度',    line1:'密度为零 ≠ 对秩加权和无贡献'},
    {t:160, tag:'尾声',  roman:'VII',title:'结果与边界',   en:'OUTCOME & SCOPE',      meta:'密度 1 上三者一致',                    line1:'非同行评议 · 未入 Lean 清单'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[136.3,960,540,48],[160.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:'对 ℚ 上的椭圆曲线 E 与它的二次扭转 $E^{(d)}$，记解析秩 $a(E^{(d)})=\\operatorname{ord}_{s=1}L(E^{(d)},s)$。Goldfeld 在 1979 年问：这个秩平均起来应当等于多少？',
     en:'For an elliptic curve E over ℚ and its quadratic twists $E^{(d)}$, write $a(E^{(d)})=\\operatorname{ord}_{s=1}L(E^{(d)},s)$. Goldfeld asked in 1979 what this rank averages to.'},
    {t:6.0,end:11.6,zh:'2026 年 10 月 6–7 日的两篇手稿给出答案：解析秩 0 与 1 各占密度 1/2，平均解析秩趋于 1/2——对复乘、挠、同源、约化类型都不设假设。',
     en:'Two manuscripts dated 6–7 October 2026 give the answer: analytic ranks 0 and 1 each have density 1/2, and the mean analytic rank tends to 1/2 — with no hypothesis on CM, torsion, isogenies or reduction type.'},

    {t:15.8,end:21.8,zh:'先把计数约定说清楚：D(X) = { d ∈ ℤ : 0 < |d| ≤ X，d 平方自由 }，正负参数一起数，按 |d| 排序。$E^{(d)}$ 表示 E 被 d 二次扭转。',
     en:'First the counting convention: D(X) = { d ∈ ℤ : 0 < |d| ≤ X, d squarefree }, both signs counted and ordered by |d|. $E^{(d)}$ is the quadratic twist of E by d.'},
    {t:22.0,end:27.8,zh:'Goldfeld 的猜想有两个面向。密度面向：$a(E^{(d)})=0$ 与 $a(E^{(d)})=1$ 各占密度 1/2，于是解析秩至少 2 的扭转密度为零。平均面向：所有扭转的解析秩平均趋于 1/2。',
     en:'Goldfeld’s conjecture has two faces. Density: analytic ranks 0 and 1 each have density 1/2, so twists of analytic rank at least two have density zero. Mean: the average analytic rank tends to 1/2.'},
    {t:28.0,end:33.6,zh:'这两件事并不等价。密度只控制比例、不控制秩的大小：一个密度为零的集合，仍可能由极少数超高秩的扭转撑起不可忽略的秩加权平均——这正是两篇手稿分工的原因。',
     en:'The two are not equivalent. Density controls proportions, not sizes: a density-zero set can still contribute a non-negligible rank-weighted average through very rare twists of very large rank — which is why there are two manuscripts.'},

    {t:37.8,end:44.0,zh:'历史上，解析密度只在特殊族里成立过：James 的个别曲线、Vatsal 的 X₀(19)、Kriz–Li 的有理 3-同源曲线，以及同余数族里 Tian 的工作，都带附加条件。',
     en:'Historically, analytic density was known only in special families: James for particular curves, Vatsal for X₀(19), Kriz–Li for curves with a rational 3-isogeny, and Tian in the congruent-number family. All carried extra hypotheses.'},
    {t:44.2,end:50.2,zh:'第二条线是 Selmer 统计。Smith 证明了：对每条 ℚ 上的椭圆曲线，完整 $2^\\infty$-Selmer 余秩取 0 与取 1 各占密度 1/2。但他的解析推论当时以假设 BSD 为前提。',
     en:'The second thread is Selmer statistics. Smith proved that for every elliptic curve over ℚ the full $2^\\infty$-Selmer corank is 0 and 1 with density 1/2 each. But his analytic corollary assumed BSD.'},
    {t:50.4,end:55.8,zh:'第三条线是 Selmer 逆命题：Gross–Zagier 与 Kolyvagin 给出 a ≤ 1 ⇒ r = a 且 Sha 有限；反向要从 Selmer 信息推出解析不消失，此前 Skinner–Urban、Burungale–Tian 等只在附加假设下做到。',
     en:'The third thread is the Selmer converse: Gross–Zagier and Kolyvagin give a ≤ 1 ⇒ r = a with Sha finite; the reverse implication from Selmer data had been reached only under extra hypotheses, by Skinner–Urban, Burungale–Tian and others.'},

    {t:59.8,end:66.4,zh:'主定理一（2-逆命题）：若 c₂(E) = corank $\\operatorname{Sel}_{2^\\infty}(E/\\mathbb{Q})$ 取 0 或 1，则 a(E) = r(E) = c₂(E)，且 Sha(E/ℚ) 整体有限。对约化类型、复乘、有理挠、有理同源均无限制。',
     en:'Theorem 1.1, the 2-converse: if c₂(E) = corank $\\operatorname{Sel}_{2^\\infty}(E/\\mathbb{Q})$ is 0 or 1, then a(E) = r(E) = c₂(E) and Sha(E/ℚ) is finite. No restriction on reduction type, complex multiplication, rational torsion or rational isogenies.'},
    {t:66.6,end:73.2,zh:'主定理二（Goldfeld 解析密度）：对每条 E/ℚ 与 j ∈ {0,1}，$\\{d\\in D(X):a(E^{(d)})=j\\}$ 占 D(X) 的比例趋于 1/2。它与 Smith 的分布定理合并即得；密度 1 的参数上解析秩与 Mordell–Weil 秩相等、Sha 全有限。',
     en:'Theorem 1.2, Goldfeld’s analytic density: for every E/ℚ and j ∈ {0,1}, the proportion of $d\\in D(X)$ with $a(E^{(d)})=j$ tends to 1/2. It follows by combining the pointwise converse with Smith’s distribution theorem; on a density-one set the analytic and Mordell–Weil ranks agree and the whole Sha is finite.'},
    {t:73.4,end:81.6,zh:'还有一条有限判据。令 d₂(E) = dim Sel₂(E/ℚ) − dim E(ℚ)[2]：若 d₂ ∈ {0,1}，则 a = r = c₂ = d₂、Sha 有限且 2-主部为零——一次有限的 2-下降就够认证，用交替 Cassels–Tate 配对把 d₂ 抬到完整余秩。',
     en:'There is also a finite criterion. Let d₂(E) = dim Sel₂(E/ℚ) − dim E(ℚ)[2]: if d₂ ∈ {0,1}, then a = r = c₂ = d₂, Sha is finite and its 2-primary part vanishes — a single finite 2-descent certifies this, using the alternating Cassels–Tate pairing.'},

    {t:85.8,end:92.2,zh:'逆命题是本文的主要工作量。策略是构造有限的二元扭转族：$h_x=\\prod_{q\\in Q}(q^*)^{\\lambda_q(x)}$，$x\\in\\mathbb F_2^b$，其中 $q^*=(-1/q)\\cdot q$。所有顶点的局部扭转类相同；x = 0 处 h₀ = 1。',
     en:'The converse is the main work. The strategy builds finite binary twist families $h_x=\\prod_{q\\in Q}(q^*)^{\\lambda_q(x)}$, $x\\in\\mathbb F_2^b$, with $q^*=(-1/q)\\cdot q$. All vertices share local twisting classes; at x = 0, h₀ = 1.'},
    {t:92.4,end:99.2,zh:'非零顶点的解析阶由 c₂ 决定，只能是 0 或 1。配一个与 Selmer 复形相关的标量行列式坐标，它在这些顶点中心不消失、且 2-adic 赋值一致有界；有界整体插值便把非零性搬回缺失的顶点 0。',
     en:'At nonzero vertices the analytic order is 0 or 1 according to c₂. A scalar determinant coordinate attached to the Selmer complex is nonzero at the centre there with uniformly bounded 2-adic valuation; bounded integral interpolation carries this nonvanishing back to the missing vertex 0.'},
    {t:99.4,end:107.8,zh:'两个分支各有一个类：余秩 0 时是 Beilinson–Kato 类，中心值检测 L(E, 1)；余秩 1 时是虚二次域 K = ℚ(√k) 上的 Heegner 类，其高度检测 [L(E,s)·L($E^{(k)}$,s)]′ 在 s = 1 的值。',
     en:'Each branch has its class: at corank 0 a Beilinson–Kato class whose central value detects L(E,1); at corank 1 a Heegner class over an imaginary quadratic K = ℚ(√k), whose height detects the derivative of L(E,s)·L($E^{(k)}$,s) at s = 1.'},

    {t:111.8,end:118.4,zh:'具体怎么把系数做出来？偶符号由 Waldspurger 公式给出系数；奇符号由亏格 Heegner 和的约化给出加权的三元 theta 系数，在递增的有限精度上一致下界让你挑出最小的归一化赋值。',
     en:'How are the coefficients produced? Even sign comes from Waldspurger’s formula; odd sign from reductions of genus Heegner sums giving weighted ternary theta coefficients, with a uniform lower bound letting one select the least normalized valuation.'},
    {t:118.6,end:125.6,zh:'第一种剩余情形：E[2] 可约，即 E 有有理 2-挠点。这时用图编码辅助素数之间的二次剩余符号，把两个分别非零的系数检验同时做成非零；奇符号论证在维数增长前先固定一个伴随域。',
     en:'First residual case: E[2] reducible, so E has a rational point of order two. Graphs encode quadratic residue symbols between auxiliary primes and make two separately nonzero coefficient tests nonzero together; the odd argument fixes one companion field before the dimension grows.'},
    {t:125.8,end:135.8,zh:'第二种：E[2] 不可约，像为 C₃ 或 S₃。局部 Selmer 方程给出 F₂ 上的矩阵，减去有限多个局部类型决定的修正后变成对称矩阵；删一个素数、或保留它并取两种局部选择，共得三种配置。它们的系数检验满足与矩阵行列式相同的「和为零」关系，分块让块间矩阵元为零，非零检验就限制了奇异块的个数。',
     en:'Second: E[2] irreducible, with image C₃ or S₃. Local Selmer equations give matrices over F₂, which become symmetric after subtracting a correction determined by finitely many local types. Removing a prime, or keeping it with either of two local choices, gives three configurations. Their coefficient tests satisfy the same sum-zero relation as the matrix determinants; grouping into blocks with vanishing off-block entries makes a nonzero test bound the number of singular blocks.'},

    {t:139.8,end:146.0,zh:'平均解析秩不能只靠密度。10 月 6 日的伴随手稿补上尾部估计：存在 $C_E$ > 0 与 $R_E$，使对每个 R ≥ $R_E$，limsup (1/Y) 对 $a(E^{(d)})>R$ 的 $d$ 求和 $a(E^{(d)})$ ≤ $C_E$ / R。',
     en:'The mean needs more than density. The companion manuscript of 6 October supplies a tail estimate: there are $C_E$ > 0 and $R_E$ such that for every R ≥ $R_E$, limsup (1/Y) $\\Sigma_{a(E^{(d)}) > R}$ a($E^{(d)}$) ≤ $C_E$ / R.'},
    {t:146.2,end:152.2,zh:'工具是带短 mollifier 的完成导数矩：在把奇素数处的特征值换成独立变量的概率模型里做均方估计，再逐步比较正欧拉积；导数阶随高度增长，两列对照覆盖两个函数方程符号。',
     en:'The tool is mollified moments of completed derivatives: mean-square estimates in a probability model replacing odd-prime character values by independent variables, then a comparison of positive Euler products; the derivative order grows with height and consecutive orders cover both functional-equation signs.'},
    {t:152.4,end:159.8,zh:'计数方面：解析秩超过 k 的 admissible 扭转个数是 $O_E(X/k^2)$，可均匀取到 k = $(\\log X)^{3/5}$；再配常数一致的 Jensen 界 $a(E^{(d)})=O_E(\\log X)$，把整数尾巴逐段求和，即得尾部估计。密度定理只在最后一步用一次。',
     en:'For counting: the number of admissible twists with analytic rank exceeding k is $O_E(X/k^2)$, uniformly up to k = $(\\log X)^{3/5}$; with a conductor-uniform Jensen bound $a(E^{(d)})=O_E(\\log X)$, summing the integer tails gives the estimate. The density theorem is used only in the final step.'},

    {t:163.8,end:169.4,zh:'结果：Smith 的 $2^\\infty$-Selmer 分布，加上这里的点态 2-逆命题，推出在密度 1 的带符号平方自由扭转上，解析秩、Mordell–Weil 秩与 $2^\\infty$-Selmer 余秩三者一致，Sha 整体有限。',
     en:'The outcome: Smith’s $2^\\infty$-Selmer distribution plus the pointwise 2-converse here yields, on a density-one set of signed squarefree twists, agreement of analytic rank, Mordell–Weil rank and $2^\\infty$-Selmer corank, with the whole Sha finite.'},
    {t:169.6,end:175.2,zh:'后续：伴随手稿把点态逆命题推广到每个素数 p；2-primary 的 BSD 首项公式也在这密度 1 的集合上成立。代数秩的矩极限另用 Koymans–Smith 的指数矩界，不依赖解析尾部。',
     en:'Beyond: a later companion extends the pointwise converse to every prime p, and the two-primary BSD leading-coefficient formula holds on this density-one set. Algebraic-rank moments use the Koymans–Smith exponential moment bound instead of the analytic tail.'},
    {t:175.4,end:179.8,zh:'边界：两篇手稿都未列入当前 Lean 形式化清单；属于原始研究数据，未经同行评议。',
     en:'Scope: neither manuscript appears in the current Lean formalization list; both are raw research data, not peer-reviewed.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.13*fadeIn(lt,0,.7);
      ctx.font=`italic 400 380px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('½',420,540);ctx.restore();
      txt('论文讲解 · 006',960,282,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,314,1160,314,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Goldfeld 猜想',960,452,102,lt,.15,{ls:.05});
      txt2('GOLDFELD’S CONJECTURE FOR QUADRATIC TWISTS',960,518,{size:20,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(600,570,720,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('006 · 数论 · 二次扭转族 · 2026-10-06 / 10-07',960,609,{size:22,align:'center',alpha:mp});
      txt2('解析秩 0 与 1 各占 1/2　·　平均解析秩 → 1/2',960,712,{size:29,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 两个猜想 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      cardFrame(160,176,790,206,cl,.3,{label:'COUNTING'});
      mtex(String.raw`D(X)=\{\,d\in\mathbf Z:0<|d|\le X,\ d\text{ 平方自由}\,\}`,190,266,{size:24,alpha:fadeIn(cl,.5,.5)});
      txt2('正负参数一起数，按 |d| 排序',190,312,{size:19,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      mtex(String.raw`E^{(d)}\text{：}E\text{ 被 }d\text{ 二次扭转}\ \cdot\ h=1\text{ 即原曲线}`,190,348,{size:19,color:C.soft,alpha:fadeIn(cl,.9,.5)});
      cardFrame(1000,176,750,206,cl,.9,{accent:true,label:'GOLDFELD · 1979'});
      mtex(String.raw`\text{密度：}a(E^{(d)})=0\text{ 与 }=1\text{ 各占 }1/2`,1030,258,{size:21,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\text{平均：}\operatorname{mean}_d a(E^{(d)})\to 1/2`,1030,306,{size:21,color:C.accent,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`a(E^{(d)})=\operatorname{ord}_{s=1}L(E^{(d)},s)`,1030,350,{size:18,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      // 下部：密度条 + 尾部说明
      rect(160,420,1590,300,{fill:'rgba(246,239,223,.62)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,1.8,.5)});
      txt2('密度面向：秩的分布',190,470,{size:23,weight:700,alpha:fadeIn(cl,2.0,.5)});
      const bx=190,by=496,bw=1150,bh=58;
      const a1=fadeIn(cl,2.1,.5),a2=fadeIn(cl,2.3,.5);
      rect(bx,by,bw/2,bh,{fill:'rgba(46,90,102,.20)',stroke:C.line,lw:1,alpha:a1});
      rect(bx+bw/2,by,bw/2,bh,{fill:'rgba(181,72,44,.16)',stroke:C.line,lw:1,alpha:a2});
      txt2('a = 0　密度 1/2',bx+bw/4,by+37,{size:23,weight:700,align:'center',alpha:a1});
      txt2('a = 1　密度 1/2',bx+bw*3/4,by+37,{size:23,weight:700,align:'center',alpha:a2});
      txt2('a ≥ 2　密度 0',bx+bw+22,by+24,{size:21,weight:700,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      txt2('（其余全部）',bx+bw+22,by+52,{size:16,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      // 秩加权和示意
      line(190,628,1340,628,1.2,C.ink,.28*fadeIn(cl,2.6,.5));
      mtex(String.raw`\text{平均面向：秩加权和}\ \ \sum_{d\in D(Y)} a(E^{(d)})\ \div\ \#D(Y)`,190,610,{size:18,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      for(let i=0;i<40;i++){
        const h=6+hash(i*3.7)*10;
        rect(200+i*27,628-h,9,h,{fill:C.ink,alpha:.18*fadeIn(cl,2.7+i*.01,.4)});
      }
      // 稀疏高柱
      [9,23,31].forEach((i,k)=>{
        const a=fadeIn(cl,3.0+k*.15,.5), h=34+k*10;
        rect(200+i*27,628-h,12,h,{fill:C.accent,alpha:a});
      });
      mtex(String.raw`\text{稀有高秩：密度 }0\text{，却按 }a(E^{(d)})\text{ 加权后照样贡献}`,960,700,{size:20,color:C.accent,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }},
    /* 第二幕 · 三条来路 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      const cols=[
        ['① 特殊族里的密度',C.ink,
         ['James：个别曲线','Vatsal：X₀(19)','Kriz–Li：有理 3-同源','Tian：同余数族','→ 只覆盖特殊族']],
        ['② Smith 的 Selmer 统计',C.teal,
         ['full 2^∞-Selmer 余秩','0 与 1 各占密度 1/2','对每条 E/ℚ 成立','但解析推论当时','以 BSD 为前提']],
        ['③ Selmer 逆命题',C.accent,
         ['Gross–Zagier–Kolyvagin：','a ≤ 1 ⇒ r = a，Sha 有限','反向：Skinner–Urban、','Burungale–Tian 等','→ 均在附加假设下']]
      ];
      cols.forEach((c,i)=>{
        const x=150+i*540,a=fadeIn(cl,.3+i*.55,.5);
        rect(x,176,510,420,{fill:'rgba(246,239,223,.85)',stroke:i===1?C.accent:C.line,lw:i===1?1.8:1.2,alpha:a});
        rect(x,176,5,420,{fill:c[1],alpha:a});
        txt2(c[0],x+26,240,{size:24,weight:700,color:i===1?C.accent:C.ink,alpha:a});
        line(x+26,258,x+40,258,1.5,C.soft,.6*a);
        c[2].forEach((s,j)=>{
          const ls=wrapLines(s,450,20);
          ls.forEach((t2,k2)=>txt(t2,x+26,306+j*42+k2*28,{size:20,color:s.startsWith('→')?C.accent:C.soft,alpha:a}));
        });
        if(i<2)txt2('·',x+270,392,{size:30,color:C.soft,align:'center',alpha:a});
      });
      rect(160,632,1590,64,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,2.4,.5)});
      txt2('本片：② 的统计  +  ③ 的点态 2-逆命题  ⇒  Goldfeld 解析密度定理',960,674,
        {size:25,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,2.6,.5)});
    }},
    /* 第三幕 · 主定理 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 三个记号
      const defs=[
        ['解析秩', String.raw`a(E)=\operatorname{ord}_{s=1}L(E,s)`,21],
        ['Mordell–Weil 秩', String.raw`r(E)=\operatorname{rank}_{\mathbf Z}E(\mathbf Q)`,20],
        ['2^∞-Selmer 余秩', String.raw`c_2(E)=\operatorname{corank}\operatorname{Sel}_{2^\infty}(E/\mathbf Q)`,18]
      ];
      defs.forEach((d,i)=>{
        const x=160+i*530,a=fadeIn(cl,.25+i*.25,.5);
        rect(x,164,510,92,{fill:'rgba(246,239,223,.7)',stroke:C.line,lw:1.1,alpha:a});
        txt2(d[0],x+20,196,{size:17,color:C.soft,alpha:a});
        mtex(d[1],x+20,236,{size:d[2],alpha:a});
      });
      // Thm 1.1
      cardFrame(160,280,1050,196,cl,.9,{accent:true,label:'THEOREM 1.1 · THE 2-CONVERSE'});
      mtex(String.raw`c_2(E)\in\{0,1\}\quad\Rightarrow\quad a(E)=r(E)=c_2(E)`,190,378,{size:31,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\text{且 }\mathrm{Sha}(E/\mathbf Q)\text{ 整体有限}`,190,430,{size:22,color:C.accent,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`\text{注意：假设是对完整 }2^\infty\text{-Selmer 余秩，而不是对 Mordell–Weil 秩的界}`,190,458,{size:17,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      // 无附加条件
      rect(1250,280,500,196,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,1.6,.5)});
      txt2('无附加条件',1276,316,{size:20,weight:700,color:C.teal,alpha:fadeIn(cl,1.6,.5)});
      ['约化类型','复乘 CM','有理挠','有理同源'].forEach((s,i)=>{
        const a=fadeIn(cl,1.8+i*.18,.45);
        const y=356+i*29;
        txt2('✓  '+s,1276,y,{size:19,alpha:a});
        line(1276,y-6,1276+ctx.measureText('✓  '+s).width,y-6,1.2,C.teal,.36*a);
      });
      // Thm 1.2 & Cor 1.3
      cardFrame(160,510,760,190,cl,2.3,{label:'THEOREM 1.2 · GOLDFELD DENSITY'});
      mtex(String.raw`\#\{d\in D(X):a(E^{(d)})=j\}`,190,586,{size:21,alpha:fadeIn(cl,2.5,.5)});
      mtex(String.raw`\div\,\#D(X)\ \longrightarrow\ 1/2\qquad(j=0,1)`,190,630,{size:22,color:C.accent,alpha:fadeIn(cl,2.7,.5)});
      txt2('合并 Smith 分布与 Thm 1.1 · 密度 1 上 a = r 且 Sha 全有限',190,676,{size:16,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      cardFrame(990,510,760,190,cl,3.0,{accent:true,label:'COROLLARY 1.3 · FINITE CRITERION'});
      mtex(String.raw`d_2(E)=\dim\operatorname{Sel}_2(E/\mathbf Q)-\dim E(\mathbf Q)[2]`,1020,580,{size:20,alpha:fadeIn(cl,3.2,.5)});
      mtex(String.raw`d_2\in\{0,1\}\Rightarrow a=r=c_2=d_2`,1020,626,{size:23,color:C.accent,alpha:fadeIn(cl,3.4,.5)});
      mtex(String.raw`\mathrm{Sha}\text{ 有限且 }\mathrm{Sha}[2^\infty]=0\ \cdot\ \text{用交替 Cassels–Tate 配对}`,1020,678,{size:15,color:C.soft,alpha:fadeIn(cl,3.6,.5)});
      txt2('有限 2-下降即可认证解析秩与 Sha 的 2-主部',960,738,{size:22,weight:700,color:C.soft,align:'center',alpha:fadeIn(cl,4.0,.5)});
    }},
    /* 第四幕 · 证明策略 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 左：立方体 F₂³
      const box=[[300,566],[500,566],[300,412],[500,412],[378,494],[578,494],[378,340],[578,340]];
      const edges=[[0,1],[0,2],[1,3],[2,3],[4,5],[4,6],[5,7],[6,7],[0,4],[1,5],[2,6],[3,7]];
      const ea=fadeIn(cl,.5,.6);
      edges.forEach(e=>{
        const p=box[e[0]],q=box[e[1]];
        line(p[0],p[1],q[0],q[1],1.4,C.ink,.35*ea);
      });
      box.forEach((p,i)=>{
        const zero=(i===0);
        const a=fadeIn(cl,.8+i*.09,.45);
        if(zero){
          circle(p[0],p[1],20,{fill:'rgba(241,232,215,.95)',stroke:C.accent,lw:2.4,alpha:a});
          txt2('?',p[0],p[1]+9,{size:24,weight:900,color:C.accent,align:'center',alpha:a});
        }else{
          circle(p[0],p[1],13,{fill:C.teal,alpha:.85*a});
        }
      });
      mtex(String.raw`x=0\ \cdot\ h_0=1`,190,614,{size:20,color:C.accent,alpha:fadeIn(cl,1.4,.5)});
      mtex(String.raw`\text{需证：}a(E)=c_2(E)`,190,648,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      mtex(String.raw`\text{其余 }2^b-1\text{ 个顶点：扭转 }h_x\text{，}a=0\text{ 或 }1`,190,300,{size:18,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      mtex(String.raw`\mathbf F_2^{\,b}`,592,300,{size:23,color:C.soft,alpha:fadeIn(cl,1.2,.5)});
      // 右：三张卡
      cardFrame(830,164,910,150,cl,.8,{label:'BINARY TWIST FAMILY'});
      mtex(String.raw`h_x=\prod_{q\in Q}(q^*)^{\lambda_q(x)},\quad x\in\mathbf F_2^{\,b}`,860,246,{size:26,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`q^*=(-1/q)\cdot q\ \cdot\ \text{各顶点局部扭转类相同}\ \cdot\ h_0=1`,860,290,{size:17,color:C.soft,alpha:fadeIn(cl,1.2,.5)});
      cardFrame(830,330,910,140,cl,1.4,{label:'CORANK 0 · BEILINSON–KATO'});
      txt2('插值类 = Beilinson–Kato 类',860,406,{size:26,weight:700,alpha:fadeIn(cl,1.6,.5)});
      txt2('中心值检测 L(E, 1)',860,444,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      cardFrame(830,486,910,150,cl,2.0,{accent:true,label:'CORANK 1 · HEEGNER'});
      mtex(String.raw`K=\mathbf Q(\sqrt{k})\text{ 上的 Heegner 类}`,860,562,{size:23,color:C.accent,alpha:fadeIn(cl,2.2,.5)});
      mtex(String.raw`\text{高度检测 }[L(E,s)\cdot L(E^{(k)},s)]'\text{ 在 }s=1\text{ 的值}`,860,604,{size:18,color:C.soft,alpha:fadeIn(cl,2.2,.5)});
      rect(160,672,1590,60,{fill:'rgba(46,90,102,.08)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('标量行列式坐标：中心不消失 + 2-adic 赋值一致有界  ⇒  有界整体插值  ⇒  顶点 0 也不消失',960,710,
        {size:23,weight:700,color:C.teal,align:'center',alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第五幕 · 两种剩余情形 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 左卡：可约
      cardFrame(160,176,760,500,cl,.3,{label:'CASE A · REDUCIBLE'});
      mtex(String.raw`E[2]\text{ 可约}\iff E(\mathbf Q)[2]\ne 0`,190,258,{size:25,alpha:fadeIn(cl,.5,.5)});
      const A=['图编码辅助素数之间的二次剩余符号','两个分别非零的系数检验 ⇒ 同时非零','偶符号：Waldspurger 公式给出系数','奇符号：亏格 Heegner 和 → 加权三元 theta 系数','奇符号论证先固定伴随域，再让维数增长'];
      A.forEach((s,i)=>{
        const a=fadeIn(cl,.9+i*.3,.5);
        const ls=wrapLines('◈ '+s,690,20);
        ls.forEach((t2,j)=>txt(t2,190,320+i*70+j*28,{size:20,color:i===0?C.ink:C.soft,alpha:a}));
      });
      // 右卡：不可约
      cardFrame(990,176,760,500,cl,1.6,{accent:true,label:'CASE B · IRREDUCIBLE'});
      mtex(String.raw`E[2]\text{ 不可约：像为 }C_3\text{ 或 }S_3`,1020,258,{size:25,color:C.accent,alpha:fadeIn(cl,1.8,.5)});
      const B=['局部 Selmer 方程给出 F₂ 上的矩阵','减去有限局部类型决定的修正 ⇒ 对称矩阵','删一素数 / 保留并取两种局部选择 = 3 种配置','系数检验与矩阵行列式满足同一「和为零」关系','分块使块间矩阵元为零 ⇒ 非零检验给奇异块数上界','交错矩阵构造：伴随曲线的素数与 Selmer 长度有界'];
      B.forEach((s,i)=>{
        const a=fadeIn(cl,2.1+i*.28,.5);
        const ls=wrapLines('◈ '+s,690,19);
        ls.forEach((t2,j)=>txt(t2,1020,314+i*56+j*26,{size:19,color:i===2?C.accent:C.soft,alpha:a}));
      });
      txt2('两种情况都不预设顶点 0 的不消失',960,726,{size:23,weight:700,color:C.soft,align:'center',alpha:fadeIn(cl,4.2,.5)});
    }},
    /* 第六幕 · 从密度到平均 */
    {t0:136,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      rect(200,164,1520,120,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      rect(200,164,5,120,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 1.2 · TAIL ESTIMATE',228,198,{size:16,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\limsup_{Y\to\infty}\frac1Y\sum_{d\in D(Y),\,a(E^{(d)})>R} a(E^{(d)})\ \le\ C_E/R`,232,254,
        {size:23,alpha:fadeIn(cl,.6,.5)});
      txt2('对每个整数 R ≥ R_E',1770,198,{size:17,color:C.soft,align:'right',alpha:fadeIn(cl,.8,.5)});
      // 三步
      const steps=[
        ['①','短 mollifier 的完成导数矩','把一阶导数权与欧拉积的短近似相乘；在概率模型（奇素数特征值独立化）上做均方估计，再比较正欧拉积'],
        ['②','秩 > k 的计数','O_E(X/k²)，可均匀取到 k = (log X)^(3/5)；导数阶随高度增长，两列对照覆盖两个符号'],
        ['③','逐点 Jensen 界 + 求和','a(E^(d)) = O_E(log X)，把整数尾巴逐段求和，即得尾部估计；密度定理只在最后一步用一次']
      ];
      steps.forEach((s,i)=>{
        const x=150+i*540,a=fadeIn(cl,1.0+i*.5,.5);
        rect(x,312,510,286,{fill:'rgba(246,239,223,.85)',stroke:i===1?C.accent:C.line,lw:i===1?1.8:1.2,alpha:a});
        txt2(s[0],x+24,362,{size:29,color:C.accent,weight:700,f:NUMF,alpha:a});
        txt2(s[1],x+24,410,{size:23,weight:700,alpha:a});
        const ls=wrapLines(s[2],462,18);
        ls.forEach((t2,j)=>txt(t2,x+24,456+j*28,{size:18,color:C.soft,alpha:a}));
        if(i<2)arrow(x+510,444,x+540,444,cl,1.6+i*.4,{color:C.soft});
      });
      txt2('先把 R 取大：1 ≤ a ≤ R 的补集用密度定理（Thm 1.2）处理，其余用尾部估计，再令 R → ∞',960,642,
        {size:21,weight:700,align:'center',alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{代数秩的矩：}\ \tfrac{1}{\#D(Y)}\sum \exp\bigl(t\,r(E^{(d)})\bigr)\ \longrightarrow\ (1+e^{t})/2`,960,702,
        {size:21,color:C.teal,align:'center',alpha:fadeIn(cl,3.4,.5)});
      txt2('代数秩矩不用解析尾部，而用 Koymans–Smith 的指数矩界',960,744,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 尾声 · 结果与边界 */
    {t0:160,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 结论链
      const boxes=[
        ['Smith','2^∞-Selmer 分布：余秩 0 与 1 各占 1/2'],
        ['+ Thm 1.1','点态 2-逆命题：c₂ ∈ {0,1} ⇒ a = r = c₂，Sha 有限'],
        ['⇒ 密度 1 的 d','a(E^(d)) = r(E^(d)) = c₂(E^(d))，Sha 全有限']
      ];
      boxes.forEach((b,i)=>{
        const x=[150,600,1150][i],w=[400,500,600][i];
        const a=fadeIn(cl,.3+i*.5,.5);
        rect(x,176,w,120,{fill:i===2?'rgba(181,72,44,.08)':'rgba(246,239,223,.85)',stroke:i===2?C.accent:C.line,lw:i===2?1.8:1.2,alpha:a});
        txt2(b[0],x+22,214,{size:22,weight:700,color:i===2?C.accent:C.ink,alpha:a});
        const ls=wrapLines(b[1],w-44,18);
        ls.forEach((t2,j)=>txt(t2,x+22,250+j*26,{size:18,color:C.soft,alpha:a}));
        if(i<2)arrow(x+w+4,236,x+w+44,236,cl,1.0+i*.6);
      });
      // 左卡 后续
      cardFrame(160,336,700,270,cl,2.2,{label:'BEYOND'});
      const L1=['逐素数 p 的点态 p-逆命题（后续伴随手稿）','2-primary BSD 首项公式在密度 1 上成立','密度 1 上解析秩 = 代数秩 = 2^∞-Selmer 余秩'];
      L1.forEach((s,i)=>{
        const a=fadeIn(cl,2.4+i*.3,.5);
        const ls=wrapLines('◈ '+s,640,20);
        ls.forEach((t2,j)=>txt(t2,190,410+i*66+j*28,{size:20,color:C.soft,alpha:a}));
      });
      cardFrame(930,336,820,270,cl,2.8,{accent:true,label:'SCOPE'});
      const L2=['计数约定：带符号平方自由参数 D(X)','平均秩另需解析尾部；代数秩矩用 Koymans–Smith','未列入当前 Lean 形式化清单 · 原始研究数据，非同行评议'];
      L2.forEach((s,i)=>{
        const a=fadeIn(cl,3.0+i*.3,.5);
        const ls=wrapLines('◈ '+s,750,20);
        ls.forEach((t2,j)=>txt(t2,960,410+i*66+j*28,{size:20,color:C.soft,alpha:a}));
      });
      txt2('openai/math · 006 · Goldfeld’s analytic density conjecture & the mean analytic rank · 2026-10-06 / 10-07',960,652,
        {size:19,color:C.soft,align:'center',ls:.5,alpha:fadeIn(cl,3.8,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,696,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,4.2,.5)});
    }}
  ]
};
