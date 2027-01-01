/* ============================================================
   第 016 期 · 阿贝尔簇上的 Zilber–Pink 与 Siegel 三维簇的曲线情形
   依据：
     preprints/The-Abelian-Zilber-Pink-Conjecture-September-24-2026/paper.pdf
     preprints/The-E-times-CM-Component-of-Zilber-Pink-for-Curves-in-A2-September-24-2026/paper.pdf
     preprints/Quaternionic-Division-Points-on-Curves-in-the-Siegel-Threefold-September-24-2026/paper.pdf
     preprints/Elliptic-Squares-and-Zilber-Pink-for-Curves-in-A2-September-24-2026/paper.pdf
   Lean：lean/docs 暂无 016
   ============================================================ */
window.STORY = {
  id:'016',
  duration:252,
  hudTitle:'论文讲解 · 016',
  hudEn:'PAPER EXPLAINER · UNLIKELY INTERSECTIONS',
  hudMarks:[[0,'⟨X⟩sp'],[12,'Theorem 1.1'],[42,'non-density'],[72,'sequence theorem'],[102,'tangent positivity'],[132,'all-high · Dill'],[162,'low factor'],[192,'optimal finite'],[224,'Lean 暂无']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',                    en:'',                                        meta:'',                                  line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',              en:'THE ABELIAN ZILBER–PINK THEOREM',          meta:'极大非典型 · 有限个',                  line1:'任意阿贝尔簇、任意余维：极大非典型子簇有限'},
    {t:42,  tag:'第二幕', roman:'II',  title:'非密度定理',          en:'THE NON-DENSITY THEOREM',                  meta:'Theorem 1.2 · A^{[r]}',              line1:'高余维非密度是全称的，这是证明的入口'},
    {t:72,  tag:'第三幕', roman:'III', title:'高度尺度与序列定理',  en:'HEIGHT SCALES AND A SEQUENCE THEOREM',     meta:'Lemma 2.4 · Theorem 2.3',            line1:'按高度尺度分解，归一化后得到序列定理'},
    {t:102, tag:'第四幕', roman:'IV',  title:'几何输入与切正性',    en:'GEOMETRIC INPUTS · TANGENT POSITIVITY',    meta:'Ax · 投影排除 · Prop 3.4',            line1:'Ax 定理与有限方向给出 Φ 邻域上的一致正性'},
    {t:132, tag:'第五幕', roman:'V',   title:'全高情形与 Dill 界',  en:"THE ALL-HIGH CASE · DILL'S INEQUALITY",    meta:'Lemma 4.1 · Theorem 4.3',            line1:'高度逐级更快时，直接套用广义 Vojta–Rémond'},
    {t:162, tag:'第六幕', roman:'VI',  title:'低因子与两测度比较',  en:'THE LOW FACTOR · TWO MEASURES',            meta:'Prop 5.3 · 6.1 · 7.1',               line1:'有界尺度：极小乘积、两测度比较与小截面'},
    {t:192, tag:'第七幕', roman:'VII', title:'最优子簇与收尾',      en:'OPTIMAL SUBVARIETIES · ENDGAME',           meta:'Prop 8.2 · 9.1 · Pink 约化',          line1:'乘积定理给矛盾，Barroero–Dill 给有限性'},
    {t:224, tag:'尾声',   roman:'VIII',title:'家族与形式化',        en:'THE FAMILY AND ITS FORMALIZATION',         meta:'四篇 · A2 曲线 · 无 Lean',            line1:'一篇主论文加三篇分支，覆盖 A2 的曲线情形'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`设 $A$ 是数域上的阿贝尔簇，$X\subseteq A$ 不可约。$X$ 含于唯一最小的特殊子簇 $S=\langle X\rangle_{\mathrm{sp}}$（挠陪集 $B+\tau$）。若 $Y$ 是 $X\cap T$ 的不可约分量、$T\subseteq S$ 特殊，且 $\dim Y>\dim X+\dim T-\dim S$，则称 $Y$ 非典型。本期讲 016 家族：主论文与三篇 $\mathcal A_2$ 曲线分支。`,
     en:String.raw`Let $A$ be an abelian variety over a number field and $X\subseteq A$ irreducible. Then $X$ lies in a smallest special subvariety $S=\langle X\rangle_{\mathrm{sp}}$ (a torsion coset $B+\tau$). A component $Y$ of $X\cap T$, with $T\subseteq S$ special, is atypical if $\dim Y>\dim X+\dim T-\dim S$. This episode covers 016: the main paper and three companion branches for curves in $\mathcal A_2$.`},
    {t:6.0,end:11.6,zh:String.raw`定理 1.1：对每个数域 $K$、每个阿贝尔簇 $A/K$ 与每个不可约子簇 $X\subseteq A_{\bar K}$，在 $S=\langle X\rangle_{\mathrm{sp}}$ 中的极大非典型子簇只有有限多个。等价地：存在有限多个真非典型子簇 $Y_1,\dots,Y_m\subsetneq X$，使每个非典型子簇都包含在某个 $Y_j$ 中。`,
     en:String.raw`Theorem 1.1: for every number field $K$, every abelian variety $A/K$ and every irreducible subvariety $X\subseteq A_{\bar K}$, there are only finitely many maximal atypical subvarieties of $X$ in $S=\langle X\rangle_{\mathrm{sp}}$. Equivalently: there are finitely many proper atypical $Y_1,\dots,Y_m\subsetneq X$ such that every atypical subvariety lies in some $Y_j$.`},
    {t:15.8,end:22.4,zh:String.raw`记号。特殊子簇即挠陪集 $B+\tau$：$B\subseteq A$ 是阿贝尔子簇，$\tau$ 是挠点。最小特殊子簇 $\langle X\rangle_{\mathrm{sp}}$ 存在且唯一：取维数最小的特殊子簇，再与任何其他这样的子簇相交；非空交的不可约分量仍是挠陪集。单调性：$Z\subseteq Z'$ 推出 $\langle Z\rangle_{\mathrm{sp}}\subseteq\langle Z'\rangle_{\mathrm{sp}}$。`,
     en:String.raw`Notation. A special subvariety is a torsion coset $B+\tau$, where $B\subseteq A$ is an abelian subvariety and $\tau$ is torsion. The smallest special subvariety $\langle X\rangle_{\mathrm{sp}}$ exists and is unique: take one of minimal dimension and intersect with any other; components of a nonempty intersection of torsion cosets are torsion cosets. Monotonicity: $Z\subseteq Z'$ implies $\langle Z\rangle_{\mathrm{sp}}\subseteq\langle Z'\rangle_{\mathrm{sp}}$.`},
    {t:23.0,end:30.4,zh:String.raw`非典型性只由维数判定：$Y\subseteq X\cap T$、$T\subseteq S$ 特殊，若 $\dim Y>\dim X+\dim T-\dim S$ 则非典型；极大性按包含取。维数计数说 $X$ 与 $T$ 在一般位置时交集恰为 $\dim X+\dim T-\dim S$ 维，因此超出预测的分量正是“非可信交”。`,
     en:String.raw`Atypicality is decided by dimensions alone: $Y\subseteq X\cap T$ with $T\subseteq S$ special is atypical when $\dim Y>\dim X+\dim T-\dim S$; maximality is by inclusion. A dimension count predicts $\dim(X\cap T)=\dim X+\dim T-\dim S$ in general position, so components exceeding the prediction are precisely the unlikely intersections.`},
    {t:31.2,end:41.4,zh:String.raw`定理不断言任何有效界：极大非典型的个数没有统一上界，也不给交点的高度或次数界；对 $A$ 不加单性、自同态或复乘假设。列表可以是空的；结论在任意数域、任意维数、任意余维成立。高余维的非密度（定理 1.2）是全称的，正是证明入口。`,
     en:String.raw`The theorem asserts no effective bound: the number of maximal atypical subvarieties is not bounded uniformly, and no height or degree bound for intersection points is given; no simplicity, endomorphism or CM hypothesis is imposed on $A$. The list can be empty; the result holds over any number field, in every dimension and every codimension. The universal high-codimension non-density of Theorem 1.2 is the entry point.`},
    {t:45.8,end:52.8,zh:String.raw`定理 1.2（非密度）：设 $A$ 是 $\bar{\mathbb Q}$ 上的阿贝尔簇，$X\subseteq A$ 不可约且不落在任何真挠陪集内。则 $X\cap A^{[\dim X+1]}$ 在 $X$ 中不 Zariski 稠密，其中 $A^{[r]}=\bigcup\{T\subseteq A\ \text{挠陪集}:\ \mathrm{codim}_A T\ge r\}$。`,
     en:String.raw`Theorem 1.2 (non-density): let $A$ be an abelian variety over $\bar{\mathbb Q}$ and $X\subseteq A$ irreducible, contained in no proper torsion coset. Then $X\cap A^{[\dim X+1]}$ is not Zariski dense in $X$, where $A^{[r]}$ is the union of all torsion cosets $T\subseteq A$ with $\mathrm{codim}_A T\ge r$.`},
    {t:53.2,end:60.4,zh:String.raw`从非密度到有限性：Barroero–Dill 的最优子簇约化把定理 1.1 化为最优子簇的有限性（命题 9.1）。关键是定理 1.2 对每个阿贝尔簇 $A$、每个子簇 $X$ 一致成立，而不只是对一个固定 $X$；证明由此从“一个 $X$ 的非密度”推进到“所有 $X$ 的有限性”。`,
     en:String.raw`From non-density to finiteness: the optimal-subvariety reduction of Barroero and Dill turns Theorem 1.1 into finiteness of optimal subvarieties (Proposition 9.1). The point is that Theorem 1.2 holds uniformly for every abelian variety $A$ and every subvariety $X$, not just for one fixed $X$; the proof thereby passes from non-density for one $X$ to finiteness for all $X$.`},
    {t:60.8,end:71.4,zh:String.raw`推论 1.3（有限秩平移交）：设 $\Gamma\subseteq A(\bar{\mathbb Q})$ 满足 $\dim_{\mathbb Q}(\Gamma\otimes\mathbb Q)<\infty$，$X$ 维数 $d$ 且不在真代数子群的真平移内，则 $(X(\bar{\mathbb Q})\cap A^{[d+1]}(\bar{\mathbb Q}))+\Gamma$ 在 $X$ 中不稠密；$d=1$ 时有限。这是 Pink 猜想 5.2 的阿贝尔情形，由 Pink 约化从定理 1.2 推出。`,
     en:String.raw`Corollary 1.3 (finite-rank translated intersections): let $\Gamma\subseteq A(\bar{\mathbb Q})$ satisfy $\dim_{\mathbb Q}(\Gamma\otimes\mathbb Q)<\infty$, and let $X$ of dimension $d$ lie in no translate of a proper algebraic subgroup. Then $(X(\bar{\mathbb Q})\cap A^{[d+1]}(\bar{\mathbb Q}))+\Gamma$ is not dense in $X$, and is finite for $d=1$. This is the abelian case of Pink's Conjecture 5.2, derived from Theorem 1.2 through Pink's reduction.`},
    {t:75.8,end:82.8,zh:String.raw`高度平方根可以不同阶。引理 2.4：对 $x_i\in A(\bar{\mathbb Q})$ 取子列后，存在同源 $\alpha:A\to\prod_{\ell}W_\ell$ 与尺度 $H_{i\ell}$，使坐标满足 $\|p_{i\ell}\|=O(\sqrt{H_{i\ell}})$，且相邻尺度比 $H_{i\ell}/H_{i\ell'}\to0$；至多一个尺度有界，置于最前并等于 1。`,
     en:String.raw`Square roots of heights need not be comparable. Lemma 2.4: after passing to a subsequence, there is an isogeny $\alpha:A\to\prod_{\ell}W_\ell$ and scales $H_{i\ell}$ such that the coordinates satisfy $\|p_{i\ell}\|=O(\sqrt{H_{i\ell}})$, with successive scale ratios $H_{i\ell}/H_{i\ell'}\to0$; at most one scale is bounded, placed first and equal to 1.`},
    {t:83.2,end:90.4,zh:String.raw`定义 2.2（序列数据）：每个因子 $\ell$ 给 $A_\ell$、非零阿贝尔子簇 $W_\ell\subseteq A_\ell$、不可约 $Y_\ell\subseteq A_\ell$ 与 $m_\ell\ge0$；标记点 $y_{i\ell}\in Y_\ell(\bar{\mathbb Q})$ 满足 $\dim_{y}Y_\ell\cap(y+W_\ell)\le m_\ell$ 与 $\|y_{i\ell}\|=O(\sqrt{H_{i\ell}})$。高因子要求 $H_{i\ell}\to\infty$，且每个 $g|_{W_\ell}\neq0$ 有 $\liminf\|g(y_{i\ell})\|/\sqrt{H_{i\ell}}>0$。`,
     en:String.raw`Definition 2.2 (sequence data): for each factor $\ell$ fix $A_\ell$, a nonzero abelian subvariety $W_\ell\subseteq A_\ell$, an irreducible $Y_\ell\subseteq A_\ell$ and $m_\ell\ge0$; marked points $y_{i\ell}\in Y_\ell(\bar{\mathbb Q})$ satisfy $\dim_{y}Y_\ell\cap(y+W_\ell)\le m_\ell$ and $\|y_{i\ell}\|=O(\sqrt{H_{i\ell}})$. High factors have $H_{i\ell}\to\infty$ and $\liminf\|g(y_{i\ell})\|/\sqrt{H_{i\ell}}>0$ for every $g|_{W_\ell}\neq0$.`},
    {t:91.2,end:101.4,zh:String.raw`定理 2.3（辅助序列定理）：给定序列数据，设 $V\subseteq\mathrm{Lie}(W)$ 是 $\mathrm{End}(A)_{\mathbb R}$ 中某个幂等元的像，$\Phi$ 为到 $V^\perp$ 的正交投影，$q_i=(y_{i\ell}/\sqrt{H_{i\ell}})$。则以下两条不能同时成立：$\mathrm{codim}_{\mathrm{Lie}(W)}V>\sum_\ell m_\ell$，且 $\|\Phi(q_i)\|\to0$。`,
     en:String.raw`Theorem 2.3 (auxiliary sequence theorem): given sequence data, let $V\subseteq\mathrm{Lie}(W)$ be the image of an idempotent in $\mathrm{End}(A)_{\mathbb R}$, let $\Phi$ be the orthogonal projection onto $V^\perp$, and put $q_i=(y_{i\ell}/\sqrt{H_{i\ell}})$. Then these two conditions cannot both hold: $\mathrm{codim}_{\mathrm{Lie}(W)}V>\sum_\ell m_\ell$, and $\|\Phi(q_i)\|\to0$.`},
    {t:105.8,end:112.8,zh:String.raw`几何输入之一是 Ax 的解析子群定理（解析子集形式见 [13, Theorem 5.3]）。引理 3.2（乘积切向障碍）：对复阿贝尔簇 $A_\ell$、子簇 $Z_\ell$ 与复线性 $g:\mathrm{Lie}(A)\to E$，若 $P_Z(g)=0$，则存在阿贝尔子簇 $C_\ell\subseteq A_\ell$，使 $\sum_\ell\dim_{z_\ell}Z_\ell\cap(z_\ell+C_\ell)>\mathrm{rank}(g|_{\oplus_\ell\mathrm{Lie}(C_\ell)})$。`,
     en:String.raw`Geometric input one is Ax's analytic-subgroup theorem, in the analytic-subset form of [13, Theorem 5.3]. Lemma 3.2 (product tangent obstruction): for complex abelian varieties $A_\ell$, subvarieties $Z_\ell$ and complex linear $g:\mathrm{Lie}(A)\to E$, if $P_Z(g)=0$ then there are abelian subvarieties $C_\ell\subseteq A_\ell$ with $\sum_\ell\dim_{z_\ell}Z_\ell\cap(z_\ell+C_\ell)>\mathrm{rank}(g|_{\oplus_\ell\mathrm{Lie}(C_\ell)})$.`},
    {t:113.2,end:120.4,zh:String.raw`几何输入之二是：固定母簇内测地最优子簇的方向只有有限多个（[13, Prop 6.1]，源自 Rémond）。引理 3.3（有限方向）：固定 $Y_\ell$ 后，存在有限多个阿贝尔子簇 $H_\ell$，使任何超过 $\mathrm{rank}\,g(\mathrm{Lie}(C))$ 的局部切交维数之和（差 $\varepsilon\in\{0,1\}$）都可用这些 $H_\ell$ 实现。`,
     en:String.raw`Geometric input two: geodesic-optimal subvarieties of a fixed parent variety have only finitely many directions ([13, Prop 6.1], after Rémond). Lemma 3.3 (finite directions): once the $Y_\ell$ are fixed there is a finite set of abelian subvarieties $H_\ell$ such that any sum of local tangent-intersection dimensions exceeding $\mathrm{rank}\,g(\mathrm{Lie}(C))$ by $\varepsilon\in\{0,1\}$ is matched using these $H_\ell$.`},
    {t:121.2,end:131.4,zh:String.raw`引理 3.1（投影排除）：在维数最小的反例中，不存在固定的 $C=\prod C_\ell\neq0$ 与非负整数 $a_\ell$，使 $\sum_\ell\dim_{y_{i\ell}}Y_\ell\cap(y_{i\ell}+C_\ell)\ge a_\ell$ 且 $\sum_\ell a_\ell\ge\mathrm{rank}(\Phi|_{\mathrm{Lie}(C)})$ 沿无限子列成立——否则商掉 $C$ 会得到维数更小的反例。`,
     en:String.raw`Lemma 3.1 (projection exclusion): in a counterexample of least dimension there are no fixed $C=\prod C_\ell\neq0$ and integers $a_\ell\ge0$ with $\sum_\ell\dim_{y_{i\ell}}Y_\ell\cap(y_{i\ell}+C_\ell)\ge a_\ell$ and $\sum_\ell a_\ell\ge\mathrm{rank}(\Phi|_{\mathrm{Lie}(C)})$ on an infinite subsequence — otherwise quotienting by $C$ yields a counterexample of smaller dimension.`},
    {t:135.8,end:142.8,zh:String.raw`命题 3.4（一致切向正性）：在投影排除下，存在 $\Phi$ 的邻域 $U$ 与下标 $i_0$，使对一切 $i\ge i_0$、$g\in U$ 与过标记点的子乘积 $Z=\prod Z_\ell$ 都有 $P_Z(g)>0$；并且 $P_Z(r)(\Delta_\Phi)>0$，其中 $\Delta g(v_1,\dots,v_r)=(g(v_j)-g(v_{j-1}))$，$r=\dim A+1$。`,
     en:String.raw`Proposition 3.4 (uniform tangent positivity): under projection exclusion there are a neighborhood $U$ of $\Phi$ and an index $i_0$ such that $P_Z(g)>0$ for all $i\ge i_0$, all $g\in U$ and all subproducts $Z=\prod Z_\ell$ through the marked points; moreover $P_Z(r)(\Delta_\Phi)>0$, where $\Delta g(v_1,\dots,v_r)=(g(v_j)-g(v_{j-1}))$ and $r=\dim A+1$.`},
    {t:143.2,end:150.4,zh:String.raw`引理 4.1：取有理盒子 $B\subseteq\mathrm{End}(A)_{\mathbb R}$。若 $P_Z$ 在 $B$ 上处处严格正，则 $P_Z(g)\ge\theta^{-1}D_Z^{-\omega_1}$。原因：$P_Z$ 是拉回 Hermitian 形式的顶交数，关于 $g$ 的坐标是 $2d$ 次整数值多项式；Newton 展开的有限差分是整数，系数分母整除 $(2n)!$，系数绝对值被 $D_Z$ 的固定幂界住。`,
     en:String.raw`Lemma 4.1: let $B\subseteq\mathrm{End}(A)_{\mathbb R}$ be a rational box. If $P_Z$ is strictly positive on $B$, then $P_Z(g)\ge\theta^{-1}D_Z^{-\omega_1}$. Reason: $P_Z$ is the top intersection number of the pullback Hermitian form, a degree-$2d$ polynomial in the coordinates of $g$ with integral values at integral arguments; its Newton finite differences are integers and coefficient denominators divide $(2n)!$, while the coefficients are bounded by a fixed power of $D_Z$.`},
    {t:151.2,end:161.4,zh:String.raw`定理 4.2（Dill 的广义不等式）：对固定射影簇 $X_1,\dots,X_s$（$s\ge2$）、权 $a_\ell$ 与 $N_a=\boxtimes_\ell L_\ell^{a_\ell}$，若 $P\otimes M^{-1}$ 由截面生成、其像为系数高度 $\le\sum_\ell a_\ell\delta_\ell$ 的多项式且在开集 $U'$ 上为同构，则对 $x\in U'(\bar{\mathbb Q})$ 与一切子乘积 $Z$，有 $(M^{\dim Z}\cdot Z)\ge\theta^{-1}\prod_\ell(\deg Z_\ell)^{-\omega}a_\ell^{\dim Z_\ell}$。`,
     en:String.raw`Theorem 4.2 (Dill's generalized inequality): for fixed projective varieties $X_1,\dots,X_s$ ($s\ge2$), weights $a_\ell$ and $N_a=\boxtimes_\ell L_\ell^{a_\ell}$, if $P\otimes M^{-1}$ is generated by sections whose images are polynomials of coefficient height at most $\sum_\ell a_\ell\delta_\ell$ and the map is an isomorphism on an open set $U'$, then for $x\in U'(\bar{\mathbb Q})$ and every subproduct $Z$ one has $(M^{\dim Z}\cdot Z)\ge\theta^{-1}\prod_\ell(\deg Z_\ell)^{-\omega}a_\ell^{\dim Z_\ell}$.`},
    {t:165.8,end:172.8,zh:String.raw`定理 4.3：定理 2.3 对全高数据成立。证明：取最小维反例；每个母簇 $Y_\ell$ 必正维（若是点，对恒等同态用非退化条件与 $H_{i\ell}\to\infty$ 矛盾）；取有理盒子 $B\ni\Phi$ 落在切正性邻域内；按所需精度用整数倍数平衡高度尺度，构造 $N_a$ 与 $P\otimes M^{-1}$，再让近似精度先于高度趋于零。`,
     en:String.raw`Theorem 4.3: Theorem 2.3 holds for all-high data. Proof: take a counterexample of least dimension; every parent $Y_\ell$ has positive dimension (a point would contradict the nondegeneracy condition for the identity with $H_{i\ell}\to\infty$); choose a rational box $B\ni\Phi$ inside a positivity neighborhood; balance the height scales by integer multipliers, build $N_a$ and $P\otimes M^{-1}$, and let the approximation accuracy tend to zero before the height grows.`},
    {t:173.2,end:180.4,zh:String.raw`有界尺度需要另一套论证。命题 5.3：取极小维数的辅助乘积后，对任意 $D,B$，凡在次数 $\le B$ 的扩域上定义且过 $y_{i\ell}$ 的超曲面都已包含 $Z_{i\ell}$；每个固定次数的方程有系数高度 $O(H_{i\ell})$ 的基；$y_{i\ell}$ 是 $Z_{i\ell}$ 的光滑点，余切空间由这些方程张成；低因子属于有限多个簇。`,
     en:String.raw`A bounded scale needs a different argument. Proposition 5.3: for minimal-dimension auxiliary products, for every $D,B$, any hypersurface over an extension of degree at most $B$ through $y_{i\ell}$ already contains $Z_{i\ell}$; the equations of each fixed degree have a basis of coefficient height $O(H_{i\ell})$; each $y_{i\ell}$ is smooth on $Z_{i\ell}$ with conormal space spanned by such equations; the low factor takes only finitely many values.`},
    {t:181.2,end:191.4,zh:String.raw`引理 5.4：低因子维数 $d_0>0$——若 $d_0=0$，则 $V$ 必须投影满 $\mathrm{Lie}(A_0)$，否则取正交补投影 $P\neq0$ 得 $P(p)=0$，而求值 $\mathrm{End}(A_0)_{\mathbb Q}\to H(A_0)$ 单射，迫使 $p$ 落在真挠陪集内。命题 6.1：在固定低因子上比较两个极限测度（乘积映射与连续差分映射），一处正密度、一处零密度，推出 $\liminf(\bar E^{\mathrm{id}+1}\cdot Z_i)/(M_i^2B_i)>0$。`,
     en:String.raw`Lemma 5.4: the low factor has $d_0>0$ — if $d_0=0$, then $V$ must project onto $\mathrm{Lie}(A_0)$; otherwise the orthogonal-complement projector $P\neq0$ gives $P(p)=0$, while evaluation $\mathrm{End}(A_0)_{\mathbb Q}\to H(A_0)$ is injective, forcing $p$ into a proper torsion coset. Proposition 6.1: comparing two limiting measures on the fixed low factor (product map versus consecutive-difference map), one of positive density and one of zero density, yields $\liminf(\bar E^{\mathrm{id}+1}\cdot Z_i)/(M_i^2B_i)>0$.`},
    {t:195.4,end:201.6,zh:String.raw`引理 6.2（小截面）：存在 $c>0$、整数 $n_i>0$ 与解消 $\pi_i:\tilde Z_i\to Z_i$，使 $\pi_i^*\bar E_i^{\otimes n_i}$ 有非零截面 $s_i$，满足 $\|s_i\|_{v,\sup}\le e^{-cn_iM_i^2}$（$v\mid\infty$）与 $\le1$（$v\nmid\infty$）。命题 7.1：这些小截面在标记点处给出一致正的加权消失指标；乘积定理于是给出过标记点的真因子。`,
     en:String.raw`Lemma 6.2 (small sections): there are $c>0$, integers $n_i>0$ and resolutions $\pi_i:\tilde Z_i\to Z_i$ such that $\pi_i^*\bar E_i^{\otimes n_i}$ has a nonzero section $s_i$ with $\|s_i\|_{v,\sup}\le e^{-cn_iM_i^2}$ for $v\mid\infty$ and $\le1$ otherwise. Proposition 7.1: these sections have a uniformly positive weighted vanishing index at the marked points; the product theorem then produces a proper factor through a marked point.`},
    {t:201.8,end:208.0,zh:String.raw`收尾（§8）：对指标层作相邻差分，得到两两相邻指标集合的公共不可约分量 $J=\prod J_\ell$；由乘积定理它是过标记点的真因子。引理 8.1 给出一致有界的定义域扩张次数与 $\deg J_\ell$；命题 8.2：极小乘积上的小截面不可能满足命题 7.1 的正指标结论——序列定理的反例被排除。`,
     en:String.raw`The endgame (§8): taking consecutive differences of the index loci produces a component $J=\prod J_\ell$ common to two adjacent levels; by the product theorem it is a proper factor through the marked point. Lemma 8.1 bounds the field extension degree and the degrees $\deg J_\ell$ uniformly; Proposition 8.2: small sections on a minimal product cannot satisfy the positive-index conclusion of Proposition 7.1, so the hypothetical counterexample is excluded.`},
    {t:208.2,end:214.2,zh:String.raw`命题 9.1（最优子簇有限）：用 Barroero–Dill [2, Theorem 1.9]：若对每个 $B\subseteq A$ 与每个不在真特殊子簇内的 $Z\subseteq B$，集合 $Z\cap B^{[\max\{\dim Z+1,\,\dim B-e\}]}$ 不稠密，则维数受限的子簇只有有限多个 defect $\le e$ 的最优子簇。定理 1.2 验证此假设。引理 9.2：极大非典型子簇必为最优。`,
     en:String.raw`Proposition 9.1 (finitely many optimal subvarieties): by Barroero–Dill [2, Theorem 1.9], if for every $B\subseteq A$ and every $Z\subseteq B$ contained in no proper special subvariety the set $Z\cap B^{[\max\{\dim Z+1,\ \dim B-e\}]}$ is not dense, then subvarieties of bounded dimension have only finitely many optimal subvarieties of defect at most $e$. Theorem 1.2 verifies the hypothesis. Lemma 9.2: every maximal atypical subvariety is optimal.`},
    {t:214.4,end:221.4,zh:String.raw`定理 1.1 的证明：写 $S=B+\tau$，平移 $-\tau$ 把问题化为 $A=B$；由命题 9.1 与引理 9.2，极大非典型有限且都真；从任何非典型出发沿严格包含的非典型链上升必终止于极大者；有限并是 $X$ 的真闭子集。dim $X=0$ 时无真非典型。推论 1.3 由 Pink 约化得到。`,
     en:String.raw`Proof of Theorem 1.1: write $S=B+\tau$; translation by $-\tau$ reduces to $A=B$; by Proposition 9.1 and Lemma 9.2 the maximal atypical subvarieties are finitely many and proper; from any atypical subvariety, a chain of strict atypical inclusions must terminate at a maximal one; their finite union is a proper closed subset of $X$. When $\dim X=0$ there are none. Corollary 1.3 follows from Pink's reduction.`},
    {t:225.8,end:232.8,zh:String.raw`016 家族：主论文证明任意维数的阿贝尔 Zilber–Pink（定理 1.1）与有限秩平移交（推论 1.3）；三篇分支论文处理 Siegel 三维簇 $\mathcal A_2$ 中的曲线——$E\times\mathrm{CM}$ 分支、四元数除点分支与椭圆平方分支，合起来给出 $\mathcal A_2$ 的完整曲线情形，不需要任何边界假设。`,
     en:String.raw`The 016 family: the main paper proves abelian Zilber–Pink in arbitrary dimension (Theorem 1.1) and finite-rank translated intersections (Corollary 1.3); three companion papers treat curves in the Siegel threefold $\mathcal A_2$ — the $E\times\mathrm{CM}$ branch, the quaternionic-division branch and the elliptic-square branch — together giving the full curve case in $\mathcal A_2$ without any boundary hypothesis.`},
    {t:233.6,end:240.4,zh:String.raw`$E\times\mathrm{CM}$ 分支：若 $C\subset\mathcal A_2$ 是定义于 $\bar{\mathbb Q}$ 的约化不可约闭曲线且 Hodge 一般（不在真特殊子簇内），则使 $A_s$ 同源于 $E_1\times E_2$、且至少一个因子有复乘的点 $s\in C(\bar{\mathbb Q})$ 只有有限多个。所有 CM 域、内同态序与同源次数都允许；两个因子都是 CM 也包含在内。`,
     en:String.raw`The $E\times\mathrm{CM}$ branch: if $C\subset\mathcal A_2$ is a reduced irreducible closed curve over $\bar{\mathbb Q}$ that is Hodge generic (contained in no proper special subvariety), then only finitely many $s\in C(\bar{\mathbb Q})$ have $A_s$ isogenous to $E_1\times E_2$ with at least one factor having complex multiplication. All CM fields, endomorphism orders and isogeny degrees are allowed; both factors CM is included.`},
    {t:241.2,end:247.0,zh:String.raw`另两篇分支：四元数除点——使 $\mathrm{End}_{\bar{\mathbb Q}}(A_s)\otimes\mathbb Q$ 是 $\mathbb Q$ 上不定四元数除代数（在 $\mathbb R$ 上成为 $M_2(\mathbb R)$）的点有限；椭圆平方——使 $A_s$ 同源于无复乘椭圆曲线平方的点有限。再与 André–Oort 及特殊曲线分类合用，即得 $\mathcal A_2$ 的 Zilber–Pink 曲线情形。`,
     en:String.raw`The other two branches: quaternionic division points — finitely many $s$ have $\mathrm{End}_{\bar{\mathbb Q}}(A_s)\otimes\mathbb Q$ an indefinite quaternion division algebra over $\mathbb Q$ (becoming $M_2(\mathbb R)$ over $\mathbb R$); elliptic squares — finitely many $s$ have $A_s$ isogenous to the square of a non-CM elliptic curve. Combined with André–Oort and the classification of special curves, this gives Zilber–Pink for curves in $\mathcal A_2$.`},
    {t:247.6,end:251.4,zh:String.raw`边界：不需要边界、约化或整基点的假设，但曲线情形要求 $C$ 为 Hodge 一般；主定理没有有效界。Lean 暂无 016：lean/docs 中尚无对应条目。手稿是原始研究数据，未经同行评议，本片只做内容梳理。`,
     en:String.raw`Limits: no boundary, reduction or integral-base-point hypothesis is needed, but the curve case requires $C$ to be Hodge generic; the main theorem gives no effective bound. Lean has no 016 yet: lean/docs contains no matching entry. The manuscript is raw research data, not peer-reviewed, and this film only organizes its content.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 190px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('X ⊂ S',960,560);ctx.restore();
      txt('论文讲解 · 016',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('阿贝尔簇中的 Zilber–Pink',960,452,68,lt,.15,{ls:.04});
      txt2('THE ABELIAN ZILBER–PINK CONJECTURE',960,524,{size:17,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(480,572,960,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('016 · 算术几何 / 非可信交 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('任意阿贝尔簇、任意余维：极大非典型子簇只有有限多个',960,714,{size:25,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE MAIN THEOREM · THEOREM 1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\#\bigl\{Y\subseteq X:\ Y\ \text{maximal atypical in }S=\langle X\rangle_{\mathrm{sp}}\bigr\}\ <\ \infty`,192,244,{size:20,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`Y\subseteq X\cap T\ \text{分量},\quad T\subseteq S\ \text{特殊}:\qquad \dim Y>\dim X+\dim T-\dim S`,192,288,{size:16,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 左：定义
      cardFrame(160,334,780,216,cl,1.0,{label:'SPECIAL SUBVARIETIES · TORSION COSETS'});
      mtex(String.raw`B+\tau:\quad B\subseteq A\ \text{阿贝尔子簇},\quad \tau\in A_{\mathrm{tors}}`,190,410,{size:13.5,alpha:fadeIn(cl,1.1,.5)});
      txt2('⟨X⟩sp = 包含 X 的最小特殊子簇：取维数最小者再与其它相交；交的分量仍是挠陪集',190,446,{size:14.5,alpha:fadeIn(cl,1.25,.5)});
      txt2('单调性：Z ⊆ Z′ ⇒ ⟨Z⟩sp ⊆ ⟨Z′⟩sp；非典型：Y 是 X∩T 的分量且 dim Y > dim X + dim T − dim S',190,480,{size:14.5,alpha:fadeIn(cl,1.4,.5)});
      txt2('极大 = 按包含极大；等价地存在有限真非典型 Y₁,…,Y_m 覆盖全部非典型',190,512,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：不断言
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'WHAT THE THEOREM DOES NOT ASSUME'});
      txt2('无度数或高度界：交点与定义域的次数可以任意大',1000,408,{size:15,alpha:fadeIn(cl,1.9,.5)});
      txt2('无单性、自同态、复乘假设；阿贝尔簇 A 可取任意维数',1000,442,{size:15,alpha:fadeIn(cl,2.05,.5)});
      txt2('无有效性：极大非典型的个数没有统一上界',1000,476,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,2.2,.5)});
      txt2('列表可以为空；在代数闭包上陈述，数域 K 任意',1000,510,{size:15,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：维数计数
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('DIMENSION COUNT · UNLIKELY INTERSECTIONS',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('维数计数：X 与 T 处于一般位置时周期交集应为 dim X + dim T − dim S 维；分量超出预测即“非典型”',192,636,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('Zilber 的非可信交原则；Pink 的半阿贝尔表述 [16, Conjecture 5.1]；Manin–Mumford（Raynaud）把点换成挠陪族',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('本文：数域上任意维数、任意余维的极大非典型有限性；与 016 家族的三篇 A₂ 分支互补',192,706,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('证明路线：高度尺度分解 → 辅助序列定理 → 切正性与两测度比较 → 乘积定理',192,738,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · 非密度定理 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.2
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE NON-DENSITY THEOREM · THEOREM 1.2',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`X\subseteq A\ \text{不在任何真挠陪集内}\quad\Longrightarrow\quad X\cap A^{[\dim X+1]}\ \text{在 }X\text{ 中不 Zariski 稠密}`,192,244,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('A^{[r]} = ⋃{T ⊆ A 挠陪集 : codim_A T ≥ r}；高余维形式，包含 [13, Thm 1.3] 的无条件情形',192,284,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('全称量词：对每个数域上的阿贝尔簇 A 与每个这样的不可约 X 同时成立',192,316,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：从非密度到有限性
      cardFrame(160,332,780,214,cl,1.1,{label:'FROM NON-DENSITY TO FINITENESS'});
      txt2('命题 2.5：辅助序列定理（§2）⇒ 定理 1.2，且对每个 A 一致',190,406,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,1.2,.5)});
      txt2('Barroero–Dill 最优子簇约化：非密度 ⇒ 最优子簇有限（命题 9.1）',190,440,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('引理 9.2：极大非典型子簇必为最优（optimal）',190,473,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('要点：不是固定一个 X 的非密度，而是对所有 A、所有 X 一致',190,505,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      txt2('故约化后，定理 1.1 与这个全称非密度命题等价',190,533,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：推论 1.3
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'COROLLARY 1.3 · FINITE-RANK TRANSLATIONS'});
      mtex(String.raw`\Gamma\subseteq A(\bar{\mathbb Q}),\qquad \dim_{\mathbb Q}(\Gamma\otimes\mathbb Q)<\infty`,1000,406,{size:13.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('X ⊆ A 维数 d，不在任何真代数子群的真平移内；则 (X(Q̄)∩A^{[d+1]}(Q̄)) + Γ 在 X 中不稠密',1000,442,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('d = 1 时该交是有限集；Γ 不必有限生成（含挠子群与除子闭包）',1000,474,{size:14,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('即 Pink 猜想 5.2 的阿贝尔代数点情形',1000,504,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.45,.5)});
      txt2('用 Pink 约化 [16, Theorem 5.3] 从定理 1.2 推得（§10）',1000,532,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：历史
      rect(160,556,1590,196,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('HISTORY · FROM TORSION POINTS TO COSETS',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('Manin–Mumford / Raynaud：挠点稠密的子簇 = 挠陪集；Viada（CM 幂、余维 2）· Rémond–Viada（去掉横截性）',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('Habegger–Pila（任意阿贝尔簇的曲线与商维数条件）· Barroero–Kühne–Schmidt（半阿贝尔）· Dogra–Pandit（有界次数）',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('高维此前需要商条件 dim π(X) = min{dim X, dim(A/B)}（或高度、横截性限制）；本文全部去掉',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('本文：任意维数、任意余维、无高度与横截性假设，但仍无有效界',192,732,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第三幕 · 高度尺度与序列定理 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：引理 2.4
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('HEIGHT SCALES · LEMMA 2.4',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\|x_i\|^2=H_i\to\infty\ \text{或}\ \text{有界};\qquad \alpha:A\xrightarrow{\sim}\prod_{\ell\in I}W_\ell,\quad H_{i\ell}/H_{i\ell'}\to0\ (\ell<\ell')`,192,240,{size:14,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\|p_{i\ell}\|=O(\sqrt{H_{i\ell}});\qquad \ell\ge1:\ \ \liminf_{i\to\infty}\frac{\|g(p_{i\ell})\|}{\sqrt{H_{i\ell}}}>0\quad(\forall\,g|_{W_\ell}\neq0)`,192,278,{size:14,alpha:fadeIn(cl,.8,.5)});
      txt2('至多一个尺度有界，置于最前并等于 1；每个尺度对应固定同源分解的一个因子；过程在维数下降中终止',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：定义 2.2
      cardFrame(160,346,780,204,cl,1.1,{label:'DEFINITION 2.2 · SEQUENCE DATA'});
      mtex(String.raw`A_\ell,\ 0\neq W_\ell\subseteq A_\ell,\ Y_\ell\subseteq A_\ell,\ m_\ell\ge0:\quad A=\prod_\ell A_\ell,\ \ W=\prod_\ell W_\ell`,190,420,{size:12.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('标记点 y_{iℓ} ∈ Y_ℓ(Q̄)：dim_{y} Y_ℓ∩(y+W_ℓ) ≤ m_ℓ，且 ‖y_{iℓ}‖ = O(√H_{iℓ})',190,456,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('高因子：相邻尺度比 → 0，H_{iℓ} → ∞，且对每个 g|_{W_ℓ} ≠ 0 有非退化下界',190,488,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('低因子（可选，置首）：W₀ = A₀，H_{i0} = 1，点最终避开每个真挠陪集',190,518,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：定理 2.3
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'THEOREM 2.3 · AUXILIARY SEQUENCE THEOREM'});
      mtex(String.raw`V=\mathrm{im}(e)\subseteq\mathrm{Lie}(W)\ (e^2=e),\qquad \Phi=\text{正交投影到 }V^\perp`,1000,420,{size:12.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`q_i=\bigl(y_{i\ell}/\sqrt{H_{i\ell}}\bigr)_{\ell\in I}\in H(A)`,1000,454,{size:13.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('以下两条不能同时成立：',1000,486,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`\mathrm{codim}_{\mathrm{Lie}(W)}V>\sum_{\ell\in I}m_\ell,\qquad \|\Phi(q_i)\|\to0`,1000,518,{size:13.5,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何核心
      rect(160,560,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THIS IS THE HEART OF THE PROOF',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('高度平方根不同阶：按尺度分解后逐级归一化，点向量有界；代数子群关系收敛到一个实自同态投影子 Φ，把点送到 0',192,630,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('引理 2.1（实同态代数）：Hom(G,G′)_R 作用于 Lie(G) 与 H(G)；f 固定且 ‖f(x_i)‖→0 ⇒ ‖P_{(ker f)⊥}(x_i)‖→0',192,666,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('定理 2.3 排除“高余维 + 归一化点被 Φ 压缩”同时发生；证明占 §3–§8：先全高（§4），再带低因子',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('假设反例取 dim A 最小，使投影排除与切正性可用；频率：所有估计对母簇与尺度一致',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 几何输入与切正性 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：几何输入
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('GEOMETRIC INPUTS · AX AND FINITE DIRECTIONS',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      txt2('Ax 解析子群定理 [1]（解析子集形式见 [13, Theorem 5.3]）：子群的解析子集落在有限个陪集的并中',192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('固定母簇内测地最优子簇的方向只有有限多个 [13, Proposition 6.1]（源自 Rémond [19, Lemmas 2.6, 3.2]）',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('二者合并 ⇒ 引理 3.2 的乘积切向障碍 ⇒ 引理 3.3 的有限方向 ⇒ 命题 3.4 的一致切向正性',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 3.2
      cardFrame(160,334,780,214,cl,1.1,{accent:true,label:'LEMMA 3.2 · PRODUCT TANGENT OBSTRUCTION'});
      txt2('复阿贝尔簇 A_ℓ、子簇 Z_ℓ ⊆ A_ℓ，Z = ∏Z_ℓ；复线性 g : Lie(A) → E（E 为 Hermitian 空间）',190,406,{size:14,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`P_Z(g)=0\ \Longrightarrow\ \exists\,C_\ell\subseteq A_\ell:\ \sum_{\ell}\dim_{z_\ell}Z_\ell\cap(z_\ell+C_\ell)>\mathrm{rank}\bigl(g|_{\oplus_\ell\mathrm{Lie}(C_\ell)}\bigr)`,190,444,{size:12.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('证明用 Ax：把 Ax 给的子群换成乘积子群，不降低切交维数；先选因子缩放使每个子群上的秩最大',190,480,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('推论：乘积子群 C = ∏C_ℓ 非零；这一步把“解析退化”变成“因子上可数的方向”',190,512,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：引理 3.1 与 3.3
      cardFrame(970,334,780,214,cl,1.9,{label:'LEMMAS 3.1 & 3.3 · FINITE DIRECTIONS'});
      txt2('3.3（有限方向）：固定 Y_ℓ 后存在有限集 H_ℓ 的乘积：若 Σd_ℓ 超 rank g(Lie(C)) 至少 ε，则可用 H_ℓ 实现',1000,406,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('3.1（投影排除）：最小维反例中不存在固定 C_ℓ 与 a_ℓ 满足 (3.1) 的无限子列',1000,440,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('否则商掉 C：局部纤维维数 m′_ℓ = m_ℓ + e_ℓ − a_ℓ，得维数更小的反例',1000,472,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('切正性失效 ⇒ 3.2 给 C_i ⇒ 3.3 固定方向 H ⇒ 3.1 排除（取 ε = 1）',1000,504,{size:14,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      txt2('故 Φ 的一个邻域 U 与下标 i₀ 使 P_Z(g) > 0 一致成立',1000,532,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：命题 3.4
      rect(160,558,1590,194,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('PROPOSITION 3.4 · UNIFORM TANGENT POSITIVITY',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`P_Z(g)>0\ \ (g\in U,\ i\ge i_0,\ Z=\prod_\ell Z_\ell\ni y_i);\qquad P_Z(r)\bigl(\Delta_\Phi\bigr)>0,\quad r=\dim A+1`,192,630,{size:14.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('Δg(v₁,…,v_r) = (g(v_j) − g(v_{j−1}))：对 r 个连续点用相邻差分，避免单点切线退化的干扰',192,666,{size:15,alpha:fadeIn(cl,3.15,.5)});
      txt2('作用：定理 2.3 的假设 (2.3) 在反例上迫使 P_Z(Φ) = 0；Prop 3.4 说 Φ 附近一致为正 ⇒ 矛盾',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('关键：正性在邻域 U 内一致，因此可以容忍对 Φ 的有理逼近误差（先定精度，再取大高度点）',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · 全高情形与 Dill 不等式 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：定理 4.2
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 4.2 · DILL’S GENERALIZED Vojta–Rémond INEQUALITY',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`X_1,\dots,X_s\ (s\ge2),\ \ a_\ell\ge1,\ \ N_a=\boxtimes_\ell L_\ell^{a_\ell},\ \ P=N_a^{t_1}:\ \ P\otimes M^{-1}\hookrightarrow N_a^{t_2}`,192,242,{size:13.5,alpha:fadeIn(cl,.6,.5)});
      txt2('像为多重次数 t₂a、系数高度 ≤ Σa_ℓδ_ℓ 的多项式，并在开集 U′ 上同构；对 x ∈ U′(Q̄) 与一切子乘积 Z：',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('各因子用分开的高度阈值（Dill；Ange 的先例）：把 Vojta 曲线方法 → Faltings → Rémond 的推广',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 4.1
      cardFrame(160,334,780,214,cl,1.1,{label:'LEMMA 4.1 · QUANTITATIVE POSITIVITY ON A BOX'});
      mtex(String.raw`B\subseteq\mathrm{End}(A)_{\mathbb R}\ \text{有理盒子}:\quad P_Z>0\ \text{于}\ B\ \Longrightarrow\ P_Z(g)\ge\theta^{-1}D_Z^{-\omega_1}`,190,406,{size:13.5,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      txt2('P_Z(g) 是拉回 Hermitian 形式的顶交数：关于 g 的坐标是 2d 次、在整点取整数值的多项式',190,442,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('Newton 展开的有限差分都是整数；系数分母整除 (2n)!（与 Z 无关）',190,476,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('系数绝对值被 D_Z 的固定幂界住：网格上 semipositive 形式被固定倍数 Ω 控制',190,510,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 右：定理 4.3
      cardFrame(970,334,780,214,cl,1.9,{accent:true,label:'THEOREM 4.3 · ALL-HIGH SEQUENCE DATA'});
      txt2('设全高数据违反定理 2.3，取 dim A 最小的反例：投影排除与切正性都可用',1000,406,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('母簇 Y_ℓ 必正维：若为点，对恒等同态用非退化条件与 H_{iℓ} → ∞ 矛盾',1000,440,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('取有理盒子 B ∋ Φ 且 B ⊂ U；引理 4.1 给 θ、ω₁，对所有子乘积一致',1000,474,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('按精度用整数倍数平衡高度尺度，构造 N_a 与 P⊗M^{−1}，再用 Dill 的不等式',1000,506,{size:14,alpha:fadeIn(cl,2.45,.5)});
      txt2('单因子时复制成两尺度 H_n/H_m → 0，用 g⊕g 与外部乘积极化，归入多因子情形',1000,534,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：为何全高较易
      rect(160,558,1590,194,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THE ALL-HIGH CASE IS THE EASIER HALF',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('高度平方根全趋于无穷且逐级更快 ⇒ 可以直接套用广义 Vojta–Rémond 不等式（Dill 的版本）',192,628,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('难点：乘子常数必须独立于对 Φ 的有理逼近精度；先定精度、再取足够大的高度，正好满足切正性的邻域要求',192,664,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('所有估计对固定母簇与盒子一致，不依赖序列下标、不依赖定义域次数',192,698,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('至此定理 2.3 对全高数据成立；带低因子的情形由下一幕处理',192,732,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 低因子与两测度比较 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：命题 5.3
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROPOSITION 5.3 · MINIMAL ADMISSIBLE PRODUCTS',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('取极小维数的辅助乘积：维数、定义域次数与次数界都由母簇控制——预设点的次数与高度可以任意大',192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('① 固定 D、B：任何在次数 ≤ B 扩域上定义且过 y_{iℓ} 的超曲面，已包含 Z_{iℓ}（引理 5.1 的系数高度界）',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('② 每个固定次数的方程有系数高度 O(H_{iℓ}) 的基，y_{iℓ} 光滑且余切空间被它们张成；③ 低因子属于有限多个簇',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 5.4
      cardFrame(160,346,780,204,cl,1.1,{label:'LEMMA 5.4 · THE LOW FACTOR IS POSITIVE-DIMENSIONAL'});
      txt2('若 d₀ = 0：低因子是固定点 p，标记点 y_{i0} = p 且 p 不在任何真挠陪集内',190,420,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('则 V 必须投影满 Lie(A₀)：取正交补投影 P ≠ 0，由 Pπ₀ = Pπ₀Φ 与小投影假设得 P(p) = 0',190,454,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('而求值 End(A₀)_Q → H(A₀) 单射：非零有理自同态把 p 送到挠点 ⇒ p 在真挠陪集内，矛盾',190,486,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('故低因子正维：零维情形已由全高部分覆盖',190,518,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,1.65,.5)});
      // 右：命题 6.1 与 7.1
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'PROPOSITIONS 6.1 & 7.1 · TWO MEASURES'});
      txt2('两测度比较：乘积映射给一个极限测度，连续差分映射给另一个（Bogomolov 证明中线，SUZ 等分布）',1000,420,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('在固定低因子的对角点：一个正密度、一个零密度 ⇒ 算术相交下界为正',1000,452,{size:14,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`\liminf_{i\to\infty}\frac{\bar E^{\mathrm{id}+1}\cdot Z_i}{M_i^2B_i}>0`,1000,488,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('命题 7.1：由该正性得到的小截面在标记点处有一致正的加权消失指标',1000,522,{size:14,alpha:fadeIn(cl,2.45,.5)});
      // 底：引理 6.2
      rect(160,560,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('LEMMA 6.2 · SMALL SECTIONS ON THE PRODUCT · ENDGAME IN §8',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\exists\,\pi_i:\tilde Z_i\to Z_i,\quad 0\neq s_i\in H^0\bigl(\tilde Z_i,\pi_i^*\bar E_i^{\otimes n_i}\bigr),\quad \|s_i\|_{v,\sup}\le e^{-cn_iM_i^2}\ (v\mid\infty),\ \le1\ (v\nmid\infty)`,192,632,{size:13,alpha:fadeIn(cl,3.0,.5)});
      txt2('小截面来自命题 6.1 与变分论证（Yuan 的算术 bigness，nef adelic 形式）；解消在光滑部分取同构',192,666,{size:15,alpha:fadeIn(cl,3.15,.5)});
      txt2('正加权消失指标 + 乘积定理 ⇒ 过标记点的真因子 J = ∏J_ℓ；引理 8.1 使 deg J_ℓ 与共轭数一致有界',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('命题 8.2：极小乘积上的小截面不可能满足命题 7.1 —— 与极小性矛盾，序列定理得证',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 最优子簇与收尾 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：命题 9.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('FROM THE SEQUENCE THEOREM TO FINITENESS · §9',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('命题 8.2 结束序列定理；命题 9.1 用 Barroero–Dill [2, Theorem 1.9] 从非密度得最优子簇有限',192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('假设：对每个 B ⊆ A 与每个不在真特殊子簇内的 Z ⊆ B，Z ∩ B^{[max{dim Z+1, dim B−e}]} 不稠密',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('则维数 ≤ dim X 的子簇只有有限多个 defect ≤ dim A 的最优子簇——定理 1.2 正是验证这一假设',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 9.2
      cardFrame(160,332,780,212,cl,1.1,{label:'LEMMA 9.2 · MAXIMAL ATYPICAL = OPTIMAL'});
      txt2('defect δ(Y) = dim Y − dim⟨Y⟩sp ≤ (dim T − dim Y) < dim S − dim X = δ(X)',190,406,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('若 Y ⊊ U ⊆ X 且 δ(U) ≤ δ(Y)，取 T′ = ⟨U⟩sp ⊆ S，C 为 X∩T′ 含 U 的分量',190,436,{size:14,alpha:fadeIn(cl,1.35,.5)});
      txt2('dim C ≥ dim U = dim T′ − δ(U) > dim T′ − δ(X) = dim X + dim T′ − dim S',190,466,{size:14,alpha:fadeIn(cl,1.5,.5)});
      txt2('⇒ C 是严格包含 Y 的非典型子簇，与极大性矛盾：极大非典型必为最优',190,496,{size:14,color:C.accent,weight:700,alpha:fadeIn(cl,1.65,.5)});
      txt2('与命题 9.1 合用 ⇒ 极大非典型子簇只有有限多个',190,526,{size:14,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：定理 1.1 的证明
      cardFrame(970,332,780,212,cl,1.9,{accent:true,label:'PROOF OF THEOREM 1.1'});
      txt2('写 S = B + τ：平移 −τ 把情形化为 A = B，保持维数与特殊子簇，X 变为特殊闭包为 B 的子簇',1000,406,{size:14,alpha:fadeIn(cl,2.0,.5)});
      txt2('每个非典型子簇可沿严格包含的非典型链上升，维数严格增大 ⇒ 必终止于极大者',1000,438,{size:14,alpha:fadeIn(cl,2.15,.5)});
      txt2('极大者有限且都真（若 X 自身非典型，见证的特殊子簇必含 ⟨X⟩sp = S，维数不等式不成立）',1000,470,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('有限并是 X 的真闭子集；dim X = 0 时无真非典型',1000,500,{size:14,alpha:fadeIn(cl,2.45,.5)});
      txt2('§10：Pink 约化 [16, Theorem 5.3] 由定理 1.2 推出推论 1.3（有限秩平移交）',1000,528,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：边界
      rect(160,554,1590,198,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('SCOPE · WHAT IS AND IS NOT CLAIMED',192,588,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('允许：任意阿贝尔簇（无单性、自同态、CM 假设）；交点与定义域次数、高度无界；平移族 Γ 秩有限但不要求有限生成',192,624,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('不断言：有效或一致的上界；极大非典型的显式判定；交点个数；也不做分类环面轨道之类的事情',192,660,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('位置：去掉商维数条件、横截性、高度与高度界限制；曲线的有限性已有 [13, 3]，A₂ 曲线由 016 家族三篇给出',192,696,{size:15,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      txt2('本文：数域上任意维数、任意余维的 abelian Zilber–Pink 完整证明，机制是“计数 → 刚性”',192,730,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 家族与形式化 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：家族
      rect(160,168,1590,164,{fill:'rgba(246,239,215,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE FAMILY 016 · ONE PRINCIPLE, FOUR PAPERS',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('主论文：任意维数、任意余维的阿贝尔 Zilber–Pink（定理 1.1）与有限秩平移交（推论 1.3）',192,240,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('三篇 A₂ 分支：E×CM 分支、四元数除点分支、椭圆平方分支 ⇒ 合起来给出 A₂ 的完整曲线情形（无边界假设）',192,274,{size:15.5,alpha:fadeIn(cl,.75,.5)});
      txt2('Lean：lean/docs 中暂无 016 条目（015 与 017 已有）；本片只梳理论文内容',192,310,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,.9,.5)});
      // 两卡
      cardFrame(160,344,780,166,cl,1.1,{label:'A₂ · THE E × CM COMPONENT'});
      txt2('C ⊂ A₂：约化不可约闭曲线，Hodge 一般（不在真特殊子簇内），定义于 Q̄',190,418,{size:15,alpha:fadeIn(cl,1.2,.5)});
      txt2('则 {s ∈ C(Q̄) : A_s 同源于 E₁×E₂ 且至少一个因子有 CM} 有限',190,442,{size:15,alpha:fadeIn(cl,1.35,.5)});
      txt2('允许所有 CM 域、内同态序、同源次数；两因子都 CM 也包含',190,466,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('无边界、约化、整基点假设（Daw–Orr 的有边界版本为特例）',190,490,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      cardFrame(970,344,780,166,cl,1.9,{accent:true,label:'A₂ · QUATERNIONIC & ELLIPTIC SQUARES'});
      txt2('四元数除点：End(A_s)⊗Q 为 Q 上不定四元数除代数（R 上为 M₂(R)）的点有限',1000,418,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('椭圆平方：A_s 同源于无复乘椭圆曲线平方的点有限',1000,442,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('再与 André–Oort 及特殊曲线分类合用 ⇒ A₂ 曲线的 Zilber–Pink（定理 1.3）',1000,466,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('三篇的机制：插值 + 局部算术 + 高度界，与主论文的计数→刚性路线平行',1000,490,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 三卡
      cardFrame(160,520,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('定理 1.1 已证',190,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('任意维数 · 任意余维',190,620,{size:14.5,alpha:fadeIn(cl,2.6,.5)});
      txt2('无有效性界',190,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,520,510,146,cl,2.7,{label:'MECHANISM'});
      txt2('高度尺度分解 → 序列定理',730,594,{size:14.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('切正性 + 两测度比较',730,620,{size:14.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('乘积定理 + 最优子簇约化',730,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,520,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('Lean 暂无 016',1270,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('lean/docs 无 016.md',1270,620,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('仅论文（未经同行评议）',1270,646,{size:14,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 016 · Zilber–Pink in abelian varieties and the Siegel threefold · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
