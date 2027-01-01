/* ============================================================
   第 007 期 · 普通两点相关与修正的 Elliott 猜想
   依据：
     preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf
     lean/docs/007.md
   ============================================================ */
window.STORY = {
  id:'007',
  duration:180,
  hudTitle:'论文讲解 · 007',
  hudEn:'PAPER EXPLAINER · NUMBER THEORY',
  hudMarks:[[0,'λ(n)'],[12,'Chowla'],[34,'Elliott'],[56,'Thm 1.1–1.2'],[82,'graph'],[108,'forest'],[136,'two bands'],[160,'outcome']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',              en:'',                        meta:'',                                    line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'一个猜想',       en:'THE CHOWLA CONJECTURE',   meta:'Liouville · 普通平均 · 两点相关',        line1:'n 与 n+h 的素因子数奇偶，越来越不相关'},
    {t:34,  tag:'第二幕', roman:'II',  title:'从 Chowla 到 Elliott', en:'TO CORRECTED ELLIOTT', meta:'乘性函数 · 非伪装距离 · nit 扭曲',  line1:'复值函数可在不同尺度模仿不同扭曲'},
    {t:56,  tag:'第三幕', roman:'III', title:'主定理',         en:'THE TWO THEOREMS',        meta:'log 幂节省 · 二元修正 Elliott',        line1:'每个截断都成立，不只是对数平均'},
    {t:82,  tag:'第四幕', roman:'IV',  title:'证明 I · 图与素数供应', en:'GRAPH & PRIME SUPPLIES', meta:'乘法伸缩 · 中心化 · padding',      line1:'把相关写成一张图上的闭游走'},
    {t:108, tag:'第五幕', roman:'V',   title:'证明 I · 两个难点', en:'TWO DIFFICULTIES',       meta:'有界独立性 · 森林编码',                line1:'素数供应随 X 增长；重复素数约束闭游走'},
    {t:136, tag:'第六幕', roman:'VI',  title:'证明 II · 一般乘性函数', en:'GENERAL MULTIPLICATIVE', meta:'两带 · 核心带 · 中心带 · 首次访问树', line1:'先固定图，再取长平均'},
    {t:160, tag:'尾声',   roman:'VII', title:'结果与边界',     en:'OUTCOME & SCOPE',         meta:'两项主定理 · 已有 Lean 形式化',        line1:'常数不有效 · 一般情形无速率'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[136.3,960,540,48],[160.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:'设 $\\lambda(n)=(-1)^{\\Omega(n)}$ 是 Liouville 函数，其中 Ω(n) 是 n 的素因子个数（计重数）。两点相关问的是：n 与 n+h 的素因子个数奇偶相同，是否比不同更常见？',
     en:'Let $\\lambda(n)=(-1)^{\\Omega(n)}$ be the Liouville function, Ω(n) counting prime factors with multiplicity. The two-point correlation asks whether n and n+h more often share the parity of their prime-factor counts.'},
    {t:6.0,end:11.6,zh:'Chowla 在 1965 年猜想：任意固定的一组不同平移，λ 的相关都趋于零。2026 年 9 月 24 日的这篇手稿证明二元情形——而且是在普通平均下，带 log 的负幂节省。',
     en:'Chowla conjectured in 1965 that correlations of λ along any fixed distinct shifts vanish. The manuscript of 24 September 2026 proves the binary case — for ordinary averages, with a power-of-log saving.'},

    {t:15.8,end:22.2,zh:'先分清两种平均：普通平均是 $(1/X)\\sum_{n\\le X}a(n)$；对数平均是 $(1/\\log X)\\sum_{n\\le X}a(n)/n$。对数权重把许多乘法尺度混在一起，普通平均必须控制末端尺度本身。',
     en:'First, two averages: ordinary, $(1/X)\\sum_{n\\le X}a(n)$; logarithmic, $(1/\\log X)\\sum_{n\\le X}a(n)/n$. Logarithmic weights blend many multiplicative scales; an ordinary estimate must control the terminal scale itself.'},
    {t:22.4,end:28.0,zh:'由部分求和，普通平均的消去可以推出对数平均的消去；反过来不行。所以「普通平均下每一个截断 X 都成立」是更强的要求，也是这篇手稿的核心难点。',
     en:'Partial summation turns ordinary cancellation into logarithmic cancellation, but not conversely. So an ordinary estimate at every cutoff X is the stronger demand — and the core difficulty here.'},
    {t:28.2,end:33.6,zh:'主定理 1.1：存在绝对常数 c > 0，使对任意固定非比例仿射形式 $\\bigl|\\sum_{n\\le X}\\lambda(a_1n+b_1)\\lambda(a_2n+b_2)\\bigr|\\le C\\cdot X/(\\log X)^c$。取 a₁=a₂=1、b₁=0、b₂=h，就是普通两点 Chowla 猜想。',
     en:'Theorem 1.1: there is an absolute c > 0 such that for every fixed nonproportional pair of affine forms, $\\bigl|\\sum_{n\\le X}\\lambda(a_1n+b_1)\\lambda(a_2n+b_2)\\bigr|\\le C\\cdot X/(\\log X)^c$. With a₁=a₂=1, b₁=0, b₂=h this is the ordinary two-point Chowla conjecture.'},

    {t:37.8,end:44.0,zh:'历史上，Chowla 只谈 Liouville；Elliott 在 1992 年把它推广到模不超过 1 的乘性函数。真正的障碍是 $n^{it}$ 扭曲——这一点在 Halász 的单点均值理论里就已居中心地位。',
     en:'Historically Chowla treated Liouville only; Elliott extended the problem to multiplicative functions bounded by one. The real obstruction is twisting by $n^{it}$, already central to Halász’s one-point mean value theory.'},
    {t:44.2,end:50.2,zh:'Granville–Soundararajan 用非伪装（pretentious）距离刻画这种障碍。但 Matomäki–Radziwiłł–Tao 指出：复值函数可以在相继的尺度上模仿不同的扭曲，所以 Elliott 的原始条件必须修正。',
     en:'Granville–Soundararajan formalized this with the pretentious distance. But Matomäki–Radziwiłł–Tao observed that a complex function can imitate different twists at successive scales, so Elliott’s original condition needs correction.'},
    {t:50.4,end:55.8,zh:'修正后的条件是一致非伪装：对每个固定 Dirichlet 特征，$\\inf_{|t|\\le N}D(f,\\chi\\cdot n^{it};N)$ → ∞——素数截断与高度界用同一个 N。二元修正 Elliott 定理：对任意固定不同平移 h₁ ≠ h₂，(1/N)Σ f₁(n+h₁)f₂(n+h₂) → 0。',
     en:'The corrected condition is uniform nonpretentiousness: for every fixed Dirichlet character, $\\inf_{|t|\\le N}D(f,\\chi\\cdot n^{it};N)$ → ∞, with the same N for prime cutoff and height bound. Binary corrected Elliott: for fixed distinct h₁ ≠ h₂, (1/N)Σ f₁(n+h₁)f₂(n+h₂) → 0.'},

    {t:59.8,end:66.4,zh:'回到定理 1.1 的细节：截断 X 可以是任意实数，系数不要求互素；指数 c 与仿射形式无关，但隐含常数可以不有效，也不对随 X 增长的系数一致。',
     en:'Back to the details of Theorem 1.1: the cutoff X may be any real number, no coprimality is imposed on the coefficients; the exponent c is independent of the forms, while the implied constants need not be effective nor uniform in coefficients growing with X.'},
    {t:66.6,end:73.2,zh:'证明顺序是：先在模每个固定正整数的每个剩余类里（包括非单位类与零类）证出 λ(n)λ(n+h) 的同样节省；再用完全乘性把结论推到一般的固定非比例仿射形式。',
     en:'The route: first prove the same saving for λ(n)λ(n+h) in every residue class modulo every fixed positive integer (including nonunit and zero classes); then use complete multiplicativity to reach general fixed nonproportional affine forms.'},
    {t:73.4,end:81.6,zh:'定理 1.2 对 f₁, f₂ 只假设乘性、取值在闭单位圆盘内：可以是复值、模不必为 1、也不必完全乘性；乘积里没有共轭，共轭版本自动成立。对这类函数，手稿不声称任何定量速率；Liouville 满足条件，引理 18.5 给了距离的定量下界。',
     en:'Theorem 1.2 assumes only that f₁, f₂ are multiplicative with modulus at most one: complex, not of modulus one, not completely multiplicative; there is no conjugation in the product, and the conjugated version follows. No quantitative rate is claimed here; Liouville satisfies the condition, with a quantitative distance bound in Lemma 18.5.'},

    {t:85.8,end:92.2,zh:'证明从一个乘法伸缩开始：固定平移 h，把 n 与 n+h 的相关系数与 dn 与 d(n+h) 的系数作比较，就得到一张以整数为顶点、边位移为 hd 的图。相关平均变成了这张图上的闭游走计数。',
     en:'The proof starts from multiplicative dilation: comparing the correlation at n, n+h with that at dn, d(n+h) gives a graph on the integers with edge displacement hd. The correlation average becomes a count of closed walks on this graph.'},
    {t:92.4,end:99.2,zh:'图上的权重按素数供应来分配：每一步从 J 个互不相交的素数供应里各取一个素数，每组倒数和都约等于一个很大的固定常数 W。它们贡献因子 ($\\mathbf 1_{p\\mid n}$ − 1/p)，在均匀剩余下均值为零。',
     en:'Weights come from prime supplies: each step draws one prime from each of J disjoint supplies, each with reciprocal mass comparable to a large fixed constant W. They contribute factors ($\\mathbf 1_{p\\mid n}$ − 1/p), of mean zero under uniform residues.'},
    {t:99.4,end:107.8,zh:'再加一个平方自由 padding 因子，控制除子权重在短乘法区间里的集中。若 L 是 log X 的一个固定小幂，每条边的归一化贡献 1/L，正好抵消区间个数 L；余下损失是 $(C\\sqrt W)^J$，而供应质量是 $W^J$——W 取足够大就随 J 指数衰减，而 J 与 log log X 成比例，于是得到 $(\\log X)^{-c}$。',
     en:'A squarefree padding divisor then controls concentration of divisor weight in short multiplicative intervals. With L a small fixed power of log X, edge normalization gives 1/L per interval, offsetting L intervals; the remaining loss is $(C\\sqrt W)^J$ against supply $W^J$ — for large W this decays exponentially in J, and J grows like log log X, giving $(\\log X)^{-c}$.'},

    {t:111.8,end:118.4,zh:'这里有两个真正的难点。第一，素数供应随 X 增长，对它们的完整联合周期取平均得不到有用的有限尺度估计。办法是把证明里的剩余测试与独立剩余比较：先把编码出的比特分布修正成精确有界独立，再套 Braverman 的固定深度布尔电路定理。',
     en:'Two real difficulties. First, the prime supplies grow with X, so averaging over their full joint period gives no useful finite-scale estimate. Instead we compare the residue tests with independent residues: correct the encoded bit law to exact bounded independence, then apply Braverman’s theorem for bounded-depth Boolean circuits.'},
    {t:118.6,end:125.6,zh:'局部傅里叶计算是 Alon–Goldreich–Mansour 的「几乎独立到精确独立」构造；整个比较保证只损失绝对常数，正好够前面对 W 的选取。',
     en:'The local Fourier computation is the Alon–Goldreich–Mansour almost-to-exact independence construction; the comparison loses only absolute constants, which is exactly what the choice of W can absorb.'},
    {t:125.8,end:135.8,zh:'第二，重复出现的素数会约束闭游走。若留下许多独立的算术关系，就直接给出节省；若只剩很少，就编码成一棵森林，穷尽重复模式——模式数与 padding 的取值无关，于是可以把 padding 权重放到最后、在一个共同的剩余环境里一次性求和。',
     en:'Second, repeated primes constrain the closed walks. Many independent arithmetic relations give a direct saving; when few remain, a forest encodes the possible repetition patterns — its count is uniform over padding values, so padding weights can be summed last, in one common residue environment.'},

    {t:139.8,end:146.0,zh:'第二部分处理一般的乘性函数，做法不同：先在辅助尺度 B 处固定图，再取长平均。平方自由除子只由不超过 $e^B$ 的两带素数组成——高带称核心带，低带称中心带。',
     en:'Part II handles general multiplicative functions differently: fix the graph at an auxiliary scale B before taking the long average. Squarefree divisors use only primes up to $e^B$ from two bands — the higher core band and the lower center band.'},
    {t:146.2,end:152.2,zh:'核心带的权重超过 1，通过限制除子大小与顶点上核心素数的个数来提供衰减；中心带取权重 1，它的有符号因子是 $\\mathbf 1_{p\\mid n}$ − θ/p，其中 θ 按顶点归一化选取——它本身在均匀剩余下并不均值为零。',
     en:'Core-band primes get weight greater than one and supply decay by restricting divisor size and the number of core primes at a vertex; center-band primes get weight one, with signed factor $\\mathbf 1_{p\\mid n}$ − θ/p, θ matched to the vertex normalization — not itself mean zero under uniform residues.'},
    {t:152.4,end:159.8,zh:'若有偏相关子列，除子平均之后会在某个短乘法区间里产生至少 c·B⁻¹ 的原始平均。而解析中心化误差是 o(B⁻¹)，图估计给出 O(B⁻¹⁻ᶜ*/²)。先对固定 B 取长极限、再增大 B，就与偏差矛盾。',
     en:'A biased correlation subsequence would produce, after dividing by the divisor average, a raw average of size at least c·B⁻¹ in one short interval. The analytic centering error is o(B⁻¹) while the graph estimate gives O(B⁻¹⁻ᶜ*/²). Taking the long limit at fixed B and then increasing B contradicts the bias.'},

    {t:163.8,end:169.4,zh:'结果一：普通两点 Chowla 猜想——对每个固定非比例仿射形式，Liouville 相关在任意截断 X 下都有 $X/(\\log X)^c$ 的节省，c > 0 为绝对常数。结果二：二元修正 Elliott 猜想，对模 ≤ 1 的一般乘性函数定性成立。',
     en:'Outcome one: the ordinary two-point Chowla conjecture — for every fixed nonproportional pair of affine forms, the Liouville correlation has a saving $X/(\\log X)^c$ at every cutoff X, with absolute c > 0. Outcome two: the binary corrected Elliott conjecture, qualitative, for general multiplicative functions of modulus at most one.'},
    {t:169.6,end:175.2,zh:'论文还给出固定剩余类与仿射形式的定性推论（推论 1.3、命题 18.4），以及 Möbius 相关的对应版本。这份工作已列入 Lean 形式化：lean/docs/007.md，配套两份 Comparator 挑战陈述。',
     en:'The paper also gives qualitative corollaries for fixed residue classes and affine forms (Corollary 1.3, Proposition 18.4), and counterparts for Möbius correlations. The work is already in the Lean formalization: lean/docs/007.md with two Comparator challenge statements.'},
    {t:175.4,end:179.8,zh:'边界：常数不有效；不对随 X 增长的系数保持一致；一般乘性函数只定性、无速率。手稿本身属于原始研究数据，未经同行评议。',
     en:'Scope: constants are non-effective; nothing is uniform in coefficients growing with X; for general multiplicative functions the result is qualitative with no rate. The manuscript itself is raw research data, not peer-reviewed.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.13*fadeIn(lt,0,.7);
      ctx.font=`italic 400 420px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('λ',500,545);ctx.restore();
      txt('论文讲解 · 007',960,282,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,314,1160,314,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Chowla 猜想',960,452,104,lt,.15,{ls:.05});
      txt2('ORDINARY TWO-POINT CORRELATIONS OF MULTIPLICATIVE FUNCTIONS',960,522,{size:20,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(580,572,760,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('007 · 数论 · 乘性函数相关 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      mtex(String.raw`\text{普通平均下，}\lambda(n)\text{ 与 }\lambda(n+h)\text{ 不再相关}`,960,714,{size:27,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 一个猜想 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      cardFrame(160,170,760,236,cl,.3,{label:'LIOUVILLE'});
      mtex(String.raw`\lambda(n)=(-1)^{\Omega(n)}`,190,264,{size:40,alpha:fadeIn(cl,.5,.5)});
      txt2('Ω(n)：n 的素因子个数，计重数',190,312,{size:20,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      // λ 值格子 n=1..14
      const vals=[1,-1,-1,1,-1,1,-1,-1,1,1,-1,-1,-1,1];
      vals.forEach((v,i)=>{
        const a=fadeIn(cl,.9+i*.05,.4);
        const x=190+i*50;
        if(v>0)rect(x,330,40,36,{fill:'rgba(46,90,102,.16)',stroke:C.line,lw:1,alpha:a});
        else rect(x,330,40,36,{fill:'rgba(181,72,44,.16)',stroke:C.line,lw:1,alpha:a});
        txt2(v>0?'+':'−',x+20,358,{size:22,weight:700,color:v>0?C.teal:C.accent,align:'center',alpha:a});
        txt2(String(i+1),x+20,392,{size:13,color:C.soft,align:'center',alpha:a});
      });
      cardFrame(980,170,770,236,cl,.9,{accent:true,label:'THE QUESTION · FIXED h ≥ 1'});
      mtex(String.raw`\lambda(n)\text{ 与 }\lambda(n+h)\text{ 是否越来越不相关？}`,1010,252,{size:23,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\sum_{n\le X}\lambda(n)\lambda(n+h)=o(X)`,1010,324,{size:32,color:C.accent,alpha:fadeIn(cl,1.4,.5)});
      txt2('奇偶相同  −  奇偶不同  →  0',1010,366,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      // 两种平均
      const y0=420;
      rect(160,y0,760,160,{fill:'rgba(246,239,223,.62)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.0,.5)});
      txt2('普通平均 · ORDINARY',190,y0+46,{size:18,color:C.ink,weight:700,ls:2,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`(1/X)\sum_{n\le X} a(n)`,190,y0+104,{size:28,alpha:fadeIn(cl,2.2,.5)});
      txt2('每个整数权重 1：直接看末端尺度',190,y0+140,{size:17,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      rect(960,y0,790,160,{fill:'rgba(246,239,223,.62)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.4,.5)});
      txt2('对数平均 · LOGARITHMIC',990,y0+46,{size:18,color:C.soft,weight:700,ls:2,alpha:fadeIn(cl,2.5,.5)});
      mtex(String.raw`(1/\log X)\sum_{n\le X} a(n)/n`,990,y0+104,{size:28,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      txt2('把许多乘法尺度混在一起',990,y0+140,{size:17,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      txt2('部分求和：普通 ⇒ 对数；反过来不成立',960,y0+186,{size:19,color:C.soft,align:'center',alpha:fadeIn(cl,2.9,.5)});
      // Chowla 猜想条
      rect(160,646,1590,74,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,3.1,.5)});
      txt2('Chowla (1965)：任意固定的一组不同平移，λ 的相关都趋于 0',960,692,
        {size:25,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第二幕 · 从 Chowla 到 Elliott */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 左：历史时间线
      const tl=[
        ['1965','Chowla','Liouville 的多点相关猜想',C.ink],
        ['1971','Halász','单点均值：n^{it} 扭曲已居中心',C.ink],
        ['1992','Elliott','推广到模 ≤ 1 的乘性函数',C.ink],
        ['2007','Granville–Soundararajan','非伪装距离',C.ink],
        ['2015','Matomäki–Radziwiłł–Tao','复值函数须修正：逐尺度模仿扭曲',C.accent]
      ];
      line(205,196,205,660,1.2,C.ink,.25*fadeIn(cl,.3,.5));
      tl.forEach((r,i)=>{
        const a=fadeIn(cl,.35+i*.42,.45);
        const y=216+i*92;
        circle(205,y-8,7,{fill:r[3],alpha:a});
        txt2(r[0],232,y-2,{size:19,weight:700,f:MONOF,color:r[3],alpha:a});
        txt2(r[1],232,y+26,{size:19,weight:700,alpha:a});
        txt2(r[2],232,y+52,{size:16,color:C.soft,alpha:a});
      });
      // 右：距离与非伪装
      cardFrame(810,170,920,210,cl,.8,{label:'NON-PRETENTIOUS DISTANCE'});
      mtex(String.raw`D(f,\chi\cdot n^{it};X)^2=\sum_{p\le X}\frac{1-\operatorname{Re}(f(p)\chi(p)p^{it})}{p}`,840,252,{size:21,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`f\colon\mathbf N\to\mathcal D\text{ 乘性，}\mathcal D=\{z\in\mathbf C:|z|\le 1\}`,840,302,{size:18,color:C.soft,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\text{一致非伪装：对每个固定特征 }\chi,\ \inf_{|t|\le N}D(f,\chi\cdot n^{it};N)\to\infty`,840,348,{size:19,color:C.accent,alpha:fadeIn(cl,1.4,.5)});
      cardFrame(810,404,920,190,cl,1.8,{accent:true,label:'THEOREM 1.2 · BINARY CORRECTED ELLIOTT'});
      mtex(String.raw`\frac1N\sum_{n\le N} f_1(n+h_1)f_2(n+h_2)\to 0`,840,486,
        {size:26,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      txt2('固定 h₁ ≠ h₂ · 至少一个因子一致非伪装 · 无定量速率',840,536,{size:19,color:C.soft,alpha:fadeIn(cl,2.2,.5)});
      // 下方说明
      rect(160,640,1590,76,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`\text{修正之处：Elliott 的原始条件只看一个 }f\text{，而对复值函数，不同尺度可以模仿不同的 }n^{it}\text{ 扭曲}`,960,688,{size:21,color:C.teal,align:'center',alpha:fadeIn(cl,2.8,.5)});
    }},
    /* 第三幕 · 主定理 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // Thm 1.1
      rect(160,168,1590,236,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,236,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 1.1 · A LOGARITHMIC SAVING FOR AFFINE LIOUVILLE CORRELATIONS',192,208,
        {size:16,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\Bigl|\sum_{1\le n\le X}\lambda(a_1n+b_1)\lambda(a_2n+b_2)\Bigr|\ \le\ C_{a,b}\cdot X/(\log X)^c`,192,288,{size:31,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`a_1,a_2\ge1,\ b_1,b_2\ge0,\ a_1b_2-a_2b_1\ne0\ \cdot\ \text{任意实数 }X\ge3\ \cdot\ c>0\text{ 为绝对常数}`,192,348,{size:19,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\text{取 }a_1=a_2=1,\ b_1=0,\ b_2=h\ \Rightarrow\ \text{普通两点 Chowla 猜想}`,192,388,{size:21,color:C.accent,alpha:fadeIn(cl,1.0,.5)});
      // 三条注记
      const notes=[
        ['无互素条件','系数任意，不要求 a_i, b_j 互素','范围'],
        ['指数与形式无关','c 只依赖绝对常数，不随形式变化','强度'],
        ['常数不有效','不对随 X 增长的系数一致 · 每个截断都成立','边界']
      ];
      notes.forEach((n2,i)=>{
        const x=160+i*540,a=fadeIn(cl,1.3+i*.3,.5);
        rect(x,432,510,148,{fill:'rgba(246,239,223,.7)',stroke:C.line,lw:1.1,alpha:a});
        txt2(n2[2],x+22,468,{size:14,color:C.accent,weight:700,ls:3,alpha:a});
        txt2(n2[0],x+22,512,{size:24,weight:700,alpha:a});
        wrapLines(n2[1],462,17).forEach((t2,j)=>txt(t2,x+22,548+j*24,{size:17,color:C.soft,alpha:a}));
      });
      // Thm 1.2 摘要条
      rect(160,608,1590,116,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.4,.5)});
      txt2('THEOREM 1.2 · BINARY CORRECTED ELLIOTT',192,646,{size:15,color:C.teal,weight:700,ls:2,alpha:fadeIn(cl,2.5,.5)});
      mtex(String.raw`f_1,f_2\colon\mathbf N\to\mathcal D\text{ 乘性，至少一个一致非伪装}\quad\Rightarrow\quad \frac1N\sum f_1(n+h_1)f_2(n+h_2)\to 0`,192,698,{size:22,alpha:fadeIn(cl,2.7,.5)});
    }},
    /* 第四幕 · 证明 I：图与素数供应 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 左上：伸缩图
      mtex(String.raw`\text{乘法伸缩：}n,\,n+h\ \leftrightarrow\ dn,\,d(n+h)`,170,200,{size:20,alpha:fadeIn(cl,.3,.5)});
      const ax=fadeIn(cl,.5,.6);
      // 顶点：画两行网格，纵向整数；用节点和边示意闭游走
      const layers=[[230,330],[230,430],[230,530]];
      // 简化：画一个二维格点图（小图），边上标注 hd
      const G=[[200,420],[330,360],[460,440],[590,360],[330,510],[460,560],[590,480],[720,420]];
      const E=[[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[6,7],[1,5],[2,6],[3,7],[1,4],[2,5]];
      E.forEach(e=>{
        const p=G[e[0]],q=G[e[1]];
        line(p[0],p[1],q[0],q[1],1.5,C.ink,.32*ax);
      });
      G.forEach((p,i)=>{
        const a=fadeIn(cl,.7+i*.08,.4);
        circle(p[0],p[1],10,{fill:i%3===0?C.accent:C.teal,alpha:.85*a});
      });
      txt2('顶点：整数 n　　边：位移 hd　　⇒ 闭游走',200,636,{size:18,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      // 右：素数供应
      cardFrame(840,170,900,196,cl,.8,{label:'PRIME SUPPLIES · J 组'});
      txt2('每一步：从 J 个互不相交的供应里各取一个素数',870,244,{size:22,weight:700,alpha:fadeIn(cl,1.0,.5)});
      txt2('每组倒数和 ≈ 大固定常数 W',870,288,{size:22,weight:700,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\text{贡献因子 }(1_{p\mid n}-1/p)\text{：均匀剩余下均值为零}`,870,332,{size:18,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      cardFrame(840,388,900,180,cl,1.8,{label:'PADDING DIVISOR'});
      txt2('平方自由 padding 因子',870,458,{size:23,weight:700,alpha:fadeIn(cl,2.0,.5)});
      txt2('控制除子权重在短乘法区间里的集中',870,502,{size:19,color:C.soft,alpha:fadeIn(cl,2.1,.5)});
      // 下：平衡算式
      rect(160,592,1590,124,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`\text{供应质量}\ge W^J\qquad\text{算子界}\le (C\sqrt W)^J\qquad\text{每区间 }1/L\ \cdot\ \text{共 }L\text{ 个区间}\to\text{抵消}`,192,636,{size:20,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`W\text{ 足够大}\Rightarrow\text{随 }J\text{ 指数衰减；}J\propto\log\log X\ \Rightarrow\ (\log X)^{-c}`,192,686,{size:22,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第五幕 · 两个难点 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 左：素数供应随 X 增长
      cardFrame(160,170,760,510,cl,.3,{label:'DIFFICULTY 1 · SUPPLIES GROW WITH X'});
      txt2('素数供应的联合周期随 X 增长',190,254,{size:26,weight:700,alpha:fadeIn(cl,.5,.5)});
      const L1=['对完整联合周期取平均','→ 得不到有用的有限尺度估计',
                '办法：把证明里的剩余测试','与独立剩余作比较',
                '先把编码比特分布修正为','精确有界独立',
                '再套 Braverman 的固定深度','布尔电路定理（有界独立性）'];
      L1.forEach((s,i)=>{
        const a=fadeIn(cl,.8+i*.26,.45);
        const y=294+i*43;
        txt2(s,190,y,{size:i===0||i===2||i===4||i===6?21:19,
          weight:i===0||i===2||i===4||i===6?700:400,
          color:i===0?C.ink:(i===6?C.teal:C.soft),alpha:a});
      });
      txt2('局部傅里叶：Alon–Goldreich–Mansour 的',190,634,{size:16,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
      txt2('「几乎独立 → 精确独立」构造 · 只损失绝对常数',190,664,{size:16,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      // 右：重复素数
      cardFrame(990,170,760,510,cl,1.6,{accent:true,label:'DIFFICULTY 2 · REPEATED PRIMES'});
      txt2('重复素数约束闭游走',1020,254,{size:26,weight:700,color:C.accent,alpha:fadeIn(cl,1.8,.5)});
      // 分支
      rect(1020,290,330,150,{fill:'rgba(46,90,102,.09)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.1,.5)});
      txt2('许多独立',1046,336,{size:21,weight:700,color:C.teal,alpha:fadeIn(cl,2.1,.5)});
      txt2('算术关系',1046,372,{size:21,weight:700,color:C.teal,alpha:fadeIn(cl,2.1,.5)});
      txt2('⇒ 直接节省',1046,410,{size:19,color:C.soft,alpha:fadeIn(cl,2.1,.5)});
      rect(1390,290,330,150,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,2.5,.5)});
      txt2('所剩无几',1416,336,{size:21,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('⇒ 森林编码',1416,372,{size:21,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('穷尽重复模式',1416,410,{size:19,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      // 小森林示意
      const fx=1160,fy=446;
      const nodes=[[fx,fy],[fx-86,fy+62],[fx+86,fy+62],[fx-132,fy+124],[fx-40,fy+124],[fx+132,fy+124]];
      const ed=[[0,1],[0,2],[1,3],[1,4],[2,5]];
      ed.forEach(e=>line(nodes[e[0]][0],nodes[e[0]][1],nodes[e[1]][0],nodes[e[1]][1],1.5,C.ink,.4*fadeIn(cl,2.9,.5)));
      nodes.forEach((p,i)=>circle(p[0],p[1],8,{fill:i===0?C.accent:C.teal,alpha:.85*fadeIn(cl,2.9+i*.05,.4)}));
      txt2('模式数与 padding 取值无关',1020,622,{size:19,weight:700,alpha:fadeIn(cl,3.3,.5)});
      txt2('⇒ padding 权重最后在一个共同剩余环境里求和',1020,656,{size:16,color:C.soft,alpha:fadeIn(cl,3.5,.5)});
    }},
    /* 第六幕 · 一般乘性函数 */
    {t0:136,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 流程条
      const flow=['先固定图（尺度 B）','两带素数 ≤ e^B','有偏子列 → 短区间原始平均 ≥ c·B⁻¹','解析中心化误差 o(B⁻¹)  vs  图估计 O(B⁻¹⁻ᶜ*/²)  ⇒ 矛盾'];
      // 画成两条带：核心带 / 中心带
      const bx=170,by=176,bw=1180;
      mtex(String.raw`\text{两带素数：不超过 }e^B`,bx,by-8,{size:21,alpha:fadeIn(cl,.3,.5)});
      rect(bx,by,bw,86,{fill:'rgba(181,72,44,.10)',stroke:C.accent,lw:1.4,alpha:fadeIn(cl,.5,.5)});
      txt2('核心带 CORE',bx+24,by+36,{size:20,weight:700,color:C.accent,alpha:fadeIn(cl,.6,.5)});
      txt2('权重 > 1 · 限制除子大小与顶点上核心素数个数 ⇒ 提供衰减',bx+24,by+70,{size:18,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      rect(bx,by+100,bw,86,{fill:'rgba(46,90,102,.09)',stroke:C.teal,lw:1.4,alpha:fadeIn(cl,.9,.5)});
      txt2('中心带 CENTER',bx+24,by+136,{size:20,weight:700,color:C.teal,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`\text{权重 }1\ \cdot\ \text{有符号因子 }1_{p\mid n}-\theta/p\text{，}\theta\text{ 按顶点归一化选取}`,bx+24,by+170,{size:17,color:C.soft,alpha:fadeIn(cl,1.1,.5)});
      // 右侧：θ 说明
      cardFrame(1390,168,370,194,cl,1.2,{accent:true,label:'SIGNED FACTOR'});
      mtex(String.raw`1_{p\mid n}-\theta/p`,1418,250,{size:24,alpha:fadeIn(cl,1.4,.5)});
      txt2('θ 按顶点归一化',1418,296,{size:16,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      txt2('本身并非均值为零',1418,326,{size:16,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      txt2('两端归一化因子让主项抵消',1418,356,{size:16,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      // 中部：有偏子列数值对照
      const y=478;
      rect(170,y,1580,130,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,1.8,.5)});
      txt2('若有偏：某个短乘法区间里，除子平均后的原始平均 ≥ c · B⁻¹',200,y+48,
        {size:23,weight:700,alpha:fadeIn(cl,2.0,.5)});
      txt2('但解析中心化误差 o(B⁻¹)，图估计 O(B⁻¹⁻ᶜ*/²) —— 阶不同，矛盾',200,y+96,
        {size:23,weight:900,color:C.accent,alpha:fadeIn(cl,2.2,.5)});
      // 底部：首次访问树
      rect(170,644,1580,76,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      txt2('组织闭游走：按「首次访问树」展开顶点删除条件，中心素数剩余暂不做条件 ⇒ 先取有符号平均，再取绝对值',
        200,690,{size:21,weight:700,color:C.teal,alpha:fadeIn(cl,2.8,.5)});
    }},
    /* 尾声 · 结果与边界 */
    {t0:160,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 两条结果
      const res=[
        ['定理 1.1','普通两点 Chowla 猜想',String.raw`\bigl|\sum\lambda(a_1n+b_1)\lambda(a_2n+b_2)\bigr|\le C\cdot X/(\log X)^c`],
        ['定理 1.2','二元修正 Elliott 猜想',String.raw`(1/N)\sum f_1(n+h_1)f_2(n+h_2)\to 0\text{，定性}`]
      ];
      res.forEach((r,i)=>{
        const x=160+i*810,a=fadeIn(cl,.3+i*.5,.5);
        rect(x,170,780,170,{fill:i===1?'rgba(46,90,102,.07)':'rgba(246,239,223,.9)',
          stroke:i===1?C.teal:C.accent,lw:i===1?1.4:1.8,alpha:a});
        rect(x,170,5,170,{fill:i===1?C.teal:C.accent,alpha:a});
        txt2(r[0],x+28,214,{size:17,weight:700,color:i===1?C.teal:C.accent,ls:2,alpha:a});
        txt2(r[1],x+28,262,{size:28,weight:900,alpha:a});
        mtex(r[2],x+28,310,{size:17,color:C.soft,alpha:a});
      });
      // 三张卡：后续/形式化/边界
      cardFrame(160,372,500,252,cl,1.8,{label:'MORE IN THE PAPER'});
      const L1=['固定剩余类与仿射形式的定性推论','（推论 1.3 · 命题 18.4）','Möbius 相关的对应版本',
                '修正方向：Matomäki–Radziwiłł–Tao'];
      L1.forEach((s,i)=>{
        const a=fadeIn(cl,2.0+i*.25,.45);
        wrapLines('◈ '+s,440,18).forEach((t2,j)=>txt(t2,190,436+i*46+j*24,{size:18,color:C.soft,alpha:a}));
      });
      cardFrame(710,372,500,252,cl,2.2,{accent:true,label:'LEAN FORMALIZATION'});
      const L2=['lean/docs/007.md 已列入','Comparator 挑战两份：','OrdinaryElliott.lean','OrdinaryTwoPointCorrelations.lean',
                '普通平均 · 无对数平均'];
      L2.forEach((s,i)=>{
        const a=fadeIn(cl,2.4+i*.25,.45);
        txt2(s,740,436+i*42,{size:i===2||i===3?17:19,weight:i===0?700:400,
          f:i===2||i===3?MONOF:FONT,
          color:i===0?C.accent:(i===2||i===3?C.ink:C.soft),alpha:a});
      });
      cardFrame(1260,372,490,252,cl,2.6,{label:'SCOPE'});
      const L3=['常数不有效','不对随 X 增长的系数一致','一般乘性函数只定性、无速率','原始研究数据 · 非同行评议'];
      L3.forEach((s,i)=>{
        const a=fadeIn(cl,2.8+i*.25,.45);
        txt2('◈ '+s,1290,436+i*46,{size:19,color:i===3?C.accent:C.soft,alpha:a});
      });
      txt2('openai/math · 007 · Ordinary two-point correlations of multiplicative functions · 2026-09-24',960,678,
        {size:19,color:C.soft,align:'center',ls:.5,alpha:fadeIn(cl,3.8,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,716,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,4.2,.5)});
    }}
  ]
};
