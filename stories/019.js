/* ============================================================
   第 019 期 · 局部 p 进截面猜想与整体推论
   依据：
     preprints/The-p-adic-section-conjecture-October-6-2026/main.pdf
     preprints/Etale-covers-with-a-prescribed-exterior-sheet-September-24-2026/main.pdf
   Lean：lean/docs 暂无 019
   ============================================================ */
window.STORY = {
  id:'019',
  duration:252,
  hudTitle:'论文讲解 · 019',
  hudEn:'PAPER EXPLAINER · ARITHMETIC GEOMETRY',
  hudMarks:[[0,'s_a'],[12,'Theorem 1.1'],[42,'sections'],[72,'completion'],[102,'patching'],[132,'ℓ-roots'],[162,'m-roots'],[192,'type 2h'],[224,'Lean 暂无']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',                  en:'',                                               meta:'',                                  line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',            en:'THE LOCAL p-ADIC SECTION CONJECTURE',            meta:'Theorem 1.1 · X(k) ⥲ Sec',          line1:'有理点 ↔ π₁(X) 截面共轭类的双射'},
    {t:42,  tag:'第二幕', roman:'II',  title:'截面与提升',        en:'SECTIONS AND THE LIFTING PROBLEM',               meta:'§1.1 · Koenigsmann · Pop–Stix',     line1:'从平展截面提升为双有理截面：额外信息'},
    {t:72,  tag:'第三幕', roman:'III', title:'完备化命题',        en:'THE COMPLETION STATEMENT',                       meta:'Theorem 1.2 · Corollary 7.1',       line1:'Kˢᵉᵖ ⊂ H：秩一赋值的分解群在完备化下不损失'},
    {t:102, tag:'第四幕', roman:'IV',  title:'拼贴与领口根',      en:'PATCHING AND COLLAR ROOTS',                      meta:'Lemma 3.1 · Proposition 3.2',       line1:'分支圆盘换成平凡覆盖，粘出平展覆盖'},
    {t:132, tag:'第五幕', roman:'V',   title:'ℓ 次领口根',       en:'PRIME-TO-p ROOTS FROM STABLE REDUCTION',         meta:'Lemma 4.2 · Proposition 4.4',       line1:'稳定节点环带上的根，经 RNS 搬到任意圆盘'},
    {t:162, tag:'第六幕', roman:'VI',  title:'任意次根',          en:'ARBITRARY ROOTS ON A COLLAR',                    meta:'Lemma 5.1 · Proposition 5.2',       line1:'平行边骨架 + Jacobian 除法给任意 m 次根'},
    {t:192, tag:'第七幕', roman:'VII', title:'从完备化到点',      en:'FROM COMPLETION TO POINT SECTIONS',              meta:'Corollary 7.1 · Lemma 7.2',         line1:'二赋值矛盾；type 2h 由 Pop–Stix 识别'},
    {t:224, tag:'尾声',   roman:'VIII',title:'整体推论与形式化',  en:'GLOBAL CONSEQUENCES AND FORMALIZATION',          meta:'§8 · 无 Lean',                      line1:'有限下降判据；X₀(N)、X₁(N) 上的截面猜想'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`设 $k/\mathbb Q_p$ 有限，$X/k$ 是光滑 proper 几何连通曲线，亏格 $g\ge 2$。取几何基点，算术平展基本群有正合列 $1\to\Delta_X\to\Pi_X\to G_k\to 1$。每个有理点 $a\in X(k)$ 诱导连续截面 $s_a:G_k\to\Pi_X$。本期讲 019：局部 p 进截面猜想及其整体推论。`,
     en:String.raw`Let $k/\mathbb Q_p$ be finite and $X/k$ smooth proper geometrically connected of genus $g\ge 2$. With a geometric base point, the arithmetic étale fundamental group sits in $1\to\Delta_X\to\Pi_X\to G_k\to 1$. Each $a\in X(k)$ induces a continuous section $s_a:G_k\to\Pi_X$. This episode covers 019: the local p-adic section conjecture and its global consequences.`},
    {t:6.0,end:11.6,zh:String.raw`几何截面指其共轭类来自有理点。定理 1.1：对每个素数 $p$、每个有限扩张 $k/\mathbb Q_p$ 与每条 $g\ge 2$ 的这样的曲线，$X(k)\to\mathrm{Sec}(X/k)$ 是双射，商由整个几何平展基本群 $\Delta_X$ 共轭。`,
     en:String.raw`A section is geometric when its class comes from a rational point. Theorem 1.1: for every prime $p$, every finite $k/\mathbb Q_p$ and every such curve of genus at least two, $X(k)\to\mathrm{Sec}(X/k)$ is bijective, the quotient being by conjugation by the full geometric fundamental group $\Delta_X$.`},
    {t:15.8,end:22.4,zh:String.raw`记号：$\Pi_X=\pi_1(X)$，$\Delta_X=\pi_1(X_{\bar k})$，$G_k=\mathrm{Gal}(\bar k/k)$。截面的共轭类与基点路径的选取无关。猜想是一九八三年六月 Grothendieck 致 Faltings 信中部截面猜想的局部类比，但保留完整的算术与几何群。`,
     en:String.raw`Notation: $\Pi_X=\pi_1(X)$, $\Delta_X=\pi_1(X_{\bar k})$, $G_k=\mathrm{Gal}(\bar k/k)$. The conjugacy class of a section is independent of the chosen path. The conjecture is the local analogue of the section conjecture in Grothendieck's letter to Faltings of 27 June 1983, but keeps the full arithmetic and geometric groups.`},
    {t:22.6,end:30.0,zh:String.raw`为何是独立定理：整体截面猜想在数域上仍未解决；局部 p 进版本可独立证明，且带进 $p$ 进赋值与约化的几何。$g\ge2$ 即双曲，保证曲线与覆盖的刚性，使截面无法被折叠。`,
     en:String.raw`Why it stands alone: the global section conjecture over number fields is still open; the local p-adic version is provable on its own and brings in p-adic valuations and reduction geometry. Since $g\ge 2$ the curve is hyperbolic, giving the rigidity that prevents sections from collapsing.`},
    {t:30.4,end:41.4,zh:String.raw`证明主线：先证完备化命题（Theorem 1.2），比较秩一赋值的分解群，把局部化的截面提升为双有理截面；再用 Koenigsmann 把它放到有理点上，用两个 Hensel 赋值得出矛盾；秩二与 type $2h$ 情形分别归约。单射性用 Jacobian 上的 Kummer 理论。`,
     en:String.raw`The main line: prove the completion theorem (Theorem 1.2), compare decomposition groups at rank-one valuations and lift a localized section to a birational section; then Koenigsmann puts it at a rational point, and two henselian valuations give a contradiction; rank two and type $2h$ reduce separately. Injectivity uses Kummer theory on the Jacobian.`},
    {t:45.8,end:52.8,zh:String.raw`双有理类比：把 $\Pi_X$ 换成函数域 $K=k(X)$ 的绝对 Galois 群。Koenigsmann 证明 $K$ 的每个双有理截面都落在某个有理点的分解群中；Pop 给出从初等 abelian 商截面提升到初等 metabelian 商的判据。`,
     en:String.raw`The birational analogue replaces $\Pi_X$ by the absolute Galois group of $K=k(X)$. Koenigsmann proves every birational section over a finite extension of $\mathbb Q_p$ lies in the decomposition group of a rational point; Pop gives a criterion from sections of an elementary abelian quotient that lift to an elementary metabelian one.`},
    {t:53.2,end:60.4,zh:String.raw`从平展截面到双有理截面这一步并不自动：$\Pi_X$ 的截面不蕴含绝对 Galois 群的舍入。Pop–Stix 把平展截面局部化到延拓 $p$ 进赋值的赋值；Pajwani 用 étale homotopy 与 Berkovich 不动点推进赋值路线。`,
     en:String.raw`Passing from an étale section to a birational section is extra information: a section of $\Pi_X$ does not by itself split the absolute Galois sequence. Pop–Stix localize an étale section at a valuation extending the p-adic one; Pajwani develops the valuative approach through étale homotopy and Berkovich fixed points.`},
    {t:60.8,end:71.4,zh:String.raw`Bresciani 证明非几何平展截面必留下 $p$ 的痕迹：存在有限平展邻域使其指数被 $p$ 整除。Betts–Stix 证明不含 CM 子域的数域上 Selmer 截面的局部像有限。本期任务：在完备化中逐个排除这些可能。`,
     en:String.raw`Bresciani shows a nongeometric étale section leaves a trace of $p$: it admits a finite étale neighbourhood whose index is divisible by $p$. Betts–Stix show finiteness of the local images of Selmer sections over number fields with no CM subfield. This episode excludes these possibilities one by one inside a completion.`},
    {t:75.8,end:82.8,zh:String.raw`完备化命题（Theorem 1.2）：令 $\widetilde K$ 为所有连通有限平展覆盖的函数域在 $K^{\mathrm{sep}}$ 中的复合，$H=\widehat{\widetilde K}\subset E=\widehat{K^{\mathrm{sep}}}$。对每个延拓 $p$ 进范数（归一化 $|p|=p^{-1}$）的实值秩一范数及每个 prolongation，指定的 $K^{\mathrm{sep}}$ 含于 $H$。`,
     en:String.raw`Completion theorem (Theorem 1.2): let $\widetilde K$ be the compositum in $K^{\mathrm{sep}}$ of the function fields of all connected finite étale covers, and $H=\widehat{\widetilde K}\subset E=\widehat{K^{\mathrm{sep}}}$. For every real-valued rank-one norm extending the normalized p-adic norm ($|p|=p^{-1}$) and every prolongation, the specified copy of $K^{\mathrm{sep}}$ lies in $H$.`},
    {t:83.2,end:90.4,zh:String.raw`推论 7.1 是其直接用处：秩一赋值的分解群在 $K^{\mathrm{sep}}/K$ 中与在 $\widetilde K/K$ 中相同，$D_{w^{\mathrm{sep}}}\xrightarrow{\sim}D_{\tilde w}$。核中的自同构固定完备化中的稠密子域 $H$，故由 Theorem 1.2 固定 $K^{\mathrm{sep}}$。`,
     en:String.raw`Corollary 7.1 is the direct use: the decomposition group of a rank-one valuation is the same in $K^{\mathrm{sep}}/K$ and in $\widetilde K/K$, $D_{w^{\mathrm{sep}}}\xrightarrow{\sim}D_{\tilde w}$. An automorphism in the kernel fixes the dense subfield $H$ of the completion, hence fixes $K^{\mathrm{sep}}$ by Theorem 1.2.`},
    {t:91.2,end:101.4,zh:String.raw`证明完全在 Berkovich 几何中进行：$H$-值点 $\xi$ 投影到 $X_{\bar k}$ 的泛型点；$\Omega=\widehat{\bar k}$ 代数闭、值群 $\mathbb Q$。几何核心花在 Theorem 1.2：要把每个有限 Galois 扩张的函数域嵌入同一个完备化 $H$。后面两级的“领口根”就是这条几何内容。`,
     en:String.raw`The proof lives in Berkovich geometry: the $H$-valued point $\xi$ projects to the generic point of $X_{\bar k}$; $\Omega=\widehat{\bar k}$ is algebraically closed with value group $\mathbb Q$. The geometric heart is Theorem 1.2: embed function fields of every finite Galois extension into the same completion $H$. The two stages of collar roots are this geometric content.`},
    {t:105.8,end:112.8,zh:String.raw`核心操作（Prop 3.2）：分支覆盖在分支点附近形如 $t=z^{e}$。若另一覆盖在环带上有 $t_b$ 的 $m_b$ 次根（$m_b$ 为各分歧指数的倍数），则拉回在环带上裂成平凡覆盖，可把内圆盘部分换成平凡覆盖后粘成平展覆盖。`,
     en:String.raw`The key operation (Prop 3.2): a cover branches as $t=z^{e}$ near a branch point. If another cover supplies an $m_b$-th root of $t_b$ on the annulus (with $m_b$ a multiple of all ramification indices), the pullback splits over the annulus, and one can replace the part over the inner disk by a trivial cover and glue to an étale cover.`},
    {t:113.2,end:120.4,zh:String.raw`根必须存在于整个逆像上：只在单张上的根无法平凡化整个 $d$ 次覆盖。多项式 $Z^{e_c}-g^*t_b=\prod_{\zeta}(Z-\zeta a_c)$ 在 $\Omega$ 中完全分裂，$p\mid e_c$ 也不碍事；proper GAGA 代数化后取一个连通分支 $V_\Omega$。`,
     en:String.raw`The root must exist on the entire inverse image: a root on a single sheet does not trivialize the whole degree-$d$ cover. The polynomial $Z^{e_c}-g^*t_b=\prod_{\zeta}(Z-\zeta a_c)$ splits completely over $\Omega$, even when $p\mid e_c$; proper GAGA algebraizes the glued algebra and one takes a connected component $V_\Omega$.`},
    {t:121.2,end:131.4,zh:String.raw`方法与记账：拼贴来自 Harbater、Liu、Poineau；解析映射不必下降到 $\bar k$，只需在固定 $H$-值点 $\xi$ 取值。Lemma 3.3 保证若 $\bar k(V)$ 嵌入 $H$ 则 $\bar k(C)$ 也嵌入；Lemma 3.4 说明“水平指数整除 $\ell$”在复合、拉回、上覆下保持。这一操作使用两次。`,
     en:String.raw`Method and bookkeeping: patching comes from Harbater, Liu and Poineau; the analytic map need not descend to $\bar k$, only be evaluated at the fixed $H$-valued point $\xi$. Lemma 3.3 says an embedding $\bar k(V)\hookrightarrow H$ gives $\bar k(C)\hookrightarrow H$; Lemma 3.4 says horizontal indices dividing $\ell$ survive composita, pullbacks and étale upper covers. The operation is used twice.`},
    {t:135.8,end:142.8,zh:String.raw`第一级处理水平分歧指数整除 $\ell$ 的扩张（$\ell\ne p$ 为奇素数）。Lemma 4.1：环带单位 $u=cS^d(1+h)$，$|h|<1$；常值因子与 $1+h$ 都有 $\ell$ 次根。故只需在稳定节点环带上造出环带坐标 $S$ 的 $\ell$ 次根。`,
     en:String.raw`The first stage treats extensions whose horizontal ramification indices divide $\ell$, an odd prime different from $p$. Lemma 4.1: an annular unit is $u=cS^d(1+h)$ with $|h|<1$; the constant factor and $1+h$ both have $\ell$-th roots. So it suffices to produce an $\ell$-th root of the annular coordinate $S$ on stable node annuli.`},
    {t:143.2,end:150.4,zh:String.raw`Lemma 4.2：把度量复形（骨架加每个顶点的剩余曲线）作 tame 覆盖，让所选边上的扩张因子都被 $\ell$ 乘大，再用 Amini–Baker–Brugallé–Rabinoff 的提升定理得到曲线的有限平展覆盖。非分离边在圈上用 $\mathrm{Pic}^0(D)$ 的 $\ell$ 次类造循环覆盖；分离边先两侧无分歧再配对桥边。`,
     en:String.raw`Lemma 4.2: take a tame cover of metrized complexes (skeleton plus residue curves) making expansion factors above the chosen edge divisible by $\ell$, then lift to a finite étale curve cover by Amini–Baker–Brugallé–Rabinoff. A nonseparating edge uses an $\ell$-torsion class of $\mathrm{Pic}^0(D)$ for a cyclic cover; a separating edge first covers both sides unramifiedly and pairs bridge edges.`},
    {t:151.2,end:161.4,zh:String.raw`任意小圆盘不是稳定节点环带：Lemma 4.3 用 Mochizuki–Tsujimura 的非奇点消解定理（RNS）造一个有限平展 $Y_0\to C$，其稳定模型映到指定模型；在截面处反复 blowup 造出同心节点环带，取无理 level 截出领口。Prop 4.4：$L_\ell\subset H$，第一级完成。`,
     en:String.raw`A small disk is not a stable node annulus: Lemma 4.3 uses the Mochizuki–Tsujimura resolution of nonsingularities to build a finite étale $Y_0\to C$ whose stable model maps to a prescribed model; blowups at the section create concentric node annuli, and an irrational level cuts a collar. Prop 4.4: $L_\ell\subset H$, the first stage is done.`},
    {t:165.8,end:172.8,zh:String.raw`第二级把次数 $\ell$ 换成任意 $m$。辅助覆盖（Prop 5.2）：$Z$ 是 $y^\ell=T(T-1)/(T-\alpha)$ 的正规化，$\alpha\in k^\times$，$v(\alpha)=a>2D$，$D>v_p(m)+1/(p-1)$。它在 $0,\alpha,1,\infty$ 全分歧，$g(Z)=\ell-1$，水平指数全整除 $\ell$。`,
     en:String.raw`The second stage replaces the order $\ell$ by arbitrary $m$. Auxiliary cover (Prop 5.2): $Z$ is the normalization of $y^\ell=T(T-1)/(T-\alpha)$, with $\alpha\in k^\times$, $v(\alpha)=a>2D$ and $D>v_p(m)+1/(p-1)$. It is totally ramified at $0,\alpha,1,\infty$, has $g(Z)=\ell-1$, and all horizontal indices divide $\ell$.`},
    {t:173.2,end:180.4,zh:String.raw`它的分裂半稳定模型有两个有理分支，由 $\ell$ 个厚度 $a$ 的节点相连；骨架是两顶点 $\ell$ 条平行边，Jacobian 全退化。圈 $c_j=e_j-e_{j'}$ 给出环面特征 $\chi_j$；沿环带提升得 $u_j=\chi_j\circ b_{ij}=c'_jT(1+h_j)$，且在中段 $|h_j|<p^{-D}$。`,
     en:String.raw`Its split semistable model has two rational components joined by $\ell$ nodes of thickness $a$; the skeleton has two vertices and $\ell$ parallel edges, and the Jacobian is totally degenerate. The cycle $c_j=e_j-e_{j'}$ gives a torus character $\chi_j$; lifting along the annulus gives $u_j=\chi_j\circ b_{ij}=c'_jT(1+h_j)$ with $|h_j|<p^{-D}$ on the middle collar.`},
    {t:181.2,end:191.4,zh:String.raw`Lemma 5.1：在 $B=A\times_{J,[m]}J$ 上，任何特征的拉回都有解析 $m$ 次根（按 $\Lambda/\Lambda^m$ 分 clopen 并调整周期）。对 $Z'=Z\times_{J,[m]}J\to Z$ 取根，除以 $b_j=\exp(m^{-1}\log(1+h_j))$ 与常值，得 $T$ 的 $m$ 次根；再拼贴即得 Theorem 1.2。`,
     en:String.raw`Lemma 5.1: on $B=A\times_{J,[m]}J$ every pulled-back character has an analytic $m$-th root (decompose by $\Lambda/\Lambda^m$ and adjust lifts). Taking roots on $Z'=Z\times_{J,[m]}J\to Z$ and dividing by $b_j=\exp(m^{-1}\log(1+h_j))$ and the constant gives an $m$-th root of $T$; one more patch gives Theorem 1.2.`},
    {t:195.4,end:201.6,zh:String.raw`从完备化回到截面。Pop–Stix 把截面 $s$ 局部化到某赋值 $w$：$s(G_k)\subseteq D_{\tilde w}(\widetilde K/K)$。由 Theorem 1.2 的 Cor 7.1 提升为 $\tilde s:G_k\to G_K$。若非平凡于 $k$，归一化后是秩一，被 Lemma 7.2 排除。`,
     en:String.raw`From completion back to sections. Pop–Stix localize $s$ at a valuation $w$: $s(G_k)\subseteq D_{\tilde w}(\widetilde K/K)$. Corollary 7.1 of Theorem 1.2 lifts it to $\tilde s:G_k\to G_K$. If $w$ is nontrivial on $k$, after normalizing it is rank one and excluded by Lemma 7.2.`},
    {t:201.8,end:208.0,zh:String.raw`Lemma 7.2 的证明：若 $\tilde s$ 存在，$\Sigma=\tilde s(G_k)$ 紧，$M=(K^{\mathrm{sep}})^\Sigma$ 带两个 Hensel 秩一赋值 $v_1,v_2$，$v_1(p)=1$，$v_2|_{k^\times}=0$。取 $z=p^N/t$ 与 $q_r=d+(1-d)z^r/(1+z^r)$：$v_1$ 下趋于 $d$，$v_2$ 下趋于 $1$，Hensel 使 $d$ 成为平方，矛盾。`,
     en:String.raw`Proof of Lemma 7.2: if $\tilde s$ exists, $\Sigma=\tilde s(G_k)$ is compact and $M=(K^{\mathrm{sep}})^\Sigma$ carries two henselian rank-one valuations $v_1,v_2$ with $v_1(p)=1$ and $v_2|_{k^\times}=0$. With $z=p^N/t$ and $q_r=d+(1-d)z^r/(1+z^r)$, we get convergence to $d$ at $v_1$ and to $1$ at $v_2$; Hensel then makes $d$ a square, a contradiction.`},
    {t:208.2,end:214.2,zh:String.raw`满射：把秩二赋值粗化为 $u$；$u$ 平凡于 $k$ 时由 properness 得中心闭点 $a$，$u$ 等价于 $\mathrm{ord}_a$，第二层是 $p$ 进赋值延拓，即 Pop–Stix 的 type $2h$；$s$ 满射到 $G_k$ 迫使 $k(a)=k$，Pop–Stix §6.1 识别 $s=s_a$。`,
     en:String.raw`Surjectivity: coarsen a rank-two valuation to $u$; when $u$ is trivial on $k$, properness gives a center $a$, $u$ is equivalent to $\mathrm{ord}_a$, and the second layer is a p-adic extension, the type $2h$ of Pop–Stix; surjectivity onto $G_k$ forces $k(a)=k$, and Pop–Stix §6.1 identifies $s=s_a$.`},
    {t:214.4,end:221.4,zh:String.raw`单射：若 $a,b$ 的截面共轭，用基点 $a$ 的 Abel–Jacobi 映射 $i_a$，则 $i_a(b)\in\bigcap_n nJ(k)$。$J(k)$ 是紧 $p$ 进群，含有限指数开子群 $U\cong\mathbb Z_p^{g[k:\mathbb Q_p]}$，而 $\bigcap_r p^r U=0$，故 $i_a(b)=0$；若 $a\ne b$ 则一次线性等价给 $X\to\mathbb P^1$，与 $g\ge2$ 矛盾。`,
     en:String.raw`Injectivity: if the sections of $a,b$ are conjugate, then with the Abel–Jacobi map $i_a$ based at $a$ one gets $i_a(b)\in\bigcap_n nJ(k)$. The compact p-adic group $J(k)$ has an open subgroup $U\cong\mathbb Z_p^{g[k:\mathbb Q_p]}$, and $\bigcap_r p^r U=0$, so $i_a(b)=0$; if $a\ne b$, linear equivalence of degree-one divisors gives $X\to\mathbb P^1$, contradicting $g\ge 2$.`},
    {t:225.8,end:232.8,zh:String.raw`整体推论：设 $C/K$ 为数域上 $g\ge2$ 的光滑 proper 几何连通曲线。修改的 adelic 点 $C(\mathbb A_K)^\bullet$ 在实数位只取分支、复数位省略。有限覆盖下降轨迹 $C(\mathbb A_K)^\bullet_{f\text{-}cov}$：命题 8.1 证明截面的局部化恰是这个轨迹（Harari–Stix）。`,
     en:String.raw`Global consequences: let $C/K$ be a smooth proper geometrically connected curve of genus at least two over a number field. Modified adelic points $C(\mathbb A_K)^\bullet$ keep real components and omit complex places. Finite-cover descent locus $C(\mathbb A_K)^\bullet_{f\text{-}cov}$: Proposition 8.1 shows the localizations of sections are exactly this locus (Harari–Stix).`},
    {t:233.6,end:240.4,zh:String.raw`定理 8.2：若 $C(\mathbb A_K)^\bullet_{f\text{-}cov}=C(K)$，则 $\kappa_C$ 双射——局部化落在某 $a$ 的对角点，Stix 的有限支撑定理把截面变成点截面；再任一有限位应用 Theorem 1.1 得单射。推论：abelian 目标、Selmer 余秩为零的椭圆目标，以及 $\mathbb Q$ 上亏格 $\ge2$ 的 $X_0(N),X_1(N)$。`,
     en:String.raw`Theorem 8.2: if $C(\mathbb A_K)^\bullet_{f\text{-}cov}=C(K)$, then $\kappa_C$ is bijective — the localization falls at the diagonal point of some $a$, Stix's finite-support theorem turns the section into a point section, and Theorem 1.1 at one finite place gives injectivity. Corollaries: abelian targets, elliptic targets of Selmer corank zero, and $X_0(N),X_1(N)$ of genus at least two over $\mathbb Q$.`},
    {t:241.2,end:247.0,zh:String.raw`不假设下降等式时仍有约束：$\rho^{-1}\mathrm{loc}\,\mathrm{Sec}(C/K)\subseteq D_{\mathrm{lin}}(C)\cap C(\mathbb A_K)^{\mathrm{Br}}$（命题 8.1 的有限 torsor 条件经 Harari–Stix 转成线性下降与 Brauer–Manin）；若 $K$ 不含 CM 子域，Betts–Stix 使每个有限位的局部像有限。`,
     en:String.raw`Without the descent equality there are still constraints: $\rho^{-1}\mathrm{loc}\,\mathrm{Sec}(C/K)\subseteq D_{\mathrm{lin}}(C)\cap C(\mathbb A_K)^{\mathrm{Br}}$ (the finite-torsor condition of Prop 8.1 becomes linear descent and Brauer–Manin membership via Harari–Stix); if $K$ contains no CM subfield, Betts–Stix make the local image finite at every finite place.`},
    {t:247.6,end:251.4,zh:String.raw`019 家族：主论文 The p-adic section conjecture（2026-10-06）与辅助论文 Étale covers with a prescribed exterior sheet（2026-09-24）。两篇均为原始研究数据，未经同行评议；Lean 暂无 019：lean/docs 中没有对应条目。`,
     en:String.raw`The 019 family: the main paper The p-adic section conjecture (2026-10-06) and the companion Étale covers with a prescribed exterior sheet (2026-09-24). Both are raw research data, not peer-reviewed; Lean has no 019 yet: lean/docs contains no matching entry.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 210px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('s_a',960,560);ctx.restore();
      txt('论文讲解 · 019',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('局部 p 进截面猜想',960,452,64,lt,.15,{ls:.03});
      txt2('THE LOCAL p-ADIC SECTION CONJECTURE AND GLOBAL CONSEQUENCES',960,524,{size:16,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(480,572,960,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('019 · 算术几何 / 基本群 · 2026-09 / 10',960,611,{size:22,align:'center',alpha:mp});
      txt2('有理点 ↔ 算术平展基本群截面 s : G_k → π₁(X) 的共轭类',960,714,{size:25,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE MAIN THEOREM · THEOREM 1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`X(k)\ \xrightarrow{\ \sim\ }\ \bigl\{\,s:G_k\to\Pi_X\ \text{连续同态}:\ \pi\circ s=\mathrm{id}_{G_k}\,\bigr\}\big/\Delta_X`,192,238,{size:16.5,alpha:fadeIn(cl,.6,.5)});
      txt2('k / ℚ_p 有限扩张 · X / k 光滑 proper 几何连通 · 亏格 g ≥ 2 · 商由整个几何平展基本群 Δ_X 共轭',192,278,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('Π_X = π₁(X)，π : Π_X → G_k = Gal(k̄/k)；每个 a ∈ X(k) 诱导 s_a : G_k → Π_X',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：设定
      cardFrame(160,338,780,214,cl,1.1,{label:'THE SETTING · THE ARITHMETIC FUNDAMENTAL GROUP'});
      mtex(String.raw`1\ \longrightarrow\ \Delta_X\ \longrightarrow\ \Pi_X\ \xrightarrow{\ \pi\ }\ G_k\ \longrightarrow\ 1`,190,412,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('Δ_X = π₁(X_k̄)；截面的共轭类与基点路径无关',190,446,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('a ∈ X(k) 诱导 s_a；称为几何截面，若其共轭类来自有理点',190,480,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('定理：全部截面都几何，且不同有理点给出不同共轭类',190,512,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.65,.5)});
      // 右：Grothendieck
      cardFrame(970,338,780,214,cl,1.9,{accent:true,label:'GROTHENDIECK 1983 · A LOCAL ANALOGUE'});
      txt2('1983-06-27 致 Faltings 的信：素域上有限生成域上的截面猜想',1000,412,{size:14.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('局部版本保留完整算术与几何群，同时带进 p 进赋值与约化几何',1000,444,{size:14.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('字面问题：有理点能否从 π₁(X) 的舍入中被完整恢复？',1000,476,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('答案：能 —— X(k) 与截面共轭类之间是双射',1000,508,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何独立
      rect(160,568,1590,184,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THE LOCAL STATEMENT IS ITS OWN THEOREM',192,602,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('整体截面猜想在数域上仍未解决；局部 p 进版本可独立证明，并给出整体推论',192,638,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('g ≥ 2 即双曲：曲线与覆盖刚性，截面无法被折叠；证明在 Berkovich 几何中进行',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('主线：完备化命题 → 分解群比较 → 提升为双有理截面 → 二赋值矛盾 / type 2h',192,706,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('整体推论：有限覆盖下降轨迹 = 有理点时，数域上的 Grothendieck 截面猜想成立',192,738,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · 截面与提升 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：lifting problem
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('EARLIER RESULTS AND THE LIFTING PROBLEM · §1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\Pi_X=\operatorname{Gal}(\widetilde K/K)\ \hookrightarrow\ \operatorname{Gal}(K^{\mathrm{sep}}/K)\ \twoheadrightarrow\ G_k=\operatorname{Gal}(\bar k/k)`,192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('平展截面 s 的提升 = 绝对 Galois 群序列的舍入；它不自动存在，是额外信息',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('K = k(X)；Koenigsmann：ℚ_p 有限扩张上的双有理截面落在某个有理点的分解群中',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：已知工具
      cardFrame(160,338,780,214,cl,1.1,{label:'TOOLS FROM EARLIER WORK'});
      txt2('Koenigsmann：双有理截面 → 落在有理点 a 的分解群（Prop 2.4(2)）',190,412,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('Pop：初等 abelian 商截面可提升到初等 metabelian 商给判据',190,444,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('Pop–Stix：把平展截面局部化到延拓 p 进赋值的赋值（Thm 26）',190,476,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('Pajwani：étale homotopy 与 Berkovich 不动点；Bresciani：toric 截面',190,508,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：障碍
      cardFrame(970,338,780,214,cl,1.9,{accent:true,label:'THE OBSTRUCTION · BRESCIANI AND BETTS–STIX'});
      txt2('Bresciani Thm 1.5：非几何平展截面 ⇒ 有限平展邻域，指数被 p 整除',1000,412,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('邻域 = 截面可提升到的有限平展覆盖；指数 = 闭点次数的 gcd',1000,444,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('Betts–Stix：无 CM 子域时 Selmer 截面的局部像有限',1000,476,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('⇒ 非几何截面若存在，必留 p 的痕迹；本 019 从根与拼贴排除',1000,508,{size:14,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      // 底：计划
      rect(160,568,1590,184,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE PLAN OF ATTACK',192,602,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('① Theorem 1.2：完备化中 Kˢᵉᵖ ⊂ H —— 对每个延拓 p 进范数的秩一赋值',192,638,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('② Cor 7.1：秩一赋值的分解群在完备化下同构；Lemma 7.2：秩一赋值得不到截面',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('③ 秩二赋值经 coarse rank-one 归约；剩余 type 2h 由 Pop–Stix §6.1 识别',192,706,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('④ 单射性：Jacobian 上的 Kummer 理论 ⇒ 截面共轭类唯一确定有理点',192,738,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第三幕 · 完备化命题 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：Theorem 1.2
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE COMPLETION STATEMENT · THEOREM 1.2',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`K=k(X)\ \subset\ K_0=\bar k(X)\ \subset\ \widetilde K\ \subset\ K^{\mathrm{sep}},\qquad H=\widehat{\widetilde K}\ \subset\ E=\widehat{K^{\mathrm{sep}}}`,192,240,{size:14.5,alpha:fadeIn(cl,.6,.5)});
      txt2('K̃ = 所有连通有限平展覆盖的函数域在 Kˢᵉᵖ 中的复合；实值秩一范数 = 取值 ℝ≥0 的非阿绝对值（支持为零）',192,274,{size:14.5,alpha:fadeIn(cl,.8,.5)});
      txt2('对每个延拓归一化 p 进范数（|p| = p⁻¹）的秩一范数与每个 prolongation：指定的 Kˢᵉᵖ ⊂ H',192,306,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,.95,.5)});
      // 左：域与范数
      cardFrame(160,348,780,210,cl,1.1,{label:'FIELDS INSIDE ONE COMPLETION'});
      txt2('K = k(X)；K₀ = k̄(X)；K̃ = 全部有限平展覆盖函数域之复合',190,422,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('E = Kˢᵉᵖ 的完备化；H = K̃ 在 E 中的闭包；H ↪ E 等距',190,454,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('Ω = k̄ 的完备化：代数闭、值群 ℚ（v = −log_p|·|），Ω ⊂ H',190,486,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('Berkovich 几何：K₀ ↪ H 给 X_k̄(H) 的泛型投影点 ξ',190,518,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：Cor 7.1
      cardFrame(970,348,780,210,cl,1.9,{accent:true,label:'COROLLARY 7.1 · DECOMPOSITION GROUPS'});
      mtex(String.raw`D_{w^{\mathrm{sep}}}(K^{\mathrm{sep}}/K)\ \xrightarrow{\ \sim\ }\ D_{\tilde w}(\widetilde K/K)`,1000,418,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('w 为 K 上延拓 p 进赋值的实值秩一赋值（w(p) = 1）',1000,454,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('限制满射：传递性 + 紧性；核中的自同构固定稠密子域 H',1000,486,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('Theorem 1.2 给 Kˢᵉᵖ ⊂ H ⇒ 核平凡；紧 Hausdorff ⇒ 逆连续',1000,518,{size:14,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      // 底：作用
      rect(160,570,1590,182,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHAT THE COMPLETION THEOREM BUYS',192,604,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('任意局部化到秩一赋值的截面，都能提升为双有理截面 —— Koenigsmann 的输入',192,640,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('比较两个分解群：绝对 Galois 群中的分解群 = 平展基本群中的分解群',192,674,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('没有 Theorem 1.2，秩一赋值上的截面无法提升；这是全篇的核心几何命题',192,708,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('几何核心留给 §3–§6：两次领口根（ℓ 次与任意 m 次）+ 拼贴 + 下降',192,740,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 拼贴与领口根 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：Prop 3.2
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('REPLACING BRANCH DISKS BY TRIVIAL COVERS · PROPOSITION 3.2',192,200,{size:16,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`f:C\to X_{\bar k}\ (\deg d),\quad g:Y\to X_\Omega,\quad t_b\ \text{在}\ g^{-1}(A_b)\ \text{上有}\ m_b\ \text{次根}`,192,240,{size:14,alpha:fadeIn(cl,.6,.5)});
      txt2('A_b = {r_b < |t_b| < R_b} ⊂ B_b；m_b 为 b 处全部分歧指数的正倍数；U = Xᵃⁿ \\ ∪_b {|t_b| ≤ r_b}',192,274,{size:14.5,alpha:fadeIn(cl,.8,.5)});
      txt2('结论：存在光滑 proper 连通 V_Ω 与有限平展 V_Ω → Y，以及 U 上的解析映射 V_Ω|_U → C_Ωᵃⁿ',192,306,{size:14.5,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：拼贴
      cardFrame(160,338,780,214,cl,1.1,{label:'LEMMA 3.1 + PROPOSITION 3.2 · PATCHING'});
      mtex(String.raw`t_b=z_c^{\,e_c}\ (e_c\ \text{分歧指数}),\qquad f^{-1}(b)\ \text{的圆盘可取互不相交并避开}\ \xi`,190,408,{size:12.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('U 上拉回 C 有限平展；每个 Y_b 取平凡 d 次覆盖；重叠处由根 q_b 平凡化',190,442,{size:13.5,alpha:fadeIn(cl,1.35,.5)});
      mtex(String.raw`Z^{e_c}-g^*t_b=\prod_{\zeta\in\mu_{e_c}}(Z-\zeta a_c)\ \text{完全分裂}\ (p\mid e_c\ \text{亦然})`,190,480,{size:12.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('proper GAGA 代数化；取连通分支得有限平展 V_Ω → Y',190,512,{size:13.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：嵌入与记账
      cardFrame(970,338,780,214,cl,1.9,{accent:true,label:'LEMMAS 3.3–3.4 · EMBEDDING AND BOOKKEEPING'});
      txt2('Lemma 3.3：k̄(V) ↪ H（over K₀）⇒ k̄(C) ↪ H —— 固定 H-值点 ξ',1000,412,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('解析映射给 completed residue field 的兼容映射 ⇒ C_Ω 的 H-值点',1000,442,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('Lemma 3.4：水平指数 | n 在子扩张、复合、Galois 闭包下保持',1000,472,{size:13.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('也在正规化拉回与 étale 上覆下保持 ⇒ 指数 | ℓ 的覆盖嵌入 L_ℓ',1000,502,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：根须在整个逆像
      rect(160,568,1590,184,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THE ROOT MUST LIVE ON THE WHOLE INVERSE IMAGE',192,602,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('单张上的根不够：平凡化需要整个 g⁻¹(A_b) 上的 q_b，才能拆开全部 e_c 个分支',192,638,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('方法来源：Harbater / Liu / Poineau 的 formal–rigid–Berkovich 拼贴传统',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('解析映射不必下降到 k̄：只需在固定 H-值点 ξ 处取值，保留指定嵌入',192,706,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('同一命题使用两次：第一级 ℓ 次领口根，第二级任意 m 次领口根',192,738,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · ℓ 次领口根 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：Lemma 4.2
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PRIME-TO-p ROOTS FROM STABLE REDUCTION · LEMMA 4.2',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`C/\Omega\ \text{稳定骨架}\ \Gamma,\ A\ \text{节点环带},\ S\ \text{环带坐标}\ \Longrightarrow\ \exists\,\text{有限平展}\ C'\to C:\ S\ \text{在}\ \pi^{-1}(A)\ \text{上有}\ \ell\ \text{次根}`,192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('ℓ ≠ p 为固定奇素数；单个连通覆盖可同时处理任意有限多个节点环带',192,274,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('关键：让所选边上的扩张因子被 ℓ 整除 ⇒ 拉回坐标的 Laurent 指数也被 ℓ 整除',192,306,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：§4.1
      cardFrame(160,338,780,214,cl,1.1,{label:'§4.1 · UNITS AND ROOTS ON NODE ANNULI'});
      txt2('Lemma 4.1：u = c Sᵈ (1+h)，c ∈ Ω×，h ∈ O(A)，|h| < 1；1+h 有 ℓ 次根',190,412,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('Lemma 4.2：度量复形 tame 覆盖（ABBR Thm 7.7）+ Riemann–Hurwitz',190,444,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('非分离边：Pic⁰(D) 的 ℓ 次类给循环覆盖 degree ℓ，仅两标记点全分歧',190,476,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('分离边：两侧先无分歧 ℓ-覆盖，ℓ 个桥边配对后全非分离；纤维积合并',190,508,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：§4.2
      cardFrame(970,338,780,214,cl,1.9,{accent:true,label:'§4.2 · FROM DISKS TO THE STABLE SKELETON'});
      txt2('Lemma 4.3：RNS（Mochizuki–Tsujimura Thm A）给有限平展 Y₀ → C，使稳定模型映到 C',1000,412,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('blowup 造节点环带 |π|ʲ⁺¹ < |u_i| < |π|ʲ；取无理 level 截出领口 A′_i',1000,444,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('在领口逆像上对坐标用 Lemma 4.2 取根，再 Lemma 4.1 迁移到 t_i',1000,476,{size:13.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('Prop 4.4（第一级）：L_ℓ ⊂ H —— 所有水平指数 | ℓ 的 Galois 扩张都在 H 中',1000,508,{size:13.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.45,.5)});
      // 底：第一级成就
      rect(160,568,1590,184,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHAT THE FIRST STAGE ACHIEVES',192,602,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('目标仍是全部有限 Galois 扩张；这里先做指数整除 ℓ 的扩张（含无分歧）',192,638,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('ℓ ≠ p 使二项级数给出 1+h 的 ℓ 次根（紧子环带上收敛）；c 的 ℓ 次根在 Ω 中',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('特征 p 的 wild ramification 在 reduction model 上，与水平指数无关',192,706,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('第一级的价值：之后第二级要把这些覆盖当“辅助覆盖”来拼贴',192,738,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 任意次根 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：Prop 5.2
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('ARBITRARY ROOTS ON A COLLAR · PROPOSITION 5.2',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`Z:\ y^{\ell}=\frac{T(T-1)}{T-\alpha},\qquad \alpha\in k^{\times},\ a=v(\alpha)>2D,\ D>v_p(m)+\frac{1}{p-1}`,192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('Q / k 光滑 proper 连通，Q → P¹_k 的分歧指数整除 ℓ；T 的拉回在 D < v(T) < a − D 的整个逆像上有 m 次根',192,276,{size:14.5,alpha:fadeIn(cl,.8,.5)});
      txt2('Z 为 y^ℓ = T(T−1)/(T−α) 的正规化：在 0, α, 1, ∞ 全分歧，g(Z) = ℓ − 1',192,308,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：骨架与字符
      cardFrame(160,348,780,210,cl,1.1,{label:'THE AUXILIARY COVER AND ITS SKELETON'});
      txt2('分裂半稳定模型：两个有理分支，ℓ 个厚度 a 的节点相连',190,422,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('骨架 Γ：两顶点，ℓ 条平行边 e₁, …, e_ℓ；Jacobian 全退化 q : Tᵃⁿ → Jᵃⁿ',190,454,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('圈 c_j = e_j − e_j′ 给特征 χ_j；沿环带提升 u_j = χ_j∘b_ij',190,486,{size:14,alpha:fadeIn(cl,1.5,.5)});
      mtex(String.raw`u_j=c'_j\,T\,(1+h_j),\qquad |h_j|<p^{-D}\ \text{于}\ D<s<a-D`,190,520,{size:12.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：Lemma 5.1
      cardFrame(970,348,780,210,cl,1.9,{accent:true,label:'LEMMA 5.1 · DIVISION ON THE JACOBIAN'});
      txt2('B = A × J（沿乘法 [m] 拉回）：每个特征 χ，χ∘a 的拉回在 B 上有解析 m 次根',1000,418,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('证明：tᵐ/a ∈ Λ 局部常值 → 按 Λ/Λᵐ 分 clopen；调整周期 λ 后粘合',1000,448,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('Z′ = Z × J（沿 [m] 拉回）→ Z 有限平展：Lemma 5.1 给 u_j 的 m 次根',1000,478,{size:13.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('b_j = exp(m⁻¹ log(1+h_j))；除以 c′_j 与 b_j 得 T 的 m 次根，取连通分支 Q',1000,508,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：第二级完成 Theorem 1.2
      rect(160,572,1590,180,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE SECOND STAGE COMPLETES THEOREM 1.2',192,606,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('任意有限 Galois F/K₀：分支点各取 m_b = 分歧指数 lcm，应用 Prop 5.2 得 W_b → X',192,642,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('取复合的连通分支 W → X（水平指数仍 | ℓ）；Prop 3.2 于 Y = W_Ω 给 V_Ω → W_Ω',192,676,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('Lemma 3.3 给 F ↪ H；F/K₀ 正规 ⇒ 像恰为指定的 F ⊂ H；并集得 Kˢᵉᵖ ⊂ H',192,710,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,3.3,.5)});
      txt2('拼贴所需的一切辅助覆盖仍只有水平指数 1 或 ℓ —— 第一级恰好容纳它们',192,740,{size:15,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 从完备化到点 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：Theorem 1.1 的证明
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('FROM COMPLETION TO POINT SECTIONS · §7',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`s:G_k\to\Pi_X\ \xrightarrow{\ \text{Pop–Stix}\ }\ s(G_k)\subset D_{\tilde w}(\widetilde K/K)\ \xrightarrow{\ \text{Cor 7.1}\ }\ \tilde s:G_k\to G_K`,192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('Koenigsmann 把像放进有理点 a 的分解群；同一截面于是落在两个不等价 Hensel 秩一赋值上',192,274,{size:14.5,alpha:fadeIn(cl,.8,.5)});
      txt2('秩一被 Lemma 7.2 排除；秩二取 coarse；type 2h ⇒ 闭点有理，Pop–Stix §6.1 识别 s = s_a',192,306,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：Lemma 7.2
      cardFrame(160,338,780,214,cl,1.1,{label:'COROLLARY 7.1 + LEMMA 7.2 · RANK ONE DIES'});
      txt2('Lemma 7.2：D_w̃(K̃/K) → G_k 没有连续同态截面',190,412,{size:14,weight:700,alpha:fadeIn(cl,1.2,.5)});
      txt2('若存在：提升到 s̃ : G_k → G_K；Σ = s̃(G_k) 紧，M = Kˢᵉᵖ 的 Σ-固定域',190,442,{size:13.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('v₁(p) = 1, v₂|k× = 0：两个 Hensel 秩一赋值，不等价（F. K. Schmidt）',190,472,{size:13.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('z = pᴺ/t，q_r = d + (1−d) zʳ/(1+zʳ) 在 v₁ 下 → d、v₂ 下 → 1',190,502,{size:13.5,alpha:fadeIn(cl,1.65,.5)});
      // 右：满射与单射
      cardFrame(970,338,780,214,cl,1.9,{accent:true,label:'SURJECTIVITY AND INJECTIVITY'});
      txt2('满射：ratrank(Γ_w/Γ_k) ≤ 1 ⇒ rank ≤ 2；rank 1 被 Lemma 7.2 排除',1000,406,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('rank 2：coarse u 平凡于 k ⇒ properness 给闭点 a，剩余 p 进延拓 ⇒ type 2h',1000,432,{size:13.5,alpha:fadeIn(cl,2.13,.5)});
      txt2('s 满射到 G_k ⇒ k(a) = k；水平惯性平凡 ⇒ 分解群 = 点截面 s_a',1000,458,{size:13.5,alpha:fadeIn(cl,2.26,.5)});
      txt2('单射：i_a(b) ∈ ⋂ₙ nJ(k)；J(k) 紧 p 进，∩ pʳU = 0 ⇒ i_a(b) = 0 ⇒ a = b',1000,484,{size:13.5,alpha:fadeIn(cl,2.39,.5)});
      txt2('否则一次线性等价给 deg 1 映射 X → P¹，与 g ≥ 2 矛盾',1000,510,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.52,.5)});
      // 底：type 2h 备注
      rect(160,568,1590,184,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('ONE SUBTLETY · TYPE 2h',192,602,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('type 2h 赋值可位于非有理闭点之上；这里的有理性来自 s 满射到 G_k',192,638,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('不使用“非 type 2h ⇔ 来自有理点”的无条件等价',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('Hensel 步骤含 p = 2：v(q_r/d − 1) > 2v₁(2)、v(q_r − 1) > 2v₂(2)',192,706,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('至此 Theorem 1.1 满射与单射都完成：X(k) → Sec(X/k) 是双射',192,738,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 整体推论与形式化 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：§8
      rect(160,168,1590,164,{fill:'rgba(246,239,215,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('GLOBAL CONSEQUENCES · §8 · FINITE DESCENT',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('C/K：数域上光滑 proper 几何连通曲线，g ≥ 2；κ_C : C(K) → Sec(C/K)；复点省略、实位取分支 π₀',192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('有限覆盖下降轨迹：对每个有限 K-群概形的 torsor，经某个整体扭转可提升的 adelic 点（实位取分支、复点省略）',192,274,{size:15,alpha:fadeIn(cl,.75,.5)});
      txt2('Proposition 8.1：loc(Sec(C/K)) = 有限覆盖下降轨迹（Harari–Stix 下降桥；两个方向都用）',192,310,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,.9,.5)});
      // 左：局部化与下降
      cardFrame(160,344,780,166,cl,1.1,{label:'LOCALIZATION AND FINITE DESCENT'});
      txt2('有限位用 Theorem 1.1 给唯一 P_v；实位用实截面定理',190,418,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('Theorem 8.2：若下降轨迹 = C(K)，则 κ_C 双射（Stix 有限支撑定理）',190,442,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('support 有限 ⇒ 截面 = 点截面；任一有限位的 Theorem 1.1 给单射',190,466,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('下降等式是真正的算术假设，不能由局部识别推出',190,490,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：推论
      cardFrame(970,344,780,166,cl,1.9,{accent:true,label:'COROLLARIES · ABELIAN, ELLIPTIC, MODULAR'});
      txt2('Cor 8.3：abelian 目标 (i) C → A，A(K) 有限，Sha(A/K) 的可除部分 = 0；或 (ii) Jacobian',1000,418,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('Cor 8.4：椭圆目标 C → E 且某素数 p 的 Selmer 余秩 s_p(E) = 0',1000,442,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('Cor 8.5：X₀(N)、X₁(N)/ℚ 亏格 ≥ 2 ⇒ Grothendieck 截面猜想（over ℚ）',1000,466,{size:13.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.3,.5)});
      txt2('§8.3：ρ⁻¹ loc Sec ⊆ 线性下降集 ∩ Brauer–Manin 集；无 CM 子域 ⇒ 每有限位局部像有限',1000,490,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 三卡
      cardFrame(160,520,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('Theorem 1.1 已证',190,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('任意 p · 任意有限 k/ℚ_p · g ≥ 2',190,620,{size:14.5,alpha:fadeIn(cl,2.6,.5)});
      txt2('X₀(N)、X₁(N) 上的整体推论',190,646,{size:14.5,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,520,510,146,cl,2.7,{label:'MECHANISM'});
      txt2('完备化 Kˢᵉᵖ ⊂ H',730,594,{size:14.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('两级领口根：ℓ 与任意 m',730,620,{size:14.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('type 2h + 二赋值原理',730,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,520,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('Lean 暂无 019',1270,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('lean/docs 无 019.md',1270,620,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('仅两篇手稿（未经同行评议）',1270,646,{size:14,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 019 · local p-adic section conjecture · 2026-09 / 2026-10',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
