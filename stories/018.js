/* ============================================================
   第 018 期 · Margulis–Platonov 猜想（全局域）
   依据：
     preprints/The-Margulis-Platonov-conjecture-over-number-fields-September-23-2026/paper.pdf
     preprints/The-Margulis-Platonov-conjecture-over-global-function-fields-October-5-2026/margulis-platonov-global-function-fields.pdf
   Lean：lean/docs 暂无 018
   ============================================================ */
window.STORY = {
  id:'018',
  duration:252,
  hudTitle:'论文讲解 · 018',
  hudEn:'PAPER EXPLAINER · ARITHMETIC GROUPS',
  hudMarks:[[0,'δ⁻¹(W)'],[12,'Theorem 1.1'],[42,'MP'],[72,'V = V₀/R'],[102,'norm torus'],[132,'dichotomy'],[162,'char p'],[192,'D₄ · E₆'],[224,'Lean 暂无']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',                    en:'',                                               meta:'',                                    line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',              en:'THE MARGULIS–PLATONOV THEOREM',                  meta:'δ_A⁻¹(W) · 抽象正规子群',              line1:'非中心正规子群 = 各向异性局部因子的开正规子群之原像'},
    {t:42,  tag:'第二幕', roman:'II',  title:'有限指数与精确描述',  en:'FINITE INDEX AND EXACT LOCAL DESCRIPTION',       meta:'Margulis 1979 · 同余子群问题',        line1:'困难不在有限指数，而在为何恰好由这些紧局部位探测'},
    {t:72,  tag:'第三幕', roman:'III', title:'有限缺陷与逼近',      en:'THE FINITE DEFECT AND APPROXIMATION',            meta:'Prop 2.3 · Prop 2.4 · Prop 2.6',      line1:'归约为 V = V₀/R = 1；近似要在精确陪集里做'},
    {t:102, tag:'第四幕', roman:'IV',  title:'范数环面与算术工具',  en:'THE NORM TORUS AND ARITHMETIC TOOLS',            meta:'Lemmas 2.5–2.9',                      line1:'余维回避、幂因子逼近与同时范数环面'},
    {t:132, tag:'第五幕', roman:'V',   title:'奇次除代数：两个障碍',en:'ODD DIVISION DEGREE · TWO OBSTRUCTIONS',         meta:'Prop 3.1 · Thm 4.1 · Thm 5.1',        line1:'V ≠ 1 给出 abelian 特征或单商，二者都被排除'},
    {t:162, tag:'第六幕', roman:'VI',  title:'正特征与次数归纳',    en:'POSITIVE CHARACTERISTIC AND DEGREE INDUCTION',   meta:'FF §7 · Thm 9.1 · 附录 A',            line1:'不可分幂与加法递推的改写；再对次数归纳'},
    {t:192, tag:'第七幕', roman:'VII', title:'数域的其余类型',      en:'THE REMAINING TYPES OVER NUMBER FIELDS',         meta:'Outer A · D₄ · E₆',                   line1:'三元形式、根对合与有理下降的 torsor'},
    {t:224, tag:'尾声',   roman:'VIII',title:'家族与形式化',        en:'THE FAMILY AND ITS FORMALIZATION',               meta:'两篇 · 无 Lean',                      line1:'数域与函数域两篇，合起来覆盖所有全局域'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`设 $k$ 为全局域，$G$ 是绝对几乎单且单连通的代数群。令 $A=\{v:\operatorname{rank}_{k_v}G=0\}$，$H_A=\prod_{v\in A}G(k_v)$，$\delta_A:G(k)\to H_A$ 为对角同态。Margulis–Platonov 猜想断言：$G(k)$ 的每个非中心正规子群都是 $H_A$ 的某个开正规子群的原像。本期讲 018：数域与全局函数域两篇证明。`,
     en:String.raw`Let $k$ be a global field and $G$ absolutely almost simple simply connected. Put $A=\{v:\operatorname{rank}_{k_v}G=0\}$, $H_A=\prod_{v\in A}G(k_v)$, with diagonal $\delta_A:G(k)\to H_A$. The Margulis–Platonov conjecture asserts that every noncentral normal subgroup of $G(k)$ is the preimage of an open normal subgroup of $H_A$. This episode covers the two 018 papers: number fields and global function fields.`},
    {t:6.0,end:11.6,zh:String.raw`定理 1.1：$N\triangleleft G(k)$ 非中心，则存在开正规子群 $W\triangleleft H_A$ 使 $N=\delta_A^{-1}(W)$。两篇分别处理数域与全局函数域（任意正特征，含特征 $2$）。特别地 $A=\varnothing$ 时结论是 $N=G(k)$；正规子群是抽象的，不假设拓扑、闭性或有限生成。`,
     en:String.raw`Theorem 1.1: if $N\triangleleft G(k)$ is not central, there is an open normal subgroup $W\triangleleft H_A$ with $N=\delta_A^{-1}(W)$. The two papers treat number fields and global function fields (any positive characteristic, including $2$). In particular $A=\varnothing$ gives $N=G(k)$; subgroups are abstract, with no topology, closedness or finite generation assumed.`},
    {t:15.8,end:22.4,zh:String.raw`记号：$A$ 是所有各向异性非阿基米德位的集合，有限；每个 $G(k_v)$ 紧；$H_A$ 取乘积拓扑，$A=\varnothing$ 时平凡。$G(k)$ 的非中心正规子群必有限指数（Margulis 正规子群定理），所以商 $G(k)/N$ 有限；问题在于它是否恰好由这些紧局部因子探测。`,
     en:String.raw`Notation: $A$ is the finite set of anisotropic nonarchimedean places; each $G(k_v)$ is compact; $H_A$ has the product topology and is trivial when $A=\varnothing$. Noncentral normal subgroups of $G(k)$ have finite index (Margulis's normal subgroup theorem), so $G(k)/N$ is finite; the question is whether it is detected exactly by these compact local factors.`},
    {t:23.0,end:30.4,zh:String.raw`为什么难：在各向同性位，$G(k_v)$ 完美且模中心抽象单（Kneser–Tits），非中心闭正规子群只能是全群；只有各向异性位紧，能承载有限商与开核。所以定理断言没有看不见的抽象障碍。两篇用同一骨架：先证 $V=1$，再回推 $N$。`,
     en:String.raw`Why it is hard: at isotropic places $G(k_v)$ is perfect and simple modulo its center (Kneser–Tits), so a noncentral closed normal subgroup is everything; only anisotropic places are compact and can host finite quotients and open kernels. The theorem asserts that no invisible abstract obstruction exists. Both papers use one skeleton: prove $V=1$, then deduce $N$.`},
    {t:31.2,end:41.4,zh:String.raw`特别地，$G(k)$ 的每个有限商都对由这些局部因子诱导的拓扑连续：有限指数核 Zariski 稠密因而不中心；但有限指数本身不告诉你是哪个局部拓扑探测到它——定理的实质是精确的局部描述。两篇都依赖已知情形，包括内型 $A$ 在任何数域上的 MP。`,
     en:String.raw`In particular every finite quotient of $G(k)$ is continuous for the topology induced by these local factors: a finite-index kernel is Zariski dense and so noncentral; but finite index alone does not say which local topology detects it — the content is the exact local description. Both papers rely on known cases, including inner type $A$ over any number field.`},
    {t:45.8,end:52.8,zh:String.raw`历史：Kneser 的四元数单性问题，Platonov 提出一般情形，Margulis 1979 给出有限指数与形式陈述。各向同性情形由 Kneser–Tits 及 Gille 的外 $E_6$ 收尾；内型 $A$ 经 Rapinchuk–Potapchik、Segev–Seitz、Rapinchuk–Segev–Seitz 完成。剩余各向异性外型 $A$、trialitarian $D_4$ 与 $E_6$。`,
     en:String.raw`History: Kneser's quaternionic simplicity question, then Platonov's general form, then Margulis 1979 for finite index and the formulation. The isotropic case follows from Kneser–Tits and Gille's outer $E_6$; inner type $A$ was completed by Rapinchuk–Potapchik, Segev–Seitz and Rapinchuk–Segev–Seitz. Remaining: anisotropic outer type $A$, trialitarian $D_4$, and $E_6$.`},
    {t:53.2,end:60.4,zh:String.raw`函数域上更进一步：Harder 把各向异性群限制到外型 $A$（特殊酉群），因此已知的同位与内型情形把问题几乎全部集中在 $SU(D,*)$。数域版则先由定理 2.1 收进除上述三类以外的所有情形，再逐类处理。`,
     en:String.raw`Over function fields even more: Harder restricts anisotropic groups to outer type $A$ (special unitary groups), so isotropic and inner-type cases leave essentially only $SU(D,*)$. Over number fields, Theorem 2.1 first collects every case except the three listed, and those are handled one by one.`},
    {t:60.8,end:71.4,zh:String.raw`推论 1.2（正密度同余子群）：取 $M/k$ 为使 $G$ 成为分裂群内型的最小伽罗瓦扩张；设 $S$ 含全部阿基米德位、不含秩 $0$ 的非阿位，且 $d_k(S\cap\operatorname{Spl}(M/k))>0$，则 $S$-同余核 $C^S(G)=1$，等价于 $G(O(S))$ 有经典同余子群性质。注意只在正密度范围。`,
     en:String.raw`Corollary 1.2 (positive-density congruence): let $M/k$ be the minimal Galois extension making $G$ an inner form of a split group; if $S$ contains all archimedean places, no rank-$0$ nonarchimedean place, and $d_k(S\cap\operatorname{Spl}(M/k))>0$, then the $S$-congruence kernel is trivial, equivalently $G(O(S))$ has the classical congruence subgroup property. Only in the positive-density range.`},
    {t:75.8,end:82.8,zh:String.raw`有限缺陷约化（Prop 2.3）：取 $e$ 使 $e$ 整除 $G(k)/N$ 的指数；$R=G(k)^e=\langle g^e\rangle$ 是由幂生成的子群；$P_0=\delta_A(R)$，$V_0=\delta_A^{-1}(P_0)$，$V=V_0/R$。则 $R$ 有限指数、$P_0$ 开正规、$V$ 有限，且 (MP) 等价于 $V=1$ 对所有 $e$。`,
     en:String.raw`Finite-defect reduction (Prop 2.3): choose $e$ divisible by the exponent of $G(k)/N$; let $R=G(k)^e=\langle g^e\rangle$ be the subgroup generated by powers, $P_0=\delta_A(R)$, $V_0=\delta_A^{-1}(P_0)$, $V=V_0/R$. Then $R$ has finite index, $P_0$ is open and normal, $V$ is finite, and (MP) is equivalent to $V=1$ for every $e$.`},
    {t:83.2,end:90.4,zh:String.raw`为什么 $N$ 有限指数：取 $S$-算术格 $\Gamma=G(k)\cap K^T$，Margulis 正规子群定理给 $[\Gamma:\Gamma\cap N]<\infty$；强逼近（避开一个正秩位）使 $\Gamma$ 在 $K^T$ 中稠密，故 $N$ 的闭包开；对每个正秩位 $v$，闭包与 $G(k_v)$ 的交是开正规且非中心，由局部完美与单性即为 $G(k_v)$。`,
     en:String.raw`Why $N$ has finite index: for an $S$-arithmetic lattice $\Gamma=G(k)\cap K^T$, Margulis's normal subgroup theorem gives $[\Gamma:\Gamma\cap N]<\infty$; strong approximation (omitting a positive-rank place) makes $\Gamma$ dense in $K^T$, so the closure of $N$ is open; at each positive-rank $v$, its intersection with $G(k_v)$ is open, normal and noncentral, hence all of $G(k_v)$ by local perfectness and simplicity.`},
    {t:91.2,end:101.4,zh:String.raw`精确陪集（FF Prop 2.4）：$R$ 在避开 $v_0$ 的受限乘积中的闭包恰为 $\{g:\ g_A\in P_0\}$；对 $\gamma$ 换成 $\delta_A(\gamma)P_0$。所以可同时做到“代表元在抽象陪集 $\gamma R$ 中”与“在有限多位落在指定开集”。$U(k)$ 的共轭保 $R,P_0,V_0$，故作用在有限群 $V$ 上。`,
     en:String.raw`Exact cosets (FF Prop 2.4): the closure of $R$ in the restricted product away from $v_0$ is exactly $\{g:\ g_A\in P_0\}$; for $\gamma$ replace $P_0$ by $\delta_A(\gamma)P_0$. So one can simultaneously keep the representative in the abstract coset $\gamma R$ and meet prescribed open sets at finitely many places. Conjugation by $U(k)$ preserves $R,P_0,V_0$ and acts on the finite group $V$.`},
    {t:105.8,end:112.8,zh:String.raw`算术工具①：仿射空间中的余维回避（Lemma 2.5）。设 $Z\subset E$ 闭且几何余维 $\ge2$，取 $d\in E(k)$ 使无穷远点在闭包外；给定有限位开集与例外位 $v_0$，存在 $a=y+ld$ 落在指定开集、在 $\Sigma$ 外整、且每个有限位约化都避开 $Z$，而 $|l|_{v_0}$ 任意大。`,
     en:String.raw`Tool one: codimension-two avoidance in affine space (Lemma 2.5). Let $Z\subset E$ be closed of geometric codimension at least $2$ and pick $d\in E(k)$ whose point at infinity avoids the closure of $Z$; given finitely many local open sets and the omitted place $v_0$, there is $a=y+ld$ integral outside $\Sigma$, meeting the open sets, avoiding $Z$ in every reduction, with $|l|_{v_0}$ arbitrarily large.`},
    {t:113.2,end:120.4,zh:String.raw`算术工具②：幂因子逼近（Prop 2.6 / FF Prop 3.4）。在指定陪集 $C=x_*\gamma R\subset X(k)$ 中，参数取环面幂的共轭乘积；对有限位 $B$ 给相容开条件，对 $v\notin B$ 给允许集 $U_v$ 满足 (i)–(iii)，则存在 $C$ 中的代表同时落在所有条件内。标量不变性恢复被强逼近遗漏的位 $v_0$。`,
     en:String.raw`Tool two: power-factor approximation (Prop 2.6 / FF Prop 3.4). Inside a prescribed coset $C=x_*\gamma R\subset X(k)$, parameters are conjugates of torus powers; given compatible open conditions at finitely many places $B$ and allowed sets $U_v$ for $v\notin B$ satisfying (i)–(iii), there is a representative in $C$ meeting all of them. Scalar invariance recovers the place $v_0$ omitted by strong approximation.`},
    {t:121.2,end:131.4,zh:String.raw`算术工具③：同时范数环面（Lemma 2.9）。$L/k$ 二次，$F/k$ 可分次数 $m\ge3$，并设 $P/k$ 拆分 $F$ 且 $\mathrm{Gal}(P/k)=S_m\times C_2$。则环面 $T=\ker(\mathrm{Res}_{F/k}\mathrm{Res}^1_{LF/F}\mathbb G_m\to\mathrm{Res}^1_{L/k}\mathbb G_m)$ 满足 Hasse 原理与弱逼近。证明用循环检测（Lemma 2.7）与中心符号元（Lemma 2.8）；函数域对应由 Demarche–Harari 给出。`,
     en:String.raw`Tool three: a simultaneous norm torus (Lemma 2.9). Let $L/k$ be quadratic, $F/k$ separable of degree $m\ge3$, with normal closure $P$ and $\mathrm{Gal}(P/k)=S_m\times C_2$. Then $T=\ker(\mathrm{Res}_{F/k}\mathrm{Res}^1_{LF/F}\mathbb G_m\to\mathrm{Res}^1_{L/k}\mathbb G_m)$ has the Hasse principle and weak approximation. The proof uses cyclic detection (Lemma 2.7) and a central sign element (Lemma 2.8); the function-field form uses Demarche–Harari.`},
    {t:135.8,end:142.8,zh:String.raw`奇次除代数：$D$ 是 $L/k$ 上奇次 $n\ge3$ 中心除代数，$*$ 为酉对合；$S=SU(D,*)$，$U=U(D,*)$。设 $V\ne1$，二择一（Prop 3.1/5.1）：(i) 有限 abelian 商 $\chi:U(k)\to B$ 在 $S(k)$ 上非平凡；(ii) 有限非阿单商 $\varphi:U(k)\to F$ 满足 $\varphi(V_0)=F$、$R\subseteq\ker\varphi$。`,
     en:String.raw`Odd division degree: $D$ is a central division algebra over the quadratic $L/k$ of odd degree $n\ge3$ with unitary involution $*$; $S=SU(D,*)$, $U=U(D,*)$. If $V\ne1$, then one of two alternatives holds (Prop 3.1/5.1): (i) a finite abelian quotient $\chi:U(k)\to B$ nontrivial on $S(k)$; (ii) a finite nonabelian simple quotient $\varphi:U(k)\to F$ with $\varphi(V_0)=F$ and $R\subseteq\ker\varphi$.`},
    {t:143.2,end:150.4,zh:String.raw`交换逼近（Prop 3.2）：给定 $\gamma\in V_0$ 与 $h\in U(k)$，存在交换的 $x',t\in U(k)$ 使 $x'\in\gamma R$、$\det t=\det h$、$t_A$ 任意接近 $h_A$。在 $v\in A$ 处 $U(k_v)\cong D_v^\times$，交换对落在公共最大子域（酉群的极大环面）；正则半单中心化子是环面，配合 Lemma 2.9 精确解范数。`,
     en:String.raw`Commuting approximation (Prop 3.2): given $\gamma\in V_0$ and $h\in U(k)$ there are commuting $x',t\in U(k)$ with $x'\in\gamma R$, $\det t=\det h$ and $t_A$ arbitrarily close to $h_A$. At $v\in A$ one has $U(k_v)\cong D_v^\times$, and commuting pairs lie in a common maximal subfield (a maximal torus); a regular semisimple centralizer is a torus, and Lemma 2.9 solves the norms exactly.`},
    {t:151.2,end:161.4,zh:String.raw`两个障碍如何被排除：Theorem 4.1 证明任何 $\chi:U(k)\to$ 有限 abelian 在 $S(k)$ 上平凡——差函数 $f(b)=\chi(m_b)$、$m_b=1-ab^{-1}a^*$，精确初等变换使 $f$ 常数，再用实符号插值与内型 $A$ 已知定理。Theorem 5.1 证明不存在 $\varphi:U(k)\to F$——颜色扩张、不变概率律（Prop 5.3）与有限单群共轭类条件（Lemma 5.2）。`,
     en:String.raw`How the two obstructions die: Theorem 4.1 shows every homomorphism $\chi:U(k)\to$ finite abelian is trivial on $S(k)$ — via the difference function $f(b)=\chi(m_b)$, $m_b=1-ab^{-1}a^*$, exact elementary transformations making $f$ constant, real-signature interpolation and the known inner-type-$A$ theorem. Theorem 5.1 excludes $\varphi:U(k)\to F$ — via colorings, an invariant probability law (Prop 5.3) and a finite-simple-group conjugacy condition (Lemma 5.2).`},
    {t:165.8,end:172.8,zh:String.raw`全局函数域的新困难：$e=p^ae_0$，幂映射不再局部可逆；局部主单位中的 $n$ 次幂不必开；特征可能整除 $n$。应对：Lemma 3.1–3.2 用两套互不相交的基本参数表；Prop 3.4 的幂因子逼近在不可分幂下仍成立；Lemma 5.3–5.4 用可分子域环面与 Teichmüller 提升做局部交换逼近。`,
     en:String.raw`New difficulties over global function fields: $e=p^ae_0$, the power map need not be locally invertible, local $n$-th powers in principal units need not be open, and $p$ may divide $n$. Response: Lemma 3.1–3.2 use two disjoint basic parameter lists; Prop 3.4 power-factor approximation survives inseparable powers; Lemma 5.3–5.4 build local commuting approximations from separable field tori and Teichmüller lifts.`},
    {t:173.2,end:180.4,zh:String.raw`加法回归的两套替代：数域版用 Furstenberg–Katznelson 的多维定理；正特征中加法群 $k$ 是有限域上的向量空间，没有整数膨胀。奇特征：Prop 7.4 用有限加法子群上的正交关系与二次参数化，$\mu$-几乎每个调色板满足 (7.1)。特征 $2$：Prop 7.6 用加法多项式与幂子域坐标，使 $S$ 的隶属对一切标量平移不变。`,
     en:String.raw`Two replacements for additive recurrence: the number-field proof uses Furstenberg–Katznelson; in characteristic $p$ the additive group $k$ is a vector space over a finite field, so integer dilations fail. Odd characteristic: Prop 7.4 uses orthogonality on finite additive subgroups and a quadratic parametrization for $\mu$-almost every palette. Characteristic $2$: Prop 7.6 uses additive polynomials and power-subfield coordinates to make membership in $S$ invariant under all scalar translations.`},
    {t:181.2,end:191.4,zh:String.raw`有限单群的输入（Thm 6.1）：对每个有限非阿单群 $F$ 存在非空真共轭不变集 $S\subset F$，$1\notin S$，且 (i) 若 $W\in S$、$Z\notin S$ 交换，则 $ZW\notin C_F(B)(ZW^{-1})C_F(BZ^2)$ 对某 $B$；(ii) 每个 abelian 子群 $A\subset F$ 的 $A\setminus S$ 仍是子群。第 (ii) 款是函数域版新增，正是特征 $2$ 所需。`,
     en:String.raw`The finite-group input (Thm 6.1): for every finite nonabelian simple $F$ there is a nonempty proper conjugacy-invariant $S\subset F$, $1\notin S$, such that (i) commuting $W\in S$, $Z\notin S$ give $ZW\notin C_F(B)(ZW^{-1})C_F(BZ^2)$ for some $B$; (ii) for every abelian $A\subset F$, the complement $A\setminus S$ is a subgroup. Part (ii) is new over number fields and exactly what characteristic-$2$ recurrence needs.`},
    {t:195.4,end:201.6,zh:String.raw`数域外型 $A$（Theorem 7.1）：对约化次数 $n$ 归纳，且同时对所有数域；$n=2$ 是内型 $A_1$，奇次除代数已由 §3–§6 处理。剩余 $D=M_3(L)$（Prop 7.3：三元 Hermitian 形式、Châtelet 曲面上的二次范数方程、Borovoi 的 Hasse 原理），以及偶次步骤用四元数分解与更小的酉中心化子，四次另需两范数修正。`,
     en:String.raw`Outer type $A$ over number fields (Theorem 7.1): induction on reduced degree $n$, simultaneously over all number fields; $n=2$ is inner $A_1$, odd division degree is done in §3–§6. Left: $D=M_3(L)$ (Prop 7.3: ternary Hermitian forms, a quadratic norm equation on a Châtelet surface, Borovoi's Hasse principle), and the even step via quaternion factorization with smaller unitary centralizers, plus a two-norm correction in degree four.`},
    {t:201.8,end:208.0,zh:String.raw`$D_4$ 情形（Theorem 8.1）：令 $q:G(k)\to G(k)/R$。Lemma 8.2 用根对合 $n=\alpha^\vee(-1)$ 与二次域在四元数代数中的嵌入，证明每个非中心对合被 $q$ 杀死；几何上 $C_G(n)\cong(SL_4^2)/\langle(-I,-I,-I,-I)\rangle$。再用 Chebotarev 与环面构造使每个陪集有正则半单代表 $u$，其环面处处局部有理反转，于是 $u=(un)n$ 被杀死。`,
     en:String.raw`Type $D_4$ (Theorem 8.1): let $q:G(k)\to G(k)/R$. Lemma 8.2 uses the root involution $n=\alpha^\vee(-1)$ and embeddings of quadratic fields in quaternion algebras to kill every noncentral involution; geometrically $C_G(n)\cong(SL_4^2)/\langle(-I,-I,-I,-I)\rangle$. Then Chebotarev and torus constructions give each coset a regular semisimple representative $u$ whose torus admits local rational inversion everywhere, so $u=(un)n$ is killed.`},
    {t:208.2,end:214.2,zh:String.raw`$E_6$ 情形（Theorem 9.1）：几何乘积分解不够，要辨识有理下降障碍为单连通半单群下的 torsor。Lemma 9.2 用 Borovoi 定理与 $\mathbb F_2$ 上非退化二次型（$E_6$ 根格行列式为 $3$ 为奇数）验证实位，得有理根对合 $n$，$C_G(n)$ 型 $A_1A_5$。Lemma 9.3 用 generic $D_4$ 子群 $D^*$ 同时含 $n$ 与 $n'=unu^{-1}$，把元素分解为 $D^*$ 与 $H$ 的因子。`,
     en:String.raw`Type $E_6$ (Theorem 9.1): a geometric product decomposition is not enough; its rational descent obstruction is a torsor under a simply connected semisimple group. Lemma 9.2 uses Borovoi's theorem and the nondegenerate quadratic form over $\mathbb F_2$ ($\det(E_6)=3$ odd) at real places to find a rational root involution $n$ with $C_G(n)$ of type $A_1A_5$. Lemma 9.3 builds a generic $D_4$ subgroup $D^*$ containing $n$ and $n'=unu^{-1}$, factoring elements into $D^*$ and $H$.`},
    {t:214.4,end:221.4,zh:String.raw`回推主定理：每篇证得 $V_0=R$ 对所有 $e$，即 $G(k)/G(k)^e=1$；若 $N\triangleleft G(k)$ 非中心，Prop 2.3 给有限指数，取 $e$ 为指数倍数则 $R\subseteq N$ 且 $R=\delta_A^{-1}(P_0)$，于是 $N=\delta_A^{-1}(W)$。$A=\varnothing$ 时 $V_0=G(k)$，直接得 $N=G(k)$。整个论证无有效性界。`,
     en:String.raw`Back to the main theorem: each paper proves $V_0=R$ for all $e$, i.e. $G(k)/G(k)^e=1$; if $N\triangleleft G(k)$ is noncentral, Prop 2.3 gives finite index, and taking $e$ a multiple of it yields $R\subseteq N$ with $R=\delta_A^{-1}(P_0)$, so $N=\delta_A^{-1}(W)$. When $A=\varnothing$, $V_0=G(k)$ and directly $N=G(k)$. The whole argument is ineffective.`},
    {t:225.8,end:232.8,zh:String.raw`018 家族：两篇论文。数域版（2026-09-23）证明 Theorem 1.1 并给出正密度同余子群推论 1.2；全局函数域版（2026-10-05）在任意正特征（含特征 $2$）证明 Theorem 1.1。两篇共享有限缺陷、精确陪集、范数环面与有限单群障碍的骨架；函数域版改写不可分幂与加法递推。`,
     en:String.raw`The 018 family: two papers. The number-field paper (2026-09-23) proves Theorem 1.1 and Corollary 1.2 on positive-density congruence; the global-function-field paper (2026-10-05) proves Theorem 1.1 in every positive characteristic, including $2$. They share the skeleton of finite defect, exact cosets, norm torus and finite-group obstruction; the function-field paper rewrites inseparable powers and additive recurrence.`},
    {t:233.6,end:240.4,zh:String.raw`边界：无有效性界；$N$ 任意非中心抽象正规子群，不假设有限生成或闭；$A$ 空时结论是全群而非有限指数。不解决 Serre 的有限 $S$ 猜想或任意无限 $S$ 的同余核；推论 1.2 只在正密度 $d_k(S\cap\mathrm{Spl}(M/k))>0$ 范围内成立；也不给出同余核的中心性或有限性。`,
     en:String.raw`Limits: no effective bound; $N$ ranges over all noncentral abstract normal subgroups, with no finite generation or closedness assumed; when $A$ is empty the conclusion is the whole group, not just finite index. Serre's finite-$S$ conjecture and arbitrary infinite $S$ are untouched; Corollary 1.2 holds only in the positive-density range $d_k(S\cap\mathrm{Spl}(M/k))>0$, and says nothing on centrality or finiteness of congruence kernels.`},
    {t:241.2,end:247.0,zh:String.raw`为何这是完整解决：在各向同性位与内型 $A$ 已有定理之上，两篇补上各向异性外型 $A$、trialitarian $D_4$ 与 $E_6$，其中函数域因 Harder 只剩外型 $A$。三个反复出现的工具有独立价值：精确陪集里的幂因子逼近、范数环面的 Hasse 原理与弱逼近、以及带 abelian 补集条件的有限单群障碍。`,
     en:String.raw`Why this is a complete solution: on top of the known isotropic and inner-type-$A$ theorems, the papers add anisotropic outer type $A$, trialitarian $D_4$ and $E_6$, while over function fields Harder leaves only outer type $A$. Three recurring tools have independent value: power-factor approximation inside exact cosets, Hasse principle and weak approximation for a norm torus, and a finite-group obstruction with an abelian-complement condition.`},
    {t:247.6,end:251.4,zh:String.raw`两篇手稿都是原始研究数据，未经同行评议，本片只做内容梳理。Lean 暂无 018：lean/docs 中没有对应条目。`,
     en:String.raw`Both manuscripts are raw research data, not peer-reviewed, and this film only organizes their content. Lean has no 018 yet: lean/docs contains no matching entry.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 210px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('G(k)',960,560);ctx.restore();
      txt('论文讲解 · 018',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('Margulis–Platonov 猜想',960,452,66,lt,.15,{ls:.03});
      txt2('THE MARGULIS–PLATONOV CONJECTURE OVER GLOBAL FIELDS',960,524,{size:16,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(480,572,960,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('018 · 算术群 / 全局域 · 2026-09 / 10',960,611,{size:22,align:'center',alpha:mp});
      txt2('非中心正规子群 = 各向异性局部因子的开正规子群之原像',960,714,{size:25,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE MAIN THEOREM · THEOREM 1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`N\triangleleft G(k)\ \text{非中心}\quad\Longrightarrow\quad N=\delta_A^{-1}(W)\qquad\bigl(W\triangleleft H_A\ \text{开正规}\bigr)`,192,240,{size:18,alpha:fadeIn(cl,.6,.5)});
      txt2('k 数域或全局函数域（任意正特征）· G 绝对几乎单且单连通 · A = {v : rank_{k_v} G = 0} 有限，H_A = ∏ G(k_v)',192,284,{size:15.5,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 左：记号
      cardFrame(160,334,780,216,cl,1.0,{label:'THE SETTING · ANISOTROPIC LOCAL FACTORS'});
      mtex(String.raw`A(G)=\{v:\ \operatorname{rank}_{k_v}G=0\},\qquad H_A=\prod_{v\in A}G(k_v)`,190,408,{size:13,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\delta_A:\ G(k)\longrightarrow H_A\quad (\text{对角同态})`,190,442,{size:13,alpha:fadeIn(cl,1.25,.5)});
      txt2('每个 G(k_v) 紧；A 有限（除有限多位外有 reductive 模型、分裂、相对秩 > 0）',190,476,{size:14.5,alpha:fadeIn(cl,1.4,.5)});
      txt2('H_A 取乘积拓扑；A = ∅ 时 H_A 平凡、δ_A 平凡（空乘积为单位群）',190,508,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：两个短语
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'TWO PHRASES THAT MATTER'});
      txt2('抽象正规子群：不假设拓扑、闭性、有限生成或有限指数',1000,408,{size:15,alpha:fadeIn(cl,1.9,.5)});
      txt2('开正规 W ◁ H_A：有限指数 ⇔ 开；于是 G(k)/N ≅ H_A/W',1000,442,{size:15,alpha:fadeIn(cl,2.05,.5)});
      txt2('A = ∅ 时结论是 N = G(k)：不是仅有有限指数、也不是在某局部拓扑中稠密',1000,476,{size:15,color:C.accent,alpha:fadeIn(cl,2.2,.5)});
      txt2('等价说法：每个有限商都由这有限多个紧局部位探测',1000,510,{size:15,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：为何只剩各向异性位
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THE ANISOTROPIC PLACES ARE THE ONLY SOURCE',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('各向同性位：局部 Kneser–Tits —— G(k_v) 完美，模中心抽象单；非中心闭正规子群只能是全群',192,636,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('各向异性非阿位：G(k_v) 紧，允许有限商与开核；W 正是这些局部开核的乘积',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('断言：没有看不见的抽象障碍——非中心正规子群全部由这有限多个紧群决定',192,706,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('两篇论文：数域（2026-09-23）与全局函数域（2026-10-05，任意正特征含 p = 2）',192,738,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · 有限指数与精确描述 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：Margulis
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('FINITE INDEX IS THE EASY HALF · EXACT LOCAL DESCRIPTION IS THE THEOREM',192,200,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`N\triangleleft G(k),\ N\not\subseteq Z(G(k))\quad\Longrightarrow\quad [\,G(k):N\,]<\infty\qquad (\text{Margulis})`,192,242,{size:18,alpha:fadeIn(cl,.6,.5)});
      txt2('问题不是有限指数，而是：N 是否恰好等于其闭包在各向异性局部位处的原像？',192,284,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('Margulis 1979 提出由各向异性局部因子刻画；有限指数是他的推论 2.4.9',192,314,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：已知情形
      cardFrame(160,332,780,214,cl,1.1,{label:'KNOWN CASES BEFORE 018'});
      txt2('各向同性情形：Kneser–Tits 定理（Gille 的外 E₆ 收尾）',190,406,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('内型 A：Rapinchuk–Potapchik → Segev–Seitz → Rapinchuk–Segev–Seitz → Rapinchuk',190,440,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('未决：各向异性外型 A、trialitarian D₄、E₆ —— 本 018 补全（数域）',190,474,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('函数域：Harder 使各向异性群只剩外型 A（特殊酉群）；局部 Kneser–Tits 含 p = 2, 3',190,506,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：推论 1.2
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'COROLLARY 1.2 · POSITIVE-DENSITY CONGRUENCE'});
      mtex(String.raw`M/k:\ \text{最小到内型的伽罗瓦扩张},\qquad d_k\bigl(S\cap\operatorname{Spl}(M/k)\bigr)>0`,1000,406,{size:12.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('S 含全部阿基米德位、不含秩 0 的非阿位，且密度存在 ⇒ S-同余核 C^S(G) = 1',1000,440,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('等价：G(O(S)) 有经典同余子群性质——每个有限指数正规子群含某非零理想级主同余子群',1000,472,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('只在正密度范围：不涉及 Serre 的有限 S 猜想、无限 S 或核的中心性',1000,504,{size:14,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：路线
      rect(160,556,1590,196,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE PROOF IN ONE LINE · REDUCE TO A FINITE OBSTRUCTION',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('① N 有限指数（Margulis 正规子群定理）→ 取 e 整除 G(k)/N 的指数；R = G(k)^e = ⟨g^e⟩',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('② 归约到 V = V₀/R 是否平凡（Prop 2.3）：V = 1 ⇔ N = δ_A⁻¹(W)',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('③ 奇次除代数：V ≠ 1 ⇒ abelian 特征或有限非阿单商（Prop 3.1）→ 分别排除（Thm 4.1、Thm 5.1）',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('④ 次数归纳到所有外型 A（Thm 7.1 / 9.1）· D₄（Thm 8.1）· E₆（Thm 9.1）',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第三幕 · 有限缺陷与逼近 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：Prop 2.3
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROPOSITION 2.3 · FINITE-DEFECT REDUCTION',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`R=G(k)^e,\qquad P_0=\delta_A(R),\qquad V_0=\delta_A^{-1}(P_0),\qquad V=V_0/R`,192,242,{size:16,alpha:fadeIn(cl,.6,.5)});
      txt2('G(k)^e = 由 e 次幂生成的子群（不是幂映射的像；这一步在特征 p 时至关重要）',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('V 有限；P₀ 在 H_A 中开且正规；对每个正秩非阿位 w，R 在避开 w 的 adelic 乘积中的闭包恰是 P₀ 的原像',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：等价
      cardFrame(160,346,780,204,cl,1.1,{label:'EQUIVALENCES · WHAT V MEASURES'});
      txt2('(MP) ⇔ V = 1 对所有 e ≥ 1',190,418,{size:15.5,weight:700,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      txt2('若 R 的闭包 = δ_A⁻¹(P₀)，δ_A 的密度给出 G(k)/R ≅ H_A/P₀',190,452,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('V 度量：抽象幂子群 R 没有包含各向异性局部闭包所允许的全部有理点',190,484,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('A = ∅ 时 H_A 平凡、P₀ 平凡、V₀ = G(k)，故 V = 1 ⇔ R = G(k)',190,514,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：精确陪集
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'PROPOSITION 2.4 · CLOSURE OF AN EXACT COSET (FF)'});
      mtex(String.raw`\overline{R}^{\ S(A^{v_0})}=\bigl\{g\in S(A^{v_0}):\ g_A\in P_0\bigr\}`,1000,418,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('对 γ ∈ S(k)：把 P₀ 换成 δ_A(γ)P₀；故 γR 的闭包只依赖 γ 的局部类',1000,452,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('可在指定抽象陪集 γR 中取代表，同时满足有限位局部开条件',1000,484,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('还可附加有限多个非空 Zariski 开条件；左乘平移同样成立',1000,514,{size:14,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：两件工具
      rect(160,560,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('TWO ARITHMETIC CONSTRUCTIONS THAT MAKE V → 1 CHECKABLE',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('① 参数取环面幂的共轭乘积：保留抽象陪集，同时在局部指定开集；用仿射空间的余维 ≥ 2 回避',192,630,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('② 同一个范数环面：把“局部可解的同时范数条件”变成“精确有理解”（Hasse 原理 + 弱逼近）',192,666,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('标量不变性（环面各向异性）恢复强逼近遗漏位 v₀ 处的逼近；单极点用有限个代数测试处理',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('一旦每个 e、每个陪集都被杀死：V = 1 ⇒ 由 Prop 2.3 得 Theorem 1.1',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 范数环面与算术工具 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：Lemma 2.9
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 2.9 · A NORM TORUS WITH HASSE PRINCIPLE AND WEAK APPROXIMATION',192,200,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`T=\ker\Bigl(\operatorname{Res}_{F/k}\operatorname{Res}^{1}_{LF/F}\mathbb G_m\xrightarrow{\,N_{LF/L}\,}\operatorname{Res}^{1}_{L/k}\mathbb G_m\Bigr)`,192,244,{size:14,alpha:fadeIn(cl,.6,.5)});
      txt2('L/k 二次，F/k 可分次数 m ≥ 3，规范闭包 P 满足 Gal(P/k) = S_m × C₂（自然作用在嵌入上）',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('则 T 的每个局部处处可解 torsor 有有理点，且 T 在任意有限多个完备化上有弱逼近',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：循环检测与符号元
      cardFrame(160,334,780,214,cl,1.1,{label:'LEMMAS 2.7–2.8 · CYCLIC DETECTION AND A SIGN ELEMENT'});
      mtex(String.raw`\mathrm{Sha}^{2}_{\omega}(k,M)=\ker\Bigl(H^2(\Gamma,M)\to\prod_{C\ \mathrm{cyclic}}H^2(C,M)\Bigr)`,190,404,{size:12,alpha:fadeIn(cl,1.2,.5)});
      txt2('循环检测：局部几乎处处消失 ⇔ 在每个循环子群上消失（Chebotarev + 未分裂位分解群循环）',190,438,{size:13.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('中心符号元 c（阶 2，作用 −1）：扩张类 β(E) ∈ H¹(Γ/⟨c⟩, M/2M)，β = 0 ⇔ 扩张分裂',190,470,{size:13.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('M = (Zᵐ/Z·1) ⊗ sign：S_m 置换坐标、c 乘 −1；范数映射 Z → Zᵐ⊗sign 本原 ⇒ 核连通',190,502,{size:13.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：幂因子逼近
      cardFrame(970,334,780,214,cl,1.9,{accent:true,label:'PROPOSITION 2.6 · POWER-FACTOR APPROXIMATION'});
      txt2('k-各向异性 G，X = x_*G，C = x_*γR ⊂ X(k)，D ⊂ X 闭且几何余维 ≥ 2',1000,404,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('在有限位集 B 给相容的非空局部开条件；在 B 外给允许集 U_v 满足 (i)–(iii)',1000,436,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('则存在 C 中的点：在 B 内落开集、在 B 外整且每个约化避 D',1000,468,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('FF Prop 3.4：两套互不相交的基本参数表；单极点由独立于 v 的有限代数非零测试处理',1000,500,{size:14,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何是范数环面
      rect(160,558,1590,194,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY A NORM TORUS · FROM LOCAL NORM CONDITIONS TO RATIONAL SOLUTIONS',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('用途：交换逼近先在局部解好行列式条件，再用 T 的中心化子把第二元素精确拟合并保持交换',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('对 S_m × C₂ 的格计算：循环子群的局部可解（Chebotarev）加中心符号元奇偶性 ⇒ Sha²_ω = 0',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('函数域：Demarche–Harari 的对偶与局部–整体定理给正特征类似（含特征 2 与 p 整除 n）',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('这两件工具都先于情形约化建立，使假设与结论在每一步都可见',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · 奇次除代数：两个障碍 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：二择一
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROPOSITION 3.1 / 5.1 · THE FINITE QUOTIENT DICHOTOMY',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      txt2('D 是 L/k（二次）上奇次 n ≥ 3 中心除代数，* 为酉对合；S = SU(D,*)，U = U(D,*)，R = S(k)^e',192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('若 V₀/R ≠ 1，则下列至少一个存在：',192,276,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,.8,.5)});
      txt2('(i) χ: U(k) → B 有限 abelian 且 χ(S(k)) ≠ 1；(ii) φ: U(k) → F 有限非阿单且 φ(V₀) = F, R ⊆ ker φ',192,308,{size:15,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：交换逼近
      cardFrame(160,334,780,214,cl,1.1,{label:'PROPOSITION 3.2 · COMMUTING APPROXIMATION'});
      txt2('给定 γ ∈ V₀ 与 h ∈ U(k)：存在交换的 x′, t ∈ U(k)，x′ ∈ γR，det t = det h，t_A 接近 h_A',190,404,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('局部位 v ∈ A：D_v 是除代数，U(k_v) ≅ D_v×，S(k_v) ≅ SL₁(D_v)',190,436,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('交换对落在公共最大子域（酉群的极大环面）；正则半单的中心化子环面随小扰动共轭',190,468,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('对 t 用 Lemma 2.9 解范数并令 det 精确 ⇒ U(k) 在 V 上的共轭作用保共轭类',190,500,{size:14,color:C.accent,alpha:fadeIn(cl,1.65,.5)});
      // 右：排除两障碍
      cardFrame(970,334,780,214,cl,1.9,{accent:true,label:'THEOREMS 4.1 & 5.1 · BOTH OBSTRUCTIONS DIE'});
      txt2('Thm 4.1：任何 χ: U(k) → 有限 abelian 在 S(k) 上平凡 ⇒ (i) 不成立',1000,404,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('差函数 f(b) = χ(m_b)，m_b = 1 − a b⁻¹ a*；精确初等变换使 f 常数；实符号插值 + 内型 A 定理',1000,436,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('Thm 5.1：不存在到有限非阿单群的 φ ⇒ (ii) 不成立（颜色扩张 + 不变概率律 + 共轭类障碍）',1000,468,{size:13.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('Prop 5.3：调色板空间 C 上有 T_b-不变概率测度 µ，颜色边缘均匀（Eisenstein 收敛 + Howe–Moore 衰减）',1000,500,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：颜色论证
      rect(160,556,1590,196,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE COLORING ARGUMENT · WHY A FINITE SIMPLE QUOTIENT IS IMPOSSIBLE',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('取非空真共轭不变集 S ⊂ F，1 ∉ S：若 W ∈ S、Z ∉ S 交换，则 ZW ∉ C_F(B)(ZW⁻¹)C_F(BZ²) 对某 B',192,628,{size:14.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('（Lemma 5.2 / Thm 6.1：对每个有限非阿单群成立，附录 A 统一证明，含 Suzuki–Ree）',192,662,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('分数变换把加法回归转成中心化子双陪集条件；特征 p 的加法回归又迫使 S 的指示函数平移不变',192,696,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('分数变换再生成全部左平移 ⇒ S 只能空或全群，矛盾',192,730,{size:14.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 正特征与次数归纳 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：正特征
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('GLOBAL FUNCTION FIELDS · WHERE POSITIVE CHARACTERISTIC BITES',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('e = pᵃe₀：幂映射不再局部可逆；局部主单位中 n 次幂未必开；特征可能整除 n',192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('Prop 2.1：行列式满射；S 与 U 有弱逼近；A 中每个位在 L/k 分裂，U(k_v) ≅ D_v×（Harder）',192,276,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('Lemma 3.1–3.2：两套互不相交的基本参数表，乘积不依赖 v；使不可分幂下的近似仍可行',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：加法回归
      cardFrame(160,346,780,204,cl,1.1,{label:'ADDITIVE RECURRENCE WITHOUT FURSTENBERG–KATZNELSON'});
      txt2('数域用 Furstenberg–Katznelson；特征 p 中加法群 k 是有限域上的向量空间，整数膨胀失灵',190,418,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('奇特征 Prop 7.4：有限加法子群上的正交关系 + 二次参数化，µ-几乎每个调色板满足 (7.1)',190,450,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('特征 2 Prop 7.6：加法多项式与幂子域坐标，使 membership 对一切标量平移不变',190,482,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('Lemma 7.7：平方生成有限单群（平方生成的子群正规且非平凡）⇒ 左旋转由平方生成',190,512,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：次数归纳
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'THEOREM 9.1 · ALL DEGREES BY INDUCTION ON n'});
      txt2('n 偶：固定二次 Hermitian 子域取半次中心化子；四元数分解 + 更小的酉群',1000,418,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('n = 4 需单独的两范数修正；用范数环面与限制标量把局部因子化整体化',1000,450,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('局部幂根的统一控制（Lemma 7.2 / FF §9.1）：小酉群附近元素在同子群内有 e 次根',1000,482,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('FF Theorem 8.1：abelian 特征在 S(k) 上平凡；Thm 7.8：无单商；合得 V₀ = R',1000,512,{size:14,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      // 底：有限单群输入
      rect(160,560,1590,190,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE FINITE SIMPLE-GROUP INPUT · APPENDIX A',192,594,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('Theorem 6.1：取非空真共轭不变 S ⊂ F，1 ∉ S；对每个 abelian A ⊂ F，A∩S ≠ ∅ ⇒ A∖S 是子群',192,630,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('数域 Lemma 5.2 只用双陪集条件；FF 版多出 abelian 补集封闭条件——正是特征 2 加法递推所需',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('覆盖：交替、线性、散在；辛与正交；射影酉与秩 2 辛；例外群的小环面；E₇ 与 Suzuki–Ree',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('有限单群分类的已知结果作为黑箱输入，不在论文内重证',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 数域的其余类型 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：Theorem 2.1 / 7.1 / 8.1 / 9.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE REMAINING TYPES OVER NUMBER FIELDS · §7 · §8 · §9',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      txt2('Theorem 2.1：除各向异性外型 A、trialitarian D₄、E₆ 外 (MP) 都成立（含全部内型 A）',192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('Theorem 7.1：外型 A 对所有数域成立（对 n 归纳，同时对所有数域）；FF Theorem 9.1 是函数域对应',192,276,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('Theorem 8.1：D₄（含 trialitarian）；Theorem 9.1：E₆ —— 至此 Theorem 1.1 所有情形完成',192,308,{size:15,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：外型 A
      cardFrame(160,332,780,214,cl,1.1,{label:'OUTER TYPE A · INDUCTION AND THE EXCEPTIONAL STEPS'});
      txt2('n = 2 是内型 A₁；奇次除代数由 §3–§6 处理；剩余：M₃(L)、奇矩阵次数与偶次步骤',190,406,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('Prop 7.3：D = M₃(L)。三元 Hermitian 形式、Châtelet 曲面上的二次范数方程，局部处处解 ⇒ 有理点',190,438,{size:13.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('Lemma 7.4：取 s* = s、s² = r ∈ k* 的二次子域 S₀ = k(s) ⊂ D 与 L 交平凡（弱逼近选 r）',190,470,{size:13.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('偶次：由 s 的特征空间分解 D = 四元数 + 中心化子 C_s；Brauer 类 B(X) ↪ Sha¹(Pic) = 0 ⇒ 整体化',190,502,{size:13.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：D4 与 E6
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'D₄ AND E₆ · INVOLUTIONS AND TORSORS'});
      txt2('D₄ Lemma 8.2：根对合 n = α∨(−1)；几何上 C_G(n) ≅ (SL₄²)/⟨(−I,−I,−I,−I)⟩；每个非中心对合被 q 杀死',1000,406,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('每陪集有正则半单代表 u，其环面 T 处处局部有理反转（Chebotarev 使有限多个位的 Frobenius 覆盖 W）',1000,438,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('E₆ Lemma 9.2：Borovoi 定理 + F₂ 上非退化二次型（E₆ 根格 det = 3 奇）给有理根对合 n，C_G(n) 型 A₁A₅',1000,470,{size:13.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('Lemma 9.3：generic D₄ 子群 D* 含 n 与 n′ = unu⁻¹；u = (un)u 分解为两个对合 ⇒ 被 q 杀死',1000,502,{size:13.5,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      // 底：回推
      rect(160,558,1590,194,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('FROM V₀ = R TO EVERY NONCENTRAL NORMAL SUBGROUP',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('每篇最后：V₀ = R 对所有 e ⇒ G(k)/G(k)^e = 1；Prop 2.3 给任意非中心 N 有限指数',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('取 e 为 G(k)/N 指数的倍数 ⇒ R = G(k)^e ⊆ N 且 R = δ_A⁻¹(P₀) ⇒ N 是开正规 W 的原像',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('A = ∅：V₀ = G(k)、R = G(k) ⇒ N = G(k)；全程不假设有限生成或闭性',192,698,{size:15,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('两篇对所有数域与所有全局函数域同时成立；归纳对限制标量因子逐因子进行',192,732,{size:15,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 家族与形式化 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：family
      rect(160,168,1590,164,{fill:'rgba(246,239,215,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE FAMILY 018 · TWO PAPERS, ONE CONJECTURE',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('数域版（2026-09-23）：Theorem 1.1 + 推论 1.2 正密度同余子群；补外型 A、D₄、E₆',192,240,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('全局函数域版（2026-10-05）：任意正特征（含 p = 2）的 Theorem 1.1；Harder 后只剩外型 A',192,274,{size:15.5,alpha:fadeIn(cl,.75,.5)});
      txt2('Lean：lean/docs 中暂无 018 条目；两篇都是手稿 · 本片只做内容梳理',192,310,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,.9,.5)});
      // 两卡
      cardFrame(160,344,780,166,cl,1.1,{label:'WHAT CHANGES IN POSITIVE CHARACTERISTIC'});
      txt2('幂映射不再局部可逆、局部 n 次幂不必开 ⇒ 两套参数表与局部幂根',190,418,{size:15,alpha:fadeIn(cl,1.2,.5)});
      txt2('加法回归不用 Furstenberg–Katznelson ⇒ 有限加法 Fourier 分析',190,442,{size:15,alpha:fadeIn(cl,1.35,.5)});
      txt2('特征 2：加法多项式、幂子域坐标、abelian 补集封闭条件',190,466,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('附录 A 的有限单群检验需额外覆盖 Suzuki–Ree 群',190,490,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      cardFrame(970,344,780,166,cl,1.9,{accent:true,label:'WHAT STAYS THE SAME'});
      txt2('有限指数 → 有限缺陷 V = V₀/R → 奇次除代数二择一 → 排除两者',1000,418,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('精确陪集近似（共轭幂乘积）与范数环面两件工具相同',1000,442,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('颜色不变概率律与共轭类条件相同；有限单群障碍结构相同',1000,466,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('次数归纳 + 四元数分解 + D₄ / E₆ 的约化思路一致',1000,490,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 三卡
      cardFrame(160,520,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('Theorem 1.1 已证',190,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('数域 + 全局函数域（含 p = 2）',190,620,{size:14.5,alpha:fadeIn(cl,2.6,.5)});
      txt2('无有效性界',190,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,520,510,146,cl,2.7,{label:'MECHANISM'});
      txt2('有限缺陷 V = V₀/R',730,594,{size:14.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('二择一：abelian 特征 / 单商',730,620,{size:14.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('精确陪集 + 范数环面',730,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,520,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('Lean 暂无 018',1270,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('lean/docs 无 018.md',1270,620,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('仅两篇手稿（未经同行评议）',1270,646,{size:14,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 018 · Margulis–Platonov over global fields · 2026-09 / 2026-10',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
