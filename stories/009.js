/* ============================================================
   第 009 期 · 从模 ℓ Milnor K 理论重建函数域
   依据：
     preprints/Reconstruction-of-Function-Fields-from-Mod-ell-Milnor-K-Theory-October-5-2026/mod-ell-bogomolov-pop.pdf
     lean/docs/009.md
   ============================================================ */
window.STORY = {
  id:'009',
  duration:180,
  hudTitle:'论文讲解 · 009',
  hudEn:'PAPER EXPLAINER · ALGEBRAIC GEOMETRY',
  hudMarks:[[0,'K₁, K₂'],[12,'Theorem 1.1'],[34,'alternating'],[56,'point orders'],[82,'curve test'],[108,'curve fields'],[134,'field iso'],[158,'conclusion']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                          meta:'',                                    line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',         en:'THE RECONSTRUCTION THEOREM', meta:'V · W · 相容同构 · 模 ℓ 标量',          line1:'只给两个向量空间与一个乘积'},
    {t:34,  tag:'第二幕', roman:'II',  title:'交替字符与赋值',  en:'ALTERNATING CHARACTERS',      meta:'极大交替维数 = s · 拟素 r-除子',        line1:'赋值从二次关系里被读出来'},
    {t:56,  tag:'第三幕', roman:'III', title:'点序与残余曲线',  en:'POINT ORDERS',                meta:'Pop 密度 · δₓ = ordₓ mod ℓ · 2g',    line1:'认出常数域有限的一类余曲线'},
    {t:82,  tag:'第四幕', roman:'IV',  title:'有限曲线检验',    en:'FINITE CURVE TEST',           meta:'亏格有界 · 五锚点 · Riemann–Hurwitz', line1:'一个模型上的统一界'},
    {t:108, tag:'第五幕', roman:'V',   title:'曲线子域与好子域', en:'CURVE SUBFIELDS',             meta:'子域 ↔ 真除子 · 关联下降',      line1:'从子域走到点的一一对应'},
    {t:134, tag:'第六幕', roman:'VI',  title:'常数对齐与域同构', en:'ALIGNING THE CONSTANTS',      meta:'同时取值 · 搬运加法 · α: Kⁱ ≅ Lⁱ',      line1:'有限例外在关系簇上消失'},
    {t:158, tag:'尾声',   roman:'VII', title:'标量与 Frobenius', en:'SCALAR & FROBENIUS',          meta:'全局标量 · 唯一性 · Lean 范围',         line1:'Θ = a·α₁，且只差 Frobenius'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[134.3,960,540,48],[158.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:'双有理远阿贝尔几何问：一个函数域能在多大程度上由它的 Galois 不变量还原？这篇手稿只取最小的数据：模一个素数 ℓ 的前两个 Milnor K 群，连同它们的双线性乘积。',
     en:'Birational anabelian geometry asks how much of a function field is determined by Galois-theoretic invariants. This manuscript uses the smallest datum: the first two Milnor K-groups modulo one prime ℓ, together with their bilinear product.'},
    {t:6.0,end:11.6,zh:'结论：当基域代数闭、相对超越次数至少 2、且特征不等于 ℓ 时，K₁/ℓ、K₂/ℓ 与乘积足以还原完美闭包和常数域——相容同构由域同构诱导，只差一个全局标量。',
     en:'The result: over algebraically closed constants, in relative transcendence degree at least two and characteristic not ℓ, K₁/ℓ, K₂/ℓ and their product recover the perfect closure and constant field — up to one global scalar.'},

    {t:15.8,end:22.2,zh:'记号：$V_F=F^\\times/(F^\\times)^\\ell$，即 K₁(F)/ℓ，按加法写；$R_F$ 由 [x]⊗[1−x] 张成；$W_F=(V_F\\otimes V_F)/R_F$，即 K₂(F)/ℓ，乘积记作 $m_F$。',
     en:'Notation: $V_F=F^\\times/(F^\\times)^\\ell$, the group K₁(F)/ℓ written additively; $R_F$ is spanned by [x]⊗[1−x]; $W_F=(V_F\\otimes V_F)/R_F$ is K₂(F)/ℓ, with product $m_F$.'},
    {t:22.4,end:27.8,zh:'系数域 $F_\\ell$ 上的线性同构 Θ: $V_K$ → $V_L$ 称为相容，如果 (Θ⊗Θ)($R_K$) = $R_L$——等价地，存在唯一的 Θ₂: $W_K$ → $W_L$ 与乘积交织。注意：定义里只有两个向量空间和一个双线性映射。',
     en:'An $F_\\ell$-linear isomorphism Θ: $V_K$ → $V_L$ is compatible if (Θ⊗Θ)($R_K$) = $R_L$ — equivalently, it induces a unique Θ₂: $W_K$ → $W_L$ intertwining the products. Only two vector spaces and one bilinear map enter.'},
    {t:28.0,end:33.6,zh:'主定理 1.1：相容同构模 $F_\\ell$× 的集合，与「保持常数域的完美闭包同构模 Frobenius」一一对应。于是相容同构强迫特征相同、相对超越次数相同；正特征下的歧义只剩 Frobenius 幂。',
     en:'Theorem 1.1: compatible isomorphisms modulo $F_\\ell$× correspond bijectively to isomorphisms of perfect closures respecting constants, modulo Frobenius. So compatible maps force equal characteristics and transcendence degrees.'},

    {t:37.8,end:43.6,zh:'第一步取对偶：$A_F=\\operatorname{Hom}(F^\\times,F_\\ell)=\\operatorname{Hom}(V_F,F_\\ell)$。一对字符 f, g 称为交替，若 f(x)g(1−x) = f(1−x)g(x) 对一切 x ≠ 0, 1 成立；行列式泛函消灭 $R_F$ 当且仅当 f, g 交替。',
     en:'Dualize first: $A_F=\\operatorname{Hom}(F^\\times,F_\\ell)=\\operatorname{Hom}(V_F,F_\\ell)$. A pair f, g is alternating when f(x)g(1−x) = f(1−x)g(x) for all x ≠ 0, 1; the determinant functional kills $R_F$ exactly for alternating pairs.'},
    {t:43.8,end:49.0,zh:'于是 Θ 的对偶 Φ: $A_L$ ≅ $A_K$ 双向保持交替对。由交替对赋值理论：任何极大维数的交替子空间都来自一个拟除子赋值——相对值群 Z，剩余超越次数 s − 1，且在粗化下极小。',
     en:'So the dual Φ preserves alternating pairs both ways. Alternating-pair valuation theory then says every maximum-dimensional alternating subspace comes from a quasi-divisorial valuation: relative value group Z, residue trdeg s − 1, minimal under coarsening.'},
    {t:49.2,end:55.8,zh:'命题 2.6 说最大交替维数恰是 s = trdeg(F/κ)；命题 2.7 用 H = S₁ ∩ S₂ 刻画惯性线并唯一确定赋值；推论 2.9 由此逐层匹配所有拟素 r-除子，即使某个剩余域的特征恰为 ℓ。',
     en:'Proposition 2.6: the maximal alternating dimension equals s. Proposition 2.7 characterizes inertia lines by H = S₁ ∩ S₂ and pins down the valuation; Corollary 2.9 matches all quasi-prime r-divisors layer by layer, even when a residue field has characteristic ℓ.'},

    {t:59.8,end:66.2,zh:'只匹配赋值还不够：点序只是模 ℓ 的阶数，重数被 ℓ 整除的除子会消失。手稿用 Pop 的残余密度定理：在闭包意义下，来自真赋值的惯性线取模 ℓ 之后，覆盖所有常数约化拟素除子的惯性线。',
     en:'Matching valuations is not enough: point orders are only mod ℓ, so divisors with multiplicity divisible by ℓ vanish. Pop’s residual density theorem gives, after taking closures, that mod-ℓ inertia lines from true valuations contain those of all constant-reduction quasi-prime divisors.'},
    {t:66.4,end:73.2,zh:'引理 3.4（点序）：在完备曲线上，$\\delta_x=\\operatorname{ord}_x\\bmod\\ell$ 的线两两不同；求和映射的核恰是常值族，而被全部点序消灭的函数类构成 2g 维空间——这给出不依赖模型的亏格。',
     en:'Lemma 3.4: on a complete curve the lines $\\delta_x=\\operatorname{ord}_x\\bmod\\ell$ are distinct; the summation map has kernel exactly the constant families, and the classes annihilated by all point orders form a 2g-dimensional space.'},
    {t:73.4,end:81.4,zh:'命题 3.5：一族线满足「趋于零」且求和核为一维、生成族每个坐标非零，当且仅当剩余常数域代数于有限域；此时这族线恰是该曲线全部的点惯性线——终止的余曲线因此被完整认出。',
     en:'Proposition 3.5: a family of lines tends to zero and has a one-dimensional summation kernel with all coordinates nonzero iff the residue constant field is algebraic over a finite field; then the family is exactly all point inertia lines.'},

    {t:85.8,end:92.2,zh:'为了控制模 ℓ 丢失的重数，手稿在固定的嵌入射影模型 X ⊂ Pⁿ 上工作，把 $s_X(h)$ 定义为支撑素除子的总次数。命题 4.3（有限曲线检验）：任意有限个独立类都能被一条剩余曲线同时读出，亏格 ≤ $G_X$，点数恰等于 $s_X$。',
     en:'To control multiplicities lost mod ℓ, work on a fixed projective model X and let $s_X(h)$ be the total degree of the support. Proposition 4.3: any finite independent classes are read simultaneously on one residual curve of genus ≤ $G_X$, with point counts equal to $s_X$.'},
    {t:92.4,end:99.2,zh:'转移回 Θ：命题 4.4 对每个 t ∈ K \ k，从类族 [t − a] 中选五个锚点和第六个 a 构造测试曲线，并在 t 的铅笔上应用 Riemann–Hurwitz 与归一化，证明 $\\sup_a$ $s_X(\\Theta([t - a]))$ < ∞——支撑次数有一致上界。',
     en:'Transferring across Θ: Proposition 4.4 fixes t ∈ K \ k, picks five anchors among the classes [t − a] plus a sixth, and applies Riemann–Hurwitz to the pencil of t to prove sup over a of $s_X(\\Theta([t - a]))$ is finite.'},
    {t:99.4,end:107.6,zh:'于是对曲线子域 E，这些支撑素除子次数有界却有无穷多个，落在有限型族里；在几乎所有除子上，Θ($V_E$) 的每个类都是 ℓ 次幂剩余。关键的下降用关联簇：点与过它的除子配对，在参数曲线上取有限扩张，把类拉回一元参数域，再精确下降回 L 内的曲线子域。',
     en:'Hence for a curve subfield E the supports are infinite divisors of bounded degree; along almost all of them each class of Θ($V_E$) is an ℓ-th power residue. Incidence descent on point–divisor pairs over a one-variable parameter field gives exact descent inside L.'},

    {t:111.8,end:118.4,zh:'定理 5.4：Θ 把每个曲线子域 E ⊂ K 送到唯一的曲线子域 P ⊂ L，使 Θ($V_E$) = $V_P$；这是一一对应。证明中用合成域恒等式 M = L·P₀ 做精确下降——它保住了取范数模 ℓ 会丢掉的信息。',
     en:'Theorem 5.4: Θ sends each curve subfield E ⊂ K to a unique curve subfield P ⊂ L with Θ($V_E$) = $V_P$, a bijection. The descent uses M = L·P₀ to keep information that a norm would kill mod ℓ.'},
    {t:118.6,end:125.6,zh:'命题 6.1 用有限维条件认出真除子：准除子赋值 v 在常数上平凡，当且仅当存在曲线子域 E 使 dim($V_E$ ∩ $D_v$⊥) < ∞。定义「好」曲线子域：常数上有理，且每条点惯性线都来自某个真除子；命题 6.3 说好子域对应，且对应有理曲线的点一一对应。',
     en:'Proposition 6.1 recognizes true divisors: v is trivial on constants iff some curve subfield E has dim($V_E$ ∩ $D_v$⊥) < ∞. A good subfield is rational and every point inertia line comes from a true divisor; Proposition 6.3 matches good subfields and their points.'},
    {t:125.8,end:133.6,zh:'好函数足够多：引理 6.4 在光滑点用局部参数之比构造，并在每个值上取到重数 1——爆破的例外除子保证所得子域相对代数闭，且构造在二维就已可行。',
     en:'Good functions are plentiful: Lemma 6.4 builds them from ratios of local parameters at a smooth point, with multiplicity one over every value; the exceptional divisor of a blowup keeps the subfield relatively algebraically closed.'},

    {t:137.8,end:144.2,zh:'第七节把点对应升级为域运算。引理 7.1：在一光滑点爆破，其例外除子赋值给出 $\\operatorname{ord}_v(t_i - a_i)$ = 1 对所有坐标同时成立，从而每个好函数块都同时读出有限元组的全部坐标。',
     en:'Section 7 upgrades point bijections to field operations. Lemma 7.1: blowing up a smooth point gives an exceptional-divisor valuation with $\\operatorname{ord}_v(t_i - a_i)$ = 1 for all coordinates at once, so each block of good functions reads a whole tuple.'},
    {t:144.4,end:150.8,zh:'命题 7.4：k 与 l 特征相同，且存在域同构 σ: k → l，使每个好函数 t 的诱导映射 $B_t$ 在差一个有限集之外等于 $H_t$ ∘ σ——$H_t$ 来自射影线性变换与 Frobenius 幂。关键工具是引理 7.3：由同时取值恢复的加法律被搬运。',
     en:'Proposition 7.4: k and l share characteristics and there is σ: k → l such that each induced map $B_t$ equals $H_t$ ∘ σ off a finite set, with $H_t$ among projective transformations and Frobenius powers. The key is Lemma 7.3: transported addition.'},
    {t:151.0,end:157.6,zh:'定理 7.5：这些逐坐标的 $u_t$ 保持一切代数关系——有限例外集在关系簇层面消失——于是得到域同构 α: Kⁱ → Lⁱ，α 在 k 上等于 σ，并把每个好函数送到 $u_t$。',
     en:'Theorem 7.5: the coordinate maps $u_t$ preserve every algebraic relation — the finite exception sets disappear at the level of relation varieties — giving a field isomorphism α: Kⁱ → Lⁱ with α|k = σ and α(t) = $u_t$.'},

    {t:161.8,end:168.2,zh:'还差两件事。命题 8.3（标量是全局的）：若相容自同构 Ψ 固定每个好有理子域的子空间 $V_E$，则 Ψ 只能是同一个 a ∈ $F_\\ell$× 的数乘——各好子域的标量在爆破例外除子上被迫一致。',
     en:'Two gaps remain. Proposition 8.3: if a compatible automorphism Ψ fixes $V_E$ for every good rational subfield E, then Ψ is multiplication by a single a ∈ $F_\\ell$× — the scalars agree via exceptional divisors of blowups.'},
    {t:168.4,end:174.6,zh:'命题 8.4：若 β 固定 k 且它在 $V_K$ 上诱导标量，则特征 0 时 β 为恒等，特征 p 时为 Frobenius 的整数次幂——它在无穷代数闭常数域上必须固定三点 0, 1, ∞。两命题合起来把 Θ 唯一写成 a·α₁。',
     en:'Proposition 8.4: if β fixes k and acts as a scalar on $V_K$, then β is the identity in characteristic zero and an integral Frobenius power in characteristic p — it fixes 0, 1, ∞ on the infinite algebraically closed constants. Together, Θ = a·α₁ uniquely.'},
    {t:174.8,end:179.4,zh:'结论：模 ℓ 的 Milnor K 理论连同乘积是完备不变量；伴随手稿另证模特征 p 的版本与 Bogomolov–Pop 原猜想。Lean 形式化（lean/docs/009.md）只覆盖由 Galois 数据重建的单射性与模 Frobenius 的唯一性，存在性未包含在内。手稿属原始研究数据，未经同行评议。',
     en:'Conclusion: mod-ℓ Milnor K-theory with its product is a complete invariant; companion manuscripts treat the mod-characteristic and Bogomolov–Pop versions. The Lean formalization (lean/docs/009.md) covers only injectivity of reconstruction modulo Frobenius, not existence. Raw research data, not peer-reviewed.'}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 280px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('K₂/ℓ',960,560);ctx.restore();
      txt('论文讲解 · 009',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('函数域重建',960,458,96,lt,.15,{ls:.08});
      txt2('RECONSTRUCTION OF FUNCTION FIELDS',960,524,{size:21,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(530,572,860,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('009 · 双有理远阿贝尔几何 · 2026-10-05',960,611,{size:22,align:'center',alpha:mp});
      txt2('模 ℓ 的 Milnor K 理论 + 乘积',960,714,{size:29,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 左上：数据
      cardFrame(160,168,780,172,cl,.3,{label:'THE DATA · COEFFICIENT FIELD'});
      mtex(String.raw`V_F=F^\times/(F^\times)^\ell=K_1(F)/\ell`,190,242,{size:26,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`R_F=\operatorname{span}\{[x]\otimes[1-x]\}\subset V_F\otimes V_F`,190,284,{size:20,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      mtex(String.raw`W_F=(V_F\otimes V_F)/R_F=K_2(F)/\ell`,190,318,{size:24,alpha:fadeIn(cl,.9,.5)});
      // 右上：相容同构
      cardFrame(970,168,780,172,cl,.6,{accent:true,label:'COMPATIBLE ISOMORPHISM'});
      mtex(String.raw`\Theta\colon V_K\simeq V_L\quad(F_\ell\text{-线性})`,1000,242,{size:24,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`(\Theta\otimes\Theta)(R_K)=R_L`,1000,286,{size:25,color:C.accent,alpha:fadeIn(cl,1.0,.5)});
      mtex(String.raw`\Leftrightarrow\ \text{唯一 }\Theta_2\colon W_K\simeq W_L\text{ 与乘积交织}`,1000,320,{size:18,color:C.soft,alpha:fadeIn(cl,1.2,.5)});
      // 主定理
      rect(160,364,1590,222,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,1.4,.5)});
      rect(160,364,5,222,{fill:C.accent,alpha:fadeIn(cl,1.4,.5)});
      txt2('THEOREM 1.1 · ℓ 任意素数 · k, l 代数闭 · char k, char l ≠ ℓ · trdeg ≥ 2',192,404,{size:17,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`\operatorname{Isom}_{i_F}(K,L)\ \longrightarrow\ \operatorname{Isom}_M(V_K,V_L)/F_\ell^\times`,192,466,{size:30,alpha:fadeIn(cl,1.7,.5)});
      txt2('完美闭包同构（保持常数域、模 Frobenius）  ⟷  相容线性同构（模一个标量）',192,512,{size:21,color:C.soft,alpha:fadeIn(cl,1.9,.5)});
      mtex(String.raw`\Rightarrow\ \text{强迫 }\operatorname{char}K=\operatorname{char}L\text{ 且 }\operatorname{trdeg}(K/k)=\operatorname{trdeg}(L/l)`,192,554,{size:21,color:C.teal,alpha:fadeIn(cl,2.1,.5)});
      // 底部三条
      const bot=[['只用到','两个向量空间 V, W','与一个双线性乘积 m'],
                 ['标量','唯一的 a ∈ F_ℓ×','ℓ = 2 时歧义平凡'],
                 ['正特征','歧义只剩 Frobenius','整数次幂，无其它自同构']];
      bot.forEach((b,i)=>{
        const x=160+i*540,a=fadeIn(cl,2.5+i*.25,.5);
        rect(x,608,510,112,{fill:'rgba(246,239,223,.72)',stroke:i===0?C.accent:C.line,lw:i===0?1.5:1.1,alpha:a});
        txt2(b[0],x+24,648,{size:22,weight:700,color:i===0?C.accent:C.ink,alpha:a});
        txt2(b[1],x+24,682,{size:18,color:C.soft,alpha:a});
        txt2(b[2],x+24,708,{size:18,color:C.soft,alpha:a});
      });
    }},
    /* 第二幕 · 交替字符与赋值 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 左：交替对
      cardFrame(160,168,700,290,cl,.3,{label:'ALTERNATING PAIRS'});
      mtex(String.raw`A_F=\operatorname{Hom}(F^\times,F_\ell)=\operatorname{Hom}(V_F,F_\ell)`,190,242,{size:22,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`f(x)\,g(1-x)=f(1-x)\,g(x)`,190,300,{size:26,color:C.accent,alpha:fadeIn(cl,.7,.5)});
      txt2('对一切 x ≠ 0, 1 成立',190,338,{size:19,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\text{行列式泛函 }[x]\otimes[y]\mapsto f(x)g(y)-f(y)g(x)`,190,386,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.45)});
      mtex(String.raw`\text{消灭关系子空间，当且仅当 }f,\,g\text{ 交替；}`,190,414,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.45)});
      mtex(String.raw`\text{于是两边商空间上保持交替对}`,190,442,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.45)});
      // 右：赋值恢复
      cardFrame(900,168,850,290,cl,.8,{accent:true,label:'FROM ALTERNATING SPACES TO VALUATIONS'});
      const rows=[['极大维数','dim S ≤ s = trdeg(F/κ)，可达（命题 2.6）'],
                  ['取等','估值部 = 惯性 I_v，且 rrank + trdeg = s'],
                  ['惯性线','H = S₁ ∩ S₂（两个 s 维交替子空间）⇒ 唯一拟除子 v'],
                  ['分解空间','D_v = {g : (h, g) 交替}（命题 2.7）']];
      rows.forEach((r,i)=>{
        const a=fadeIn(cl,1.1+i*.3,.45), y=254+i*50;
        txt2(r[0],930,y,{size:21,weight:700,color:i===2?C.accent:C.ink,alpha:a});
        txt2(r[1],1040,y,{size:18,color:i===2?C.accent:C.soft,alpha:a});
      });
      // 底：逐层
      rect(160,478,1590,206,{fill:'rgba(246,239,223,.86)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,2.4,.5)});
      rect(160,478,5,206,{fill:C.accent,alpha:fadeIn(cl,2.4,.5)});
      txt2('COROLLARY 2.9 · 逐层重建',192,516,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,2.5,.5)});
      const st=['s = trdeg','拟素 r-除子\n1 ≤ r ≤ d−1','剩余字符空间\nA(Lw) ≅ A(Kv)','保持交替对\n继续下降','终端：曲线\n（超越次数 1）'];
      st.forEach((s,i)=>{
        const x=192+i*312,a=fadeIn(cl,2.7+i*.22,.45);
        rect(x,540,268,96,{fill:i===1?'rgba(181,72,44,.08)':'rgba(241,232,215,.8)',stroke:i===1?C.accent:C.line,lw:i===1?1.5:1,alpha:a});
        s.split('\n').forEach((t2,j)=>txt2(t2,x+134,580+j*28,{size:j===0?22:17,weight:j===0?700:400,color:j===0?(i===1?C.accent:C.ink):C.soft,align:'center',alpha:a}));
        if(i<4)arrow(x+270,588,x+306,588,cl,2.9+i*.22,{color:C.teal,lw:2});
      });
      txt2('注意：某个剩余域的特征可能恰为 ℓ —— 局部理论在特征 ℓ 同样成立',192,670,{size:19,color:C.soft,alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 第三幕 · 点序与残余曲线 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：Pop 密度
      rect(160,168,1590,160,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,160,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('POP 的残余密度输入（定理 3.1）· 闭包意义下的惯性线',192,204,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`S_{\mathrm{Fin}}=\mathrm{cl}\bigl(\bigcup_w I_w\bigr),\qquad J_v=\mathrm{cl}\bigl(\rho_v(S_{\mathrm{Fin}}\cap D_v)\bigr)\subset A(F_v)`,192,246,{size:21,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{若 (i) }v_F\text{ 无非零 }\ell\text{-可除凸子群}\quad\text{(ii) 存在 }\kappa_1\colon\kappa_1 v=\kappa v\text{ 且两边相对超越次数为 }1`,192,284,{size:16,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\Rightarrow\ \widehat J_v\text{ 含每个常数约化拟素除子的最小惯性（引理 3.2：模 }\ell\text{ 亦然）}`,192,312,{size:17,color:C.accent,alpha:fadeIn(cl,.9,.5)});
      // 左：点序
      cardFrame(160,350,780,250,cl,1.2,{label:'POINT ORDERS · LEMMA 3.4'});
      mtex(String.raw`\delta_x=\operatorname{ord}_x\bmod\ell\ \in A_B\qquad(x\in C^{(b)})`,190,426,{size:22,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`\text{线 }F_\ell\cdot\delta_x\text{ 两两不同}\ \cdot\ \text{族只在有限支集外非零}`,190,470,{size:18,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`\sum_x a_x\delta_x=0\iff (a_x)\text{ 为常值族}`,190,512,{size:22,color:C.accent,alpha:fadeIn(cl,1.7,.5)});
      mtex(String.raw`\text{全部 }\delta_x\text{ 的共同核维数}=2g(C)\ \ (\operatorname{char}b\ne\ell)`,190,556,{size:18,color:C.soft,alpha:fadeIn(cl,1.9,.5)});
      // 右：内在测试
      cardFrame(970,350,780,250,cl,2.0,{accent:true,label:'INTRINSIC TEST · PROPOSITION 3.5'});
      mtex(String.raw`L_v=\text{与 }J_v\text{ 相交的一维子空间族}`,1000,426,{size:22,alpha:fadeIn(cl,2.1,.5)});
      txt2('(i)  生成元族在有限支集外趋于零',1000,468,{size:20,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('(ii) 求和映射的核一维，生成族每坐标非零',1000,504,{size:20,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      mtex(String.raw`\text{(i)+(ii)}\iff \kappa_v\text{ 代数于有限域}`,1000,552,{size:23,color:C.accent,alpha:fadeIn(cl,2.7,.5)});
      mtex(String.raw`\text{此时 }L_v=\text{该曲线的全部点惯性线}`,1000,584,{size:20,color:C.teal,alpha:fadeIn(cl,2.9,.5)});
      // 底
      rect(160,630,1590,86,{fill:'rgba(181,72,44,.06)',stroke:C.accent,lw:1.2,alpha:fadeIn(cl,3.2,.5)});
      txt2('模 ℓ 只看阶数：ℓ 倍重数会消失。先认出常数域有限的余曲线，再在那里数点——这是整篇论证的支点。',960,684,
        {size:23,weight:700,color:C.accent,align:'center',alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 第四幕 · 有限曲线检验 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：模型与次数
      rect(160,168,1590,140,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,140,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('FIXED EMBEDDED MODEL  X ⊂ Pⁿ  OF  L / l',192,204,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\operatorname{supp}_X(h)=\{D\text{ 素除子}:\operatorname{ord}_D(h)\not\equiv0\bmod\ell\},\qquad s_X(h)=\sum_{D\in\operatorname{supp}_X(h)}\deg(D)`,192,242,{size:20,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{对 }h\in V_L\text{：}s_X(h)\text{ 是模 }\ell\text{ 支撑的总次数；测试曲线的点数将精确等于它}`,192,284,{size:18,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 四个步骤
      const st=[
        ['① 输入','独立类 g₁, …, gₘ ∈ L×','任意有限个 · 次数无关'],
        ['② Prop 4.3','有限曲线检验','亏格 ≤ G_X · 剩余仍独立'],
        ['③ 数点','点数 = s_X([g_j])','一条曲线同时读出全部 j'],
        ['④ Prop 4.4','五个锚点定界','Riemann–Hurwitz 控分支'],
      ];
      st.forEach((s,i)=>{
        const x=160+i*410,a=fadeIn(cl,.9+i*.35,.5);
        rect(x,326,378,146,{fill:i===3?'rgba(181,72,44,.07)':'rgba(246,239,223,.8)',stroke:i===3?C.accent:C.line,lw:i===3?1.6:1.1,alpha:a});
        txt2(s[0],x+22,366,{size:20,weight:700,color:C.accent,alpha:a});
        txt2(s[1],x+22,406,{size:22,weight:700,alpha:a});
        txt2(s[2],x+22,444,{size:16,color:C.soft,alpha:a});
        if(i<3)arrow(x+382,398,x+404,398,cl,1.1+i*.35,{color:C.teal,lw:2});
      });
      // 结论条
      rect(160,496,1590,86,{fill:'rgba(46,90,102,.08)',stroke:C.teal,lw:1.4,alpha:fadeIn(cl,2.6,.5)});
      mtex(String.raw`\sup_a s_X\bigl(\Theta([t-a])\bigr)<\infty\qquad\text{对每个 }t\in K\setminus k`,192,552,
        {size:29,color:C.teal,alpha:fadeIn(cl,2.8,.5)});
      // 底：走向 Thm 5.4
      cardFrame(160,604,1590,122,cl,3.1,{label:'TO CURVE SUBFIELDS · THEOREM 5.4'});
      mtex(String.raw`\text{支撑除子无穷多且次数有界}\Rightarrow\text{落在有限型族}\Rightarrow\text{几乎处处 }\ell\text{ 次幂剩余}\Rightarrow\text{关联簇下降}\Rightarrow \exists!\,P\subset L://Theta(V_E)=V_P`,
        192,678,{size:17,alpha:fadeIn(cl,3.2,.5)});
      txt2('关键恒等式 M = L·P₀：合成域做精确下降，保住取范数会丢的模 ℓ 信息',192,706,{size:17,color:C.soft,alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 第五幕 · 曲线子域与好子域 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：定理 5.4
      rect(160,168,1590,190,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.6,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,190,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 5.4 · CORRESPONDENCE OF CURVE SUBFIELDS',192,206,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`E\subset K\ \longmapsto\ P\subset L\ \text{唯一，使}\ \Theta(V_E)=V_P`,192,262,{size:28,alpha:fadeIn(cl,.6,.5)});
      txt2('给出曲线子域之间的一一对应（相对超越次数 1、常数上代数闭）',192,308,{size:20,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('证明配件：Prop 4.4 的一致界 · Prop 4.3 + 引理 3.4 证 S 无穷 · 引理 5.3 关联下降 · 引理 5.2 交性给出唯一',192,340,{size:18,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      // 左下：真除子
      cardFrame(160,386,780,230,cl,1.4,{label:'RECOGNITION OF TRUE DIVISORS · PROP 6.1'});
      mtex(String.raw`v\text{ 是拟除子赋值（在 }\kappa\text{ 上平凡）}\iff \exists\ \text{曲线子域 }E:`,190,456,{size:19,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`\dim_{F_\ell}\bigl(V_E\cap D_v^\perp\bigr)<\infty`,190,506,{size:30,color:C.accent,alpha:fadeIn(cl,1.7,.5)});
      wrapLines('v 在 κ 上非平凡时，任何 E 中都可用 1 + c·x（c ∈ κ×）造出无穷维主单位子空间，有限维条件必失效。',700,19).forEach((s,i)=>
        txt(s,190,556+i*26,{size:18,color:C.soft,alpha:fadeIn(cl,1.9+i*.1,.45)}));
      // 右下：好子域
      cardFrame(970,386,780,230,cl,2.2,{accent:true,label:'GOOD SUBFIELDS · DEF 6.2 & PROP 6.3'});
      txt2('好：常数上有理 + 每条点惯性线来自某个真除子',1000,452,{size:20,weight:700,alpha:fadeIn(cl,2.3,.5)});
      txt2('好子域 ↔ 好子域，且对应有理点一一对应',1000,496,{size:22,weight:900,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      wrapLines('识别用求和映射的核：满点族时核的生成族每个坐标非零；真子族没有关系。共同核维数 2g 认出亏格 0 = 有理。',700,19).forEach((s,i)=>
        txt(s,1000,540+i*26,{size:18,color:C.soft,alpha:fadeIn(cl,2.7+i*.1,.45)}));
      // 底：好函数供给
      rect(160,646,1590,76,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,3.2,.5)});
      txt2('引理 6.4：光滑点处局部参数之比 u/v 生成好子域，且在每个值上重数恰为 1（爆破的例外除子保证相对代数闭）',960,694,
        {size:22,weight:700,color:C.teal,align:'center',alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 第六幕 · 常数对齐与域同构 */
    {t0:134,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶部流程四步
      const st=[['引理 7.1','同时取值','爆破光滑点：例外赋值在每个坐标上都为 1'],
                ['引理 7.3','搬运加法','加法律在常数上对齐'],
                ['命题 7.4','对齐常数','σ: k ≅ l · 逐坐标经过 H_t ∘ σ'],
                ['定理 7.5','域同构','α: Kⁱ ≅ Lⁱ · 每个好函数送到 u_t']];
      st.forEach((s,i)=>{
        const x=160+i*410,a=fadeIn(cl,.4+i*.3,.5);
        rect(x,180,378,150,{fill:i===3?'rgba(181,72,44,.07)':'rgba(246,239,223,.85)',stroke:i===3?C.accent:C.line,lw:i===3?1.6:1.1,alpha:a});
        txt2(s[0],x+22,222,{size:19,weight:700,color:C.accent,alpha:a});
        txt2(s[1],x+22,262,{size:25,weight:700,alpha:a});
        txt2(s[2],x+22,300,{size:16,color:C.soft,alpha:a});
        if(i<3)arrow(x+382,255,x+404,255,cl,.6+i*.3,{color:C.teal,lw:2});
      });
      // 左卡：同时取值细节
      cardFrame(160,360,780,236,cl,1.8,{label:'SIMULTANEOUS VALUES · LEMMA 7.1'});
      wrapLines('对每个好函数元组 t = (t₁, …, t_m)，存在稠密开集 U ⊂ X_t、U′ ⊂ Y_t，使坐标逐一映射把 U 送到 Y_t，反向亦然。',700,19).forEach((s,i)=>
        txt(s,190,432+i*26,{size:18,color:C.soft,alpha:fadeIn(cl,1.9+i*.1,.45)}));
      mtex(String.raw`\text{爆破点 }P\text{ 的例外除子 }v:// \operatorname{ord}_v(t_i-t_i(P))=1\ \ \forall i`,190,516,{size:19,alpha:fadeIn(cl,2.2,.5)});
      txt2('一个赋值同时检测全部坐标',190,556,{size:20,color:C.teal,weight:700,alpha:fadeIn(cl,2.4,.5)});
      // 右卡：H_t 与 Möbius
      cardFrame(970,360,780,236,cl,2.6,{accent:true,label:'OFF A FINITE SET · PROPOSITION 7.4'});
      mtex(String.raw`B_t=H_t\circ\sigma\quad(\text{除外有限个点，}\sigma(\infty)=\infty)`,1000,432,{size:21,alpha:fadeIn(cl,2.7,.5)});
      wrapLines('属于同一变换群：射影线性变换与 Frobenius 幂生成的群。平移子群给出 k 的域嵌入；两变量函数 R₁ 强迫它满射。',700,19).forEach((s,i)=>
        txt(s,1000,476+i*26,{size:18,color:C.soft,alpha:fadeIn(cl,2.9+i*.1,.45)}));
      txt2('正特征：Frobenius 幂 [X : Y] ↦ [Xᵖ : Yᵖ] 是拓扑同胚',1000,556,{size:18,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
      // 底
      rect(160,620,1590,92,{fill:'rgba(246,239,223,.86)',stroke:C.ink,lw:1.3,alpha:fadeIn(cl,3.5,.5)});
      mtex(String.raw`\text{有限例外集在关系簇层面消失：}\sigma(X_t(k))=Z_t(l)\ \Rightarrow\ \text{保持一切代数关系}`,192,660,{size:21,alpha:fadeIn(cl,3.6,.5)});
      mtex(String.raw`K\text{ 由好函数生成（引理 6.4–6.5）}\Rightarrow \alpha\text{ 是完美闭包上的域同构，}\alpha|_k=\sigma`,192,696,{size:18,color:C.accent,alpha:fadeIn(cl,3.8,.5)});
    }},
    /* 尾声 · 标量、Frobenius 与结论 */
    {t0:158,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶部两命题
      cardFrame(160,168,780,246,cl,.3,{label:'THE SCALAR IS GLOBAL · PROPOSITION 8.3'});
      mtex(String.raw`\Psi\text{ 相容自同构，且 }\Psi(V_E)=V_E\text{ 对每个好有理子域 }E`,190,238,{size:18,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`\Rightarrow\quad \Psi=a\cdot\mathrm{id},\quad\text{唯一 }a\in F_\ell^\times`,190,296,{size:27,color:C.accent,alpha:fadeIn(cl,.7,.5)});
      wrapLines('证明：Ψ* 置换真除子的惯性–分解对；固定每个 V_E 使置换只能是恒等。各点序线被乘以 a_x，而点序关系恰有对角核 ⇒ 所有 a_x 相等。',700,18).forEach((s,i)=>
        txt(s,190,344+i*26,{size:17,color:C.soft,alpha:fadeIn(cl,1.0+i*.12,.45)}));
      cardFrame(970,168,780,246,cl,1.4,{accent:true,label:'UNIQUENESS · PROPOSITION 8.4'});
      mtex(String.raw`\beta\colon K^i\simeq K^i,\ \beta|_k=\mathrm{id}\text{，且 }\beta_1\text{ 在 }V_K\text{ 上为标量}`,1000,238,{size:17,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`\operatorname{char}0\Rightarrow\beta=\mathrm{id}\qquad \operatorname{char}p\Rightarrow\beta=\mathrm{Frob}^{\,n}`,1000,290,{size:23,color:C.accent,alpha:fadeIn(cl,1.7,.5)});
      wrapLines('β 必须固定 {0, 1, ∞}：它保持每个有理点的无序对；三点固定把射影变换逼成纯 Frobenius 幂（或恒等）。',700,18).forEach((s,i)=>
        txt(s,1000,340+i*26,{size:17,color:C.soft,alpha:fadeIn(cl,1.9+i*.12,.45)}));
      // 结果条
      rect(160,438,1590,104,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\Theta=a\cdot\alpha_1\quad\Rightarrow\quad\text{定理 1.1：满射（定理 7.5 + 命题 8.3）与单射（命题 8.4）}`,960,496,
        {size:22,color:C.accent,align:'center',alpha:fadeIn(cl,2.5,.5)});
      // 三个小卡
      cardFrame(160,566,510,160,cl,2.9,{label:'OUTCOME'});
      mtex(String.raw`V_F,\ W_F\ \text{与}\ m_F`,190,636,{size:21,alpha:fadeIn(cl,3.0,.5)});
      txt2('构成函数域的完备不变量',190,666,{size:19,color:C.soft,alpha:fadeIn(cl,3.1,.5)});
      txt2('（模 ℓ · trdeg ≥ 2 · char ≠ ℓ）',190,694,{size:17,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
      cardFrame(700,566,510,160,cl,3.1,{label:'LEAN FORMALIZATION'});
      txt2('lean/docs/009.md 已列入',730,636,{size:19,weight:700,alpha:fadeIn(cl,3.2,.5)});
      txt2('Comparator: BogomolovPopInjectivity',730,662,{size:15,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.3,.5)});
      txt2('覆盖：重建单射性 · 模 Frobenius 唯一性',730,686,{size:16,color:C.soft,alpha:fadeIn(cl,3.4,.5)});
      txt2('不含：存在性（任意数据都来自域同构）',730,710,{size:16,color:C.accent,alpha:fadeIn(cl,3.5,.5)});
      cardFrame(1240,566,510,160,cl,3.3,{label:'SCOPE'});
      txt2('结果家族 009 · 3 篇手稿',1270,636,{size:19,weight:700,alpha:fadeIn(cl,3.4,.5)});
      txt2('模 ℓ · 模特征 p · Bogomolov–Pop',1270,664,{size:17,color:C.soft,alpha:fadeIn(cl,3.5,.5)});
      txt2('原始研究数据 · 未经同行评议',1270,690,{size:17,color:C.soft,alpha:fadeIn(cl,3.6,.5)});
      txt2('论证不预支任何 pro-ℓ 重建定理',1270,714,{size:16,color:C.teal,weight:700,alpha:fadeIn(cl,3.7,.5)});
      txt2('openai/math · 009 · Reconstruction of Function Fields from Mod-ℓ Milnor K-Theory · 2026-10-05',960,752,
        {size:16,color:C.soft,align:'center',alpha:fadeIn(cl,4.0,.5)});
    }}
  ]
};
