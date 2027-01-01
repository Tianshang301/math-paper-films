/* ============================================================
   第 008 期 · Deligne–Drinfeld 猜想（grt1 的自由生成）
   依据：
     preprints/The-Deligne-Drinfeld-conjecture-September-23-2026/paper.pdf
     lean/docs/008.md
   ============================================================ */
window.STORY = {
  id:'008',
  duration:180,
  hudTitle:'论文讲解 · 008',
  hudEn:'PAPER EXPLAINER · ALGEBRA',
  hudMarks:[[0,'grt₁'],[12,'equations'],[34,'three parts'],[56,'Theorem 1.1'],[82,'dim bound'],[108,'char 2'],[136,'holonomy'],[160,'squeeze']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                          meta:'',                                    line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'grt₁ 的方程',   en:'THE EQUATIONS OF grt₁',      meta:'自由 Lie 代数 · 辫代数 · 五边形',        line1:'方程很短，但每个权都在加条件'},
    {t:34,  tag:'第二幕', roman:'II',  title:'主定理与背景',   en:'THEOREM & CONTEXT',          meta:'存在 · 自由 · 穷尽',                    line1:'三个部分，缺一不可'},
    {t:56,  tag:'第三幕', roman:'III', title:'主定理',        en:'THEOREM 1.1',                meta:'Ihara 括号 · 分次同构 · 完成',           line1:'生成元不唯一，但性质唯一'},
    {t:82,  tag:'第四幕', roman:'IV',  title:'维数上界',       en:'THE ALL-WEIGHT BOUND',       meta:'Cor 5.4 · 分次 gr · mod 2',                line1:'两侧同时挤到等号'},
    {t:108, tag:'第五幕', roman:'V',   title:'特征 2 退化',    en:'DEGENERATION IN CHARACTER 2', meta:'A = x² · C = [x,y] · B = y',           line1:'只保留计数不变的项'},
    {t:136, tag:'第六幕', roman:'VI',  title:'删除算子与 holonomy', en:'DELETION & HOLONOMY',  meta:'设 A = 0 · 移位对称 · 正则化 transport', line1:'像落在 ad_Cᵏ B 上'},
    {t:160, tag:'尾声',   roman:'VII', title:'维数挤压与结果', en:'SQUEEZE & OUTCOME',          meta:'ℤ_(2) 饱和格 · Hall 字 · 等号',          line1:'生成与自由同时证出'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[136.3,960,540,48],[160.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:'Grothendieck–Teichmüller Lie 代数 grt₁ 记录「带括号的辫子」在结合与编织约束下的无穷小对称。它的定义方程很短，却在每一个权上，给两字母自由 Lie 代数加上条件。',
     en:'The Grothendieck–Teichmüller Lie algebra grt₁ records the infinitesimal symmetries of associativity and braiding for parenthesized braids. Its defining equations are short, yet impose conditions in every weight on a free Lie algebra in two letters.'},
    {t:6.0,end:11.6,zh:'Deligne–Drinfeld 猜想预言：这些条件留下的，恰好是一个自由 Lie 代数，每个奇权 3, 5, 7, … 各有一个生成元。2026 年 9 月 23 日的这篇手稿证明了它——而且证到了「生成整个解空间」。',
     en:'The Deligne–Drinfeld conjecture predicts that these conditions leave exactly a free Lie algebra with one generator in each odd weight 3, 5, 7, …. The manuscript of 23 September 2026 proves it — including generation of the entire solution space.'},

    {t:15.8,end:22.2,zh:'记号：L = $\\operatorname{Lie}_\\mathbb{Q}$⟨x, y⟩，按字母总数分次，称为权。W ⊂ L 是满足下面三个方程的齐次多项式解空间；方程 (1.2) 反对称、(1.3) 是三形式、(1.4) 是在 t₄ 里的五边形关系。',
     en:'Notation: L = $\\operatorname{Lie}_\\mathbb{Q}$⟨x, y⟩, graded by the total number of letters, called weight. W ⊂ L is the graded space of polynomials solving the three equations: (1.2) antisymmetry, (1.3) the three-term relation, (1.4) the pentagon in t₄.'},
    {t:22.4,end:27.8,zh:'这里的 tₙ 是 n 股的无穷小纯辫 Lie 代数：生成元 $t_{ij}$ = $t_{ji}$，关系是 [$t_{ij}$, $t_{k\\ell}$] = 0（互异）与 [$t_{ij}$, $t_{ik}$ + $t_{jk}$] = 0（互异）。每个生成元的权都是 1。',
     en:'Here tₙ is the infinitesimal pure braid Lie algebra on n strands: generators $t_{ij}$ = $t_{ji}$ with relations [$t_{ij}$, $t_{k\\ell}$] = 0 for distinct indices and [$t_{ij}$, $t_{ik}$ + $t_{jk}$] = 0 for distinct i, j, k. Every generator has weight one.'},
    {t:28.0,end:33.6,zh:'两个预先的事实（引理 2.1）：权 1 的解空间为零——一次式代入五边形给出 −αt₁₂ − βt₃₄；权 2 只有 [x, y]，三形式给出 3[x, y]。所以解空间从权 3 才开始。',
     en:'Two preliminary facts (Lemma 2.1): the weight-one solution space is zero — a linear form in the pentagon gives −αt₁₂ − βt₃₄; weight two is spanned by [x, y], on which the three-term relation gives 3[x, y]. So solutions start in weight three.'},

    {t:37.8,end:43.6,zh:'背景有三支：Deligne 建立了射影直线减三点基本群的动机与切基点框架；Drinfeld 的 associator 表达重结合与编织的相容，并由此引出 Grothendieck–Teichmüller 群及其 Lie 代数。',
     en:'Three threads: Deligne developed the motivic and tangential-basepoint framework for the fundamental group of the projective line minus three points; Drinfeld’s associators express compatibility of reassociation and braiding, leading to the Grothendieck–Teichmüller group and its Lie algebra.'},
    {t:43.8,end:49.0,zh:'猜想分三部分：奇权元素存在；它们生成的 Lie 代数自由；以及所有解都被它们穷尽。Drinfeld 把奇权存在归功于 Ihara；Brown 用 ℤ 上的混合 Tate 动机证明动机作用忠实，其分次 Lie 代数自由生成在权 3, 5, 7, … 上，从而给出 W 里的自由子代数。',
     en:'The conjecture has three parts: existence of the odd-weight elements; freeness of the Lie algebra they generate; and exhaustion of all solutions. Drinfeld credits Ihara with existence; Brown’s mixed Tate motives over ℤ give a faithful motivic action whose graded Lie algebra is free on weights 3, 5, 7, …, yielding a free subalgebra of W.'},
    {t:49.2,end:52.4,zh:'Willwacher 进一步证明：任何奇权 2k+1 各取一个、且 x²ᵏy 系数非零（即 depth-one 分量非零）的齐次解族都自由生成一个 Lie 子代数。',
     en:'Willwacher then proved that any homogeneous family of solutions, one in each odd weight 2k+1 ≥ 3, with nonzero coefficient of x²ᵏy (a nonzero depth-one part), freely generates a Lie subalgebra.'},
    {t:52.4,end:55.8,zh:'自由性清楚了，剩下的悬念是有没有「额外的解」。Naef–Willwacher 用 Kashiwara–Vergne 代数的计算把等式推到权 29；这篇手稿给出所有权的上界。',
     en:'Freeness was settled; what remained open was whether there are additional solutions. Naef–Willwacher’s computations of the Kashiwara–Vergne algebra establish equality through weight 29; this manuscript gives the all-weight upper bound.'},

    {t:59.8,end:66.2,zh:'主定理 1.1：存在齐次元素 σ₂ₖ₊₁ ∈ W₂ₖ₊₁（每个 k ≥ 1 一个），使 $\\operatorname{Lie}_\\mathbb{Q}$⟨e₃, e₅, e₇, …⟩ → (W, { , }) 是分次 Lie 代数同构。特别地，W 对 Ihara 括号封闭，按权完成后的映射是连续分次同构。',
     en:'Theorem 1.1: there are homogeneous elements σ₂ₖ₊₁ ∈ W₂ₖ₊₁, one for each k ≥ 1, for which $\\operatorname{Lie}_\\mathbb{Q}$⟨e₃, e₅, e₇, …⟩ → (W, { , }) is an isomorphism of graded Lie algebras. In particular W is closed under the Ihara bracket, and the completed map is a continuous graded isomorphism.'},
    {t:66.4,end:73.2,zh:'两个运算先记住：$D_\\psi$ 把 $x$ 送到 $0$、把 $y$ 送到 $[y,\\psi]$；Ihara 括号是 $\\{\\psi,\\varphi\\}=D_\\psi(\\varphi)-D_\\varphi(\\psi)+[\\psi,\\varphi]$。生成元 σ 并不唯一；定理合起来说两件事：它们之间没有额外 Lie 关系，且它们张成全部解。',
     en:'Keep two operations in mind: $D_\\psi$ sends $x$ to $0$ and $y$ to $[y,\\psi]$; the Ihara bracket is $\\{\\psi,\\varphi\\}=D_\\psi(\\varphi)-D_\\varphi(\\psi)+[\\psi,\\varphi]$. The generators are not canonical; the theorem combines two assertions: no extra Lie relations among them, and they span every solution.'},
    {t:73.4,end:81.4,zh:'完成版本有图论推论：由 Willwacher 的同构定理，Kontsevich 图复形的零次上同调 H⁰(GC₂) 同构于完成后的自由 Lie 代数（生成元权 3, 5, 7, …）。上标 0 是上同调次数，下标是权——手稿不计算其它上同调次数。',
     en:'The completed statement has a graph-theoretic consequence: by Willwacher’s isomorphism, H⁰(GC₂) of Kontsevich’s graph complex is the completed free Lie algebra on weights 3, 5, 7, …. The superscript zero is a cohomological degree and the indices are weights; no other cohomological degree is computed.'},

    {t:85.8,end:92.2,zh:'证明的枢纽是所有权上的上界：$\\dim_{\\mathbb Q}W_n\\le\\dim_{\\mathbb Q}\\operatorname{Lie}_{\\mathbb Q}\\langle e_3,e_5,e_7,\\dots\\rangle_n$（推论 5.4），对完整的有理方程空间成立。已知的自由子代数给出反向不等式，所以只要上界成立，等式就成立。',
     en:'The hinge of the proof is an all-weight upper bound: $\\dim_{\\mathbb Q}W_n\\le\\dim_{\\mathbb Q}\\operatorname{Lie}_{\\mathbb Q}\\langle e_3,e_5,e_7,\\dots\\rangle_n$ (Corollary 5.4), for the full rational equation space. The known free subalgebra gives the reverse inequality, so equality follows once the bound is proved.'},
    {t:92.4,end:99.2,zh:'上界的精确形式：在特征 2 里，领先投影给出单射——过滤的第 r 片嵌入对应的自由 Lie 分次片，$g_k$ 落到 $z_k$；于是 $\\dim_{\\mathbb{Q}}W_n=\\dim_{\\mathbb{F}_2}L_n=\\sum_r d(n,r)=d_n$。这里 $L_n$ 是解空间模 2 归约后的像。',
     en:'The precise form: in characteristic two the leading projection is injective — each filtered piece of degree r embeds in the corresponding graded piece of the free Lie algebra, with $g_k$ mapped to $z_k$; hence $\\dim_{\\mathbb{Q}}W_n=\\dim_{\\mathbb{F}_2}L_n=\\sum_r d(n,r)=d_n$, where $L_n$ is the mod-two image of the solution space.'},
    {t:99.4,end:107.6,zh:'为什么要转到特征 2：在那里 A = x² 是包络代数里的 primitive 元素，却不是普通 Lie 元素。手稿始终保留「普通 Lie 成员」这一更强条件，不把两者混为一谈——这正是整篇论证的立脚点。',
     en:'Why pass to characteristic two: there A = x² is primitive in the enveloping algebra but is not an ordinary Lie element. The manuscript always keeps ordinary Lie membership, the stronger condition, without conflating the two — this is the footing of the whole argument.'},

    {t:111.8,end:118.4,zh:'关键一步是五边形在特征 2 里的退化：在自由结合代数里令 A = x²、C = [x, y]、B = y，按 B 出现的个数过滤。五边形的首项，模去更低次数的项，就变成 level-2 cyclotomic 超平面配置的包络代数中的关系。',
     en:'The key step is a degeneration of the pentagon in characteristic two: in the free associative algebra set A = x², C = [x, y], B = y, and filter by the number of occurrences of B. The leading part of the pentagon, modulo lower-count terms, becomes a relation in the enveloping algebra of the level-two cyclotomic hyperplane arrangement.'},
    {t:118.6,end:125.6,zh:'比较用共同的排序过程：修正项在辫代数里抬高 B 的计数，在配置代数里降低计数。只保留两边共同的「计数不变」的项，关系就被搬过去——完全不需要对目标代数作任何独立性假设。',
     en:'The comparison uses a common ordering procedure: corrections raise the B-count in the braid algebra and lower it in the arrangement algebra. Keeping only the common count-preserving terms transfers the relation without any independence assumption on the target algebra.'},
    {t:125.8,end:135.6,zh:'然后对字作用整系数删除算子，在令 A = 0 之后检测首项。它们的解析祖先是 Goncharov 与 Panzer 的迭代积分、超对数全微分公式；所用算子特化自 Hirose–Sato 的积代数微分算子。配置关系先在整数上证明，再直接做特征 2 比较。',
     en:'Integral deletion operators on words then detect the leading part after setting A = 0. Their analytic antecedents are Goncharov’s and Panzer’s total-differential formulas for iterated integrals and hyperlogarithms; the operators specialize those of Hirose–Sato. Arrangement relations are proved over the integers before reduction, and the characteristic-two comparison is proved directly.'},

    {t:139.8,end:146.0,zh:'删除算子之后是移位对称 B ↦ B + s(C) 配合 Vandermonde 论证：它把领先投影的像限制在自由 Lie 代数 $\\operatorname{Lie}_{\\mathbb F_2}\\langle g_k=\\operatorname{ad}_C^k B,\\ k\\ge1\\rangle$ 里。这些字母的权恰是 2k+1，正是猜想预言的权；而 r = 0 的关联分次片为零。',
     en:'After deletion comes a shift symmetry B ↦ B + s(C) with a Vandermonde argument: it confines the image of the leading projection to the free Lie algebra on $g_k$ = $\\operatorname{ad}_C^k$ B, k ≥ 1. These letters have exactly the weights 2k+1 predicted by the conjecture, and the r = 0 associated graded piece is zero.'},
    {t:146.2,end:152.2,zh:'要自己达到上界，还得在证明内部构造下界：每个奇权 n ≥ 3 都要有一个 xⁿ⁻¹y 系数非零的齐次解。做法沿 Drinfeld 的 associator 证明：比较正则化辫 holonomy 与「路径共轭、弦生成元变号」得到的规则。',
     en:'To attain the bound internally one also constructs the lower bound: in every odd weight n ≥ 3, a homogeneous solution with nonzero coefficient of xⁿ⁻¹y. Following Drinfeld’s associator proof, compare regularized braid holonomy with the rule obtained by conjugating paths and negating chord generators.'},
    {t:152.4,end:159.6,zh:'实现放在 Bar-Natan 的带括号弦形式里，所需运算与极限都显式证明。比较取对数、落在一条重结合箭头上，就得到所需的非零系数（命题 7.3）。它只用一个收敛积分非零，不需要对其值的算术独立性作任何断言。',
     en:'The implementation lives in Bar-Natan’s parenthesized-chord formalism, with all operations and limits proved explicitly. The logarithm of the comparison, evaluated on a reassociation arrow, yields the required nonzero coefficient (Proposition 7.3). It only needs a convergent integral to be nonzero, with no arithmetic independence of its values.'},

    {t:163.8,end:168.6,zh:'最后一步是维数挤压：模 2 的上界只管归约后的像，而并非每个特征 2 解都能提升。手稿改用 $\\mathbb Z_{(2)}$ 上的饱和格和自由 Lie 格，并让新选的整生成子恰好占住所需的领先过滤片。',
     en:'The final step is a dimension squeeze: the mod-two bound only sees reduced images, and not every characteristic-two solution lifts. The manuscript uses saturated lattices over $\\mathbb Z_{(2)}$ and free Lie lattices, choosing the next integral generator to occupy the required leading filtration piece.'},
    {t:168.8,end:174.0,zh:'归纳：旧生成子的 Hall 字值给出 $d_n-\\varepsilon_n$ 个独立元，奇权少一个、偶权不差；偶权已经达到上界，奇权再由命题 7.3 补一个深度一的 $\\tau_n$，恰好补上那一个——等号成立，生成与自由同时证出。',
     en:'Induction: Hall-word values in the old generators give $d_n-\\varepsilon_n$ independent elements, short by one in odd weight, exact in even weight. Even weights already attain the bound; in odd weight Proposition 7.3 supplies one depth-one $\\tau_n$, filling exactly that gap — equality holds, proving generation and freeness at once.'},
    {t:174.2,end:179.6,zh:'结论：W 自由生成在奇权 3, 5, 7, … 上，完成映射也是连续同构。Lean 形式化（lean/docs/008.md）覆盖主定理与完成后的同构；正则化 transport 与图复形推论未包含在内。手稿属原始研究数据，未经同行评议。',
     en:'Conclusion: W is freely generated in odd weights 3, 5, 7, …, and the completed map is a continuous isomorphism. The Lean formalization (lean/docs/008.md) covers the main theorem and its completion; the regularized-transport proposition and graph-complex consequences are not included. The manuscript is raw research data, not peer-reviewed.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.11*fadeIn(lt,0,.7);
      ctx.font=`italic 400 300px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('grt₁',960,560);ctx.restore();
      txt('论文讲解 · 008',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Deligne–Drinfeld 猜想',960,458,96,lt,.15,{ls:.03});
      txt2('THE DELIGNE–DRINFELD CONJECTURE',960,524,{size:21,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(590,572,740,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('008 · 代数 · grt₁ 的自由生成 · 2026-09-23',960,611,{size:22,align:'center',alpha:mp});
      txt2('每个奇权 3, 5, 7, … 各一个生成元',960,714,{size:29,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · grt1 的方程 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 左上：L 与 W
      cardFrame(160,170,780,150,cl,.3,{label:'SETTING'});
      mtex(String.raw`L=\operatorname{Lie}_{\mathbf Q}\langle x,y\rangle`,190,240,{size:30,alpha:fadeIn(cl,.5,.5)});
      txt2('按字母总数分次 · 该次数称为「权」',190,286,{size:20,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      // 右上：D_psi 与 Ihara 括号
      cardFrame(970,170,780,150,cl,.7,{accent:true,label:'TWO OPERATIONS'});
      mtex(String.raw`D_\psi(x)=0,\quad D_\psi(y)=[y,\psi]`,1000,238,{size:22,alpha:fadeIn(cl,.9,.5)});
      mtex(String.raw`\{\psi,\varphi\}=D_\psi(\varphi)-D_\varphi(\psi)+[\psi,\varphi]`,1000,288,{size:22,color:C.accent,alpha:fadeIn(cl,1.1,.5)});
      // 中部：三个方程
      rect(160,340,1590,352,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,1.4,.5)});
      rect(160,340,5,352,{fill:C.accent,alpha:fadeIn(cl,1.4,.5)});
      txt2('DEFINING EQUATIONS OF grt₁ · 在 L 上逐权施加',192,386,{size:17,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`(1.2)\quad \psi(x,y)+\psi(y,x)=0`,192,450,{size:27,alpha:fadeIn(cl,1.7,.5)});
      txt2('反对称',1500,450,{size:22,color:C.soft,alpha:fadeIn(cl,1.7,.5)});
      mtex(String.raw`(1.3)\quad \psi(x,y)+\psi(y,-x-y)+\psi(-x-y,x)=0`,192,528,{size:26,alpha:fadeIn(cl,2.0,.5)});
      txt2('三形式',1500,528,{size:22,color:C.soft,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`(1.4)\quad \psi(t_{12},t_{23}+t_{24})+\psi(t_{13}+t_{23},t_{34})`,192,598,{size:25,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`=\psi(t_{23},t_{34})+\psi(t_{12}+t_{13},t_{24}+t_{34})+\psi(t_{12},t_{23})`,192,650,{size:25,alpha:fadeIn(cl,2.4,.5)});
      txt2('五边形 · 在 t₄ 中施加',1500,654,{size:22,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      // 底部注解
      mtex(String.raw`t_n\text{ 的生成元 }t_{ij}=t_{ji}\ \cdot\ \text{关系 }[t_{ij},t_{k\ell}]=0\text{、}[t_{ij},t_{ik}+t_{jk}]=0\ \text{（下标互异）}`,960,728,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`W\subset L\text{：满足 (1.2)–(1.4) 的齐次多项式解空间}\ \cdot\ W_1=W_2=0\ \text{（引理 2.1）}`,960,762,{size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第二幕 · 主定理与背景 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 左：历史
      const tl=[
        ['1965–','Deligne','射影直线 − 3 点的基本群：动机与切基点框架',C.ink],
        ['1980s','Drinfeld','associator 表达重结合与编织的相容',C.ink],
        ['2012','Brown','ℤ 上混合 Tate 动机：给出 W 的自由子代数',C.ink],
        ['2015','Willwacher','depth-one 系数非零 ⇒ 生成元自由',C.ink],
        ['2020s','Naef–Willwacher','Kashiwara–Vergne 计算：等式到权 29',C.accent]
      ];
      line(205,196,205,640,1.2,C.ink,.25*fadeIn(cl,.3,.5));
      tl.forEach((r,i)=>{
        const a=fadeIn(cl,.35+i*.4,.45);
        const y=216+i*88;
        circle(205,y-8,7,{fill:r[3],alpha:a});
        txt2(r[0],232,y-2,{size:17,weight:700,f:MONOF,color:r[3],alpha:a});
        txt2(r[1],232,y+26,{size:19,weight:700,alpha:a});
        wrapLines(r[2],560,16).forEach((t2,j)=>txt(t2,232,y+52+j*22,{size:16,color:C.soft,alpha:a}));
      });
      // 右：三部分
      cardFrame(860,170,890,210,cl,.8,{accent:true,label:'THREE PARTS OF THE CONJECTURE'});
      const parts=[['① 存在','每个奇权 2k+1 ≥ 3 有一个 σ'],['② 自由','它们生成的 Lie 代数无额外关系'],['③ 穷尽','它们张成方程的全部解']];
      parts.forEach((p,i)=>{
        const y=246+i*48,a=fadeIn(cl,1.0+i*.3,.45);
        txt2(p[0],890,y,{size:22,weight:700,color:C.accent,alpha:a});
        txt2(p[1],1010,y,{size:21,color:C.soft,alpha:a});
      });
      // 右下：图复形
      cardFrame(860,404,890,210,cl,2.0,{label:'GRAPH-COMPLEX CONSEQUENCE'});
      mtex(String.raw`H^0(\mathrm{GC}_2)\ \cong\ \widehat{\operatorname{Lie}_{\mathbf Q}\langle e_3,e_5,e_7,\dots\rangle}`,890,486,{size:27,alpha:fadeIn(cl,2.2,.5)});
      wrapLines('Kontsevich 图复形的零次上同调 = 完成后的自由 Lie 代数；上标 0 是上同调次数，下标是权，手稿不计算其它上同调次数',790,18).forEach((s,i)=>
        txt(s,890,534+i*26,{size:18,color:C.soft,alpha:fadeIn(cl,2.4,.5)}));
      // 底
      rect(160,644,1590,72,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      txt2('这篇手稿补上「所有权的上界」：不但自由，而且没有别的解',960,690,
        {size:25,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第三幕 · 主定理 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      rect(160,168,1590,240,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,240,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 1.1',192,208,{size:17,color:C.accent,weight:700,ls:3,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\exists\ \sigma_{2k+1}\in W_{2k+1}\quad(k\ge1,\ \text{齐次}):`,192,272,{size:26,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\operatorname{Lie}_{\mathbf Q}\langle e_3,e_5,e_7,\dots\rangle\ \longrightarrow\ (W,\{\ ,\,\}),\quad e_{2k+1}\mapsto \sigma_{2k+1}`,192,336,{size:28,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\text{分次 Lie 代数同构 · 特别地 }W\text{ 对 Ihara 括号封闭 · 按权完成后为连续分次同构}`,192,384,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      // 三小卡：断言
      const notes=[
        ['生成元','σ₂ₖ₊₁ 并不唯一','但性质唯一'],
        ['自由','生成元之间','没有额外 Lie 关系'],
        ['穷尽','它们张成 (1.2)–(1.4)','的全部解']
      ];
      notes.forEach((n2,i)=>{
        const x=160+i*540,a=fadeIn(cl,1.3+i*.3,.5);
        rect(x,432,510,150,{fill:'rgba(246,239,223,.72)',stroke:i===2?C.accent:C.line,lw:i===2?1.6:1.1,alpha:a});
        txt2(n2[0],x+24,474,{size:24,weight:700,color:i===2?C.accent:C.ink,alpha:a});
        txt2(n2[1],x+24,512,{size:18,color:C.soft,alpha:a});
        txt2(n2[2],x+24,542,{size:18,color:C.soft,alpha:a});
      });
      // 底：两个运算
      rect(160,606,1590,118,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`D_\psi(x)=0,\quad D_\psi(y)=[y,\psi]\qquad\{\psi,\varphi\}=D_\psi(\varphi)-D_\varphi(\psi)+[\psi,\varphi]`,192,652,
        {size:22,alpha:fadeIn(cl,2.8,.5)});
      txt2('第 6–8 节内部构造有理子空间 V ⊂ W，并给出每个奇权的 depth-one 值',192,696,
        {size:19,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第四幕 · 维数上界 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('COROLLARY 5.4 · THE ALL-WEIGHT UPPER BOUND',192,208,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\dim_{\mathbf Q}W_n\ \le\ \dim_{\mathbf Q}\operatorname{Lie}_{\mathbf Q}\langle e_3,e_5,e_7,\dots\rangle_n,\qquad \operatorname{wt}(e_j)=j`,192,282,
        {size:27,alpha:fadeIn(cl,.6,.5)});
      txt2('对完整的有理方程空间成立',192,316,{size:19,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：精确形式
      cardFrame(160,360,780,270,cl,1.0,{label:'INJECTION ON GRADED PIECES'});
      mtex(String.raw`\operatorname{gr}_F^{\,r}L_n\ \hookrightarrow\ f_{\mathrm{odd},n,r},\qquad g_k\leftrightarrow z_k`,190,446,{size:23,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\dim_{\mathbf Q}W_n=\dim_{\mathbf F_2}L_n=\sum_r d(n,r)=d_n`,190,510,{size:23,color:C.accent,alpha:fadeIn(cl,1.4,.5)});
      mtex(String.raw`L_n\text{：解空间模 2 归约后的像；}F\text{ 是按 }B\text{ 计数}`,190,558,{size:18,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      mtex(String.raw`\text{（或特征 2 中 }A=0\text{）的过滤。}r=0\text{ 的分次片为零}`,190,584,{size:18,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      // 右：两侧同时挤到等号
      cardFrame(970,360,780,270,cl,1.8,{accent:true,label:'SQUEEZE BOTH SIDES'});
      const rows=[
        ['下界 ≥','已知自由子代数（Brown / Willwacher）'],
        ['上界 ≤','特征 2 退化 + 领先投影 + 像的刻画'],
        ['同时达到等号','第 6–8 节在证明内部构造下界']
      ];
      rows.forEach((r,i)=>{
        const a=fadeIn(cl,2.0+i*.35,.5), y=446+i*62;
        txt2(r[0],1000,y,{size:23,weight:700,color:i===2?C.accent:C.ink,alpha:a});
        txt2(r[1],1160,y,{size:19,color:i===2?C.accent:C.soft,alpha:a});
      });
      // 底：为什么需要 mod 2
      rect(160,652,1590,72,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,3.0,.5)});
      txt2('特征 2 中 A = x² 是 primitive，却不是普通 Lie 元 —— 论证始终保留「普通 Lie 成员」，不混为一谈',
        960,698,{size:23,weight:700,color:C.teal,align:'center',alpha:fadeIn(cl,3.2,.5)});
    }},
    /* 第五幕 · 特征 2 退化 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 上：三个字母
      const tri=[[String.raw`A=x^2`,C.ink],[String.raw`C=[x,y]`,C.ink],[String.raw`B=y`,C.accent]];
      tri.forEach((t2,i)=>{
        const x=160+i*540,a=fadeIn(cl,.3+i*.25,.5);
        rect(x,166,510,86,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        mtex(t2[0],x+255,220,{size:30,color:t2[1],align:'center',alpha:a});
      });
      // 中：过滤说明
      rect(160,272,1590,88,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`\text{在自由结合代数里，按 }B\text{ 出现的个数过滤（过滤 }T_F\text{）}`,192,316,{size:24,alpha:fadeIn(cl,1.1,.5)});
      txt2('五边形首项 / 低次数项 ⇒ level-2 cyclotomic 超平面配置的包络代数关系',192,344,{size:21,color:C.accent,weight:700,alpha:fadeIn(cl,1.2,.5)});
      // 下半：左右两个代数与共同排序
      cardFrame(160,382,700,180,cl,1.4,{label:'BRAID ALGEBRA'});
      txt2('t₄ 的辫关系',190,452,{size:23,weight:700,alpha:fadeIn(cl,1.5,.5)});
      txt2('修正项：提高 B 的计数',190,500,{size:20,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      cardFrame(1250,382,500,180,cl,1.7,{label:'ARRANGEMENT ALGEBRA'});
      txt2('level-2 cyclotomic',1280,452,{size:23,weight:700,alpha:fadeIn(cl,1.8,.5)});
      txt2('修正项：降低 B 的计数',1280,500,{size:20,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 中间：只保留 count-preserving
      rect(905,404,300,136,{fill:'rgba(46,90,102,.09)',stroke:C.teal,lw:1.4,alpha:fadeIn(cl,2.0,.5)});
      txt2('只保留',935,460,{size:20,weight:700,color:C.teal,alpha:fadeIn(cl,2.0,.5)});
      txt2('计数不变项',935,504,{size:25,weight:900,color:C.teal,alpha:fadeIn(cl,2.0,.5)});
      arrow(862,472,903,472,cl,2.2,{color:C.teal});
      arrow(1207,472,1248,472,cl,2.4,{color:C.teal});
      // 底
      rect(160,584,1590,120,{fill:'rgba(246,239,223,.8)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.7,.5)});
      txt2('不需要任何独立性假设',192,628,{size:24,weight:700,color:C.accent,alpha:fadeIn(cl,2.8,.5)});
      wrapLines('两个代数各自的修正一升一降，计数不变的公共部分把关系原样搬过去；这是「共同排序过程」的全部内容。',1460,19).forEach((s,i)=>
        txt(s,192,664+i*24,{size:19,color:C.soft,alpha:fadeIn(cl,3.0,.5)}));
    }},
    /* 第六幕 · 删除算子与 holonomy */
    {t0:136,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 左：删除算子
      cardFrame(160,168,760,300,cl,.3,{label:'DELETION OPERATORS'});
      txt2('整系数删除算子，令 A = 0 检测首项',190,246,{size:25,weight:700,alpha:fadeIn(cl,.5,.5)});
      const L1=['解析祖先：Goncharov Thm 2.1 · Panzer 3.3.30（迭代积分与超对数全微分公式）',
                '算子特化自 Hirose–Sato §2 的积代数微分算子',
                '配置关系先在整数上证明，再直接做特征 2 比较'];
      L1.forEach((s,i)=>{
        const a=fadeIn(cl,.8+i*.3,.45);
        txt2(s,190,298+i*44,{size:18,color:C.soft,alpha:a});
      });
      txt2('→ 得到领先投影的单射性（Prop 4.4）',190,436,{size:21,weight:700,color:C.teal,alpha:fadeIn(cl,2.2,.5)});
      // 右：像的刻画
      cardFrame(960,168,790,300,cl,1.2,{accent:true,label:'IMAGE OF THE LEADING PROJECTION'});
      mtex(String.raw`B\mapsto B+s(C)\quad +\quad \text{Vandermonde}`,990,246,{size:22,alpha:fadeIn(cl,1.4,.5)});
      mtex(String.raw`\text{像}\subseteq \operatorname{Lie}_{\mathbf F_2}\langle g_k=\operatorname{ad}_C^{\,k}B,\ k\ge1\rangle`,990,304,{size:23,color:C.accent,alpha:fadeIn(cl,1.6,.5)});
      mtex(String.raw`\operatorname{wt}(g_k)=2k+1\ \cdot\ \text{每个 }g_k\text{ 字长 }1\ \cdot\ r=0\text{ 的分次片为零}`,990,352,{size:17,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      txt2('这些字母的权，正是猜想预言的权',990,404,{size:21,weight:700,color:C.teal,alpha:fadeIn(cl,2.0,.5)});
      // 下：holonomy 构造
      rect(160,498,1590,208,{fill:'rgba(246,239,223,.88)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,2.4,.5)});
      rect(160,498,5,208,{fill:C.accent,alpha:fadeIn(cl,2.4,.5)});
      txt2('SECTION 7 · 下界构造：正则化 transport',192,542,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,2.5,.5)});
      const two=[[String.raw`H_+(\beta)\quad\text{正则化辫 holonomy}`,'实序保持路径的重结合'],[String.raw`H_-(\beta)=\Phi(-t_{ij})`,'路径共轭 · 弦生成元变号']];
      two.forEach((r,i)=>{
        const x=192+i*780,a=fadeIn(cl,2.7+i*.3,.45);
        rect(x,566,740,64,{fill:'rgba(241,232,215,.8)',stroke:C.line,lw:1,alpha:a});
        mtex(r[0],x+20,594,{size:19,alpha:a});
        txt2(r[1],x+20,620,{size:17,color:C.soft,alpha:a});
      });
      mtex(String.raw`\text{取对数，落在重结合箭头上}\ \Rightarrow\ \text{每奇数 }n\ge3\text{ 存在 }\psi_n\text{，}x^{n-1}y\text{ 系数非零（Prop 7.3）}`,192,678,
        {size:20,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 尾声 · 维数挤压与结果 */
    {t0:160,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 上：挤压算式
      rect(160,168,1590,150,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`\text{维数挤压}\ \cdot\ \mathbf Z_{(2)}\text{ 饱和格 + Hall 字}`,192,212,{size:16,color:C.accent,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\text{旧 Hall 字值：}d_n-\varepsilon_n\text{ 个独立元（奇权 }\varepsilon=1\text{，偶权 }\varepsilon=0\text{）}`,192,260,{size:23,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{偶权已达上界；奇权再补一个 depth-one 的 }\tau_n\ \Rightarrow\ d_n=\dim W_n`,192,302,{size:22,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 三卡
      cardFrame(160,348,500,260,cl,1.2,{label:'CONCLUSION'});
      const L1=['W 自由生成在奇权 3, 5, 7, … 上','完成映射为连续分次同构','生成与自由同时证出'];
      L1.forEach((s,i)=>{
        const a=fadeIn(cl,1.4+i*.3,.45);
        wrapLines('◈ '+s,430,18).forEach((t2,j)=>txt(t2,190,428+i*56+j*24,{size:18,color:i===0?C.ink:C.soft,alpha:a}));
      });
      cardFrame(710,348,500,260,cl,1.8,{accent:true,label:'LEAN FORMALIZATION'});
      const L2=['lean/docs/008.md 已列入','Comparator 挑战：','DeligneDrinfeld.lean','覆盖：主定理与按权完成','不含：transport、图复形推论'];
      L2.forEach((s,i)=>{
        const a=fadeIn(cl,2.0+i*.25,.45);
        txt2(s,740,420+i*38,{size:i===2?19:18,weight:i===0?700:400,
          f:i===2?MONOF:FONT,color:i===0?C.accent:(i>=3?C.soft:C.ink),alpha:a});
      });
      cardFrame(1260,348,490,260,cl,2.2,{label:'SCOPE'});
      const L3=['原始研究数据','未经同行评议','生成元不唯一','结论：完整解空间 = 自由 Lie 代数'];
      L3.forEach((s,i)=>{
        const a=fadeIn(cl,2.4+i*.25,.45);
        txt2('◈ '+s,1290,428+i*46,{size:18,color:i===3?C.accent:C.soft,alpha:a});
      });
      txt2('openai/math · 008 · The Deligne–Drinfeld conjecture · 2026-09-23',960,652,
        {size:19,color:C.soft,align:'center',ls:.5,alpha:fadeIn(cl,3.4,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,692,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.8,.5)});
    }}
  ]
};
