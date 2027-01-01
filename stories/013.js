/* ============================================================
   第 013 期 · 素数的加法不可分解性（Ostmann 逆 Goldbach 猜想）
   依据：
     preprints/the-additive-indecomposability-of-the-primes-September-24-2026/paper.pdf
     lean/docs/013.md · ComparatorChallenges/OstmannComplete.lean / OstmannPrimes.lean
   ============================================================ */
window.STORY = {
  id:'013',
  duration:248,
  hudTitle:'论文讲解 · 013',
  hudEn:'PAPER EXPLAINER · ADDITIVE NUMBER THEORY',
  hudMarks:[[0,'(A+B) △ P'],[12,'Theorem 1.1'],[42,'two infinite summands'],[72,'decorrelation'],[102,'coverage supply'],[132,'tree comparison'],[162,'transfers'],[194,'permutation average'],[224,'Lean 已收录']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                        meta:'',                                     line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',         en:'THE ADDITIVE INDECOMPOSABILITY OF THE PRIMES', meta:'|A|, |B| ≥ 2 ⇒ (A+B) △ P 无穷', line1:'任何素数的有限修改都不能写成两个非平凡集合之和'},
    {t:42,  tag:'第二幕', roman:'II',  title:'两无限和与残基支撑', en:'TWO INFINITE SUMMANDS AND RESIDUE SUPPORTS', meta:'筛法 · 平方根界 · 碰撞稳定', line1:'先把有限和排除，再把问题压到每个素数处的互补残基集'},
    {t:72,  tag:'第三幕', roman:'III', title:'平移特征去相关', en:'TRANSLATED CHARACTERS · QUADRATIC AND HIGHER ORDER', meta:'二次特征 · 高阶特征 · 混合相关', line1:'任何平移中心的乘性特征都不能持续偏置残基支撑'},
    {t:102, tag:'第四幕', roman:'IV',  title:'素数覆盖的供给', en:'PRIME COVERAGE · A POSITIVE L1 SUPPLY', meta:'γₚ = ‖gₚ‖₁/p · 局部算子 · 例外实特征', line1:'覆盖率给出正 L¹ 谱供给，并控制每个小素数上的局部算子'},
    {t:132, tag:'第五幕', roman:'V',   title:'有限域树比较',   en:'A FINITE-FIELD TREE COMPARISON', meta:'Lemma 6.1 · 四元组 · 环收缩 · ε_q', line1:'深度固定的二叉树图上，配对历史的期望相关趋于零'},
    {t:162, tag:'第六幕', roman:'VI',  title:'正统计量与二叉树传递', en:'A POSITIVE STATISTIC AND ITS BINARY-TREE TRANSFERS', meta:'半列表 · 幽灵素数 · ηₖ · Prop 7.1', line1:'构造非负统计量，用传递保留指数下界'},
    {t:194, tag:'第七幕', roman:'VII', title:'完成证明',       en:'ARITHMETIC COMPARISON AND PERMUTATION AVERAGING', meta:'坏赋值比例 · 对角界 · 置换平均', line1:'同一振幅用置换平均给出相反的上界'},
    {t:224, tag:'尾声',   roman:'VIII',title:'答案与边界',     en:'WHAT IS NOW PROVED — AND WHAT IS NOT', meta:'Ostmann 猜想 · 不用逆大筛 · Lean 已收录', line1:'从残基限制与素数覆盖直接推出矛盾'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[194.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`把素数集 $P$ 写成两个非负整数集合之和 $A+B$。Ostmann 在 1956 年猜想：只要 $A,B$ 各至少有两个元素，$A+B$ 就不可能只与 $P$ 相差有限多个元素。这就是逆 Goldbach 问题：素数集的加法不可分解性。`,
     en:String.raw`Write the prime set $P$ as a sumset $A+B$ of two sets of nonnegative integers. Ostmann conjectured in 1956 that if $A,B$ each have at least two elements, then $A+B$ cannot differ from $P$ by only finitely many elements. This is the inverse Goldbach problem: additive indecomposability of the primes.`},
    {t:6.0,end:11.6,zh:String.raw`定理 1.1 给出完整答案：对任意 $A,B\subseteq\mathbb N_0$，$|A|,|B|\ge2$，对称差 $(A+B)\triangle P$ 必为无穷集。它同时要求覆盖与排斥：$A+B$ 不能既包含所有充分大素数，又永远不产生合数；这不是密度陈述，也不是对某个给定分解的局部限制。`,
     en:String.raw`Theorem 1.1 gives the complete answer: for any $A,B\subseteq\mathbb N_0$ with $|A|,|B|\ge2$, the symmetric difference $(A+B)\triangle P$ is infinite. It requires both coverage and exclusion at once: $A+B$ cannot contain every sufficiently large prime while never producing a composite sum. This is not a density statement nor a local restriction on one given decomposition.`},

    {t:15.8,end:23.0,zh:String.raw`定理 1.1：若 $A,B\subseteq\mathbb N_0$ 满足 $|A|,|B|\ge2$，则 $(A+B)\triangle P$ 无限；等价地，$P$ 的任何有限修改都不是两个至少两元素集合的和集。特别地，若 $A+B$ 包含全部充分大素数，那么它必包含无穷多个合数——遗漏与多余必须同时被排除。`,
     en:String.raw`Theorem 1.1: if $A,B\subseteq\mathbb N_0$ satisfy $|A|,|B|\ge2$, then $(A+B)\triangle P$ is infinite; equivalently, no finite modification of $P$ is the sumset of two sets each with at least two elements. In particular, if $A+B$ contains all sufficiently large primes, it must contain infinitely many composite numbers — both omissions and excess have to be ruled out.`},
    {t:23.4,end:30.6,zh:String.raw`历史：Hornfeck 之后，Pomerance–Sárközy–Stewart、Hofmann–Wolke、Elsholtz 用筛法不断收紧限制；Elsholtz 把两个计数函数压到平方根尺度 $\frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2$，并排除三个非平凡和项。Green–Harper 提出逆大筛猜想作为充分条件；Hanson、Croot–Mao–Yip 研究局部限制；Croot–Mao–Pohoata–Yip 用加权熵迫使和mand与二次像有大交集。`,
     en:String.raw`History: after Hornfeck, Pomerance–Sárközy–Stewart, Hofmann–Wolke and Elsholtz sharpened the restrictions by sieve methods; Elsholtz pushed both counting functions to the square-root scale $\frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2$ and ruled out three nontrivial summands. Green–Harper proposed an inverse large-sieve conjecture as a sufficient condition; Hanson and Croot–Mao–Yip studied local restrictions; Croot–Mao–Pohoata–Yip used weighted entropy to force large intersections of the summands with quadratic images.`},
    {t:30.8,end:41.4,zh:String.raw`本文不走逆大筛分类的路线。反设 $(A+B)\triangle P$ 有限：在每个素数 $p$ 处，把 $A$ 与 $D=-B$ 的尾部剩余类分开，补成互补分划 $S_p\sqcup S_p^c$；碰撞估计说明两块几乎平分且各自近均匀。随后排除所有平移乘性特征的相关（二次、高阶），用素数覆盖得到正的 $L^1$ 谱供给，在有限域二叉树上比较配对历史，再用一个正统计量与传递保留指数下界，最后置换平均给出相反上界。`,
     en:String.raw`This paper avoids inverse-sieve classification. Suppose $(A+B)\triangle P$ is finite: at each prime $p$, separate the tail residue classes of $A$ and $D=-B$ and complete them to a complementary partition $S_p\sqcup S_p^c$; collision estimates show the two parts are almost balanced and nearly uniform. Then all translated multiplicative character correlations (quadratic and higher order) are ruled out, prime coverage yields a positive $L^1$ spectral supply, paired histories are compared on finite-field binary trees, a positive statistic with transfers retains an exponential lower bound, and permutation averaging yields the opposite upper bound.`},

    {t:45.8,end:52.8,zh:String.raw`先把有限和排除。引理 2.1（固定移位）：若每个充分大的 $c\in C$ 都使 $c+b_1,\dots,c+b_j$ 为素数，则 $C(Y)\ll_{b_1,\dots,b_j}Y/(\log Y)^j$，证明用大筛与 $p-j$ 个允许类的张量测试。若 $A$ 有限，两个移位给 $B(Y)\ll Y/(\log Y)^2$，而素数覆盖要求 $Y/\log Y\ll A(Y)B(Y)\le|A|B(Y)$，矛盾。所以两和都无限。`,
     en:String.raw`First eliminate finite summands. Lemma 2.1 (fixed shifts): if every sufficiently large $c\in C$ makes $c+b_1,\dots,c+b_j$ prime, then $C(Y)\ll_{b_1,\dots,b_j}Y/(\log Y)^j$, proved by the large sieve with tensor tests on the $p-j$ allowed classes. If $A$ were finite, two shifts give $B(Y)\ll Y/(\log Y)^2$, while prime coverage requires $Y/\log Y\ll A(Y)B(Y)\le|A|B(Y)$, a contradiction. So both summands are infinite.`},
    {t:53.2,end:60.4,zh:String.raw`于是只需证明定理 2.3：不存在无限集 $A,B$ 使 $(A+B)\triangle P$ 有限。取 $N$ 使充分大素数都在 $A+B$ 中且 $A+B$ 中充分大元素都是素数；令 $D=-B$。对每个素数 $p$，两集合 $\{a\bmod p:a\in A,\ a>p+N_*\}$ 与 $\{d\bmod p:d\in D,\ -d>p+N_*\}$ 不交（否则 $a-d$ 是大于 $p$ 的 $p$ 的倍数，却应为素数）。补成 $S_p\sqcup S_p^c=\mathbb F_p$，记 $\sigma_p=|S_p|/p$。`,
     en:String.raw`It remains to prove Theorem 2.3: there are no infinite sets $A,B$ with $(A+B)\triangle P$ finite. Choose $N$ so that all large primes lie in $A+B$ and all large elements of $A+B$ are prime; put $D=-B$. For each prime $p$, the sets $\{a\bmod p:a\in A,\ a>p+N_*\}$ and $\{d\bmod p:d\in D,\ -d>p+N_*\}$ are disjoint (otherwise $a-d$ is a multiple of $p$ exceeding $p$, yet must be prime). Complete to $S_p\sqcup S_p^c=\mathbb F_p$, and write $\sigma_p=|S_p|/p$.`},
    {t:60.8,end:71.4,zh:String.raw`引理 2.4（Elsholtz 平方根界）：$\frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2$。引理 2.5（碰撞稳定）：对 $Q=\sqrt X/(\log X)^{b+1}$ 与两尾部上的概率测度 $\mu,\nu$，$\sum_{p\le Q}\big[\log p(\|\mu_p-U_{S_p}\|_2^2+\|\nu_p-U_{S_p^c}\|_2^2)+\frac{\sigma_p^{-1}+(1-\sigma_p)^{-1}-4}{p}\big]\ll_b\log\log X$。非负失衡项控制 $(\sigma_p-\frac12)^2/p$：于是 $\sigma_p\approx\frac12$，两个测度在各自残基支撑上几乎均匀。`,
     en:String.raw`Lemma 2.4 (Elsholtz square-root bounds): $\frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2$. Lemma 2.5 (collision stability): for $Q=\sqrt X/(\log X)^{b+1}$ and probability measures $\mu,\nu$ on the two tails, $\sum_{p\le Q}\big[\log p(\|\mu_p-U_{S_p}\|_2^2+\|\nu_p-U_{S_p^c}\|_2^2)+\frac{\sigma_p^{-1}+(1-\sigma_p)^{-1}-4}{p}\big]\ll_b\log\log X$. The nonnegative imbalance term controls $(\sigma_p-\frac12)^2/p$: thus $\sigma_p\approx\frac12$, and both measures are nearly uniform on their residue supports.`},

    {t:75.8,end:82.8,zh:String.raw`下一步排除平移乘性特征的相关。命题 3.1（二次特征，平移中心可任意依赖 $p$）：$\sum_{T\le\log p\le 2T}\frac{\log p}{p}\max_{t\in\mathbb F_p}|\mathbb E_{x\in S_p}\chi_p(x-t)|=o(T)$。证明：一个放大的矩加 Poisson 求和（对多项式大小的系数阵列一致）先把许多素数逼到共同的有理中心；二次大筛再把两端的正比例尾部限制在少数二次核上；这些核的总体规模与碰撞估计矛盾。`,
     en:String.raw`Next, rule out correlations with translated multiplicative characters. Proposition 3.1 (quadratic characters, translating centres allowed to depend on $p$): $\sum_{T\le\log p\le 2T}\frac{\log p}{p}\max_{t\in\mathbb F_p}|\mathbb E_{x\in S_p}\chi_p(x-t)|=o(T)$. Proof: an amplified moment with Poisson summation, uniform over polynomial-sized coefficient arrays, first forces a common rational centre for many primes; the quadratic large sieve then confines positive fractions of the two tails to a few quadratic kernels, whose total size contradicts the collision estimate.`},
    {t:83.2,end:90.4,zh:String.raw`命题 4.1 处理所有高阶特征：对固定 $0<\alpha<\beta$，$\sum_{\alpha L\le\log\log p\le\beta L}\frac1p\max_{t\in\mathbb F_p,\ \lambda\ \mathrm{mult},\ \mathrm{ord}(\lambda)>2}|\mathbb E_{x\in S_p}\lambda(x-t)|=o(L)$。证明用反复的 Cauchy–Schwarz 传递：锚变量（anchor variables）一方面区分被复制的项，另一方面提供特征抵消，从而控制传递中出现的对角项。深度与常数在 $L\to\infty$ 前固定。`,
     en:String.raw`Proposition 4.1 treats all higher-order characters: for fixed $0<\alpha<\beta$, $\sum_{\alpha L\le\log\log p\le\beta L}\frac1p\max_{t\in\mathbb F_p,\ \lambda\ \mathrm{mult},\ \mathrm{ord}(\lambda)>2}|\mathbb E_{x\in S_p}\lambda(x-t)|=o(L)$. The proof uses repeated Cauchy–Schwarz transfers: anchor variables both distinguish the copied terms and supply the character cancellation needed to control the diagonal terms that arise. The depth and constants are fixed before $L\to\infty$.`},
    {t:90.8,end:101.4,zh:String.raw`推论 4.2（混合特征去相关）：令 $F_p(x)=\frac{1_{S_p}(x)-\sigma_p}{\sqrt{\sigma_p(1-\sigma_p)}}$，$g_p(v)=\sqrt p\,\mathbb E_{x\in\mathbb F_p}F_p(x)e_p(-vx)$。在 $\alpha L\le\log\log p\le\beta L$ 中除谐波质量 $o(L)$ 的素数外，一致地有 $\sigma_p=\frac12+o(1)$ 与 $\max_{a\in\mathbb F_p,\ \lambda\ \mathrm{mult}}|\mathbb E_v g_p(v)\lambda(v)e_p(av)|=o(1)$。也就是说，残基指示没有持续的乘性相位，归一化加性变换的乘性 Fourier 系数一致趋零。`,
     en:String.raw`Corollary 4.2 (mixed-character decorrelation): let $F_p(x)=\frac{1_{S_p}(x)-\sigma_p}{\sqrt{\sigma_p(1-\sigma_p)}}$ and $g_p(v)=\sqrt p\,\mathbb E_{x\in\mathbb F_p}F_p(x)e_p(-vx)$. Outside a set of primes of harmonic mass $o(L)$ in $\alpha L\le\log\log p\le\beta L$, one has uniformly $\sigma_p=\frac12+o(1)$ and $\max_{a\in\mathbb F_p,\ \lambda\ \mathrm{mult}}|\mathbb E_v g_p(v)\lambda(v)e_p(av)|=o(1)$. In other words, the residue indicator has no persistent multiplicative phase, and the multiplicative Fourier coefficients of its normalized additive transform vanish uniformly.`},

    {t:105.8,end:112.8,zh:String.raw`现在素数覆盖以“正 $L^1$ 供给”的形式进入。记 $\gamma_p=\frac1p\sum_{v\in\mathbb F_p}|g_p(v)|$。命题 5.1：存在绝对常数 $\delta_0>0$，使对所有充分大的 $L$，$\sum_{\substack{.05L\le\log\log p\le .9L\\ 1/3\le\sigma_p\le2/3\\ \gamma_p\ge\delta_0}}\frac1p\ge .15L$。证明反证：若 $\gamma_p$ 小的素数有大的谐波质量，就用它们稀疏的 Fourier 谱构造非负权；张量估计界住两和元素对上的权和，素数分布估计估值于大素数，覆盖强迫的下界与稀疏谱的上界不相容。`,
     en:String.raw`Now prime coverage enters as a positive $L^1$ supply. Put $\gamma_p=\frac1p\sum_{v\in\mathbb F_p}|g_p(v)|$. Proposition 5.1: there is an absolute $\delta_0>0$ such that for all large $L$, $\sum_{\substack{.05L\le\log\log p\le .9L\\ 1/3\le\sigma_p\le2/3\\ \gamma_p\ge\delta_0}}\frac1p\ge .15L$. Proof by contradiction: if primes with small $\gamma_p$ carried large harmonic mass, one builds a nonnegative weight from their sparse Fourier spectra; a tensor estimate bounds its sum over pairs of summand elements, a prime-distribution estimate evaluates its sum over large primes, and the lower bound forced by coverage is incompatible with the upper bound from sparse spectra.`},
    {t:113.2,end:120.4,zh:String.raw`局部算子也要控制。引理 5.2：对有利素数 $p$ 与 $|u|,|v|\le1.03$，$\|L_p(u,v)\|\le1+C/p$，$|U_p(u,v)|\le1+C/p$，且 $\|L_p(1,1)\|\le U_p(1,1)(1-\frac{1.6}{p})$，$U_p(1,1)=1+O(\epsilon_0/p)$。这个 $1-\frac{1.6}{p}$ 的严格收缩在传递中积累成指数代价。引理 5.3：在导子至多 $Q^b$ 的原始特征求和中，除至多一个 Page 例外实特征 $\chi^*$ 外，Landau–Page 无零区与零密度估计给出所需的一致素数等差数列公式。`,
     en:String.raw`Local operators must also be controlled. Lemma 5.2: for favorable primes $p$ and $|u|,|v|\le1.03$, $\|L_p(u,v)\|\le1+C/p$, $|U_p(u,v)|\le1+C/p$, and $\|L_p(1,1)\|\le U_p(1,1)(1-\frac{1.6}{p})$, $U_p(1,1)=1+O(\epsilon_0/p)$. This strict gain of $1-\frac{1.6}{p}$ accumulates into an exponential cost along the transfers. Lemma 5.3: among primitive characters of conductor at most $Q^b$, apart from at most one Page exceptional real character $\chi^*$, the Landau–Page zero-free region and zero-density estimates give the required uniform prime progression formula.`},
    {t:120.8,end:131.4,zh:String.raw`把尺度定为 $\log X=\exp L$、$R=\sqrt X$，取 $A_0=A\cap(R+N_*,X]$、$D_0=D\cap[-X,-R-N_*)$，并记 $\kappa_p=|S_p^c|/|S_p|=(1-\sigma_p)/\sigma_p$。在 $Y=X(\log X)^{40}$ 上应用引理 2.5（两尾部均匀测度的点质量 $\le(\log Y)^4/\sqrt Y$，素数截断 $>R$），得到 $\sum_{p\le R}(\kappa_p+\kappa_p^{-1}-2)\frac{\log p}{p}\ll L$ 以及 $\sum_{p\le R}\frac{|\log\kappa_p|}{p}\ll\sqrt L$：每个小素数处两块几乎平分，且 $A_0,D_0$ 的投影接近各自支撑上的均匀测度。`,
     en:String.raw`Set the scales $\log X=\exp L$, $R=\sqrt X$, and take $A_0=A\cap(R+N_*,X]$, $D_0=D\cap[-X,-R-N_*)$, writing $\kappa_p=|S_p^c|/|S_p|=(1-\sigma_p)/\sigma_p$. Applying Lemma 2.5 at $Y=X(\log X)^{40}$ (uniform measures on the two tails have point masses at most $(\log Y)^4/\sqrt Y$, and the prime cutoff exceeds $R$) gives $\sum_{p\le R}(\kappa_p+\kappa_p^{-1}-2)\frac{\log p}{p}\ll L$ and $\sum_{p\le R}\frac{|\log\kappa_p|}{p}\ll\sqrt L$: at every small prime the two parts are almost balanced, and the projections of $A_0,D_0$ are close to uniform on their supports.`},

    {t:135.8,end:142.8,zh:String.raw`第五幕把问题局部化到有限域。固定奇素数 $q$ 与 $U=\mathbb F_q^\times$；设 $g(0)=0$、$\mathbb E_{x\in\mathbb F_q}|g(x)|^2\le1$，定义 $\epsilon_q=\max_{\chi\in\widehat U,\ a\in\mathbb F_q}|\mathbb E_x g(x)\chi(x)e_q(ax)|\to0$。深度 $l$ 的图是一棵满二叉树，$r=2^l$ 个叶子取 $U$ 中值；每节点 $n$ 取频率 $s_n\in U$、单位常数 $C_{n,\pm},u_n$，并递归定义 $H_{n,\pm}=X_{n,\pm}C_{n,\pm}M_{n,\pm}$（$M_n$ 为后代叶子之积）、$p_n=\frac{s_{n,+}H_{n,-}-s_{n,-}H_{n,+}}{s_nu_n}$、$y_n=\frac{s_n}{D'H_{n,+}H_{n,-}}$、$y_{n,\pm}=\frac{s_{n,\pm}}{D'p_nu_nH_{n,\pm}}$；叶子权重是 $g(y_i)$ 或共轭之积，每个底层兄弟对取相反共轭。`,
     en:String.raw`The fifth act localizes the problem to finite fields. Fix an odd prime $q$ and $U=\mathbb F_q^\times$; assume $g(0)=0$, $\mathbb E_{x\in\mathbb F_q}|g(x)|^2\le1$, and define $\epsilon_q=\max_{\chi\in\widehat U,\ a\in\mathbb F_q}|\mathbb E_x g(x)\chi(x)e_q(ax)|\to0$. A diagram of depth $l$ is a full binary tree with $r=2^l$ leaves taking values in $U$; each node $n$ carries a frequency $s_n\in U$, unit constants $C_{n,\pm},u_n$, and recursively $H_{n,\pm}=X_{n,\pm}C_{n,\pm}M_{n,\pm}$ with $M_n$ the product of descendant leaves, $p_n=\frac{s_{n,+}H_{n,-}-s_{n,-}H_{n,+}}{s_nu_n}$, $y_n=\frac{s_n}{D'H_{n,+}H_{n,-}}$, $y_{n,\pm}=\frac{s_{n,\pm}}{D'p_nu_nH_{n,\pm}}$; leaf weights are products of $g(y_i)$ or conjugates, with opposite conjugations on every bottom sibling pair.`},
    {t:143.2,end:150.4,zh:String.raw`引理 6.1（树比较）：单个图中叶子独立均匀时 $\mathbb E|W|^2\le3r$。对两棵同深度图，把每边叶子分成 $b$ 个非空块并配对，令两边的叶子变量在“每对块乘积相等”的子群上均匀：若 $l\ge2$ 且 $b\le3r/4$，则 $|\mathbb E\,W_1W_2|\le C_l(\epsilon_q+q^{-1/4})=o_l(1)$，对所有单位参数与共轭选择一致（常数只依赖 $l$）。`,
     en:String.raw`Lemma 6.1 (tree comparison): for a single diagram with independent uniform leaves, $\mathbb E|W|^2\le3r$. For two diagrams of the same depth, partition each side's leaves into $b$ nonempty blocks and pair them, and give the leaf variables the uniform distribution on the subgroup where the products over each paired block agree: if $l\ge2$ and $b\le3r/4$, then $|\mathbb E\,W_1W_2|\le C_l(\epsilon_q+q^{-1/4})=o_l(1)$, uniformly in all unit parameters and conjugation choices (the constant depends only on $l$).`},
    {t:150.8,end:161.4,zh:String.raw`证明分三步。先做密度估计：暴露全部叶子之积（根参数在 $U$ 上均匀），再逐个节点分裂——给定父乘积与祖先分裂后，一侧子乘积仍在 $U$ 上均匀，指定子参数的条件概率至多 $2/(q-1)$。然后用四元组（quartet）分解与环收缩把两图的期望化成可乘的局部因子；仿射作用 $F(t)\mapsto F(at+b)$ 的算子界 $\mathbb E|TG|^2\le\epsilon_q^4+3q^{-1/2}$ 控制单点相关，其中每个非恒等仿射映射至多有两个有序表示。整个估计只要求概率 $L^2$ 界与混合特征相关，不要求 $g$ 逐点有界——这正是后面局部测试 $F_p$ 所需要的。`,
     en:String.raw`The proof has three steps. First a density estimate: expose the product of all leaves (the root argument is uniform on $U$), then split node by node — given the parent product and ancestor splits, one child product is still uniform on $U$, so any prescribed child argument has conditional probability at most $2/(q-1)$. Next, a quartet decomposition and cycle contraction reduce the two-diagram expectation to multiplicative local factors; the affine-action operator bound $\mathbb E|TG|^2\le\epsilon_q^4+3q^{-1/2}$ controls single-point correlations, using that every nonidentity affine map has at most two ordered representations. The whole estimate needs only a probability $L^2$ bound and mixed-character correlations, not pointwise boundedness of $g$ — exactly what the local tests $F_p$ provide.`},

    {t:165.8,end:172.8,zh:String.raw`第六幕构造正统计量。令 $\log X=2G_0+2^{k+1}h$，$h=e^{.01L}$，$z=k^4$，$m=2^{\lfloor zL/2\rfloor}$，$r_j=2^{j-1}$，$A'=A\cap[X^{9/10},X]$。由命题 5.1 的区块化，存在对数格 $[G_0,G_0+h]$ 使其中有利素数（$1/3\le\sigma_p\le2/3$、$\gamma_p\ge\delta_0$）的 $\frac{\log p}{p}$ 权至少 $c_0h$。对有利素数令 $\tilde g_p(b)=g_p(b)/|g_p(b)|$（$g_p(b)=0$ 时为 0），$\tilde F_p$ 为其逆变换，则 $\mathbb E_x\tilde F_p=0$、$\mathbb E_x|\tilde F_p|^2\le1$，且 $\mathbb E_{x\in S_p}\tilde F_p(x)\ge\delta_0/\sqrt2$；于是存在整数中心 $G$ 使某个对数格内 $\mathbb E_{p}\tilde F_p(a)\ge c_1>0$ 对所有 $a\in A'$ 成立。`,
     en:String.raw`The sixth act builds a positive statistic. Let $\log X=2G_0+2^{k+1}h$ with $h=e^{.01L}$, $z=k^4$, $m=2^{\lfloor zL/2\rfloor}$, $r_j=2^{j-1}$, and $A'=A\cap[X^{9/10},X]$. By block decomposition from Proposition 5.1, some log-block $[G_0,G_0+h]$ has favorable primes ($1/3\le\sigma_p\le2/3$, $\gamma_p\ge\delta_0$) of total $\frac{\log p}{p}$-weight at least $c_0h$. For favorable primes set $\tilde g_p(b)=g_p(b)/|g_p(b)|$ (and $0$ if $g_p(b)=0$), with inverse transform $\tilde F_p$; then $\mathbb E_x\tilde F_p=0$, $\mathbb E_x|\tilde F_p|^2\le1$, and $\mathbb E_{x\in S_p}\tilde F_p(x)\ge\delta_0/\sqrt2$. Hence some integer centre $G$ gives a log-cell with $\mathbb E_{p}\tilde F_p(a)\ge c_1>0$ for every $a\in A'$.`},
    {t:173.2,end:181.0,zh:String.raw`一个半列表由这些独立位置组成：一个 giant（先验 $\mu_G$、测试 $\tilde F_p$）；$m/2$ 个 bulk 位置（先验 $\propto1/p$，$.004L\le\log\log p\le .006L$）；$m/2$ 个 spectator 位置（在 $.0005L\le\log\log p\le .001L$ 的一个谐波质量 $\gg L$ 的子集上，推论 4.2 一致成立）；以及对每个类型 $j=1,\dots,k$，三个 top 位置与两个 compensation 位置，各带对数格先验 $\propto\phi(\log p-c)/p$。对数格中心、目标对数 $J$ 与 $w_j$ 逐层选取，使 bulk 与 top 位置被“保护”且 $J\asymp h$、$w_j=(2^{k-j}+o(1))J$。`,
     en:String.raw`A half-list consists of these independent positions: one giant (prior $\mu_G$, test $\tilde F_p$); $m/2$ bulk positions (prior $\propto1/p$ on $.004L\le\log\log p\le .006L$); $m/2$ spectator positions (on a subset of $.0005L\le\log\log p\le .001L$ of harmonic mass $\gg L$ where Corollary 4.2 holds uniformly); and, for each type $j=1,\dots,k$, three top positions and two compensation positions, each with log-cell prior $\propto\phi(\log p-c)/p$. Cell centres and target log sums $J,w_j$ are chosen level by level so that bulk and top positions are protected and $J\asymp h$, $w_j=(2^{k-j}+o(1))J$.`},
    {t:181.4,end:193.4,zh:String.raw`定义 $\eta_l=\mathbb E_{d,I_l}\sum_{0<|s|\le V_l}G_R(s/d)A_l(s)$，其中 $V_l=\exp(E_l)$、$E_l=\Delta_0+\sum_{j\le l}\Delta_j+2^l\sqrt m$。初始下界 $\eta_0\ge e^{-B_*m}$ 来自 Poisson 求和与正统计量。传递步骤：对状态 $(H_+,H_-)$ 与频率 $s$，和遍 $v,w$，独立抽 $u$，取 $p=\frac{vH_--wH_+}{su}$（只保留正整数），两子状态为 $(p,u,H_\pm)$，右子系数取共轭，乘 $u\phi(\log p-G)$。命题 7.1：单赋值 $\mathbb E\sum G|A_l(s)|^2\le\exp(r(\Delta_0+Cm))+o_k(m)$；若一对赋值的重叠图连通分量数 $\le3r/4$，则 $|\mathbb E\sum GK\,A_l^{(1)}(s)\overline{A_l^{(2)}(s)}|\le\exp(-\omega_k(m))$，其中 $\omega_k(m)/m\to\infty$；二者都对允许的匹配与置换一致。`,
     en:String.raw`Define $\eta_l=\mathbb E_{d,I_l}\sum_{0<|s|\le V_l}G_R(s/d)A_l(s)$, where $V_l=\exp(E_l)$ and $E_l=\Delta_0+\sum_{j\le l}\Delta_j+2^l\sqrt m$. The initial lower bound $\eta_0\ge e^{-B_*m}$ comes from Poisson summation and the positive statistic. The transfer step: from state $(H_+,H_-)$ and frequency $s$, sum over $v,w$, sample $u$ independently, form $p=\frac{vH_--wH_+}{su}$ (keep only positive integers), let the two child states be $(p,u,H_\pm)$, conjugate the right child coefficient, and multiply by $u\phi(\log p-G)$. Proposition 7.1: for one assignment $\mathbb E\sum G|A_l(s)|^2\le\exp(r(\Delta_0+Cm))+o_k(m)$; if a pair of assignments has an overlap graph with at most $3r/4$ connected components, then $|\mathbb E\sum GK\,A_l^{(1)}(s)\overline{A_l^{(2)}(s)}|\le\exp(-\omega_k(m))$, where $\omega_k(m)/m\to\infty$; both hold uniformly over allowed matchings and permutations.`},

    {t:197.8,end:205.0,zh:String.raw`第七幕证明命题 7.1：先积分顶部的 giants，解掉内部小素数条件，再把 bulk 素数换成实对数坐标与独立单位剩余，保留实权与频率测试；成对估计用带符号的 spectator 相关；范数估计逐项取绝对值但保留频率整除以控制历史求和。算术上唯一可能漏掉的是 Page 例外：引理 8.1 指出至多有一个导子 $\le\exp(\exp(\mu L))$ 的原始实特征 $\chi^*$ 带实零点 $\beta^*<1$，它在素数等差数列公式中作为单独一项保留，其余误差为 $O(\exp(-ce^{\delta L}))$。`,
     en:String.raw`The seventh act proves Proposition 7.1: first integrate the top giants, resolve the internal small-prime conditions, then replace bulk primes by real log coordinates and independent unit residues, keeping real weights and frequency tests; the paired estimate uses signed spectator correlations, and the norm estimate takes absolute values termwise while retaining frequency divisibility to control the sum over histories. The only possible arithmetic omission is the Page exception: Lemma 8.1 shows at most one primitive real character $\chi^*$ of conductor $\le\exp(\exp(\mu L))$ carries a real zero $\beta^*<1$, retained as a separate term in the prime progression formula, with all other errors $O(\exp(-ce^{\delta L}))$.`},
    {t:205.4,end:213.0,zh:String.raw`要控制对角项，先数“坏”赋值对：在层级 $l$ 令 $r=2^l$，若重叠图有超过 $3r/4$ 个连通分量就称坏（$l=0,1$ 时全坏）。固定第一组赋值，坏的第二组数满足 $N_{\mathrm{bad}}(r,m)\le(m!)^r\exp((\frac14\log r+C)rm+O_k(1))$，因为在 $t$ 个分量下用 $\sum(a_i-1)=r-t<r/4$ 与 $(a_i m)!\le(m!)^{a_i}a_i^{a_i m}$。于是坏对的比例至多 $\exp((-\frac34\log r+C)rm+O_k(1))$。结合单赋值界与配对界，步 $j$ 的对角贡献满足 $D_j\le\exp\{-\Delta_j+r_j\Delta_0+(\log z+\frac14\log r_j+C)m+o_k(m)\}+\exp(-\omega_k(m))$。`,
     en:String.raw`To control the diagonal, first count bad pairs of assignments: at level $l$ put $r=2^l$; a pair is bad if its overlap graph has more than $3r/4$ connected components (all pairs are bad for $l=0,1$). For a fixed first assignment, the number of bad second assignments satisfies $N_{\mathrm{bad}}(r,m)\le(m!)^r\exp((\frac14\log r+C)rm+O_k(1))$, using $\sum(a_i-1)=r-t<r/4$ over $t$ components and $(a_i m)!\le(m!)^{a_i}a_i^{a_i m}$. Hence the fraction of bad pairs is at most $\exp((-\frac34\log r+C)rm+O_k(1))$. Combining the one-assignment and pair bounds, the diagonal contribution at step $j$ is at most $D_j\le\exp\{-\Delta_j+r_j\Delta_0+(\log z+\frac14\log r_j+C)m+o_k(m)\}+\exp(-\omega_k(m))$.`},
    {t:213.4,end:223.4,zh:String.raw`传递把下界一路保留：若 $|\eta_{j-1}|\ge\exp(-Br_jm)$ 且参数使 $D_j\le\frac12e^{-c_g}|\eta_{j-1}|^2$，则 $|\eta_j|\ge\frac12e^{-c_g}|\eta_{j-1}|^2$，归纳得 $-\log|\eta_j|\le2^jB_*m+(2^j-1)(c_g+\log2)<B2^jm$。最后对 $rm$ 个 bulk 变量置换平均：$A^{\mathrm{sym}}(s)=\frac1{(rm)!}\sum_{\pi\in S_{rm}}A_k^\pi(s)$，由 Cauchy–Schwarz $|\eta_k|^2\ll V_k\mathbb E\sum_s|A^{\mathrm{sym}}(s)|^2$。展开成有序置换对：坏对占比按上式界住，好对用命题 7.1 的 $e^{-\omega_k(m)}$，得 $|\eta_k|^2\le\exp\{E_k+r(\Delta_0+(-\frac34\log r+C)m)\}+o_k(m)+e^{-\omega_k(m)}$。取 $k$ 充分大再令 $L\to\infty$，右端 $\le\exp(-(2B+1)rm)$，与 $|\eta_k|^2\ge\exp(-2Brm)$ 矛盾。`,
     en:String.raw`The transfers retain the lower bound: if $|\eta_{j-1}|\ge\exp(-Br_jm)$ and the parameters give $D_j\le\frac12e^{-c_g}|\eta_{j-1}|^2$, then $|\eta_j|\ge\frac12e^{-c_g}|\eta_{j-1}|^2$, and induction gives $-\log|\eta_j|\le2^jB_*m+(2^j-1)(c_g+\log2)<B2^jm$. Finally average over permutations of the $rm$ bulk variables: $A^{\mathrm{sym}}(s)=\frac1{(rm)!}\sum_{\pi\in S_{rm}}A_k^\pi(s)$, and Cauchy–Schwarz gives $|\eta_k|^2\ll V_k\mathbb E\sum_s|A^{\mathrm{sym}}(s)|^2$. Expanding into ordered pairs of permutations, bad pairs are bounded by the fraction above and good pairs by the $e^{-\omega_k(m)}$ bound of Proposition 7.1, yielding $|\eta_k|^2\le\exp\{E_k+r(\Delta_0+(-\frac34\log r+C)m)\}+o_k(m)+e^{-\omega_k(m)}$. Choosing $k$ sufficiently large and then $L\to\infty$, the right side is at most $\exp(-(2B+1)rm)$, contradicting $|\eta_k|^2\ge\exp(-2Brm)$.`},

    {t:227.8,end:234.5,zh:String.raw`把证明串起来：定理 1.1 说明对任意 $A,B\subseteq\mathbb N_0$，$|A|,|B|\ge2$，对称差 $(A+B)\triangle P$ 必为无穷集。证明先排除有限和，再把两无限和的假设压到每个素数 $p$ 处的互补残基支撑 $S_p\sqcup S_p^c$（碰撞稳定给 $\sigma_p\approx\frac12$ 与近均匀性），排除所有平移乘性特征相关，用素数覆盖取得正 $L^1$ 谱供给，在有限域二叉树中比较配对历史，构造正统计量并用传递保留指数下界，最后由置换平均给出相反上界。`,
     en:String.raw`Putting the proof together: Theorem 1.1 says that for any $A,B\subseteq\mathbb N_0$ with $|A|,|B|\ge2$, the symmetric difference $(A+B)\triangle P$ is infinite. The proof first eliminates finite summands, then reduces two infinite summands to complementary residue supports $S_p\sqcup S_p^c$ at each prime $p$ (collision stability gives $\sigma_p\approx\frac12$ and near-uniformity), rules out all translated multiplicative character correlations, extracts a positive $L^1$ spectral supply from prime coverage, compares paired histories on finite-field binary trees, builds a positive statistic and preserves an exponential lower bound through transfers, and finally obtains the opposite upper bound by permutation averaging.`},
    {t:234.9,end:241.5,zh:String.raw`边界也要说清：证明不需要 Green–Harper 的一般逆大筛猜想，也不声称任何一般分类定理；深度 $k$ 与所有常数在大尺度 $L\to\infty$ 前固定；Page 例外实特征至多一个，单独保留而不影响结论。结论本身不含任何密度条件，也不依赖对给定分解的局部限制。手稿是原始研究数据，未经同行评议，本片只做内容梳理。`,
     en:String.raw`Limits of the claim: the proof does not need the general inverse large-sieve conjecture of Green–Harper, nor does it assert any general classification theorem; the depth $k$ and all constants are fixed before the large scale $L\to\infty$; there is at most one Page exceptional real character, retained separately without affecting the conclusion. The statement itself carries no density condition and no local restriction on a given decomposition. The manuscript is raw research data, not peer-reviewed; this film only organizes the content.`},
    {t:241.9,end:247.4,zh:String.raw`这个结果家族已被 Lean 形式化收录：lean/docs/013.md 说明 Ostmann 逆 Goldbach 定理与两无限和形式均已形式化，比较器为 OstmannComplete.lean 与 OstmannPrimes.lean。这也意味着「任何素数的有限修改都加法不可分解」已有一份可机器核验的证明。`,
     en:String.raw`This result family is covered by Lean: lean/docs/013.md states that Ostmann's inverse Goldbach theorem and its two-infinite-summands form are formalized, with comparators OstmannComplete.lean and OstmannPrimes.lean. This also means there is now a machine-checkable proof that no finite modification of the primes is additively decomposable.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 200px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('A + B',960,560);ctx.restore();
      txt('论文讲解 · 013',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('素数的加法不可分解性',960,452,78,lt,.15,{ls:.05});
      txt2('THE ADDITIVE INDECOMPOSABILITY OF THE PRIMES',960,524,{size:20,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(540,572,840,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('013 · 加性数论 / 逆 Goldbach 问题 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('Ostmann 猜想：素数的任何有限修改都不是非平凡集合之和集',960,714,{size:27,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2("OSTMANN'S CONJECTURE · THEOREM 1.1",192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`A,B\subseteq\mathbb N_0,\quad |A|,|B|\ge2\ \Longrightarrow\ (A+B)\triangle P\ \text{is infinite}`,192,252,{size:25,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{等价地：素数集 }P\text{ 的每个有限修改都不是两个非平凡集合的和集}`,192,292,{size:19,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：同时覆盖与排斥
      cardFrame(160,334,780,216,cl,1.0,{label:'COVERAGE AND EXCLUSION AT ONCE'});
      mtex(String.raw`P\cap(N,\infty)\subseteq A+B,\qquad (A+B)\cap(N,\infty)\subseteq P\quad(\text{假设})`,190,400,{size:18,alpha:fadeIn(cl,1.1,.5)});
      txt2('结论同时否定两件事：遗漏素数，或产生合数',190,440,{size:17,weight:700,alpha:fadeIn(cl,1.25,.5)});
      mtex(String.raw`\text{非密度陈述；也不只是对某个给定分解的局部限制}`,190,478,{size:18,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('推论：若 A+B 含所有充分大素数，它必含无穷多合数',190,516,{size:16.5,color:C.accent,alpha:fadeIn(cl,1.55,.5)});
      // 右：有限和先排除
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'FINITE SUMMANDS DIE FIRST · LEMMA 2.2'});
      mtex(String.raw`\text{引理 2.1：}c+b_1,\dots,c+b_j\ \text{素数}\ \Rightarrow\ C(Y)\ll\frac{Y}{(\log Y)^j}`,1000,398,{size:18,alpha:fadeIn(cl,1.9,.5)});
      mtex(String.raw`\text{两移位}\ \Rightarrow\ B(Y)\ll\frac{Y}{(\log Y)^2}\ \text{但覆盖要求}\ \frac{Y}{\log Y}\ll|A|B(Y)`,1000,440,{size:18,color:C.soft,alpha:fadeIn(cl,2.05,.5)});
      mtex(String.raw`\Rightarrow\ |A|,|B|\ \text{都无限}\ \Rightarrow\ \text{只需证定理 2.3}`,1000,484,{size:19,color:C.accent,alpha:fadeIn(cl,2.2,.5)});
      txt2('于是可设两和都无限，进而构造每个素数处的互补残基支撑',1000,522,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：历史
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('FROM HORNFECK TO INVERSE-SIEVE CONJECTURES',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('Hornfeck → Pomerance–Sárközy–Stewart → Hofmann–Wolke → Elsholtz：筛法把两个计数函数压到平方根尺度',192,636,{size:16.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{Elsholtz：}\frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2;\quad \text{三个非平凡和项不可能}`,192,672,{size:16.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('Green–Harper：逆大筛猜想 ⇒ Ostmann；Hanson / Croot–Mao–Yip：局部限制；Croot–Mao–Pohoata–Yip：加权熵 → 二次像大交集',192,708,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      mtex(String.raw`\text{本文：不用逆筛分类，直接用残基限制 + 素数覆盖推出矛盾}`,192,740,{size:17,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · 两无限和与残基支撑 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：残基支撑
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('TWO INFINITE SUMMANDS · COMPLEMENTARY RESIDUE SUPPORTS',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`(A+B)\triangle P\ \text{finite};\qquad D=-B;\qquad S_p\sqcup S_p^c=\mathbb F_p,\qquad \sigma_p=\frac{|S_p|}{p}`,192,244,{size:19,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\{a\bmod p:a\in A,\ a>p+N_*\}\ \cap\ \{d\bmod p:d\in D,\ -d>p+N_*\}=\varnothing`,192,286,{size:17,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('否则 a−d 是大于 p 的 p 的倍数，却必须等于一个素数；两集合非空，补成分划后 0 < σ_p < 1',192,320,{size:15.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：筛法与平方根
      cardFrame(160,342,780,214,cl,1.2,{label:'FIXED SHIFTS · FINITE SUMMANDS · SQUARE-ROOT BOUNDS'});
      mtex(String.raw`\sum_{q\le Q}\sum_{\substack{h\bmod q\\ (h,q)=1}}\Bigl|\sum_n c_n e_q(hn)\Bigr|^2\ll(M+Q^2)\sum_n|c_n|^2`,190,406,{size:16,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`C(Y)\ll_{b_1,\dots,b_j}\frac{Y}{(\log Y)^j}\quad(c+b_i\ \text{全为素数});\qquad \frac{\sqrt Y}{(\log Y)^3}\ll A(Y),B(Y)\ll\sqrt Y(\log Y)^2`,190,450,{size:16,color:C.soft,alpha:fadeIn(cl,1.45,.5)});
      txt2('上：大筛与固定移位；下：Elsholtz 平方根界（反设 m ≥ 3√x 的子列，用 √x/2 < p ≤ √x 上的大筛与碰撞）',190,490,{size:15,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      txt2('引理 2.2 用两移位排除有限和；之后设两和都无限',190,526,{size:15.5,weight:700,alpha:fadeIn(cl,1.75,.5)});
      // 右：碰撞稳定
      cardFrame(970,342,780,214,cl,2.0,{accent:true,label:'COLLISION STABILITY · LEMMA 2.5'});
      mtex(String.raw`\sum_{p\le Q}\Bigl[\log p\big(\|\mu_p-U_{S_p}\|_2^2+\|\nu_p-U_{S_p^c}\|_2^2\big)+p^{-1}\big(\sigma_p^{-1}+(1-\sigma_p)^{-1}-4\big)\Bigr]\ll_b\log\log X`,1000,402,{size:13.5,alpha:fadeIn(cl,2.1,.5)});
      txt2('Q = √X/(log X)^(b+1)；μ, ν 为两尾部 A∩(√X+N_*, X]、D∩[−X, −√X−N_*) 上的概率测度',1000,442,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.25,.5)});
      txt2('点质量 ≤ (log X)^b/√X；失衡项 ≥ 0 且控制 (σ_p − 1/2)²/p',1000,478,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      txt2('⇒ σ_p ≈ 1/2，且 μ, ν 在各自残基支撑上几乎均匀',1000,516,{size:16,color:C.accent,weight:700,alpha:fadeIn(cl,2.55,.5)});
      // 底
      rect(160,572,1590,180,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      txt2('WHAT THE STRUCTURE FIXES · THE REDUCTION TO LOCAL DATA',192,606,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{每个 }p\text{：}A\text{ 的尾部剩余类}\ \subseteq S_p,\qquad D=-B\text{ 的尾部剩余类}\ \subseteq S_p^c,\qquad \sigma_p\approx\tfrac12`,192,644,{size:17,alpha:fadeIn(cl,3.1,.5)});
      txt2('两个和几乎平分每个素数的全部剩余类；下一步要排除这些残基集与“平移乘性特征”的任何持续相关',192,682,{size:16.5,color:C.soft,alpha:fadeIn(cl,3.25,.5)});
      txt2('注意：这一步只用覆盖（所有大素数在 A+B 中）与排斥（A+B 中无大合数），没有用任何密度假设',192,716,{size:16,color:C.soft,alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 第三幕 · 平移特征去相关 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：两个命题
      rect(160,168,1590,154,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,154,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('TRANSLATED CHARACTERS · QUADRATIC (PROP 3.1) AND HIGHER ORDER (PROP 4.1)',192,202,{size:16.5,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\sum_{T\le\log p\le 2T}\frac{\log p}{p}\max_{t\in\mathbb F_p}\Bigl|\mathbb E_{x\in S_p}\chi_p(x-t)\Bigr|=o(T)`,192,240,{size:16,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\sum_{\alpha L\le\log\log p\le\beta L}\frac1p\max_{\substack{t\in\mathbb F_p,\ \lambda\ \mathrm{mult}\\ \mathrm{ord}(\lambda)>2}}\Bigl|\mathbb E_{x\in S_p}\lambda(x-t)\Bigr|=o(L)`,192,280,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('平移中心 t 可任意依赖 p：不要求它们来自某个共同的有理数，也不要求 λ 由整数值相位产生',192,314,{size:15.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：二次
      cardFrame(160,336,780,210,cl,1.1,{label:'QUADRATIC CASE · PROPOSITION 3.1'});
      txt2('反设某子列上 max_t |E_{S_p} χ_p(x − t)| ≥ δ 的素数有正的 Σ (log p)/p 质量',190,400,{size:16,alpha:fadeIn(cl,1.2,.5)});
      txt2('放大的矩 + Poisson 求和（对多项式大小的系数阵列一致）→ 许多素数共享同一有理中心',190,436,{size:16,alpha:fadeIn(cl,1.35,.5)});
      txt2('二次大筛 → 两端各正比例的尾部被限制在少数二次核上',190,472,{size:16,alpha:fadeIn(cl,1.5,.5)});
      txt2('这些核的总体规模与引理 2.5 的碰撞估计矛盾',190,508,{size:16,color:C.accent,weight:700,alpha:fadeIn(cl,1.65,.5)});
      // 右：高阶
      cardFrame(970,336,780,210,cl,1.9,{accent:true,label:'HIGHER ORDER · PROPOSITION 4.1'});
      txt2('反复的 Cauchy–Schwarz 传递（anchor variables）',1000,400,{size:16,alpha:fadeIn(cl,2.0,.5)});
      txt2('锚变量既区分被复制的项，又提供特征抵消',1000,436,{size:16,alpha:fadeIn(cl,2.15,.5)});
      txt2('从而控制传递中出现的对角项；高阶特征在所有平移中心上都不能持续偏置',1000,472,{size:16,alpha:fadeIn(cl,2.3,.5)});
      txt2('深度与常数在 L → ∞ 前固定',1000,508,{size:16,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：混合相关
      rect(160,564,1590,188,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('MIXED-CHARACTER DECORRELATION · COROLLARY 4.2',192,598,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`F_p(x)=\frac{1_{S_p}(x)-\sigma_p}{\sqrt{\sigma_p(1-\sigma_p)}},\qquad g_p(v)=\sqrt p\,\mathbb E_{x\in\mathbb F_p}F_p(x)e_p(-vx)`,192,638,{size:18,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\sigma_p=\tfrac12+o(1),\qquad \max_{a\in\mathbb F_p,\ \lambda\ \mathrm{mult}}\Bigl|\mathbb E_v g_p(v)\lambda(v)e_p(av)\Bigr|=o(1)\qquad(\text{除谐波质量 }o(L)\text{ 外})`,192,678,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.15,.5)});
      txt2('残基指示没有持续的乘性相位；归一化加性变换的乘性 Fourier 系数一致趋零——后面所有“公平性”都源于此',192,716,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第四幕 · 素数覆盖的供给 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：γ_p 与 Prop 5.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PRIME COVERAGE · A POSITIVE L1 SUPPLY · PROPOSITION 5.1',192,202,{size:16.5,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\gamma_p=\frac1p\sum_{v\in\mathbb F_p}|g_p(v)|,\qquad \sigma_p=\frac{|S_p|}{p};\qquad \sum_{\substack{.05L\le\log\log p\le .9L\\ 1/3\le\sigma_p\le 2/3\\ \gamma_p\ge\delta_0}}\frac1p\ \ge\ .15L\quad(\exists\,\delta_0>0)`,192,250,{size:16,alpha:fadeIn(cl,.6,.5)});
      txt2('覆盖率在这里以“正 L¹ 供给”进入；此步不依赖推论 4.2 的混合特征去相关',192,288,{size:15.5,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：证明策略
      cardFrame(160,334,780,212,cl,1.1,{label:'WHY COVERAGE SUPPLIES MASS'});
      txt2('反设 γ_p 小的素数有大的谐波质量，用它们稀疏的 Fourier 谱构造非负权',190,398,{size:16,alpha:fadeIn(cl,1.2,.5)});
      txt2('张量估计界住两和元素对上的权和；素数分布估计估值于大素数（含例外特征处理）',190,434,{size:16,alpha:fadeIn(cl,1.35,.5)});
      txt2('素数覆盖强迫前者有正下界，稀疏谱收缩使上界不相容',190,470,{size:16,alpha:fadeIn(cl,1.5,.5)});
      txt2('⇒ 存在绝对 δ₀ > 0 与 ≥ .15L 的有利素数谐波质量',190,506,{size:16,color:C.accent,weight:700,alpha:fadeIn(cl,1.65,.5)});
      // 右：局部算子与例外
      cardFrame(970,334,780,212,cl,1.9,{accent:true,label:'LOCAL OPERATORS · LEMMAS 5.2 & 5.3'});
      mtex(String.raw`\|L_p(u,v)\|\le1+\frac Cp,\qquad |U_p(u,v)|\le1+\frac Cp\qquad(p\in S,\ |u|,|v|\le1.03)`,1000,396,{size:15,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\|L_p(1,1)\|\le U_p(1,1)\Bigl(1-\frac{1.6}{p}\Bigr),\qquad U_p(1,1)=1+O(\epsilon_0/p)`,1000,438,{size:16,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('严格收缩 1 − 1.6/p 在传递中积累成指数代价',1000,478,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('引理 5.3：至多一个 Page 例外实特征 χ*，其贡献单独保留',1000,512,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：尺度与权重
      rect(160,564,1590,188,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\log X=\exp L,\quad R=\sqrt X;\qquad A_0=A\cap(R+N_*,X],\quad D_0=D\cap[-X,-R-N_*),\qquad \kappa_p=\frac{1-\sigma_p}{\sigma_p}`,192,602,{size:16,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\sum_{p\le R}\big(\kappa_p+\kappa_p^{-1}-2\big)\frac{\log p}{p}\ll L,\qquad \sum_{p\le R}\frac{|\log\kappa_p|}{p}\ll\sqrt L`,192,640,{size:17,color:C.accent,alpha:fadeIn(cl,3.05,.5)});
      txt2('在 Y = X(log X)^40 上用引理 2.5：两尾部均匀测度的点质量 ≤ (log Y)^4/√Y，截断 > R',192,678,{size:15.5,alpha:fadeIn(cl,3.2,.5)});
      txt2('⇒ 每个小素数 p 处两块几乎平分，且 A₀、D₀ 的投影接近各自残基支撑上的均匀测度',192,712,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.35,.5)});
    }},
    /* 第五幕 · 有限域树比较 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：设置
      rect(160,168,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('FINITE-FIELD TREE COMPARISON · LEMMA 6.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`q\ \text{odd prime},\ U=\mathbb F_q^\times,\ g(0)=0,\ \mathbb E_{x\in\mathbb F_q}|g(x)|^2\le1,\quad \epsilon_q=\max_{\chi\in\widehat U,\ a\in\mathbb F_q}\bigl|\mathbb E_x g(x)\chi(x)e_q(ax)\bigr|\to0`,192,238,{size:15,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`H_{n,\pm}=X_{n,\pm}C_{n,\pm}M_{n,\pm},\quad p_n=\frac{s_{n,+}H_{n,-}-s_{n,-}H_{n,+}}{s_nu_n},\quad y_n=\frac{s_n}{D'H_{n,+}H_{n,-}},\quad y_{n,\pm}=\frac{s_{n,\pm}}{D'p_nu_nH_{n,\pm}}`,192,276,{size:13.5,alpha:fadeIn(cl,.8,.5)});
      txt2('深度 l 的满二叉树：r = 2^l 个叶子取 U 中值；M_n 为后代叶子之积；每节点取频率 s_n ∈ U 与单位常数 C_{n,±}, u_n',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：单图
      cardFrame(160,342,780,206,cl,1.1,{label:'ONE DIAGRAM · DENSITY BOUND'});
      mtex(String.raw`\mathbb E\,|W|^2\ \le\ 3r`,190,410,{size:26,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      txt2('W 为叶子上 g(y_i) 与共轭的乘积：每个底层兄弟对取相反共轭',190,452,{size:15.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('先暴露全部叶子之积：根参数在 U 上均匀；再逐个节点分裂',190,488,{size:15.5,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('给定父乘积与祖先分裂，指定子参数的条件概率至多 2/(q−1)',190,522,{size:15.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：两图
      cardFrame(970,342,780,206,cl,1.9,{accent:true,label:'TWO DIAGRAMS · PAIRED PARTITION'});
      txt2('两棵同深度树：叶子各分 b 块并配对，在“每对块乘积相等”的子群上取均匀',1000,398,{size:15.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`l\ge2,\ b\le 3r/4\ \Longrightarrow\ \bigl|\mathbb E\,W_1W_2\bigr|\le C_l\bigl(\epsilon_q+q^{-1/4}\bigr)=o_l(1)`,1000,444,{size:16,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('四元组（quartet）分解 + 环收缩 → 可乘的局部因子；允许不同单位参数与共轭选择',1000,486,{size:15,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('常数只依赖深度 l；g 无需逐点有界',1000,520,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何是树
      rect(160,562,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY A TREE? · LOCAL TESTS AT SHARED SPECTATOR PRIMES',192,596,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`F_p(x)=\frac{1_{S_p}(x)-\sigma_p}{\sqrt{\sigma_p(1-\sigma_p)}},\qquad \mathbb E_xF_p=0,\quad \mathbb E_x|F_p|^2=1`,192,636,{size:16,alpha:fadeIn(cl,3.0,.5)});
      txt2('仿射作用算子界：E|TG|² ≤ ε_q^4 + 3q^(−1/2)，每个非恒等仿射映射至多有两个有序表示',192,674,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('所有叶子共享同一 spectator 素数，节点递推把频率与状态传给两子；引理只需概率 L² 界与混合相关',192,708,{size:15.5,alpha:fadeIn(cl,3.3,.5)});
      txt2('⇒ 对 Cor 4.2 选出的 spectator 子集，可在每个 spectator 素数处逐点应用树比较',192,740,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 正统计量与二叉树传递 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：尺度与有利素数
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('A POSITIVE STATISTIC AND ITS BINARY-TREE TRANSFERS · §7',192,200,{size:16.5,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\log X=2G_0+2^{k+1}h,\quad h=e^{.01L},\quad z=k^4,\quad m=2^{\lfloor zL/2\rfloor},\quad r_j=2^{j-1},\quad A'=A\cap[X^{9/10},X]`,192,238,{size:15,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\tilde g_p(b)=\begin{cases}g_p(b)/|g_p(b)|,&g_p(b)\ne0\\0,&g_p(b)=0\end{cases}\qquad \mathbb E_{x\in S_p}\tilde F_p(x)\ge\frac{\delta_0}{\sqrt2}\qquad(\text{有利素数})`,192,274,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('命题 5.1 的区块化给某个 log-cell，使 E_p F̃_p(a) ≥ c₁ > 0 对所有 a ∈ A′ 成立',192,310,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：半列表
      cardFrame(160,334,780,232,cl,1.1,{label:'A HALF-LIST · PROTECTED POSITIONS'});
      txt2('① 1 个 giant（先验 μ_G，测试 F̃_p）',190,392,{size:15.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('② m/2 个 bulk：.004L ≤ log log p ≤ .006L，先验 ∝ 1/p',190,421,{size:15.5,alpha:fadeIn(cl,1.32,.5)});
      txt2('③ m/2 个 spectator：.0005L ≤ log log p ≤ .001L 的子集，Cor 4.2 一致成立',190,450,{size:15.5,alpha:fadeIn(cl,1.44,.5)});
      txt2('④ 每个类型 j=1..k：3 个 top + 2 个 compensation 位置，对数格先验 φ(log p − c)/p',190,479,{size:15.5,alpha:fadeIn(cl,1.56,.5)});
      mtex(String.raw`J=\frac{\log X-2G-2t_d+\Delta_0+\sum_{j\le k}\Delta_j}{2^k}\asymp h`,190,514,{size:15,color:C.soft,alpha:fadeIn(cl,1.7,.5)});
      mtex(String.raw`w_j=J+\sum_{i>j}\frac{\Delta_i}{r_i}-\frac{\Delta_j}{r_j}\qquad(1\le j\le k)`,190,544,{size:15,color:C.soft,alpha:fadeIn(cl,1.82,.5)});
      // 右：传递
      cardFrame(970,334,780,232,cl,1.9,{accent:true,label:'TRANSFER RECURSION · PROPOSITION 7.1'});
      mtex(String.raw`\eta_l=\mathbb E_{d,I_l}\sum_{0<|s|\le V_l}G_R(s/d)A_l(s),\qquad |\eta_0|\ge e^{-B_*m}`,1000,388,{size:15,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`p=\frac{vH_--wH_+}{su}\ (\text{positive integer})`,1000,424,{size:14.5,alpha:fadeIn(cl,2.12,.5)});
      mtex(String.raw`A_j(s)=\sum_{v,w}\mathbb E_u\,u\phi(\log p-G)\,A_{j-1}(v;p,u,H_+)\,\overline{A_{j-1}(w;p,u,H_-)}`,1000,458,{size:13,alpha:fadeIn(cl,2.24,.5)});
      mtex(String.raw`\mathbb E\sum_{0<|s|\le V_l}G|A_l(s)|^2\le\exp\bigl(r(\Delta_0+Cm)\bigr)+o_k(m)`,1000,496,{size:14.5,alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\text{overlap}\le3r/4\ \Rightarrow\ \Bigl|\mathbb E\sum GK\,A_l^{(1)}(s)\overline{A_l^{(2)}(s)}\Bigr|\le e^{-\omega_k(m)},\ \frac{\omega_k(m)}{m}\to\infty`,1000,534,{size:12.5,color:C.accent,alpha:fadeIn(cl,2.55,.5)});
      // 底：算术比较
      rect(160,580,1590,176,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      txt2('ARITHMETIC COMPARISON OF THE HISTORIES · §8',192,614,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{引理 8.1：至多一个原始实特征 }\chi^*\ (\text{导子}\le\exp(\exp(\mu L)))\text{ 带实零点 }\beta^*<1\text{，在素数等差公式中单独保留}`,192,652,{size:15.5,alpha:fadeIn(cl,3.1,.5)});
      txt2('积分顶部 giants → 解掉内部小素数条件 → bulk 素数换成实对数坐标与独立单位剩余；成对估计用带符号 spectator 相关',192,688,{size:15.5,alpha:fadeIn(cl,3.25,.5)});
      txt2('所有常数与深度 k 在 L → ∞ 前固定；B = B_*+3、B_z ≥ 9、B_D ≥ B_s+2B+C+6，再取 k 足够大',192,720,{size:15,color:C.soft,alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 第七幕 · 完成证明 */
    {t0:194,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：两界
      rect(160,168,1590,196,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,196,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('COMPLETION · DIAGONAL BOUNDS AND PERMUTATION AVERAGING (§9)',192,200,{size:16.5,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`E_k=O_k(m),\qquad \log V_l=\Delta_0+\sum_{j\le l}\Delta_j+2^l\sqrt m,\qquad A^{\mathrm{sym}}(s)=\frac1{(rm)!}\sum_{\pi\in S_{rm}}A_k^\pi(s)`,192,236,{size:15,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`D_j\le\exp\Bigl\{-\Delta_j+r_j\Delta_0+\bigl(\log z+\tfrac14\log r_j+C\bigr)m+o_k(m)\Bigr\}+\exp(-\omega_k(m))`,192,274,{size:15.5,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`|\eta_k|^2\le\exp\Bigl\{E_k+r\bigl(\Delta_0+(-\tfrac34\log r+C)m\bigr)\Bigr\}+o_k(m)+\exp(-\omega_k(m))`,192,314,{size:18,color:C.accent,alpha:fadeIn(cl,1.0,.5)});
      txt2('取 k 充分大再令 L → ∞，右端 ≤ exp(−(2B+1)rm)，与 |η_k|² ≥ exp(−2Brm) 矛盾；r = 2^k，log r = k log 2',192,346,{size:15,color:C.soft,alpha:fadeIn(cl,1.15,.5)});
      // 左：传递归纳
      cardFrame(160,370,780,196,cl,1.2,{label:'INDUCTION ON TRANSFER LEVELS'});
      mtex(String.raw`e^{-c_g}|\eta_{j-1}|^2\le D_j+|\eta_j|\ \Rightarrow\ |\eta_j|\ge\tfrac12e^{-c_g}|\eta_{j-1}|^2`,190,432,{size:16,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`-\log|\eta_j|\le 2^jB_*m+(2^j-1)(c_g+\log2)<B\,2^j m\qquad(0\le j\le k)`,190,470,{size:16,color:C.accent,alpha:fadeIn(cl,1.45,.5)});
      txt2('若 |η_{j−1}| ≥ exp(−B r_j m)，则 D_j ≤ ½ e^{−c_g}|η_{j−1}|²；归纳保留指数下界',190,508,{size:15,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      txt2('reserve B = B_* + 3 由初始估计继承，传递不重新花掉；k 足够大使 (c_g + log 2) 的贡献可忽略',190,540,{size:15,color:C.soft,alpha:fadeIn(cl,1.75,.5)});
      // 右：置换计数
      cardFrame(970,370,780,196,cl,2.0,{accent:true,label:'BAD PAIRS AND THEIR FRACTION'});
      mtex(String.raw`N_{\mathrm{bad}}(r,m)\le(m!)^r\exp\Bigl(\bigl(\tfrac14\log r+C\bigr)rm+O_k(1)\Bigr)`,1000,432,{size:13.5,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`\frac{N_{\mathrm{bad}}(r,m)}{(rm)!}\le\exp\Bigl(\bigl(-\tfrac34\log r+C\bigr)rm+O_k(1)\Bigr)`,1000,470,{size:13.5,color:C.accent,alpha:fadeIn(cl,2.25,.5)});
      txt2('坏：重叠图连通分量 > 3r/4（l=0,1 全坏）；块大小满足 ∑(a_i−1) = r − t < r/4',1000,508,{size:15,color:C.soft,alpha:fadeIn(cl,2.4,.5)});
      txt2('用 (a_i m)! ≤ (m!)^{a_i} a_i^{a_i m} 与 a log a ≤ (a−1)(log r+1) 计数',1000,540,{size:15,color:C.soft,alpha:fadeIn(cl,2.55,.5)});
      // 底：最后一步
      rect(160,580,1590,178,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('THE FINAL CONTRADICTION',192,614,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`|\eta_k|^2\ll V_k\,\mathbb E\sum_s|A^{\mathrm{sym}}(s)|^2:\quad \text{展开为有序置换对——坏对按比例界住，好对用 }e^{-\omega_k(m)}`,192,652,{size:16,alpha:fadeIn(cl,3.1,.5)});
      mtex(String.raw`\frac{E_k}{rm}\le\frac15\log r+B_D+B_s+(B_z+8)\log z+o_k(1);\quad \text{取 }k\text{ 大使首项指数}< -2B-4`,192,688,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.25,.5)});
      txt2('于是 |η_k|² ≤ exp(−(2B+1)rm) 与 |η_k|² ≥ exp(−2Brm) 矛盾：不存在两个无限和，定理 1.1 得证',192,724,{size:16.5,color:C.accent,alpha:fadeIn(cl,3.4,.5)});
    }},
    /* 尾声 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      cardFrame(160,168,780,246,cl,.3,{label:'WHAT IS NOW PROVED'});
      mtex(String.raw`|A|,|B|\ge2\ \Longrightarrow\ (A+B)\triangle P\ \text{is infinite}`,190,238,{size:19,color:C.accent,alpha:fadeIn(cl,.5,.5)});
      txt2('任何素数的有限修改都不能写成两个非平凡集合之和集',190,278,{size:16.5,alpha:fadeIn(cl,.7,.5)});
      txt2('同时排除遗漏（覆盖）与产生合数（排斥）；非密度陈述',190,312,{size:16,color:C.soft,alpha:fadeIn(cl,.85,.5)});
      txt2('Ostmann (1956) 逆 Goldbach 猜想；两无限和形式 (Thm 2.3)',190,348,{size:16,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      cardFrame(970,168,780,246,cl,1.3,{accent:true,label:'HOW THE PROOF RUNS'});
      txt2('① 有限和先排除；两无限和 → 每个 p 的互补残基支撑 S_p ⊔ S_p^c',1000,236,{size:15.5,weight:700,alpha:fadeIn(cl,1.4,.5)});
      txt2('② 碰撞稳定：σ_p ≈ 1/2、尾部近均匀；平移特征去相关（二次 + 高阶）',1000,272,{size:15.5,weight:700,alpha:fadeIn(cl,1.55,.5)});
      txt2('③ 素数覆盖 → 正 L¹ 谱供给；有限域树比较控制配对历史',1000,308,{size:15.5,weight:700,alpha:fadeIn(cl,1.7,.5)});
      txt2('④ 正统计量 + 二叉树传递保留指数下界；置换平均给出相反上界',1000,344,{size:15.5,weight:700,alpha:fadeIn(cl,1.85,.5)});
      txt2('常数顺序：B_s, B_D, B_z → k → L → ∞',1000,378,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.0,.5)});
      // 三卡
      cardFrame(160,442,510,176,cl,2.3,{label:'OUTCOME'});
      txt2('加法不可分解性成立',190,516,{size:18,weight:700,alpha:fadeIn(cl,2.4,.5)});
      txt2('不用逆大筛猜想',190,550,{size:16,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      txt2('不声称一般分类定理',190,582,{size:16,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      cardFrame(700,442,510,176,cl,2.6,{label:'SCOPE'});
      txt2('固定深度 k 先于 L → ∞',730,516,{size:16.5,weight:700,alpha:fadeIn(cl,2.7,.5)});
      txt2('至多一个 Page 例外实特征',730,550,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
      txt2('原始研究数据 · 未经同行评议',730,582,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      cardFrame(1240,442,510,176,cl,2.9,{label:'FORMALIZATION'});
      txt2('Lean 已收录 013',1270,516,{size:18,weight:700,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('lean/docs/013.md',1270,546,{size:15,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.1,.5)});
      txt2('Comparator: OstmannComplete.lean',1270,572,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('OstmannPrimes.lean',1270,596,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 013 · The additive indecomposability of the primes · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
