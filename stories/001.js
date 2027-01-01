/* ============================================================
   第 001 期 · Milne 有理猜想（Milne's rationality conjecture）
   依据：openai/math · preprints/Milnes-rationality-conjecture-for-abelian-varieties-October-7-2026/paper.pdf
   ============================================================ */
window.STORY = {
  id:'001',
  duration:180,
  hudTitle:'论文讲解 · 001',
  hudEn:'PAPER EXPLAINER · ARITHMETIC GEOMETRY',
  hudMarks:[[0,'Hodge'],[12,'A → A₀'],[34,'q ∈ Q'],[58,'new divisors'],[82,'4 stages'],[108,'U = ?'],[134,'Lemma 5.4'],[156,'p = 2 ✓']],
  chapters:[
    {t:0,   tag:'序幕',  roman:'',   title:'',              en:'',                           meta:'',                            line1:''},
    {t:12,  tag:'第一幕', roman:'I',  title:'问题',           en:'THE QUESTION',               meta:'A/Q → A₀/F̄ₚ · γ ∈ H²ʳ',      line1:'好约化之后，配对还是有理数吗'},
    {t:34,  tag:'第二幕', roman:'II', title:'主定理',         en:'THEOREM 1.1',                meta:'所有 ℓ ≠ p 与 crystalline',   line1:'同一个 q ∈ Q'},
    {t:58,  tag:'第三幕', roman:'III',title:'为什么难',       en:'WHY IT IS NOT TRIVIAL',      meta:'新除子 · 有理性 vs 代数性',   line1:'不能提升的除子，与 Tate 类理论'},
    {t:82,  tag:'第四幕', roman:'IV', title:'四步证明',       en:'FOUR STAGES',                meta:'CM 传输 → Weil 类 → 滤过 → 提升', line1:'从一般 Hodge 类到可计算的 Weil 类'},
    {t:108, tag:'第五幕', roman:'V',  title:'核心二分法',     en:'THE BALANCED-WEIL DICHOTOMY',meta:'Proposition 5.2',             line1:'U 中是否存在可逆元'},
    {t:134, tag:'第六幕', roman:'VI', title:'提升与恒等式',   en:'LIFT & COEFFICIENT EXTRACTION', meta:'B/K · a : Z₀ᵐ → B₀',     line1:'把 Betti Weil 类写成除子多项式'},
    {t:156, tag:'尾声',  roman:'VII',title:'结论与边界',     en:'CONCLUSION',                 meta:'含 p = 2 · 与 032 结合',      line1:'每个实现中同时表示'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,56],[58.3,960,540,48],
         [82.3,960,540,48],[108.3,960,540,56],[134.3,960,540,48],[156.3,960,540,56]],
  cues:[
    {t:0.6,end:5.6,zh:'在特征零的簇上，有理代数圈与互补除子乘积的交数是有理数，而且每个上同调理论算出的都是同一个数。',
     en:'On a characteristic-zero variety, the intersection number of a rational algebraic cycle with a complementary product of divisors is rational, and the same in every cohomology theory.'},
    {t:5.8,end:11.6,zh:'Milne 的猜想问：若只知道原来的类是「有理 Hodge 类」，在好约化之后，这种有理性是否仍然成立？',
     en:'Milne’s conjecture asks whether this rationality persists after good reduction when the original class is only known to be a rational Hodge class.'},

    {t:15.8,end:21.8,zh:'设定：A/Q 是 d 维奇阿贝尔簇，在 p-adic 位 w 处有好约化 $A_0/\\overline{F}_p$；记 $F=\\overline{F}_p$，K0 = Frac W(F)，Cw = Q̂w。',
     en:'Setup: A/Q is an abelian variety of dimension d with good reduction $A_0/\\overline{F}_p$ at the p-adic place w; write $F=\\overline{F}_p$, K0 = Frac W(F), Cw = Q̂w.'},
    {t:22.0,end:27.6,zh:'取 0 ≤ r ≤ d 与有理 Hodge 类 γ ∈ $H^{2r}(A(C), Q(r))$，再取约化上的任意 d−r 个 Cartier 除子 D₁, …, $D_{d-r}$。',
     en:'Take 0 ≤ r ≤ d, a rational Hodge class γ ∈ $H^{2r}(A(C), Q(r))$, and any d−r Cartier divisors D₁, …, $D_{d-r}$ on the reduction.'},
    {t:27.8,end:33.6,zh:'两种实现：素数 ℓ ≠ p 的 ℓ-adic 上同调，以及 de Rham–crystalline 上同调 $H^{2r}_\\mathrm{cris}(A0/W(F))[1/p](r)$ ⊗ Cw。问题：它们的迹是否总是同一个有理数？',
     en:'Two realizations: ℓ-adic cohomology for ℓ ≠ p, and de Rham–crystalline cohomology $H^{2r}_\\mathrm{cris}(A0/W(F))[1/p](r)$ ⊗ Cw. Question: is the trace always one and the same rational number?'},

    {t:37.8,end:44.0,zh:'Theorem 1.1：若 A 在 w 处好约化，则对任意有理 Hodge 类 γ 与任意 Cartier 除子 D₁, …, $D_{d-r}$，存在 q ∈ Q，使 crystalline 侧的迹等于 q ∈ Cw。',
     en:'Theorem 1.1: if A has good reduction at w, then for every rational Hodge class γ and any Cartier divisors D₁, …, $D_{d-r}$ there is q ∈ Q such that the crystalline trace equals q in Cw.'},
    {t:44.2,end:50.2,zh:'同时，对所有 ℓ ≠ p，ℓ-adic 侧 γ0,ℓ 与 c1,ℓ(D₁)⋯c1,ℓ($D_{d-r}$) 的迹也等于同一个 q ∈ Qℓ。',
     en:'At the same time, for every ℓ ≠ p, the ℓ-adic trace of γ0,ℓ against c1,ℓ(D₁)⋯c1,ℓ($D_{d-r}$) equals the same q ∈ Qℓ.'},
    {t:50.4,end:56.4,zh:'迹取最高 Tate 扭曲，把零圈类送到它的次数；r = d 时除子乘积规定为 1。由线性性，结论对任意有理 Lefschetz 类成立。',
     en:'The trace uses the top Tate twist and sends a zero-cycle class to its degree; for r = d the divisor product is 1. By linearity the conclusion holds for every rational Lefschetz class.'},
    {t:56.6,end:59.6,zh:'q 对固定数据同时适用于所有实现，不需要跨约化位比较。',
     en:'The number q is common to all realizations for the fixed data; no comparison between reduction places is needed.'},

    {t:63.8,end:70.0,zh:'为什么不是显然的？好约化会长出新除子：A0 上的除子未必能提升回 A。Deligne 的绝对 Hodge 定理给出兼容的实现，却不识别它与新除子的配对是有理圈次数。',
     en:'Why not trivial? Good reduction can create new divisors: a divisor on A0 need not lift to A. Deligne’s absolute Hodge theorem gives compatible realizations but does not identify the pairing with them as a degree of a rational cycle.'},
    {t:70.2,end:76.4,zh:'这也把「有理性」与更强的「代数性」分开。Milne 原先问的是弱版本：特化的 CM Hodge 类若在每个实现都落在除子乘积的局部张成里，是否来自同一个有理 Lefschetz 类？',
     en:'This also separates rationality from stronger algebraicity. Milne first asked a weak version: if a specialized CM Hodge class lies in the local span of divisor products in every realization, does it come from one rational Lefschetz class?'},
    {t:76.6,end:83.8,zh:'背景是特征 p 的阿贝尔动机与「有理 Tate 类」理论：每个簇上一个分次 Q-代数，其标量扩张给出 Tate 代数，对拉回、推前稳定，并包含除子类与 CM Hodge 类的特化。',
     en:'The setting is abelian motives in characteristic p and a good theory of rational Tate classes: a graded Q-algebra on each variety whose scalar extensions give the Tate algebras, stable under pullback and pushforward, containing divisors and specializations of CM Hodge classes.'},

    {t:86.8,end:93.0,zh:'证明分四个阶段。第一，传输到 CM 簇：Corollary 3.4 构造 CM 阿贝尔簇 C/Q、特殊纤维上的有理代数同态 $a_{CM}$: $A0^n$ → C0 与有理 Hodge 类 κ，使 $\\gamma_0=(a_{CM}\\circ j)^*\\kappa_0$ 在每个实现中同时成立。',
     en:'Four stages. First, transport to a CM variety: Corollary 3.4 builds a CM abelian variety C/Q, a rational algebraic homomorphism $a_{CM}$: $A0^n$ → C0 on special fibers, and a rational Hodge class κ with $\\gamma_0=(a_{CM}\\circ j)^*\\kappa_0$ in every realization at once.'},
    {t:93.2,end:99.2,zh:'这里用 Kisin–Zhou 的特殊点提升定理；归一化靠有理除子交数之比，把所有局部相似标量统一成同一个有理数，才能把类一起传过去。',
     en:'This uses the Kisin–Zhou special-point lifting theorem; normalization by ratios of rational divisor intersections makes all similitude scalars the same rational number, so the class transports simultaneously.'},
    {t:99.4,end:107.8,zh:'第二，把 CM 类归约到平衡 Weil 类：Lemma 6.1 构造实际幂的有理幂等因子，同调在每个共轭嵌入处签名 (s, s)，Weil 类的拉回张成原 CM Hodge 类。剩下只需处理平衡 Weil 类。',
     en:'Second, reduce CM classes to balanced Weil classes: Lemma 6.1 builds rational-idempotent factors of actual powers, with signatures (s, s) at every embedding; pullbacks of Weil classes span the CM class. It remains to treat balanced Weil classes.'},

    {t:111.8,end:118.2,zh:'第三，核心二分法。对平衡 Weil 簇 Z，记约化上的 Rosati 对合为 †，考虑 U = { u ∈ End0(Z0) : u† = u, ue = ēu 对所有 e ∈ E }。Proposition 5.2 按 U 是否含可逆元分两种情形。',
     en:'Third, the central dichotomy. For a balanced Weil variety Z, let † be Rosati on the reduction and set U = {u ∈ End0(Z0): u† = u, ue = ēu for all e ∈ E}. Proposition 5.2 splits on whether U contains an invertible element.'},
    {t:118.4,end:124.6,zh:'若 U 没有可逆元：特化 Weil 类的所有互补 Lefschetz 配对全为 0，此时定理中的 q 直接取 0。',
     en:'If U has no invertible element, every complementary Lefschetz pairing of the specialized Weil class vanishes, and one takes q = 0.'},
    {t:124.8,end:134.0,zh:'若有可逆元 u：特化 Weil 类本身就是同时的有理 Lefschetz 类——同一个有理除子多项式在所有实现中给出它的类。u 造出除子 $D_u$，在每个 E-特征空间上非退化；再由 Theorem 4.1 构造保持 E、u 与极化的弱可容许平衡滤过。',
     en:'If U has an invertible u, the specialized Weil class is itself a simultaneous rational Lefschetz class: one rational polynomial in divisors gives it in every realization. u yields a divisor $D_u$ nondegenerate on each E-eigenspace, and Theorem 4.1 builds a weakly admissible balanced filtration preserving E, u, and the polarization.'},

    {t:137.8,end:144.2,zh:'第四，第二个辅助簇 B 定义在 K/K0 的有限扩张上，带标记准同源 $a_{fl}$: $Z0^m$ → B0。指定旗标让第一直和项投影、代数 E-作用与传输除子都可滤，这些映射提升到 B。',
     en:'Fourth, a second auxiliary abelian variety B over a finite extension K/K0 with a marked quasi-isogeny $a_{fl}$: $Z0^m$ → B0. The prescribed flag makes the first-summand projector, its algebraic E-action, and the transported divisor filtered; these maps lift to B.'},
    {t:144.4,end:150.2,zh:'选定 B 的一个抽象复实现，用多项式系数提取，把 Betti Weil 类写成除子乘积的有理线性组合——Lemma 5.4。',
     en:'Choosing an abstract complex realization of B, polynomial coefficient extraction writes the Betti Weil class as a rational linear combination of divisor products — Lemma 5.4.'},
    {t:150.4,end:156.0,zh:'同一个有理恒等式在每个实现中特化，再经拉回送回 Z0。有可逆元的情形完成，四个阶段合成主定理。',
     en:'The same rational identity specializes in every realization and pulls back to Z0, completing the invertible case and, through all four stages, the main theorem.'},

    {t:159.8,end:165.8,zh:'结论：Milne 有理猜想对任意剩余特征 p 成立，包括 p = 2；推论 6.3 还说明每个好约化阿贝尔簇上的有理 Hodge 类唯一地特化进一个固定的好的 Tate 类理论。',
     en:'Conclusion: Milne’s rationality conjecture holds in every residue characteristic, including p = 2; Corollary 6.3 also shows every rational Hodge class on a good-reduction abelian variety specializes uniquely into one fixed good theory of Tate classes.'},
    {t:166.0,end:171.8,zh:'再叠加结果 032 的 CM 有理 Hodge 猜想（Corollary 6.4）：每个特化的 Hodge 类都由同一个有理代数圈，在全部 ℓ-adic 与 crystalline 实现中同时表示。',
     en:'Combining with result 032, the rational Hodge conjecture for CM abelian varieties, Corollary 6.4 represents each specialized Hodge class by one rational algebraic cycle simultaneously in all ℓ-adic and crystalline realizations.'},
    {t:172.0,end:179.8,zh:'来源：openai/math · 原始研究数据，非同行评议；截至当前 formalization.yaml，未见 001 的 Lean 形式化声明（032 已形式化）。',
     en:'Source: openai/math · raw research data, not peer-reviewed; as of the current formalization.yaml no Lean formalization is listed for 001 (032 is formalized).'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.14*fadeIn(lt,0,.7);
      ctx.font=`italic 400 380px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('γ',420,540);ctx.restore();
      txt('论文讲解 · 001',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Milne 有理猜想',960,458,96,lt,.15,{ls:.05});
      txt2('MILNE’S RATIONALITY CONJECTURE',960,526,{size:22,color:C.soft,ls:5,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(600,578,720,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('001 · 算术几何 · 阿贝尔簇的好约化 · 2026-10-07',960,617,{size:22,align:'center',alpha:mp});
      txt2('好约化之后，有理 Hodge 类的配对仍是有理数',960,712,{size:29,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 问题 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 约化图
      rect(150,200,420,120,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`A/\mathbf Q`,360,250,{size:31,align:'center',alpha:fadeIn(cl,.3,.5)});
      txt2('d 维阿贝尔簇',360,288,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,.3,.5)});
      arrow(360,320,360,368,cl,.7,{color:C.accent});
      txt2('好约化 at w · p',380,352,{size:18,color:C.accent,alpha:fadeIn(cl,.9,.5)});
      rect(150,372,420,120,{fill:'rgba(246,239,223,.85)',stroke:C.accent,lw:1.6,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`A_0/\overline{\mathbf F}_p`,360,422,{size:31,align:'center',alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`F=\overline{\mathbf F}_p\cdot K_0=\operatorname{Frac}W(F)\cdot C_w=\widehat{\mathbf Q}_w`,360,464,{size:14,color:C.soft,align:'center',alpha:fadeIn(cl,.8,.5)});
      // 数据
      rect(640,200,1130,90,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\gamma\in H^{2r}(A(\mathbf C),\mathbf Q(r))`,680,260,{size:30,alpha:fadeIn(cl,1.1,.5)});
      txt2('有理 Hodge 类 · 0 ≤ r ≤ d',1130,256,{size:19,color:C.soft,alpha:fadeIn(cl,1.1,.5)});
      rect(640,310,1130,90,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,1.4,.5)});
      mtex(String.raw`D_1,\dots,D_{d-r}\ \ \text{Cartier 除子 on }A_0`,680,370,{size:26,alpha:fadeIn(cl,1.4,.5)});
      txt2('任意选取',1640,366,{size:19,color:C.soft,align:'right',alpha:fadeIn(cl,1.4,.5)});
      // 两种实现
      const boxes=[['ℓ-adic 实现',String.raw`H^{2r}(A_0,\mathbf Q_\ell(r))\quad \ell\ne p`],['crystalline 实现',String.raw`H^{2r}_{\mathrm{cris}}(A_0/W(F))[1/p](r)\otimes C_w`]];
      boxes.forEach((b,i)=>{
        const x=150+i*830,a=fadeIn(cl,2.1+i*.4,.5);
        rect(x,506,790,100,{fill:'rgba(246,239,223,.8)',stroke:C.line,lw:1.2,alpha:a});
        txt2(b[0],x+30,548,{size:23,weight:700,color:C.accent,alpha:a});
        mtex(b[1],x+30,584,{size:18,color:C.soft,alpha:a});
      });
      mtex(String.raw`\text{同一个 }q\in\mathbf Q\ ?`,960,688,{size:42,color:C.accent,align:'center',alpha:fadeIn(cl,3.3,.5)});
      txt2('不需要跨约化位比较 · 只需固定数据的配对相同',960,744,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,3.7,.5)});
    }},
    /* 第二幕 · 主定理 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      cardFrame(160,170,1600,250,cl,.3,{accent:true,label:'THEOREM 1.1'});
      mtex(String.raw`\operatorname{Tr}_p\bigl(\gamma_{0,p}\cdot c_{1,\mathrm{cris}}(D_1)\cdots c_{1,\mathrm{cris}}(D_{d-r})\bigr)=q\in C_w`,200,290,
        {size:29,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`\operatorname{Tr}_\ell\bigl(\gamma_{0,\ell}\cdot c_{1,\ell}(D_1)\cdots c_{1,\ell}(D_{d-r})\bigr)=q\in\mathbf Q_\ell\qquad(\ell\ne p)`,200,358,
        {size:27,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`\text{同一个 }q\in\mathbf Q\text{ · 对固定数据同时适用于所有实现}`,200,406,{size:19,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      const cards=[
        ['迹与次数','取最高 Tate 扭曲；零圈类送到它的次数'],
        ['退化情形','r = d 时除子乘积规定为 1'],
        ['线性推广','对任意有理 Lefschetz 类同样成立']
      ];
      cards.forEach((c,i)=>{
        const x=160+i*540,a=fadeIn(cl,2.0+i*.35,.5);
        rect(x,460,500,150,{fill:'rgba(246,239,223,.8)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,460,5,150,{fill:C.accent,alpha:a});
        txt2(c[0],x+26,516,{size:26,weight:700,alpha:a});
        const ls=wrapLines(c[1],448,19);
        ls.forEach((s,j)=>txt(s,x+26,562+j*28,{size:19,color:C.soft,alpha:a}));
      });
      txt2('所有剩余特征 p · 包括 p = 2 · 不要求比较不同约化位',960,688,{size:24,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 第三幕 · 为什么难 */
    {t0:58,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      cardFrame(160,180,770,440,cl,.3,{label:'WHY IT IS NOT TRIVIAL'});
      txt2('好约化长出新除子',190,268,{size:30,weight:700,alpha:fadeIn(cl,.5,.5)});
      const lines1=wrapLines('A₀ 上的除子未必能提升回 A；Deligne 绝对 Hodge 定理给出兼容实现，却不识别它与新除子的配对是有理圈次数。',700,21);
      lines1.forEach((s,i)=>txt(s,190,324+i*32,{size:21,color:C.soft,alpha:fadeIn(cl,.8,.5)}));
      rect(190,450,700,130,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,1.4,.5)});
      txt2('有理性  ≠  代数性',220,510,{size:30,weight:700,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('后者要求 Hodge 类本身来自代数圈',220,552,{size:19,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      cardFrame(970,180,790,440,cl,1.2,{accent:true,label:'MILNE’S SETTING'});
      txt2('弱有理性 · Tate 类理论',1000,268,{size:28,weight:700,alpha:fadeIn(cl,1.4,.5)});
      const lines2=wrapLines('特化的 CM Hodge 类若在每个实现都落在除子乘积的局部张成内，是否来自同一个有理 Lefschetz 类？',730,21);
      lines2.forEach((s,i)=>txt(s,1000,324+i*32,{size:21,color:C.soft,alpha:fadeIn(cl,1.7,.5)}));
      txt2('好的有理 Tate 类理论需要：',1000,460,{size:21,weight:700,alpha:fadeIn(cl,2.2,.5)});
      const bullets=['每个簇上一个分次 Q-代数','标量扩张给出 ℓ-adic 与 crystalline Tate 代数','对拉回、推前稳定','包含除子类与 CM Hodge 类的特化'];
      bullets.forEach((b,i)=>{
        txt2('— '+b,1000,502+i*28,{size:18,color:C.soft,alpha:fadeIn(cl,2.4+i*.15,.5)});
      });
    }},
    /* 第四幕 · 四步证明 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      const steps=[
        ['①','传输到 CM 簇',String.raw`\gamma_0=(a_{\mathrm{CM}}\circ j)^*\kappa_0\quad\text{每个实现中同时成立}`,'Cor 3.4 · Kisin–Zhou 提升 · 有理交数比归一化'],
        ['②','CM → 平衡 Weil 类',String.raw`\text{有理幂等因子 · 签名 }(s,s)\text{ · Weil 类拉回张成}`,'Lemma 6.1'],
        ['③','二分：U 中可逆元',String.raw`\text{没有：所有配对}=0\quad\text{有：Weil 类是有理 Lefschetz 类}`,'Proposition 5.2'],
        ['④','提升与系数提取',String.raw`\text{Betti Weil 类 = 除子乘积的有理组合}`,'Lemma 5.4 · 同一恒等式在所有实现特化']
      ];
      steps.forEach((s,i)=>{
        const x=160+(i%2)*820,y=180+Math.floor(i/2)*240,a=fadeIn(cl,.4+i*.5,.5);
        rect(x,y,780,200,{fill:'rgba(246,239,223,.85)',stroke:i===3?C.accent:C.line,lw:i===3?1.8:1.2,alpha:a});
        rect(x,y,5,200,{fill:C.accent,alpha:a});
        txt2(s[0],x+26,y+54,{size:30,color:C.accent,weight:700,f:NUMF,alpha:a});
        txt2(s[1],x+76,y+54,{size:28,weight:700,alpha:a});
        mtex(s[2],x+26,y+108,{size:20,alpha:a});
        txt2(s[3],x+26,y+152,{size:18,color:C.soft,alpha:a});
      });
      txt2('目标始终是：对平衡 Weil 类证明「互补 Lefschetz 配对是有理数」',960,692,{size:23,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.0,.5)});
    }},
    /* 第五幕 · 核心二分法 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      rect(240,170,1440,96,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`U=\{\,u\in\operatorname{End}^0(Z_0):u^\dagger=u,\ u\,e=\bar e\,u\ \ \forall e\in E\,\}`,960,236,{size:29,align:'center',alpha:fadeIn(cl,.4,.5)});
      txt2('† = 约化上的 Rosati 对合   ·   Proposition 5.2 二分',960,300,{size:20,color:C.soft,align:'center',alpha:fadeIn(cl,.8,.5)});
      cardFrame(160,340,760,230,cl,1.2,{label:'CASE 1 · NO UNIT'});
      txt2('U 无可逆元',190,432,{size:32,weight:700,alpha:fadeIn(cl,1.4,.5)});
      txt2('所有互补 Lefschetz 配对 = 0',190,494,{size:28,weight:700,color:C.accent,alpha:fadeIn(cl,1.6,.5)});
      txt2('此时直接取 q = 0',190,544,{size:20,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      cardFrame(990,340,760,230,cl,1.6,{accent:true,label:'CASE 2 · UNIT u EXISTS'});
      txt2('U 有可逆元 u',1020,432,{size:32,weight:700,alpha:fadeIn(cl,1.8,.5)});
      txt2('特化 Weil 类本身 = 同时的有理 Lefschetz 类',1020,494,{size:23,weight:700,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      txt2('同一个除子多项式在所有实现中给出它的类',1020,544,{size:19,color:C.soft,alpha:fadeIn(cl,2.2,.5)});
      arrow(345,580,345,616,cl,2.4);
      arrow(1360,580,1360,616,cl,2.4,{color:C.accent});
      rect(160,626,760,100,{fill:'rgba(241,232,215,.8)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      txt2('配对全零 ⇒ 定理成立（q = 0）',540,688,{size:22,weight:700,align:'center',alpha:fadeIn(cl,2.7,.5)});
      rect(990,626,760,100,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.6,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\text{u 给出除子 }D_u\text{（}E\text{-特征空间上非退化）}`,1370,668,{size:21,align:'center',alpha:fadeIn(cl,2.9,.5)});
      txt2('Theorem 4.1：弱可容许平衡滤过，保持 E、u、极化',1370,702,{size:18,color:C.soft,align:'center',alpha:fadeIn(cl,3.1,.5)});
    }},
    /* 第六幕 · 提升与恒等式 */
    {t0:134,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      rect(170,190,430,120,{fill:'rgba(246,239,223,.9)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,.3,.5)});
      mtex(String.raw`Z_0^m`,385,254,{size:34,align:'center',alpha:fadeIn(cl,.3,.5)});
      txt2('平衡 Weil 簇的约化',385,288,{size:17,color:C.soft,align:'center',alpha:fadeIn(cl,.3,.5)});
      arrow(600,250,740,250,cl,.8,{color:C.accent});
      txt2('a_fl 标记准同源',670,232,{size:18,color:C.accent,align:'center',alpha:fadeIn(cl,1.0,.5)});
      rect(750,190,500,120,{fill:'rgba(246,239,223,.9)',stroke:C.accent,lw:1.6,alpha:fadeIn(cl,.9,.5)});
      mtex(String.raw`B/K`,1000,250,{size:32,align:'center',alpha:fadeIn(cl,.9,.5)});
      txt2('K/K0 有限扩张 · 局部辅助阿贝尔簇',1000,286,{size:17,color:C.soft,align:'center',alpha:fadeIn(cl,.9,.5)});
      txt2('指定旗标 ⇒ 可滤对象',1300,232,{size:22,weight:700,alpha:fadeIn(cl,1.4,.5)});
      const filt=['第一直和项投影','代数 E-作用','传输除子 D_u'];
      filt.forEach((f,i)=>{
        const a=fadeIn(cl,1.6+i*.2,.5);
        rect(1300,258+i*46,440,38,{stroke:C.line,lw:1,alpha:a});
        txt2(f,1322,284+i*46,{size:19,alpha:a});
      });
      txt2('这些代数映射提升到 B',960,360,{size:22,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,2.2,.5)});
      rect(170,410,1580,120,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,2.6,.5)});
      txt2('选定 B 的抽象复实现  →  多项式系数提取  →  Betti Weil 类 = 除子乘积的有理线性组合',960,482,
        {size:27,weight:700,align:'center',alpha:fadeIn(cl,2.8,.5)});
      txt2('Lemma 5.4',960,512,{size:17,color:C.accent,align:'center',f:MONOF,alpha:fadeIn(cl,2.8,.5)});
      txt2('同一个有理恒等式在每个实现中特化  →  经拉回送回 Z₀  →  主定理',960,608,
        {size:25,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.4,.5)});
      txt2('q 是同一个有理数 · 不依赖 ℓ、不依赖 p',960,666,{size:21,color:C.soft,align:'center',alpha:fadeIn(cl,3.8,.5)});
    }},
    /* 尾声 · 结论与边界 */
    {t0:156,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      rect(240,170,1440,112,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.8,alpha:fadeIn(cl,.3,.5)});
      txt2('Milne 有理猜想：任意剩余特征 p，包括 p = 2',960,240,{size:40,weight:900,color:C.accent,align:'center',alpha:fadeIn(cl,.5,.5)});
      const cards=[
        ['Corollary 6.3','唯一好的 Tate 类理论','每个好约化阿贝尔簇上的有理 Hodge 类唯一地特化进一个固定的好理论'],
        ['+ 结果 032','CM 有理 Hodge 猜想','Corollary 6.4：每个特化 Hodge 类由同一个有理代数圈在所有实现中同时表示'],
        ['边界','有理性 ≠ 代数性','本定理独立于 032；所有实现的交数相同，但不单独断言圈存在']
      ];
      cards.forEach((c,i)=>{
        const x=160+i*540,a=fadeIn(cl,1.0+i*.5,.5);
        rect(x,320,510,230,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:a});
        rect(x,320,5,230,{fill:i===2?C.ink:C.accent,alpha:a});
        txt2(c[0],x+26,378,{size:21,color:i===2?C.ink:C.accent,weight:700,alpha:a});
        txt2(c[1],x+26,424,{size:25,weight:700,alpha:a});
        const ls=wrapLines(c[2],452,18);
        ls.forEach((j,ii)=>txt(j,x+26,474+ii*28,{size:18,color:C.soft,alpha:a}));
      });
      txt2('openai/math · 001 · Milne’s rationality conjecture for abelian varieties',960,620,
        {size:20,color:C.soft,align:'center',ls:1,alpha:fadeIn(cl,3.0,.5)});
      txt2('截至当前 formalization.yaml，未见 001 的 Lean 形式化声明（032 已形式化）',960,668,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.3,.5)});
      txt2('原始研究数据 · 非同行评议 · 署名与优先权以数学社群为准',960,748,
        {size:19,color:C.soft,align:'center',alpha:fadeIn(cl,3.6,.5)});
    }}
  ]
};
