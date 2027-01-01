/* ============================================================
   第 014 期 · 受限几何 Langlands 等价（正特征）
   依据：
     preprints/The-Restricted-Geometric-Langlands-Equivalence-in-Positive-Characteristic-September-24-2026/paper.pdf
     结果家族 014 其余七篇（Ramanujan / Arthur 增广 / tame Hecke 特征层 等）
   ============================================================ */
window.STORY = {
  id:'014',
  duration:252,
  hudTitle:'论文讲解 · 014',
  hudEn:'PAPER EXPLAINER · GEOMETRIC LANGLANDS IN CHARACTERISTIC p',
  hudMarks:[[0,'Y′ = Y'],[12,'Theorem 1.4'],[42,'Hypothesis 1.1'],[72,'missing component'],[102,'quadratic vertex'],[132,'slice tests'],[162,'nearby cycles'],[192,'consequences'],[222,'rational coefficients']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                        meta:'',                                     line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',         en:'THE RESTRICTED GEOMETRIC LANGLANDS EQUIVALENCE', meta:'Y′ = Y · 全支撑', line1:'受限几何 Langlands 等价覆盖每一个谱分量'},
    {t:42,  tag:'第二幕', roman:'II',  title:'特征假设与两个制度', en:'FOUR LIE-THEORETIC HYPOTHESES · TWO REGIMES', meta:'κ · Chevalley · 中心化子 · 幂零轨道', line1:'有限域下降与任意代数闭域两条路线，互不替代'},
    {t:72,  tag:'第三幕', roman:'III', title:'缺失分量',       en:'A MISSING COMPONENT AND VANISHING NEARBY CYCLES', meta:'Prop 2.1 · Lemma 2.2 · 任意 leg', line1:'若某分量缺失，则存在非零 F 使邻近循环恒为零'},
    {t:102, tag:'第四幕', roman:'IV',  title:'改造与二次顶点', en:'CENTRAL MODIFICATIONS AND THE QUADRATIC VERTEX', meta:'Prop 3.1 · Prop 4.2 · Prop 5.1', line1:'非幂零余向量给出横截的 Hecke 改造与二次方程'},
    {t:132, tag:'第五幕', roman:'V',   title:'二次比较与横截测试', en:'QUADRIC COMPARISON · HYPERSURFACE AND INCIDENCE TESTS', meta:'Lemma 6.1 · Lemma 6.4 · Prop 6.3 · Prop 6.5', line1:'射影二次曲面的超平面幂把二次方程化为常线层'},
    {t:162, tag:'第六幕', roman:'VI',  title:'支撑的切片与矛盾', en:'A FINITE SLICE OF THE SUPPORT', meta:'Lemma 7.1 · Lemma 7.2 · 维数界', line1:'非零支撑总能切出邻近循环非零的切片'},
    {t:192, tag:'第七幕', roman:'VII', title:'三个推论',       en:'COMPONENTS · ARITHMETIC FORMULA · EIGENOBJECTS', meta:'Cor 8.1 · Cor 8.2 · Cor 8.5', line1:'每个分量、每个参数都有非零的自守对象'},
    {t:222, tag:'尾声',   roman:'VIII',title:'有理系数与边界', en:'RATIONAL COEFFICIENTS AND WHAT IS NOT CLAIMED', meta:'Theorem 1.5 · E₀ = ℚℓ · 条件去素化', line1:'有理系数下支撑也满，但算术提升以 primed 迹公式为条件'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [222.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`在正特征 $p$ 的代数闭域 $k$ 上取光滑射影连通曲线 $X$ 与连通约化群 $G$。受限几何 Langlands 理论把自守层与“受限”局部系统栈上的层作比较。Gaitsgory–Raskin 已把自守范畴等价到某个开闭并的分量并 $Y'\subset Y$ 上；本期证明 $Y'=Y$。`,
     en:String.raw`Over an algebraically closed field $k$ of characteristic $p>0$, take a smooth projective connected curve $X$ and a connected reductive group $G$. Restricted geometric Langlands theory compares automorphic sheaves with sheaves on a stack of restricted local systems. Gaitsgory–Raskin already identified the automorphic category with the piece over an open-and-closed union of components $Y'\subset Y$; this episode proves $Y'=Y$.`},
    {t:6.0,end:11.6,zh:String.raw`定理 1.4（全支撑）：在假设 1.2 或假设 1.3 下，包含 $Y'\subset Y$ 是谱前栈的等式。于是给定的函子是 $\mathrm{QCoh}$-线性等价 $L_G^{\mathrm{restr}}:\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G(X))\xrightarrow{\sim}\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathcal Y)$，这证明了受限理论中的全支撑猜想。`,
     en:String.raw`Theorem 1.4 (full support): under Hypothesis 1.2 or Hypothesis 1.3, the inclusion $Y'\subset Y$ is an equality of spectral prestacks. Hence the given functor is a $\mathrm{QCoh}$-linear equivalence $L_G^{\mathrm{restr}}:\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G(X))\xrightarrow{\sim}\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathcal Y)$, proving the full-support conjecture in the restricted theory.`},

    {t:15.8,end:22.4,zh:String.raw`谱前栈的定义是 $\mathcal Y(T)=\mathrm{Fun}^{\otimes,\mathrm{r.t.ex}}\bigl(\mathrm{Rep}_E(\check G),\mathrm{QCoh}(T)\otimes_E\mathrm{QLisse}_E(X)\bigr)$，其中 $E=\overline{\mathbb Q}_\ell$、$\ell\neq p$。参数是它的 $E$-点；$\mathrm{Bun}_G(X)$ 上的层带幂零支撑条件，$\mathcal Y$ 上取 $\mathrm{IndCoh}_{\mathrm{Nilp}}$。`,
     en:String.raw`The spectral prestack is defined by $\mathcal Y(T)=\mathrm{Fun}^{\otimes,\mathrm{r.t.ex}}\bigl(\mathrm{Rep}_E(\check G),\mathrm{QCoh}(T)\otimes_E\mathrm{QLisse}_E(X)\bigr)$, with $E=\overline{\mathbb Q}_\ell$ and $\ell\neq p$. A parameter is an $E$-point; sheaves on $\mathrm{Bun}_G(X)$ carry the nilpotent support condition, and on $\mathcal Y$ one takes $\mathrm{IndCoh}_{\mathrm{Nilp}}$.`},
    {t:23.0,end:30.6,zh:String.raw`缺口的性质：已有的等价是到分量并 $Y'$ 上的，问题在于是否会有整块分量缺失。等价到并集上并不自动给出缺失处的自守范畴；本文要说明，几何特殊化函子不能湮灭附着在缺失分量上的非零谱直和项。`,
     en:String.raw`The gap: the known equivalence lands on a union of components $Y'$, and the question is whether a whole component can be missing. An equivalence onto a union does not by itself produce an automorphic category at a missing parameter; the point is to show that the geometric specialization functor cannot annihilate the nonzero spectral summand attached to a missing component.`},
    {t:31.2,end:41.4,zh:String.raw`两条输入合成答案：受限局部系统栈的构造，以及 Gaitsgory–Raskin 用几何特殊化联系特征零与正特征 $\ell$-进理论的定理。证明路线：缺失分量给出非零 $F$ 使邻近循环 $\Psi_B(F)=0$；再把消失加强到任意光滑拉回与任意 leg，用两个 Hecke 对应切出二次方程，射影二次曲面剥离多余变量，最后在真实支撑上切出矛盾的一刀。`,
     en:String.raw`Two inputs combine: the construction of the restricted local-system stack, and the Gaitsgory–Raskin theorem linking characteristic zero with positive-characteristic $\ell$-adic theories via geometric specialization. Route: a missing component yields a nonzero $F$ with vanishing nearby cycles $\Psi_B(F)=0$; strengthen this to arbitrary smooth pullbacks and arbitrary legs, cut out a quadratic equation using two Hecke correspondences, remove the extra variables with a projective quadric, and finally cut a slice through the actual support to reach a contradiction.`},

    {t:45.8,end:52.8,zh:String.raw`假设 1.1 的四个条件：(i) 存在非退化 $G$-不变对称双线性型 $\kappa$，它在每个 Levi 的 $\mathrm{Lie}(M)$ 中心上非退化；(ii) 每个 Levi 满足 Chevalley 限制同构 $k[\mathrm{Lie}(M)]^M\xrightarrow{\sim}k[\mathrm{Lie}(T_M)]^{W_M}$；(iii) 每个半单元素的概形中心化子是 Levi 子群；(iv) 每个幂零元素都落在某个抛物子群 $P\subset G_{k'}$ 的 $\mathrm{Lie}(R_u(P))$ 中。`,
     en:String.raw`The four conditions of Hypothesis 1.1: (i) there is a nondegenerate $G$-invariant symmetric bilinear form $\kappa$, nondegenerate on the center of $\mathrm{Lie}(M)$ for every Levi $M$; (ii) every Levi satisfies the Chevalley restriction isomorphism $k[\mathrm{Lie}(M)]^M\xrightarrow{\sim}k[\mathrm{Lie}(T_M)]^{W_M}$; (iii) the scheme-theoretic centralizer of every semisimple element is a Levi subgroup; (iv) every nilpotent element lies in $\mathrm{Lie}(R_u(P))$ for some parabolic $P\subset G_{k'}$.`},
    {t:53.2,end:60.4,zh:String.raw`两个制度。制度 A（假设 1.2，有限域下降）：$k=\mathbb F_q$，$X=X_0\times_{\mathbb F_q}k$，$G=G_0\times_{\mathbb F_q}k$，曲线与群来自有限域上的光滑射影几何连通曲线与分裂连通约化群，对 Weyl 群的阶不加限制。制度 B（假设 1.3，任意代数闭域）：假设 1.1 之外还要求 $p$ 对 $G$ 非常好且 $p\nmid|W_G|$，不假设 $X$ 来自有限域。`,
     en:String.raw`Two regimes. Regime A (Hypothesis 1.2, finite-field descent): $k=\mathbb F_q$, $X=X_0\times_{\mathbb F_q}k$, $G=G_0\times_{\mathbb F_q}k$, with curve and group descended from a smooth projective geometrically connected curve and a split connected reductive group over a finite field; no restriction on the order of the Weyl group. Regime B (Hypothesis 1.3, arbitrary algebraically closed base): beyond Hypothesis 1.1, $p$ is very good for $G$ and $p\nmid|W_G|$, with no finite-field descent of $X$.`},
    {t:60.8,end:71.4,zh:String.raw`“非常好”有明确表：$A_n$ 要求 $p\nmid n+1$；$B_n,C_n,D_n$ 要求 $p\neq2$；$E_6,E_7,E_8,F_4,G_2$ 要求 $p\neq2,3$，其中 $E_8$ 另加 $p\neq5$；环面没有排除。两个制度互不替代：所需的 Lie 代数陈述由两条不同证明给出，即使某一步对某个群冗余，也保留全部条件。`,
     en:String.raw`“Very good” is explicit: $A_n$ requires $p\nmid n+1$; $B_n,C_n,D_n$ require $p\neq2$; $E_6,E_7,E_8,F_4,G_2$ require $p\neq2,3$, with the extra condition $p\neq5$ for $E_8$; a torus has no exclusions. The two regimes do not substitute for each other: the needed Lie-theoretic statement is proved separately in the two cases, and all conditions are retained even where some are redundant for a particular group.`},

    {t:75.8,end:82.8,zh:String.raw`反设存在缺失分量。若连通分量 $C\subset\mathcal Y$ 与 $\mathcal Y'$ 不交，则 $D_C:=\mathrm{QCoh}(C)\otimes_{\mathrm{QCoh}(\mathcal Y)}D_{\mathcal Y}$ 非零，且 $D_C$ 中每个对象都满足 $\Psi_B(D)=0$；更可取到在 $C_K$ 与 $\mathrm{Shv}(B_K)$ 中都紧的非零 $F\in D_C$，它在每个有限型光滑 chart 上是有界可构造的。`,
     en:String.raw`Suppose a component is missing. If a connected component $C\subset\mathcal Y$ is disjoint from $\mathcal Y'$, then $D_C:=\mathrm{QCoh}(C)\otimes_{\mathrm{QCoh}(\mathcal Y)}D_{\mathcal Y}$ is nonzero and every object $D\in D_C$ satisfies $\Psi_B(D)=0$; moreover one can choose a nonzero $F\in D_C$ compact both in $C_K$ and in $\mathrm{Shv}(B_K)$, bounded constructible on every smooth finite-type chart.`},
    {t:83.2,end:90.4,zh:String.raw`引理 2.2 把消失加强到任意 leg：对任意光滑 $a:T\to\mathcal B$、任意 $S$-态射 $\ell_T:T\to X$ 与任意有限维表示 $V$，都有 $\Psi_T(a^*F)=0$ 与 $\Psi_T\bigl((a,\ell_T)^*H_V(F)\bigr)=0$，在 $a$ 的光滑轨迹上以及有限 trait 替换后也成立。证明只用外积与 $a$ 的光滑性，要求的是对 $\mathcal B$ 的映射光滑，而不是对 $\mathcal B\times X$ 光滑。`,
     en:String.raw`Lemma 2.2 strengthens the vanishing to arbitrary legs: for any smooth $a:T\to\mathcal B$, any $S$-morphism $\ell_T:T\to X$ and any finite-dimensional representation $V$, one has $\Psi_T(a^*F)=0$ and $\Psi_T\bigl((a,\ell_T)^*H_V(F)\bigr)=0$, also on the smooth locus of $a$ and after finite trait replacements. The proof uses only exterior products and smoothness of $a$; it requires smoothness of the map to $\mathcal B$, not to $\mathcal B\times X$.`},
    {t:91.2,end:101.4,zh:String.raw`证明的四步可先说清：非幂零余向量先变成光滑 chart 上的测试函数 $f$（命题 5.1 给出二次顶点上的消失）；两次共享输出与公共 leg 的 Hecke 改造使 $f$ 邻域化成方程 $\sum_{i=1}^m u_iv_i+f=0$；射影二次曲面的超平面幂把该方程换成 $D=V(f)$ 上的常数线层；射影关联构造把它推到高余维切片，最后引理 7.2 在 $F$ 的真实支撑上切出邻近循环非零的切片，与测试的消失矛盾。`,
     en:String.raw`The four steps of the proof can be laid out: a non-nilpotent covector is first turned into a test function $f$ on a smooth chart (Proposition 5.1 gives vanishing at a quadratic vertex); two Hecke modifications with common output and common leg put the neighborhood of $f$ into the equation $\sum_{i=1}^m u_iv_i+f=0$; the hyperplane powers of a projective quadric replace this equation by a constant line sheaf on $D=V(f)$; a projective incidence construction pushes it to higher-codimension slices; and Lemma 7.2 cuts a slice through the actual support of $F$ on which nearby cycles are nonzero, contradicting the test vanishing.`},

    {t:105.8,end:112.8,zh:String.raw`第一步是 Lie 代数输入。命题 3.1：设 $a(t)\in\mathfrak g[[t]]$ 满足 $\chi(a(0))\neq\chi(0)$。经 $G(k[[t]])$ 换标架后，存在 Levi 子群 $M\subset G$ 与 cocharacter $\lambda:\mathbb G_m\to Z(M)$，使 $a(t)\in\mathfrak m[[t]]$、$\kappa(a(0),d\lambda)\neq0$，且 $\mathrm{ad}\,a(0):\mathfrak g/\mathfrak m\to\mathfrak g/\mathfrak m$ 可逆。`,
     en:String.raw`The first input is Lie-theoretic. Proposition 3.1: let $a(t)\in\mathfrak g[[t]]$ satisfy $\chi(a(0))\neq\chi(0)$. After a change of frame by $G(k[[t]])$, there are a Levi subgroup $M\subset G$ and a cocharacter $\lambda:\mathbb G_m\to Z(M)$ such that $a(t)\in\mathfrak m[[t]]$, $\kappa(a(0),d\lambda)\neq0$, and $\mathrm{ad}\,a(0):\mathfrak g/\mathfrak m\to\mathfrak g/\mathfrak m$ is invertible.`},
    {t:113.2,end:120.4,zh:String.raw`命题 4.2（横截改造）：设 $A\in T_P^*\mathcal B_s$ 非幂零。则存在 $x\in X(k)$、cocharacter $\lambda$、从 $P$ 到 $P'$ 的改造 $h$ 以及余向量 $\theta=(A',\xi)$，$\xi\neq0$，使 $A'$ 在 $x$ 外等于 $A$ 且 $dp_h^*A=dq_h^*\theta$。在两侧固定纤维上，$S_A$ 与 $S_{A'}$ 在 $h$ 处互为导数同构，因此各有一个孤立约化零点。`,
     en:String.raw`Proposition 4.2 (transverse modification): let $A\in T_P^*\mathcal B_s$ be non-nilpotent. Then there exist $x\in X(k)$, a cocharacter $\lambda$, a modification $h$ from $P$ to $P'$ and a covector $\theta=(A',\xi)$ with $\xi\neq0$, such that $A'$ agrees with $A$ away from $x$ and $dp_h^*A=dq_h^*\theta$. On the two fixed-side fibers, $S_A$ and $S_{A'}$ have mutually inverse derivatives at $h$, so each has an isolated reduced zero there.`},
    {t:121.2,end:131.4,zh:String.raw`如何切出测试：设 $b:U\to\mathcal B_s$ 光滑、$f(u)=0$ 且 $df_u=b^*A$ 来自非幂零余向量。命题 5.1 给出 $x\in X_s(k)$ 与整数 $m\ge0$，令 $Q=\bigl\{\sum_{i=1}^m u_iv_i+f=0\bigr\}\subset T\times\mathbb A^{2m}$、$\tau:Q\to T$，则在顶点 $\nu=(u,x,0,0)$ 有 $\Psi_Q(\tau^*F_T)_\nu=0$；$m=0$ 时这就是 $V(f)\times X$ 上的消失。`,
     en:String.raw`How the test is cut: let $b:U\to\mathcal B_s$ be smooth, $f(u)=0$ and $df_u=b^*A$ with $A$ non-nilpotent. Proposition 5.1 provides $x\in X_s(k)$ and an integer $m\ge0$; with $Q=\bigl\{\sum_{i=1}^m u_iv_i+f=0\bigr\}\subset T\times\mathbb A^{2m}$ and $\tau:Q\to T$, one has $\Psi_Q(\tau^*F_T)_\nu=0$ at the vertex $\nu=(u,x,0,0)$; for $m=0$ this is vanishing on $V(f)\times X$.`},

    {t:135.8,end:142.8,zh:String.raw`接着去掉多余变量。引理 6.1（二次比较）：设 $f\in\Gamma(B,\mathcal O_B)$、$D=V(f)$、$m\ge1$，令 $g:Q_f=\bigl\{\sum_{a=1}^m u_av_a+fw^2=0\bigr\}\subset\mathbb P^{2m}_B\to B$，则超平面类 $h=c_1(\mathcal O_{Q_f}(1))$ 的幂给出三角 $\bigoplus_{j=0}^{2m-1}E_B(-j)[-2j]\to Rg_*E_{Q_f}\to i_*E_D(-m)[-2m]\to\cdots$，第三项只差一个 Tate 线。$B$ 与 $D$ 无需光滑或约化。`,
     en:String.raw`Next, remove the extra variables. Lemma 6.1 (quadric comparison): for $f\in\Gamma(B,\mathcal O_B)$, $D=V(f)$ and $m\ge1$, let $g:Q_f=\bigl\{\sum_{a=1}^m u_av_a+fw^2=0\bigr\}\subset\mathbb P^{2m}_B\to B$; then powers of the hyperplane class $h=c_1(\mathcal O_{Q_f}(1))$ give the triangle $\bigoplus_{j=0}^{2m-1}E_B(-j)[-2j]\to Rg_*E_{Q_f}\to i_*E_D(-m)[-2m]\to\cdots$, whose third term is a Tate line up to a fixed one-dimensional choice. Neither $B$ nor $D$ need be smooth or reduced.`},
    {t:143.2,end:150.4,zh:String.raw`引理 6.4 把余维提高：对 $f_1,\dots,f_d$ 与 $J=V(f_1,\dots,f_d)$，在关联簇 $I=\bigl\{\sum c_af_a=0\bigr\}\subset B\times\mathbb P^{d-1}$ 上有同样的三角，第三项为 $i_*E_J(-d+1)[-2d+2]$ 与超平面幂。于是命题 6.5（高余维测试）：若 $d(f_{1,s})_u,\dots,d(f_{d,s})_u$ 线性无关且其张成与 $(N_U)_u$ 交为 $0$，则 $\Psi_J(F_U|_{J_K})_u=0$。`,
     en:String.raw`Lemma 6.4 raises the codimension: for $f_1,\dots,f_d$ and $J=V(f_1,\dots,f_d)$, the incidence variety $I=\bigl\{\sum c_af_a=0\bigr\}\subset B\times\mathbb P^{d-1}$ carries the analogous triangle, with third term $i_*E_J(-d+1)[-2d+2]$ up to hyperplane powers. Hence Proposition 6.5 (higher-codimension test): if $d(f_{1,s})_u,\dots,d(f_{d,s})_u$ are linearly independent and their span meets $(N_U)_u$ trivially, then $\Psi_J(F_U|_{J_K})_u=0$.`},
    {t:151.2,end:161.4,zh:String.raw`命题 6.3（超曲面测试）是 $d=1$ 的核心情形：若 $d(f_s)_u\notin(N_U)_u$，则 $D\to B$ 在 $u$ 附近光滑，由引理 2.2 直接得到消失；否则 $d(f_s)_u=b^*A$ 对应非幂零余向量，命题 5.1 给出二次顶点上的消失，引理 6.1 与命题 6.5 再把 $m$ 个多余变量逐个剥离，最后回到 $D$ 上的消失。`,
     en:String.raw`Proposition 6.3 (hypersurface test) is the core case $d=1$: if $d(f_s)_u\notin(N_U)_u$, then $D\to B$ is smooth near $u$ and Lemma 2.2 gives vanishing directly; otherwise $d(f_s)_u=b^*A$ for a non-nilpotent covector, Proposition 5.1 gives vanishing at the quadratic vertex, and Lemma 6.1 together with Proposition 6.5 strips off the $m$ extra variables one by one, returning to vanishing on $D$.`},

    {t:165.8,end:172.8,zh:String.raw`现在把测试对准真实支撑。引理 7.1：$X_K$ 上的每个 $G$-丛都在某个有限扩张的整闭包 $R'$ 上延拓为 $X_{R'}$ 上的 $G$-丛。证明把丛写成有限链的单点改造（起点平凡）、取 Schubert 界，链空间是有限型 proper 代数空间，其 $K$-点降到有限扩张，再用赋值准则延拓；允许 leg 在特殊纤维上重合。`,
     en:String.raw`Now aim the test at the actual support. Lemma 7.1: every $G$-bundle on $X_K$ extends to a $G$-bundle on $X_{R'}$ for the integral closure $R'$ of some finite extension. The proof writes the bundle as a finite chain of one-point modifications from the trivial bundle, chooses Schubert bounds, and notes that the chain space is a proper algebraic space of finite type; its $K$-point descends to a finite extension and extends by the valuative criterion, legs allowed to collide on the special fiber.`},
    {t:173.2,end:180.4,zh:String.raw`引理 7.2（切片）：设 $R$ 是完全离散赋值环、剩余域 $k$ 代数闭，$U/S$ 光滑仿射、相对维数恒为 $N$，$F$ 是 $U_K$ 上有界可构造 $E$-复形，$\Lambda\subset T^*U_s$ 闭锥且 $\dim\Lambda\le N$。若非零茎的闭包与 $U_s$ 相交，则经有限 trait 扩张与收缩，存在 $u$、$0\le d\le N$ 与 $f_1,\dots,f_d$：特殊纤维微分独立、张成与 $\Lambda_u$ 交为 $0$，且 $\Psi_J(F|_{J_K})_u\neq0$。`,
     en:String.raw`Lemma 7.2 (slice): let $R$ be a complete discrete valuation ring with algebraically closed residue field $k$, $U/S$ smooth affine of constant relative dimension $N$, $F$ a bounded constructible $E$-complex on $U_K$, and $\Lambda\subset T^*U_s$ a closed cone with $\dim\Lambda\le N$. If the closure of the nonzero-stalk locus meets $U_s$, then after a finite trait extension and shrinking there are $u$, $0\le d\le N$ and $f_1,\dots,f_d$ whose special-fiber differentials are independent with span meeting $\Lambda_u$ trivially, and $\Psi_J(F|_{J_K})_u\neq0$.`},
    {t:181.2,end:193.4,zh:String.raw`把两半合起来：$F$ 的支撑闭包在 trait 上有限于一个 hensel 值，邻近循环是有限个茎的直和且至少一项非零；另一方面 $F$ 带幂零支撑，维数界给 $\dim\Lambda\le N$，引理 7.2 选出的切片满足命题 6.5 的全部条件，于是 $\Psi_J(F|_{J_K})_u=0$——矛盾。所以没有缺失分量，$Y'=Y$，定理 1.4 得证。`,
     en:String.raw`Combine the two halves: the support closure of $F$ is finite over a henselian trait, so its nearby cycles are a finite direct sum of stalks with at least one nonzero summand; on the other hand $F$ has nilpotent support, the dimension bound gives $\dim\Lambda\le N$, and the slice produced by Lemma 7.2 meets all hypotheses of Proposition 6.5, so $\Psi_J(F|_{J_K})_u=0$ — a contradiction. Thus no component is missing, $Y'=Y$, and Theorem 1.4 follows.`},

    {t:197.8,end:204.8,zh:String.raw`推论 8.1：在任一制度下，每个连通分量 $Z\subset\mathcal Y$ 都有非零的自守局部分量 $C_{s,Z}=\mathrm{QCoh}(Z)\otimes_{\mathrm{QCoh}(\mathcal Y)}C_s$，且给定函子诱导等价 $C_{s,Z}\xrightarrow{\sim}\mathrm{IndCoh}_{\mathrm{Nilp}}(Z)$。分量指标与参数本身角色不同：两个几何参数在同一分量，当且仅当它们的半单化同构。`,
     en:String.raw`Corollary 8.1: under either regime, every connected component $Z\subset\mathcal Y$ has a nonzero localized automorphic category $C_{s,Z}=\mathrm{QCoh}(Z)\otimes_{\mathrm{QCoh}(\mathcal Y)}C_s$, and the given functor induces an equivalence $C_{s,Z}\xrightarrow{\sim}\mathrm{IndCoh}_{\mathrm{Nilp}}(Z)$. The component index and the parameter play different roles: two geometric parameters lie in the same component exactly when their semisimplifications are isomorphic.`},
    {t:205.6,end:212.8,zh:String.raw`推论 8.2（算术公式，制度 A）：令 $Y^{\mathrm{arithm}}=\mathcal Y^{\mathrm{Frob}}=\mathcal Y\times^R_{\mathcal Y\times_E\mathcal Y}\mathcal Y$，两张映射是对角与 Frobenius 的图，则 $\mathrm{Funct}_c(\mathrm{Bun}_{G_0}(\mathbb F_q),E)\simeq\Gamma^{\mathrm{IndCoh}}(\mathcal Y^{\mathrm{arithm}},\omega_{\mathcal Y^{\mathrm{arithm}}})$。左端是紧支函数空间（集中在 0 次），右端是导出不动点栈上的 ind-coherent 对偶对象与整体截面。`,
     en:String.raw`Corollary 8.2 (arithmetic formula, regime A): let $Y^{\mathrm{arithm}}=\mathcal Y^{\mathrm{Frob}}=\mathcal Y\times^R_{\mathcal Y\times_E\mathcal Y}\mathcal Y$, the two maps being the diagonal and the graph of Frobenius; then $\mathrm{Funct}_c(\mathrm{Bun}_{G_0}(\mathbb F_q),E)\simeq\Gamma^{\mathrm{IndCoh}}(\mathcal Y^{\mathrm{arithm}},\omega_{\mathcal Y^{\mathrm{arithm}}})$. The left side is the space of compactly supported functions concentrated in degree zero; the right side uses the ind-coherent dualizing object and global sections on the derived fixed-point stack.`},
    {t:213.6,end:221.6,zh:String.raw`推论 8.5（Hecke 特征对象）：每个参数 $\sigma:\mathrm{Spec}\,E\to\mathcal Y$ 都配有非零对象 $M_\sigma\in\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G)$ 与相干特征结构 $H_I(V,M_\sigma)\simeq M_\sigma\boxtimes\sigma^I(V)$，对 $V\in\mathrm{Rep}(\check G)^{\otimes I}$ 自然，并与单位、张量、leg 置换、leg 碰撞同伦相干；若 $\sigma\in Z$，则 $M_\sigma\in C_{s,Z}$。特征值是实际参数，不必半单。`,
     en:String.raw`Corollary 8.5 (Hecke eigenobjects): every parameter $\sigma:\mathrm{Spec}\,E\to\mathcal Y$ comes with a nonzero object $M_\sigma\in\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G)$ and a coherent eigenstructure $H_I(V,M_\sigma)\simeq M_\sigma\boxtimes\sigma^I(V)$, natural in $V\in\mathrm{Rep}(\check G)^{\otimes I}$ and homotopy-coherently compatible with units, tensor products, leg permutations and collisions; if $\sigma\in Z$ then $M_\sigma\in C_{s,Z}$. The eigenvalue is the actual parameter, not necessarily semisimple.`},

    {t:225.8,end:232.8,zh:String.raw`最后一层是有理系数。取 $E_0=\mathbb Q_\ell$、$E=\overline{\mathbb Q}_\ell$、$k=\mathbb F_q$，并令 $\mathcal Y_0$ 由 $E_0$ 定义、$C_0=\mathrm{Shv}_{\mathrm{Nilp},E_0}(\mathrm{Bun}_G)$。定理 1.5：对每个非空开闭子栈 $U\subset\mathcal Y_0$，都有 $\mathrm{QCoh}(U)\otimes_{\mathrm{QCoh}(\mathcal Y_0)}C_0\neq0$。于是若某开闭支撑并的补结构幂等元在 $C_0$ 上作用为零，该支撑并必等于整个 $\mathcal Y_0$。`,
     en:String.raw`The last layer is rational coefficients. Take $E_0=\mathbb Q_\ell$, $E=\overline{\mathbb Q}_\ell$, $k=\mathbb F_q$, and let $\mathcal Y_0$ be defined over $E_0$ with $C_0=\mathrm{Shv}_{\mathrm{Nilp},E_0}(\mathrm{Bun}_G)$. Theorem 1.5: for every nonempty open-and-closed substack $U\subset\mathcal Y_0$ one has $\mathrm{QCoh}(U)\otimes_{\mathrm{QCoh}(\mathcal Y_0)}C_0\neq0$. Hence if the complementary structure idempotent of an open-and-closed support union acts by zero on $C_0$, that union equals all of $\mathcal Y_0$.`},
    {t:233.6,end:240.4,zh:String.raw`做法是系数比较：扩张系数诱导 $\mathrm{Vect}_E\otimes_{E_0}\mathrm{Shv}_{E_0}(T)\simeq\mathrm{Shv}_E(T)$、$\mathrm{Vect}_E\otimes_{E_0}\mathrm{QLisse}_{E_0}(X)\simeq\mathrm{QLisse}_E(X)$ 与 $\mathrm{Vect}_E\otimes_{E_0}C_0\simeq C_E$（引理 9.1），谱作用也一致（引理 9.3）。于是缺失的幂等元在扩张后仍为零，引理 9.4 再把它压回 $E_0$。`,
     en:String.raw`The method is coefficient comparison: extension of coefficients induces $\mathrm{Vect}_E\otimes_{E_0}\mathrm{Shv}_{E_0}(T)\simeq\mathrm{Shv}_E(T)$, $\mathrm{Vect}_E\otimes_{E_0}\mathrm{QLisse}_{E_0}(X)\simeq\mathrm{QLisse}_E(X)$ and $\mathrm{Vect}_E\otimes_{E_0}C_0\simeq C_E$ (Lemma 9.1), and the spectral actions agree (Lemma 9.3). Hence the missing idempotent stays zero after extension, and Lemma 9.4 descends it back to $E_0$.`},
    {t:241.2,end:247.0,zh:String.raw`边界：定理 1.5 只涉及给定的有理谱作用，并不构造有理的 primed 比较映射；它的算术提升以 $E_0$ 上带 Frobenius 的规范 primed 迹公式为条件，推论 9.5 给出条件去素化。整系数结论也不识别 $\mathcal Y_0$ 的分量与有理点；制度 B 不声称有理提升。几何上，证明不要求 $\mathcal Y$ 只有限多分量，也不要求单位 $e_C$ 紧。`,
     en:String.raw`Scope: Theorem 1.5 concerns only the given rational spectral action and does not construct a rational primed comparison map; its arithmetic form is conditional on a canonical primed trace formula over $E_0$ with Frobenius, and Corollary 9.5 proves unpriming conditionally. The rational statement does not identify components with rational points, and regime B is not asserted rationally. Geometrically, the proof needs neither finitely many components nor a compact unit $e_C$.`},
    {t:247.6,end:251.4,zh:String.raw`本结果家族共八篇：除本篇的受限几何 Langlands 等价外，其余七篇证明全局 generic 例外群的 Ramanujan（含任意分歧深度）、Arthur 增广、未分歧 Arthur 滤过的有理性、Ramanujan–Arthur 分解，以及正特征下 tame Hecke 特征层的构造、多标记点与 Frobenius 结构。lean/docs 暂无 014；手稿是原始研究数据，未经同行评议，本片只做内容梳理。`,
     en:String.raw`This results family has eight papers: besides the restricted geometric Langlands equivalence proved here, the other seven establish Ramanujan for globally generic exceptional groups (with arbitrary ramification depth), Arthur enhancements, rationality of the unramified Arthur filtration, Ramanujan–Arthur decompositions, and the construction, several marked points and Frobenius structures of tame Hecke eigensheaves in positive characteristic. lean/docs has no entry for 014; the manuscript is raw research data, not peer-reviewed, and this film only organizes its content.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 200px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('Y = Y',960,560);ctx.restore();
      txt('论文讲解 · 014',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('受限几何 Langlands 等价',960,452,72,lt,.15,{ls:.03});
      txt2('THE RESTRICTED GEOMETRIC LANGLANDS EQUIVALENCE IN POSITIVE CHARACTERISTIC',960,524,{size:18,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(500,572,920,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('014 · 几何 Langlands / 正特征 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('全支撑：谱分量一个都不缺；每个参数都有非零的 Hecke 特征对象',960,714,{size:26,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.4
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE RESTRICTED EQUIVALENCE · THEOREM 1.4 (FULL SUPPORT)',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`L_G^{\mathrm{restr}}:\ \mathrm{Shv}_{\mathrm{Nilp}}\bigl(\mathrm{Bun}_G(X)\bigr)\ \xrightarrow{\ \sim\ }\ \mathrm{IndCoh}_{\mathrm{Nilp}}(\mathcal Y)`,192,248,{size:22,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\mathcal Y'=\mathcal Y\quad(\text{在假设 1.2 或假设 1.3 下});\qquad \mathcal Y'\subset\mathcal Y\ \text{开闭并}`,192,290,{size:18,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 左：谱前栈
      cardFrame(160,334,780,216,cl,1.0,{label:'THE RESTRICTED STACK · (1.1)'});
      mtex(String.raw`\mathcal Y(T)=\mathrm{Fun}^{\otimes,\mathrm{r.t.ex}}\bigl(\mathrm{Rep}_E(\check G),\,\mathrm{QCoh}(T)\otimes_E\mathrm{QLisse}_E(X)\bigr)`,190,398,{size:13.5,alpha:fadeIn(cl,1.1,.5)});
      txt2('k 代数闭、char k = p > 0；X/k 光滑射影连通曲线；G/k 连通约化群（在 k 上分裂）',190,436,{size:15,color:C.soft,alpha:fadeIn(cl,1.25,.5)});
      txt2('参数 = 右 t-正合对称幺半张量函子；E = Q̄ℓ，ℓ ≠ p',190,472,{size:15,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('Bun_G(X) 上取幂零支撑层；Y 上取谱幂零支撑与 IndCoh_Nilp',190,508,{size:15,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：缺口
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'WHY FULL SUPPORT IS THE MISSING PIECE'});
      txt2('已知（Gaitsgory–Raskin）：函子落在某个开闭并 Y′ ⊂ Y 上，且是 QCoh(Y)-线性的',1000,400,{size:15.5,alpha:fadeIn(cl,1.9,.5)});
      txt2('剩余问题：等价到分量并上，并不自动给出缺失分量处的自守范畴',1000,438,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.05,.5)});
      txt2('本文证明没有分量缺失：Y′ = Y，即受限理论中的全支撑情形',1000,476,{size:15.5,alpha:fadeIn(cl,2.2,.5)});
      txt2('证明不做分类：让几何特殊化函子无法湮灭缺失分量的非零直和项',1000,512,{size:15,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：全支撑意味着什么
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHAT FULL SUPPORT MEANS',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\mathcal Y'\subset\mathcal Y\ \text{开闭并}:\qquad \mathcal Y'=\mathcal Y\ \Longleftrightarrow\ \text{每个连通分量都带有非零自守对象}`,192,638,{size:17,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('缺口来源：受限理论只到 primed 并集；特征零与正特征之间的几何特殊化只给部分信息；幂零奇异支撑与幂零支撑是两套不同理论',192,676,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('本片链条：命题 2.1 + 引理 2.2 → 命题 3.1 / 4.2 / 5.1 → 引理 6.1 / 6.4 → 命题 6.3 / 6.5 → 引理 7.1 / 7.2 → 矛盾',192,714,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第二幕 · 特征假设与两个制度 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：假设 1.1
      rect(160,168,1590,184,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,184,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('HYPOTHESIS 1.1 · FOUR COMMON CHARACTERISTIC ASSUMPTIONS',192,198,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\text{(i) }\exists\,\kappa:\ \text{非退化 }G\text{-不变对称双线性型，}\ \kappa|_{\mathfrak z(\mathfrak m)}\ \text{对每个 Levi }M\text{ 非退化}`,192,232,{size:14.5,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{(ii) }\text{Chevalley 限制：}\ k[\mathrm{Lie}(M)]^M\xrightarrow{\ \sim\ }k[\mathrm{Lie}(T_M)]^{W_M},\quad W_M=N_M(T_M)/T_M`,192,264,{size:14.5,alpha:fadeIn(cl,.75,.5)});
      mtex(String.raw`\text{(iii) 每个半单元素的概形中心化子是 Levi 子群}\qquad \text{(iv) 每个幂零元素 }\in\mathrm{Lie}(R_u(P))\ \text{（某抛物 }P\subset G_{k'}\text{）}`,192,298,{size:14.5,alpha:fadeIn(cl,.9,.5)});
      txt2('前三条是 [3, §14.4.1] 的条件；第四条是额外的 [3, §D.1.1] 条件；利维子群总指某个抛物子群的 Levi 因子',192,330,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.05,.5)});
      // 左：制度 A
      cardFrame(160,360,780,192,cl,1.2,{label:'REGIME A · FINITE-FIELD DESCENT (HYPOTHESIS 1.2)'});
      mtex(String.raw`k=\mathbb F_q\ (q=p^r),\quad X=X_0\times_{\mathbb F_q}k,\quad G=G_0\times_{\mathbb F_q}k`,190,422,{size:15,alpha:fadeIn(cl,1.3,.5)});
      txt2('假设 1.1 成立；对 Weyl 群的阶不加任何限制',190,460,{size:15.5,alpha:fadeIn(cl,1.45,.5)});
      txt2('X₀/Fq 光滑射影几何连通曲线；G₀/Fq 分裂连通约化群',190,494,{size:15,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      txt2('结论可接上 q-Frobenius 的导出不动点栈（推论 8.2）',190,528,{size:15,color:C.soft,alpha:fadeIn(cl,1.75,.5)});
      // 右：制度 B
      cardFrame(970,360,780,192,cl,2.0,{accent:true,label:'REGIME B · ARBITRARY ALGEBRAICALLY CLOSED BASE (HYPOTHESIS 1.3)'});
      mtex(String.raw`k\ \text{任意代数闭},\ \operatorname{char}k=p>0;\qquad p\ \text{very good for }G,\quad p\nmid|W_G|`,1000,424,{size:14.5,alpha:fadeIn(cl,2.1,.5)});
      txt2('假设 1.1 + 非常好素数 + Weyl 阶不整除；不假设 X 来自有限域',1000,462,{size:15.5,alpha:fadeIn(cl,2.25,.5)});
      txt2('所需的 Lie 代数陈述由与制度 A 不同的证明给出，两者互不替代',1000,496,{size:15,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      txt2('不声称制度 B 的有理系数提升',1000,530,{size:15,color:C.soft,alpha:fadeIn(cl,2.55,.5)});
      // 底：非常好素数的表
      rect(160,560,1590,192,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      txt2('WHAT “VERY GOOD” MEANS',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`A_n:\ p\nmid n+1;\qquad B_n,C_n,D_n:\ p\neq2;\qquad E_6,E_7,E_8,F_4,G_2:\ p\neq2,3;\qquad E_8:\ \text{另加 }p\neq5`,192,632,{size:15.5,alpha:fadeIn(cl,3.1,.5)});
      txt2('环面没有排除；即使某一步对某个群冗余，也保留假设 1.3 的全部条件',192,670,{size:15,color:C.soft,alpha:fadeIn(cl,3.25,.5)});
      txt2('受限局部系统栈、几何 Satake 与谱作用均在这些假设下已知；两个制度的差别只在命题 3.1',192,706,{size:15,color:C.soft,alpha:fadeIn(cl,3.4,.5)});
      txt2('检查清单：κ 与 Levi 中心 · Chevalley · 半单中心化子 · 幂零轨道 · 非常好素数',192,738,{size:15,color:C.accent,alpha:fadeIn(cl,3.5,.5)});
    }},
    /* 第三幕 · 缺失分量 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：命题 2.1
      rect(160,168,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('A MISSING COMPONENT · PROPOSITION 2.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`C\subset\mathcal Y\ \text{连通分量},\quad C\cap\mathcal Y'=\varnothing\quad\Longrightarrow\quad D_C:=\mathrm{QCoh}(C)\otimes_{\mathrm{QCoh}(\mathcal Y)}D_{\mathcal Y}\neq0`,192,240,{size:17,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\Psi_B(D)=0\ \ (\forall D\in D_C);\qquad \exists\,F\in D_C\ \text{在 }C_K\text{ 与 }\mathrm{Shv}(B_K)\text{ 中都紧}`,192,278,{size:16,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      txt2('F 在每个有限型光滑 chart 上是有界可构造的；只用 一个 缺失分量与二直和分解',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：为何消失
      cardFrame(160,344,780,204,cl,1.1,{label:'WHY THE NEARBY CYCLES VANISH'});
      txt2('e_C ∈ QCoh(Y) 是分量 C 的结构层延零；primed 等价谱线性而 C ∩ Y′ = ∅，故 e_C 在 C_s 上作用为零',190,402,{size:15,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\Psi_B(D)\ \simeq\ \Psi_B(e_C\cdot D)\ \simeq\ e_C\cdot\Psi_B(D)=0`,190,442,{size:17,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('C 上 D_C ≃ IndCoh_Nilp(C) 非零：QCoh(C) ↪ IndCoh_Nilp(C) 全忠实，O_C ↦ 非零对象',190,480,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('DY 紧生成，二直和分解的投影保紧 ⇒ 可选到紧 F；不要求 Y 只有限多分量、单位 e_C 紧',190,514,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：引理 2.2
      cardFrame(970,344,780,204,cl,1.9,{accent:true,label:'LEMMA 2.2 · VANISHING WITH AN ARBITRARY LEG'});
      mtex(String.raw`a:T\to\mathcal B\ \text{光滑},\qquad \ell_T:T\to X\ \text{任意 }S\text{-态射}`,1000,402,{size:15,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\Psi_T(a^*F)=0,\qquad \Psi_T\bigl((a,\ell_T)^*H_V(F)\bigr)=0`,1000,442,{size:16.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('对 V ∈ Rep(Ĝ) 与有限 trait 替换后也成立；只需对 B 的映射光滑',1000,480,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('外积拉回：ℓ_T^* 的局部系统仍是 lisse，稳定闭包下消失仍成立',1000,514,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：四步
      rect(160,556,1590,196,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE FOUR STEPS THAT FOLLOW',192,590,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('① Lie 代数输入（命题 3.1）：非幂零 Higgs 值 → Levi 中心 cocharacter，同时给出 ad a(0) 在 g/m 上可逆',192,628,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('② 横截改造（命题 4.2）：中心改造 + 移动 leg → 两侧固定纤维上互为导数同构的孤立约化零点',192,664,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('③ 两个 Hecke 对应（命题 5.1）：公共输出与公共 leg → 二次方程 Σ u_i v_i + f = 0，顶点处邻近循环为零',192,700,{size:15.5,alpha:fadeIn(cl,3.3,.5)});
      txt2('④ 射影二次曲面与关联构造（引理 6.1 / 6.4）→ 高余维测试（命题 6.5）；再用切片（引理 7.2）在真实支撑上得到非零，矛盾',192,736,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 改造与二次顶点 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：命题 3.1
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROPOSITION 3.1 · A CENTRAL COCHARACTER IN A LEVI',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`a(t)\in\mathfrak g[[t]],\quad \chi(a(0))\neq\chi(0)\quad\Longrightarrow\quad a(t)\in\mathfrak m[[t]],\quad \kappa(a(0),d\lambda)\neq0,\quad \mathrm{ad}\,a(0):\mathfrak g/\mathfrak m\xrightarrow{\ \sim\ }\mathfrak g/\mathfrak m`,192,242,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('经 G(k[[t]]) 换标架；λ : G_m → Z(M) 取值于某 Levi 子群的中心，M = G 也允许；χ : g → g//G 为伴随商',192,286,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('两个制度在此分开证明：制度 A 用有限域上的根配对与 Jordan 分解，制度 B 用加法多项式与整模型',192,320,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：命题 4.2
      cardFrame(160,346,780,208,cl,1.1,{label:'PROPOSITION 4.2 · TRANSVERSE MODIFICATION'});
      mtex(String.raw`A\in T_P^*\mathcal B_s\ \text{非幂零}\ \Longrightarrow\ \exists\,x,\ \lambda,\ h:P\dashrightarrow P',\ \theta=(A',\xi),\ \xi\neq0`,190,406,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`dp_h^*A=dq_h^*\theta`,190,444,{size:17,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('A′ 在 x 外等于 A；固定侧纤维上 S_A 与 S_A′ 在 h 处互为导数同构 ⇒ 各为孤立约化零点',190,482,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('构造：在 A 非幂零处取形式坐标 t，中心改造 λ(t) 保持 m 部分正则，腿余向量 ξ ≠ 0',190,518,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：命题 5.1
      cardFrame(970,346,780,208,cl,1.9,{accent:true,label:'PROPOSITION 5.1 · THE QUADRATIC VERTEX'});
      mtex(String.raw`b:U\to\mathcal B_s\ \text{光滑},\quad f(u)=0,\quad df_u=b^*A,\quad A\ \text{非幂零}`,1000,406,{size:14.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`Q=\bigl\{\textstyle\sum_{i=1}^m u_iv_i+f=0\bigr\}\subset T\times\mathbb A^{2m},\qquad \Psi_Q(\tau^*F_T)_{\nu}=0`,1000,446,{size:14.5,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('顶点 ν = (u, x, 0, 0)；m 来自改造的轨道维数 dim(g[[t]]/I)；m = 0 时 Q = V(f) × X',1000,484,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('u_i, v_i 为与 u 不同的仿射坐标；f 从 U 拉回；结论只在顶点处，不在整个 Q 上',1000,520,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何两个对应
      rect(160,564,1590,188,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY TWO CORRESPONDENCES?',192,598,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('一个改造只给 proper 前推；第二个提供拉回消失。两者共享输出丛与公共 leg，在 Z = B × X 上相交',192,634,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('前向横截给 p* A = q* θ 在纤维上的非退化性；反向横截给 S_A′ 的非退化性；两次横截把方向逐次隔离到对角点',192,670,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('W 0 = H₂ ×_{p₂, B, b} U；W = H₂ ×_B D 到 Z 的映射在 w = (h, u) 处由 θ 的 leg 分量给出非零相对微分 ⇒ 光滑超曲面',192,704,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('于是引理 2.2 的任意 leg 消失可用；Q 的顶点就是组合后唯一剩下的方向',192,738,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · 二次比较与横截测试 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：引理 6.1
      rect(160,168,1590,172,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,172,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 6.1 · QUADRIC COMPARISON',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`Q_f=\bigl\{\textstyle\sum_{a=1}^m u_av_a+fw^2=0\bigr\}\subset\mathbb P^{2m}_B,\qquad g:Q_f\to B\quad(m\ge1)`,192,238,{size:16,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\bigoplus_{j=0}^{2m-1}E_B(-j)[-2j]\ \longrightarrow\ Rg_*E_{Q_f}\ \longrightarrow\ i_*E_D(-m)[-2m]\ \longrightarrow\ \bigoplus_{j=0}^{2m-1}\cdots`,192,276,{size:14.5,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      txt2('三角由超平面类 h = c₁(O_{Q_f}(1)) ∈ H²(Q_f, E(1)) 的幂给出（伴随）；B 与 D = V(f) 无需光滑或约化；第三项只差固定一维空间的生成元',192,314,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 6.4
      cardFrame(160,350,780,186,cl,1.1,{label:'LEMMA 6.4 · INCIDENCE COMPARISON'});
      mtex(String.raw`f_1,\dots,f_d;\quad J=V(f_1,\dots,f_d);\quad I=\bigl\{\textstyle\sum c_af_a=0\bigr\}\subset B\times\mathbb P^{d-1}`,190,408,{size:13.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\bigoplus_{j=0}^{d-2}E_B(-j)[-2j]\to Rr_*E_I\to i_*E_J(-d+1)[-2d+2]\to`,190,446,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('每张仿射图 c_a = 1 上回到引理 6.1；第三项为 J 上的常线层；d = 1 即超曲面情形',190,486,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('证明在每张图上是局部闭嵌入的推出，再用 hyperplane 幂的消去',190,516,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：命题 6.5
      cardFrame(970,350,780,186,cl,1.9,{accent:true,label:'PROPOSITION 6.5 · HIGHER-CODIMENSION TEST'});
      mtex(String.raw`d(f_{1,s})_u,\dots,d(f_{d,s})_u\ \text{线性无关},\qquad \mathrm{span}\{d(f_{a,s})_u\}\cap(N_U)_u=\{0\}`,1000,408,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\Longrightarrow\quad \Psi_J\bigl(F_U|_{J_K}\bigr)_u=0`,1000,448,{size:17,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('d = 0 即引理 2.2；d ≥ 1 由关联 I 为 proper 与引理 6.4 的归纳给出',1000,488,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('J = V(f₁, …, f_d)；u ∈ U_s(k)；N_U 为 U 对 B 的相对余切（法向）方向',1000,518,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：命题 6.3
      rect(160,546,1590,206,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('PROPOSITION 6.3 · THE HYPERSURFACE TEST',192,578,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`d(f_s)_u\notin(N_U)_u\quad\Longrightarrow\quad \Psi_D\bigl(F_U|_{D_K}\bigr)_u=0\qquad(D=V(f))`,192,614,{size:16.5,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('第一情形：D → B 在 u 附近光滑（光滑超曲面判别），引理 2.2 直接给消失',192,652,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('第二情形：d(f_s)_u = b* A 对应非幂零余向量 → 命题 5.1 给二次顶点消失 → 引理 6.1 补上 w²，命题 6.5 每个仿射图里剥掉一个额外变量',192,686,{size:15.5,alpha:fadeIn(cl,3.3,.5)});
      txt2('剥离机制：超平面幂三角的第三项是 D 上常线层，其余项只依赖 B；m 步后只剩 D 上的常线层——一阶信息被完全用尽',192,720,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 支撑的切片与矛盾 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：引理 7.1
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 7.1 · EXTENSION OF BUNDLES OVER A TRAIT',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`P_K\in\mathrm{Bun}_G(X_K)\quad\Longrightarrow\quad \exists\,R'/R\ \text{有限},\quad P_{R'}\in\mathrm{Bun}_G(X_{R'}),\quad P_{R'}|_K\cong P_K`,192,240,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('证明：丛写成有限链的单点改造（起点平凡）→ 取 Schubert 界 → 链空间为有限型 proper 代数空间 → K-点降到有限扩张 → 赋值准则延拓',192,278,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('允许 leg 在特殊纤维上重合（用逐次单点改造）；X → Spec R 光滑 proper',192,310,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 7.2
      cardFrame(160,336,780,210,cl,1.1,{label:'LEMMA 7.2 · A SLICE WITH NONZERO NEARBY CYCLES'});
      mtex(String.raw`\dim\Lambda\le N,\qquad \overline{\{F\neq0\}}\cap U_s\neq\varnothing`,190,396,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\Rightarrow\ \exists\,u,\ 0\le d\le N,\ f_1,\dots,f_d:\quad \mathrm{span}\{d(f_{a,s})_u\}\cap\Lambda_u\subseteq\{0\}`,190,434,{size:13,alpha:fadeIn(cl,1.35,.5)});
      mtex(String.raw`\Psi_J\bigl(F|_{J_K}\bigr)_u\neq0,\qquad J=V(f_1,\dots,f_d)`,190,472,{size:15.5,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('R 完全离散赋值环、剩余域 k 代数闭；U/S 光滑仿射常相对维数 N；Λ ⊂ T*U_s 闭锥',190,510,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：支撑与维数
      cardFrame(970,336,780,210,cl,1.9,{accent:true,label:'SUPPORT AND DIMENSION'});
      txt2('F 的支撑闭包：有限于一个 hensel 值 ⇒ 邻近循环是有限个茎的直和，至少一项非零',1000,398,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('支撑分量 A_i 与真闭子集 B_i ⊊ A_i：纯维数 + 优秀（catenary）使 dim(B_i)_s < e_i',1000,434,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('由 F 的幂零条件，支撑落在特殊纤维幂零方向的维数界内 ⇒ dim Λ ≤ N',1000,470,{size:15,color:C.accent,alpha:fadeIn(cl,2.3,.5)});
      txt2('支撑数据降到有限扩张后仍与特殊纤维相交：闭性与几何一般支撑上的相等',1000,506,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：矛盾
      rect(160,556,1590,196,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE CONTRADICTION · AND THEOREM 1.4',192,590,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\Psi_J(F|_{J_K})_u=0\ \ (\text{命题 6.5})\qquad\text{versus}\qquad \Psi_J(F|_{J_K})_u\neq0\ \ (\text{引理 7.2})`,192,628,{size:16.5,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('条件核对：d(f_{1,s})_u, …, d(f_{d,s})_u 线性无关（引理 7.2 给）；张成与 (N_U)_u 交为 0（F 的幂零支撑给）',192,666,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('两个制度只在命题 3.1 的证明中分开；其余论证对两者同一，故定理 1.4 在两种制度下都成立',192,702,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('于是 Y′ = Y：不存在缺失分量。推论 8.1 / 8.2 / 8.5 随即给出分量范畴、算术公式与 Hecke 特征对象',192,736,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 三个推论 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：推论 8.1
      rect(160,168,1590,152,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,152,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('COROLLARY 8.1 · EVERY COMPONENT CARRIES A NONZERO CATEGORY',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`C_{s,Z}=\mathrm{QCoh}(Z)\otimes_{\mathrm{QCoh}(\mathcal Y)}C_s\ \simeq\ \mathrm{IndCoh}_{\mathrm{Nilp}}(Z)\qquad(Z\subset\mathcal Y\ \text{连通分量})`,192,242,{size:16,alpha:fadeIn(cl,.6,.5)});
      txt2('把定理 1.4 的 A-线性等价与 QCoh(Z) 张量即可；Z 含半单 E-点，故 O_Z ≠ 0；QCoh(Z) ↪ IndCoh_Nilp(Z) 全忠实',192,288,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：推论 8.2
      cardFrame(160,330,780,216,cl,1.1,{label:'COROLLARY 8.2 · THE ARITHMETIC FORMULA'});
      mtex(String.raw`\mathcal Y^{\mathrm{arithm}}=\mathcal Y^{\mathrm{Frob}}=\mathcal Y\times^R_{\mathcal Y\times_E\mathcal Y}\mathcal Y`,190,402,{size:14,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\mathrm{Funct}_c\bigl(\mathrm{Bun}_{G_0}(\mathbb F_q),E\bigr)\ \simeq\ \Gamma^{\mathrm{IndCoh}}\bigl(\mathcal Y^{\mathrm{arithm}},\omega_{\mathcal Y^{\mathrm{arithm}}}\bigr)`,190,442,{size:13.5,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('两张到 Y ×_E Y 的映射：对角与 Frob 的图；E-点含几何局部系统的 Weil 结构',190,474,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('左端：紧支函数空间（集中在 0 次）；右端：导出不动点栈上的 ind-coherent 对偶与整体截面',190,506,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      txt2('由 primed 公式的谱迹计算与 Beraldo–Lin–Reeves 的自守迹比较得到',190,537,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：推论 8.5
      cardFrame(970,330,780,216,cl,1.9,{accent:true,label:'COROLLARY 8.5 · HECKE EIGENOBJECTS FOR EVERY PARAMETER'});
      mtex(String.raw`H_I(V,M_\sigma)\ \simeq\ M_\sigma\boxtimes\sigma^I(V)`,1000,394,{size:16,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      txt2('每个 σ : Spec E → Y 都有非零 M_σ ∈ Shv_Nilp(Bun_G)，带相干 Hecke 特征结构',1000,432,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('对 V ∈ Rep(Ĝ)^⊗I 自然；与单位、张量、leg 置换、leg 碰撞同伦相干',1000,466,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('特征值是实际参数（不必半单）；σ ∈ Z ⇒ M_σ ∈ C_{s,Z}；不含 Weil 结构、有界性或反常性',1000,500,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      txt2('分量指标与参数不同：同一分量 ⇔ 半单化同构；本推论用实际参数，包括其延拓数据',1000,532,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：如何造特征对象
      rect(160,554,1590,198,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('HOW THE EIGENOBJECT IS BUILT · LEMMA 8.3',192,588,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\Phi_\sigma:\ \mathrm{Vect}_\sigma\xrightarrow{\ \sigma^*\ }\mathrm{QCoh}(\mathcal Y)\xrightarrow{\ \jmath\ }\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathcal Y)\xrightarrow{\ (L^{\mathrm{restr}})^{-1}\ }C_s,\qquad M_\sigma=\Phi_\sigma(E)`,192,628,{size:13.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('引理 8.3：连续 A-线性函子给非零对象；全忠实性与等价保证 M_σ ≠ 0；e_Z 拉回为 E 而补幂等元拉回为 0 ⇒ M_σ ∈ C_{s,Z}',192,666,{size:15,alpha:fadeIn(cl,3.15,.5)});
      txt2('验证特征结构：Φ_σ 在 Q^I 上取恒等，模结构给 H_I(V, M_σ) ≃ (Φ_σ ⊗ id)(σ^I(V)) ≃ M_σ ⊠ σ^I(V)',192,702,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('◊ 对角、◊ 张量与 ◊ 碰撞的相容性来自 Φ_σ 的相干模结构；等价地，把 Φ_σ 沿 Ran→谱作用限制即得 [3, §15.1] 的对象',192,736,{size:15,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 有理系数与边界 */
    {t0:222,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.5
      rect(160,168,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 1.5 · RATIONAL SPECTRAL SUPPORT',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`E_0=\mathbb Q_\ell,\quad E=\overline{\mathbb Q}_\ell,\quad k=\mathbb F_q;\qquad \mathcal Y_0\ \text{由 }E_0\ \text{定义},\qquad C_0=\mathrm{Shv}_{\mathrm{Nilp},E_0}(\mathrm{Bun}_G)`,192,240,{size:14,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\forall\ \varnothing\neq U\subset\mathcal Y_0\ \text{开闭}:\qquad \mathrm{QCoh}(U)\otimes_{\mathrm{QCoh}(\mathcal Y_0)}C_0\ \neq\ 0`,192,278,{size:16,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      txt2('于是若开闭支撑并 Y₀′ ⊂ Y₀ 的补结构幂等元在 C₀ 上作用为零，则 Y₀′ = Y₀；结论不识别分量与有理点',192,314,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 两卡：系数比较 / 边界
      cardFrame(160,342,780,164,cl,1.1,{label:'COEFFICIENT COMPARISON · LEMMAS 9.1, 9.3, 9.4'});
      mtex(String.raw`\mathrm{Vect}_E\otimes_{E_0}\mathrm{Shv}_{E_0}(T)\simeq\mathrm{Shv}_E(T),\quad \mathrm{Vect}_E\otimes_{E_0}\mathrm{QLisse}_{E_0}(X)\simeq\mathrm{QLisse}_E(X)`,190,414,{size:12.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\mathrm{Vect}_E\otimes_{E_0}C_0\simeq C_E;\quad \text{谱作用比较（9.3）；幂等元检测（9.4）}`,190,446,{size:13.5,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('扩张系数的比较不改变几何底域 k；幂等元为零在扩张后仍为零，再压回 E₀',190,478,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      cardFrame(970,342,780,164,cl,1.9,{accent:true,label:'SCOPE AND CONDITIONS'});
      txt2('定理 1.5 只涉及给定的有理谱作用，不构造有理 primed 比较映射',1000,414,{size:14.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('算术提升以 E₀ 上带 Frobenius 的规范 primed 迹公式为条件（推论 9.5 条件去素化）',1000,448,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.15,.5)});
      txt2('不声称制度 B 的有理提升；不需要有限多分量，也不需要 e_C 紧',1000,480,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      // 三卡
      cardFrame(160,518,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('全支撑成立：Y′ = Y',190,592,{size:16.5,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('每个分量与每个参数都有非零对象',190,618,{size:15,alpha:fadeIn(cl,2.6,.5)});
      txt2('算术公式 · Hecke 特征结构',190,644,{size:15,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,518,510,146,cl,2.7,{label:'FAMILY · 014'});
      txt2('本结果家族共 8 篇',730,592,{size:16.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('Ramanujan（例外群，任意分歧）',730,618,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      txt2('Arthur 增广 / 滤过 · tame Hecke 层',730,644,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,518,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('lean/docs 暂无 014',1270,592,{size:16.5,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('原始研究数据',1270,618,{size:15,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
      txt2('未经同行评议 · 本片只做梳理',1270,644,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 014 · The Restricted Geometric Langlands Equivalence in Positive Characteristic · 2026-09-24',960,706,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
