/* ============================================================
   第 002 期 · 完整 BSD 公式（The Full Birch–Swinnerton-Dyer Formula）
   依据：openai/math · 结果家族 002（三篇手稿）
     - Exact-Birch-Swinnerton-Dyer-Formula-from-Low-Selmer-Corank-October-7-2026/exact-bsd-low-selmer-corank.pdf
     - The-two-primary-Birch-Swinnerton-Dyer-formula-in-Selmer-corank-at-most-one-October-6-2026/paper.pdf
     - The-Selmer-converse-for-elliptic-curves-at-every-prime-October-7-2026/main.pdf
   ============================================================ */
window.STORY = {
  id:'002',
  duration:180,
  hudTitle:'论文讲解 · 002',
  hudEn:'PAPER EXPLAINER · ARITHMETIC GEOMETRY',
  hudMarks:[[0,'BSD'],[12,'Selmer corank'],[36,'0 or 1'],[60,'1965 — 2026'],[84,'Xₚ(E)'],[110,'R = Zₚ[[t,u]]'],[134,'B/L ∈ Rˣ'],[158,'Xₚ = 0']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',             en:'',                              meta:'',                          line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'BSD 公式',     en:'THE FORMULA',                   meta:'首项系数 = 算术不变量之积',   line1:'秩之外，BSD 还预言了什么'},
    {t:36,  tag:'第二幕', roman:'II', title:'主定理',       en:'THE MAIN THEOREM',              meta:'Selmer 余秩 ∈ {0, 1}',            line1:'一个素数的余秩，锁定全部'},
    {t:60,  tag:'第三幕', roman:'III',title:'难点与家族',   en:'WHY IT WAS HARD',               meta:'3 篇手稿 · 分工合作',        line1:'秩与有限性之外，还缺整性'},
    {t:84,  tag:'第四幕', roman:'IV', title:'算术差异',     en:'THE ARITHMETIC DISCREPANCY',    meta:'X_p = v_p(Q_E) − v_p(#Sha)',  line1:'两条输出，夹出 X_p = 0'},
    {t:110, tag:'第五幕', roman:'V',  title:'积分模型',     en:'INTEGRAL MODELS & KATO',        meta:'R = Z_p[[t, u₁, …, u_m]]',    line1:'把 Kato 模符号搬进上链图'},
    {t:134, tag:'第六幕', roman:'VI', title:'配对与 Theta', en:'PAIR COMPARISON & THETA',       meta:'K = Q(√D) · p = w·w̄',        line1:'商成为单位：X_p(E)+X_p(E^D)=0'},
    {t:158, tag:'尾声',  roman:'VII',title:'结论与推论',   en:'CONCLUSIONS',                   meta:'完整 BSD · 立方和',           line1:'每个素数处都成立'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[36.3,960,540,56],[60.3,960,540,48],
         [84.3,960,540,56],[110.3,960,540,48],[134.3,960,540,48],[158.3,960,540,56]],
  cues:[
    {t:0.6,end:5.6,zh:'椭圆曲线 E: y² = x³ + Ax + B 上的有理点构成有限生成群。Birch 与 Swinnerton-Dyer 猜想：它的秩等于 L 函数在中心点 s = 1 的零点阶。',
     en:'Rational points on an elliptic curve E: y² = x³ + Ax + B form a finitely generated group. Birch and Swinnerton-Dyer conjectured that its rank equals the order of vanishing of the L-function at the center s = 1.'},
    {t:5.8,end:11.6,zh:'他们还猜首项系数等于一组算术不变量的乘积。六十年来，低秩的秩相等已被证明，首项系数的精确等式却一直卡在整性比较上。',
     en:'They also conjectured that the leading coefficient equals a product of arithmetic invariants. For six decades the low-rank equality of ranks was settled, but the exact leading-term identity stalled on integral comparisons.'},

    {t:15.8,end:22.2,zh:'先拆公式：左边是 L(E, s) 在 s = 1 的首个非零导数除以 r!；右边是实周期 $\\Omega_E$、调节子 $\\operatorname{Reg}_E$、Tate–Shafarevich 群阶、全部有限局部因子 $c_\\ell(E)$，再除以有理挠点群阶的平方。',
     en:'Unpack the formula: on the left, the first nonzero derivative of L(E, s) at s = 1 divided by r!; on the right, the real period $\\Omega_E$, the regulator $\\operatorname{Reg}_E$, #Sha(E/Q), all finite local factors $c_\\ell(E)$, divided by $\\#E(\\mathbb{Q})_{\\mathrm{tors}}^2$.'},
    {t:22.4,end:28.4,zh:'核心对象是 Selmer 群：对素数 q，满 q 幂 Selmer 群 $\\operatorname{Sel}_{q^\\infty}(E/Q)$ 的 $Z_q$ 余秩 $s_q(E)$，同时度量有理点秩与 Sha 中可被 q 无限整除的部分。',
     en:'The key object is the Selmer group: for a prime q, the $Z_q$-corank $s_q(E)$ of the full q-power Selmer group $\\operatorname{Sel}_{q^\\infty}(E/Q)$ measures both the Mordell–Weil rank and any infinitely q-divisible part of Sha.'},
    {t:28.6,end:35.6,zh:'本家族三篇手稿一起证明：只要某个素数 q 的余秩是 0 或 1，完整 BSD 首项公式就成立，且 Sha 有限。不同 q 的余秩可以不同，主论文对每个奇素数 p 独立证整性。',
     en:'Three manuscripts together prove: whenever some prime q has corank 0 or 1, the full BSD leading-term formula holds and Sha is finite. Coranks at different q may differ; the main paper proves integrality at each odd prime p independently.'},

    {t:39.8,end:45.2,zh:'Theorem 1.1：设 E/Q 为椭圆曲线，q 为任一素数。若 $s_q(E)$ ∈ {0, 1}，则 r(E) = a(E) = $s_q(E)$，Sha(E/Q) 有限，且首项公式成立。',
     en:'Theorem 1.1: let E/Q be an elliptic curve and q any prime. If $s_q(E)$ ∈ {0, 1}, then r(E) = a(E) = $s_q(E)$, #Sha(E/Q) < ∞, and the leading-term formula holds.'},
    {t:45.4,end:50.4,zh:'公式里 r = r(E)：L 的 r 阶导数在 s = 1 的值除以 r!，等于 $\\Omega_E\\cdot\\operatorname{Reg}_E\\cdot\\#\\mathrm{Sha}\\cdot\\prod_\\ell c_\\ell(E)/\\#E(\\mathbb{Q})_{\\mathrm{tors}}^2$。',
     en:'With r = r(E): the r-th derivative of L at s = 1, divided by r!, equals $\\Omega_E\\cdot\\operatorname{Reg}_E\\cdot\\#\\mathrm{Sha}(E/\\mathbb{Q})\\cdot\\prod_\\ell c_\\ell(E)/\\#E(\\mathbb{Q})_{\\mathrm{tors}}^2$.'},
    {t:50.6,end:59.6,zh:'关键是无附加条件：对约化类型、有理挠、同源、复乘、剩余伽罗瓦表示都不设假设；也不预设 Sha 有限或两种秩相等——它们都是定理的结论。',
     en:'Crucially, no extra hypotheses: none on reduction type, rational torsion, isogenies, complex multiplication, or residual Galois representations; neither Sha finiteness nor rank equality is assumed — both are conclusions.'},

    {t:63.8,end:69.8,zh:'为什么难？模定理给出 L 的延拓；Gross–Zagier 高度公式与 Kolyvagin 的欧拉系统在解析秩 0 或 1 时给出秩相等与 Sha 有限——但它们不识别首项的每个素数赋值。',
     en:'Why hard? Modularity gives continuation of L; Gross–Zagier and Kolyvagin’s Euler system give rank equality and Sha finiteness in analytic rank 0 or 1 — but they do not identify every prime valuation of the leading term.'},
    {t:70.0,end:76.2,zh:'Iwasawa 理论能给出整性细化，却长期依赖剩余不可约、普通约化等假设。002 家族三篇分工：10 月 6 日解决 2-primary，10 月 7 日给出任意奇素数 p 的精确公式，另一篇证明每个素数处的 Selmer 逆命题。',
     en:'Iwasawa theory gives integral refinements but long relied on residual irreducibility or ordinary reduction. Three manuscripts share the work: 6 October settles the 2-primary part, 7 October gives the exact formula at each odd prime p, and another proves the Selmer converse at every prime.'},
    {t:76.4,end:83.6,zh:'再配合 006 号结果的二次扭转密度定理，就得到每个椭圆曲线的密度 1 二次扭转族上的完整 BSD，秩 0 与 1 各占一半。',
     en:'Combined with the quadratic-twist density theorem of result 006, this yields full BSD on a density-one quadratic-twist family of every elliptic curve, ranks 0 and 1 each of density one half.'},

    {t:87.8,end:93.8,zh:'证明的起点是「算术差异」：设 r = r(E) = a(E)，令 $Q_E$ 等于 L 首项乘以挠点群阶平方，再除以周期、调节子与全部局部因子之积。',
     en:'The proof starts from an arithmetic discrepancy: with r = r(E) = a(E), let $Q_E$ be the leading term times torsion squared, divided by period, regulator, and all local factors.'},
    {t:94.0,end:100.6,zh:'对奇素数 p 定义 $X_p(E)=v_p(Q_E)-v_p(\\#\\mathrm{Sha})$。目标就是证明 $X_p(E)=0$；做法分两步，各给一条输出。',
     en:'For an odd prime p define $X_p(E)=v_p(Q_E)-v_p(\\#\\mathrm{Sha})$. The goal is $X_p(E)=0$, obtained in two steps, each giving one output.'},
    {t:100.8,end:109.6,zh:'第一步：非复乘且解析秩 ≤ 1 时 $X_p(E)\\ge0$——单侧整性，只要求坐标整，不要求是单位。第二步：对合适的虚二次扭转 $E^D$，$X_p(E)+X_p(E^D)=0$，且 $a(E)+a(E^D)=1$。两条曲线各用一次非负性，即得 $X_p(E)=0$。',
     en:'First: for non-CM curves of analytic rank ≤ 1, $X_p(E)\\ge0$ — one-sided integrality; the coordinate must be integral, not a unit. Second: for a suitable imaginary quadratic twist $E^D$, $X_p(E)$ + $X_p(E^D)$ = 0 with a(E)+a($E^D$)=1. Applying nonnegativity to both gives $X_p(E)=0$.'},

    {t:113.8,end:120.2,zh:'第一步怎么证？在 R = $Z_p[[t, u_1, \\dots, u_m]]$ 上构造有限自由的伽罗瓦上链图模型：t 是分圆或反分圆特征变量，$u_i$ 是辅助素数处驯特征的极限。',
     en:'How is step one proved? Build finite free models of Galois cochain diagrams over R = $Z_p[[t, u_1, \\dots, u_m]]$: t is a cyclotomic or anticyclotomic character variable, and $u_i$ are limits of tame characters at auxiliary primes.'},
    {t:120.4,end:126.6,zh:'把 Kato 的模符号构造搬进这些图，用局部条件的互补比较证明归一化行列式坐标是整的；再在秩 0 用模符号、秩 1 用驯高度公式做精确校准。',
     en:'Transfer Kato’s modular-symbol construction into these diagrams; complementary local-condition comparisons show the normalized determinant coordinate is integral; then calibrate against modular symbols in rank 0 and a tame height formula in rank 1.'},
    {t:126.8,end:133.8,zh:'于是中心赋值恰等于 $X_p(E)$，得到单侧不等式。这一步不要求归一化坐标是单位——单位性留给第二步的配对比较。',
     en:'The central valuation then equals $X_p(E)$, giving the one-sided inequality. This step does not require the normalized coordinate to be a unit — unit-ness is left to the pair comparison in step two.'},

    {t:137.8,end:144.2,zh:'第二步在 K = Q(√D) 上做，p 分裂为 w·w̄。在两个素位分别施以严格（零）与完全（无限制）局部条件，得到行列式级数 $L_w$、$L_w$̄；再由有界 CM 测度造出解析级数 $B_w$、$B_w$̄。',
     en:'Step two works over K = Q(√D), where p splits as w·w̄. Imposing strict (zero) and full (unrestricted) local conditions at the two places gives determinant series $L_w$, $L_w$̄; bounded CM measures yield analytic series $B_w$, $B_w$̄.'},
    {t:144.4,end:150.4,zh:'需要证明商 $U_w$ = $B_w$ / $L_w$（及其共轭）属于 R，而且属于单位群 R×。先证整除性：剩余上同调、局部比较与 Weierstrass 除法给出 $L_w$ 整除 $B_w$；线性无关性给出 p 不整除 $B_w$。',
     en:'One must prove $U_w$ = $B_w$ / $L_w$ and its conjugate lie in R, and in fact in the unit group R×. Divisibility first: residual cohomology, local comparisons, and Weierstrass division give $L_w$ | $B_w$; linear independence gives p ∤ $B_w$.'},
    {t:150.6,end:157.6,zh:'其余不可约因子靠 theta 级数排除：在特征零的除子处，theta 到尖点形式的比较造出满足单侧严格条件的非零类，正 Fourier–Jacobi 系数阻止级数消失——商成为单位，得到 $X_p(E)$+$X_p(E^D)$=0。',
     en:'Remaining irreducible factors are removed by theta series: at a characteristic-zero divisor, a theta-to-cusp comparison produces a nonzero class satisfying a one-sided strict condition, and a positive Fourier–Jacobi coefficient keeps the series alive — the quotient is a unit, giving $X_p(E)$+$X_p(E^D)$=0.'},

    {t:161.8,end:167.6,zh:'结论：对所有满足 $s_q(E)$ ∈ {0, 1} 的椭圆曲线，完整 BSD 首项公式在每个素数处成立；复乘的解析秩 1 情形由复乘秩 0 的 Burungale–Flach 定理收尾。',
     en:'Conclusion: for every elliptic curve with $s_q(E)$ ∈ {0, 1}, the full BSD leading-term formula holds at every prime; the CM rank-one case closes using the CM rank-zero theorem of Burungale–Flach.'},
    {t:167.8,end:173.2,zh:'推论一：每个固定椭圆曲线的密度 1 二次扭转族满足完整 BSD（与 006 合作）。推论二：Selmer 逆命题在 p=3 给出，所有 ℓ ≡ 4, 7, 8 (mod 9) 的素数都是两个有理立方数之和。',
     en:'Corollary one: a density-one quadratic-twist family of every fixed curve satisfies full BSD (with 006). Corollary two: the Selmer converse at p=3 shows every prime ℓ ≡ 4, 7, 8 (mod 9) is a sum of two rational cubes.'},
    {t:173.4,end:179.8,zh:'来源：openai/math · 原始研究数据，非同行评议；截至当前 formalization.yaml，本家族尚未列入 Lean 形式化清单。',
     en:'Source: openai/math · raw research data, not peer-reviewed; as of the current formalization.yaml this family is not yet in the Lean formalization catalogue.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.14*fadeIn(lt,0,.7);
      ctx.font=`italic 400 300px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('BSD',420,540);ctx.restore();
      txt('论文讲解 · 002',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('完整 BSD 公式',960,458,100,lt,.15,{ls:.05});
      txt2('THE FULL BIRCH–SWINNERTON-DYER FORMULA',960,526,{size:21,color:C.soft,ls:5,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(620,578,680,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('002 · 数论 · Selmer 余秩 0 与 1 · 2026 年 10 月',960,617,{size:22,align:'center',alpha:mp});
      txt2('当某个素数的 Selmer 余秩是 0 或 1',960,712,{size:30,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · BSD 公式 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      rect(160,170,1600,120,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`\frac{L^{(r)}(E,1)}{r!}=\frac{\Omega_E\cdot\operatorname{Reg}_E\cdot\#\mathrm{Sha}(E/\mathbf Q)\cdot\prod_\ell c_\ell(E)}{\#E(\mathbf Q)_{\mathrm{tors}}^{\,2}}`,960,243,{size:33,align:'center',alpha:fadeIn(cl,.4,.5)});
      const chips=[
        [String.raw`\Omega_E`,'实周期','E(R) 上 Neron 微分之积分'],
        [String.raw`\operatorname{Reg}_E`,'调节子','有理点高度配对的行列式'],
        [String.raw`\#\mathrm{Sha}`,'Tate–Shafarevich 群','局部处处平凡的主齐性空间'],
        [String.raw`c_\ell(E)`,'局部因子','导子素位处的分量群指数'],
        [String.raw`\#E(\mathbf Q)_{\mathrm{tors}}`,'有理挠点','自由部分之外的有限挠子群']
      ];
      chips.forEach((c,i)=>{
        const x=150+i*328,a=fadeIn(cl,.9+i*.22,.5);
        rect(x,330,300,150,{fill:'rgba(246,239,223,.78)',stroke:C.line,lw:1.2,alpha:a});
        mtex(c[0],x+20,378,{size:22,color:C.accent,alpha:a});
        txt2(c[1],x+20,416,{size:18,alpha:a});
        const ls=wrapLines(c[2],260,16);
        ls.forEach((s,j)=>txt(s,x+20,450+j*22,{size:16,color:C.soft,alpha:a}));
      });
      mtex(String.raw`0\longrightarrow E(\mathbf Q)\otimes\mathbf Q_q/\mathbf Z_q\longrightarrow \operatorname{Sel}_{q^\infty}(E/\mathbf Q)\longrightarrow \mathrm{Sha}(E/\mathbf Q)[q^\infty]\longrightarrow 0`,960,560,{size:21,align:'center',alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\text{其 }\mathbf Z_q\text{-余秩 }s_q(E)\text{ 同时度量 Mordell–Weil 秩与 Sha 中可被 }q\text{ 无限整除的部分}`,960,612,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,2.7,.5)});
      mtex(String.raw`L(E,s)\text{ 的对称中心在 }s=1\text{；}a(E)=\operatorname{ord} L(E,s)\text{，}r(E)=\operatorname{rank} E(\mathbf Q)`,960,700,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.1,.5)});
    }},
    /* 第二幕 · 主定理 */
    {t0:36,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      cardFrame(160,170,1600,250,cl,.3,{accent:true,label:'THEOREM 1.1'});
      mtex(String.raw`s_q(E)\in\{0,1\}`,200,286,{size:48,color:C.accent,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`\Rightarrow`,760,286,{size:44,align:'center',alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`r(E)=a(E)=s_q(E)\quad\cdot\quad \#\mathrm{Sha}(E/\mathbf Q)<\infty`,860,282,{size:33,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`L^{(r)}(E,1)/r!=\Omega_E\cdot\operatorname{Reg}_E\cdot\#\mathrm{Sha}(E/\mathbf Q)\cdot{\textstyle\prod_\ell}\,c_\ell(E)\big/\#E(\mathbf Q)_{\mathrm{tors}}^{\,2}`,200,376,{size:22,alpha:fadeIn(cl,1.4,.5)});
      txt2('q 为任一素数；一旦成立，对每个素数都成立',200,412,{size:19,color:C.soft,alpha:fadeIn(cl,1.7,.5)});
      cardFrame(160,450,1600,300,cl,2.0,{label:'NO EXTRA HYPOTHESES'});
      const tags=['约化类型','有理挠','同源','复乘 CM','剩余伽罗瓦表示'];
      tags.forEach((tg,i)=>{
        const x=210+i*298,a=fadeIn(cl,2.3+i*.25,.5);
        rect(x,520,258,74,{fill:'rgba(241,232,215,.8)',stroke:C.line,lw:1.2,alpha:a});
        txt2(tg,x+129,566,{size:22,align:'center',alpha:a});
        line(x+22,556,x+236,556,2,C.accent,.8*fadeIn(cl,3.2+i*.2,.4));
      });
      txt2('也不预设 Sha 有限、或解析秩 = 代数秩：它们是结论',960,676,{size:24,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.4,.5)});
      txt2('对每个奇素数 p 独立证明精确公式 · 2-primary 由 10 月 6 日手稿提供',960,718,{size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.7,.5)});
    }},
    /* 第三幕 · 难点与家族 */
    {t0:60,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      const proto=[
        ['模定理','L(E,s) 的解析延拓与函数方程'],
        ['Gross–Zagier + Kolyvagin','秩相等 · Sha 有限（解析秩 ≤ 1）'],
        ['Iwasawa 理论','整性细化，但常带剩余/普通假设']
      ];
      proto.forEach((c,i)=>{
        const a=fadeIn(cl,.3+i*.4,.5);
        rect(160,180+i*92,760,74,{fill:'rgba(246,239,223,.8)',stroke:C.line,lw:1.2,alpha:a});
        rect(160,180+i*92,5,74,{fill:C.ink,alpha:a});
        txt2(c[0],190,216+i*92,{size:23,weight:700,alpha:a});
        txt2(c[1],190,244+i*92,{size:16,color:C.soft,alpha:a});
      });
      txt2('缺口：首项系数的每个素数赋值',560,474,{size:23,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,1.8,.5)});
      arrow(950,410,1040,410,cl,2.0,{color:C.accent,lw:3});
      const fam=[
        ['10–06','2-primary BSD','Selmer 余秩 ≤ 1 的 2 幂主公式'],
        ['10–07','Exact BSD · 低余秩','每个奇素数 p 的精确整性比较'],
        ['10–07','Selmer 逆命题','每个素数 p：秩相等 + Sha 有限']
      ];
      fam.forEach((c,i)=>{
        const a=fadeIn(cl,2.2+i*.35,.5);
        rect(1080,180+i*92,680,74,{fill:'rgba(246,239,223,.85)',stroke:i===1?C.accent:C.line,lw:i===1?1.8:1.2,alpha:a});
        txt2(c[0],1100,226+i*92,{size:22,weight:700,color:C.accent,f:MONOF,alpha:a});
        txt2(c[1],1210,226+i*92,{size:22,weight:700,alpha:a});
        txt2(c[2],1210,254+i*92,{size:15,color:C.soft,alpha:a});
      });
      txt2('+ 006 二次扭转密度定理  ⇒  每个固定曲线的密度 1 扭转族满足完整 BSD（秩 0 / 1 各半）',960,520,
        {size:22,color:C.accent,weight:700,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 第四幕 · 算术差异 */
    {t0:84,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      formulaCard(260,170,1400,130,'','r = r(E) = a(E) · 分析侧与算术侧的比值',cl,.3);
      mtex(String.raw`Q_E=\frac{\bigl[L^{(r)}(E,1)/r!\bigr]\cdot \#E(\mathbf Q)_{\mathrm{tors}}^{\,2}}{\Omega_E\cdot\operatorname{Reg}_E\cdot\prod_\ell c_\ell(E)}`,960,226,{size:25,align:'center',alpha:fadeIn(cl,.3,.6)});
      rect(360,330,1200,96,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`X_p(E)=v_p(Q_E)-v_p(\#\mathrm{Sha}(E/\mathbf Q))`,960,394,{size:34,color:C.accent,align:'center',alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\text{目标：对每个奇素数 }p\text{ 证明 }X_p(E)=0`,960,468,{size:23,align:'center',alpha:fadeIn(cl,1.6,.5)});
      cardFrame(160,510,760,210,cl,2.0,{label:'OUTPUT 1 · ONE-SIDED'});
      mtex(String.raw`X_p(E)\ge 0`,190,614,{size:36,alpha:fadeIn(cl,2.2,.5)});
      txt2('非复乘且 a(E) ≤ 1 · 只要求归一化坐标整，不要求是单位',190,668,{size:18,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      cardFrame(990,510,760,210,cl,2.4,{label:'OUTPUT 2 · PAIR IDENTITY'});
      mtex(String.raw`X_p(E)+X_p(E^D)=0`,1020,614,{size:34,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`\text{合适虚二次扭转}\ \cdot\ a(E)+a(E^D)=1\ \cdot\ \text{需要商是单位}`,1020,668,{size:18,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\text{两条曲线各用一次输出 1}\quad\Rightarrow\quad X_p(E)=0`,960,752,{size:23,color:C.accent,align:'center',alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第五幕 · 积分模型 */
    {t0:110,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      rect(360,170,1200,100,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`R=\mathbf Z_p[[\,t,u_1,\dots,u_m\,]]`,960,238,{size:38,align:'center',alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`t\text{：分圆 / 反分圆特征变量}\quad u_i\text{：辅助素数处驯特征的极限}`,960,306,{size:19,color:C.soft,align:'center',alpha:fadeIn(cl,.8,.5)});
      const steps=[
        ['①','有限自由上链图模型','保留 T_pE、局部条件、配对与同伦'],
        ['②','Kato 模符号 → 行列式坐标','互补局部条件比较 ⇒ 坐标是整的'],
        ['③','精确校准','秩 0：模符号   ·   秩 1：驯高度公式']
      ];
      steps.forEach((s,i)=>{
        const x=160+i*540,a=fadeIn(cl,1.2+i*.55,.5);
        rect(x,360,500,160,{fill:'rgba(246,239,223,.82)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,360,5,160,{fill:C.accent,alpha:a});
        txt2(s[0],x+24,406,{size:24,color:C.accent,weight:700,alpha:a});
        txt2(s[1],x+24,448,{size:23,weight:700,alpha:a});
        const ls=wrapLines(s[2],450,18);
        ls.forEach((j,ii)=>txt(j,x+24,490+ii*26,{size:18,color:C.soft,alpha:a}));
      });
      mtex(String.raw`\text{中心赋值}=X_p(E)`,960,618,{size:34,color:C.accent,align:'center',alpha:fadeIn(cl,3.2,.5)});
      txt2('这一步只给出单侧不等式；不要求坐标为单位的理由就在这里',960,674,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 第六幕 · 配对与 Theta */
    {t0:134,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      mtex(String.raw`K=\mathbf Q(\sqrt D),\quad p\text{ 分裂为 }w\cdot\bar w`,960,184,{size:25,align:'center',alpha:fadeIn(cl,.2,.5)});
      stepCard(160,220,760,190,'①','','在一个素位施严格（零）条件，另一个施完全（无限制）局部条件',cl,.5);
      mtex(String.raw`\text{行列式级数 }L_w,\ L_{\bar w}`,182,304,{size:25,alpha:fadeIn(cl,.5,.55)});
      stepCard(990,220,760,190,'②','','由有界 CM 测度构造；目标：U_w = B_w / L_w ∈ R×',cl,.9,{accent:true});
      mtex(String.raw`\text{解析级数 }B_w,\ B_{\bar w}`,1012,304,{size:25,alpha:fadeIn(cl,.9,.55)});
      arrow(920,315,990,315,cl,1.3);
      rect(340,450,1240,100,{fill:'rgba(246,239,223,.9)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,1.8,.5)});
      mtex(String.raw`U_w=B_w/L_w\in R\quad\text{而且}\quad U_w\in R^\times`,960,514,{size:34,color:C.accent,align:'center',alpha:fadeIn(cl,2.0,.5)});
      const tools=[
        ['剩余上同调','Weierstrass 除法给出 L_w | B_w'],
        ['线性无关','p ∤ B_w'],
        ['Theta 级数','特征零除子处造非零类'],
        ['正 Fourier–Jacobi 系数','阻止 theta 级数消失']
      ];
      tools.forEach((c,i)=>{
        const x=160+i*405,a=fadeIn(cl,2.6+i*.35,.5);
        rect(x,580,385,136,{fill:'rgba(246,239,223,.8)',stroke:C.line,lw:1.2,alpha:a});
        txt2(c[0],x+22,622,{size:21,weight:700,color:i===0?C.ink:C.accent,alpha:a});
        const ls=wrapLines(c[1],340,17);
        ls.forEach((j,ii)=>txt(j,x+22,660+ii*24,{size:17,color:C.soft,alpha:a}));
      });
      mtex(String.raw`\text{商成为单位}\quad\Rightarrow\quad X_p(E)+X_p(E^D)=0`,960,764,{size:22,color:C.accent,align:'center',alpha:fadeIn(cl,4.2,.5)});
    }},
    /* 尾声 · 结论与推论 */
    {t0:158,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      rect(240,170,1440,120,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,.3,.5)});
      txt2('完整 BSD 首项公式，在每个素数处成立',960,248,{size:42,weight:900,color:C.accent,align:'center',alpha:fadeIn(cl,.5,.5)});
      const cards=[
        ['推论一','密度 1 二次扭转族','每个固定椭圆曲线 · 与 006 合作 · 秩 0 / 1 各占一半'],
        ['推论二','立方和问题','Selmer 逆命题 p = 3：ℓ ≡ 4, 7, 8 (mod 9) 的素数 ℓ 都是两个有理立方数之和'],
        ['边界','CM 与低秩','CM 秩 1 由 Burungale–Flach 秩 0 定理收尾；不属于本范围的曲线仍开放']
      ];
      cards.forEach((c,i)=>{
        const x=160+i*540,a=fadeIn(cl,1.0+i*.5,.5);
        rect(x,330,510,230,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,330,5,230,{fill:i===2?C.ink:C.accent,alpha:a});
        txt2(c[0],x+26,388,{size:22,color:i===2?C.ink:C.accent,weight:700,alpha:a});
        txt2(c[1],x+26,434,{size:25,weight:700,alpha:a});
        const ls=wrapLines(c[2],452,18);
        ls.forEach((j,ii)=>txt(j,x+26,484+ii*28,{size:18,color:C.soft,alpha:a}));
      });
      txt2('openai/math · 002 · Exact BSD · Selmer converse · two-primary BSD',960,636,
        {size:20,color:C.soft,align:'center',ls:1,alpha:fadeIn(cl,3.0,.5)});
      txt2('截至当前 formalization.yaml，本家族尚未列入 Lean 形式化清单',960,684,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.3,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,748,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }}
  ]
};
