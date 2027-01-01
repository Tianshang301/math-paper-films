/* ============================================================
   第 017 期 · π 的无理性指数是 2
   依据：
     preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf
     lean/docs/017.md（PiExponent.lean）
   ============================================================ */
window.STORY = {
  id:'017',
  duration:252,
  hudTitle:'论文讲解 · 017',
  hudEn:'PAPER EXPLAINER · DIOPHANTINE APPROXIMATION',
  hudMarks:[[0,'μ(π) = 2'],[12,'Theorem 1.1'],[42,'Flint–Hills'],[72,'7.10 → 2'],[102,'separated weights'],[132,'curve inequality'],[162,'collision saving'],[192,'choice of ν'],[224,'Lean 已收录']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',                    en:'',                                            meta:'',                                  line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',              en:'THE IRRATIONALITY EXPONENT OF π',             meta:'μ(π) = 2 · 非有效',                   line1:'对每个 ν > 2，充分大分母上 |π − p/q| ≥ q⁻ν'},
    {t:42,  tag:'第二幕', roman:'II',  title:'Flint–Hills 级数',    en:'THE FLINT–HILLS SERIES',                      meta:'Cor 1.2 · Lemma 5.1 · Cor 5.2',      line1:'由 μ(π) = 2 得到 ∑ 1/(n³ sin² n) 收敛'},
    {t:72,  tag:'第三幕', roman:'III', title:'定量逼近与证明轮廓',  en:'QUANTITATIVE APPROXIMATION AND OUTLINE',      meta:'Mahler 42 → … → 7.10',               line1:'此前都是显式常数；证明走插值行列式'},
    {t:102, tag:'第四幕', roman:'IV',  title:'分离权重插值',        en:'SEPARATED-WEIGHT INTERPOLATION',              meta:'Theorem 2.1',                        line1:'权重先于插值点选定：每个 jet 包都可同时实现'},
    {t:132, tag:'第五幕', roman:'V',   title:'局部重数与曲线不等式',en:'LOCAL MULTIPLICITY AND THE CURVE INEQUALITY', meta:'Lemma 2.2 · Prop 2.3 · 爆破',        line1:'坐标方向与交换微分的重数比较给出曲线不等式'},
    {t:162, tag:'第六幕', roman:'VI',  title:'行列式的两个估计',    en:'ARITHMETIC AND ANALYTIC DETERMINANT BOUNDS',  meta:'Lemma 3.1–3.3 · Prop 3.4',           line1:'算术下界对解析上界：碰撞节约与误差二择一'},
    {t:192, tag:'第七幕', roman:'VII', title:'参数选择与定理证明',  en:'CHOICE OF PARAMETERS · PROOF OF THEOREM 1.1', meta:'Lemma 4.1 · 鸽巢',                   line1:'先定维数 m，再取近似分母，最后 H → ∞'},
    {t:224, tag:'尾声',   roman:'VIII',title:'形式化与边界',        en:'THE FORMALIZATION AND THE LIMITS',            meta:'Lean 已收录 · PiExponent.lean',      line1:'PiExponent.lean 证明 μ(π)=2；Flint–Hills 在 Lean 外'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`设 $x$ 为无理数，其无理性指数为 $\mu(x)=\sup\{\nu>0:\ 0<|x-p/q|<q^{-\nu}\ \text{有无穷多组解 }(p,q)\in\mathbb Z^2\}$。鸽巢原理给 $\mu(x)\ge2$；对 $\pi$ 的预期值是 $2$。本期讲 017：这个预期已被证明。`,
     en:String.raw`For irrational $x$, the irrationality exponent is $\mu(x)=\sup\{\nu>0:\ 0<|x-p/q|<q^{-\nu}\ \text{has infinitely many solutions }(p,q)\in\mathbb Z^2\}$. Pigeonhole gives $\mu(x)\ge2$; for $\pi$ the expected value is $2$. This episode covers 017, where that expectation is proved.`},
    {t:6.0,end:11.6,zh:String.raw`主结果：对每个实数 $\nu>2$，存在整数 $Q(\nu)$，使 $q\ge Q(\nu)$ 时对一切整数 $p$ 有 $|\pi-p/q|\ge q^{-\nu}$；于是 $\mu(\pi)=2$。推论：Flint–Hills 级数 $\sum_{n\ge1}1/(n^3\sin^2 n)$ 收敛（弧度）。Lean 017 已收录。`,
     en:String.raw`Main result: for every real $\nu>2$ there is an integer $Q(\nu)$ such that $q\ge Q(\nu)$ implies $|\pi-p/q|\ge q^{-\nu}$ for every integer $p$; hence $\mu(\pi)=2$. Corollary: the Flint–Hills series $\sum_{n\ge1}1/(n^3\sin^2 n)$ converges (radians). Lean 017 is already available.`},
    {t:15.8,end:22.4,zh:String.raw`下界 $\mu(\pi)\ge2$ 是狄利克雷鸽巢：把 $[0,1)$ 等分，用 $0,\pi,\dots,N\pi$ 找 $p/q$，误差 $\le1/(qN)\le1/q^2$。上界非平凡：无理性本身不给任何有限上界，只排除等号；$\mu(\pi)=2$ 表示 $2+\varepsilon$ 的逼近只有有限多次。`,
     en:String.raw`The lower bound $\mu(\pi)\ge2$ is Dirichlet pigeonhole: split $[0,1)$ and use $0,\pi,\dots,N\pi$ to find $p/q$ with error $\le1/(qN)\le1/q^2$. The upper bound is the hard part: irrationality alone gives no finite upper bound, only excludes equality; $\mu(\pi)=2$ says approximations of exponent $2+\varepsilon$ occur only finitely often.`},
    {t:23.0,end:30.4,zh:String.raw`定理 1.1：$\mu(\pi)=2$。更精确地，对每个实数 $\nu>2$，存在整数 $Q(\nu)$ 使 $|\pi-p/q|\ge q^{-\nu}$ 对一切整数 $p$ 与 $q\ge Q(\nu)$ 成立。不等式对不必既约的分数也成立；阈值依赖 $\nu$，论证不给它的有效值。`,
     en:String.raw`Theorem 1.1: $\mu(\pi)=2$. More precisely, for every real $\nu>2$ there is an integer $Q(\nu)$ with $|\pi-p/q|\ge q^{-\nu}$ for all integers $p$ and all $q\ge Q(\nu)$. The inequality covers fractions whether or not reduced; the threshold depends on $\nu$ and the argument gives no effective value.`},
    {t:31.2,end:41.4,zh:String.raw`要区分两件事：指数 $2$ 不等于一致下界 $c/q^2$，后者等价于 $\pi$ 的连分数部分商有界。定理不假设任何关于 $\pi$ 的先前逼近界；它同时推出 $\pi$ 无理性：若有理，精确表示会给任意大分母上的零误差。`,
     en:String.raw`Two things must be kept apart: exponent $2$ is not a uniform lower bound $c/q^2$, which is equivalent to bounded continued-fraction partial quotients of $\pi$. The theorem assumes no prior approximation bound for $\pi$; it also yields irrationality: a rational $\pi$ would give zero error at arbitrarily large denominators.`},
    {t:45.8,end:52.8,zh:String.raw`推论 1.2：Flint–Hills 级数 $\sum_{n\ge1}1/(n^3\sin^2 n)$ 收敛，角度用弧度。整数 $n$ 接近 $\pi$ 的整数倍时 $\sin n$ 很小；有理逼近界控制这种小分母出现的频率，而不只是单个值的大小。`,
     en:String.raw`Corollary 1.2: the Flint–Hills series $\sum_{n\ge1}1/(n^3\sin^2 n)$ converges, with angles in radians. When an integer $n$ is close to a multiple of $\pi$, $\sin n$ is small; a rational-approximation bound controls how often such small denominators occur, not just how small a single one is.`},
    {t:53.2,end:60.4,zh:String.raw`已有判据：Alekseyev 证明收敛要求 $\mu(\pi)\le5/2$；Meiburg 证明 $\mu(\pi)<5/2$ 充分，两者在 $5/2$ 处都未决。定理 1.1 提供所需条件。引理 5.1（二进间距）：若 $\|q\alpha\|\ge cq^{1-\nu}$，则 $\sum 1/(q^3\|q\alpha\|^2)<\infty$，因 $2\nu-5<0$。`,
     en:String.raw`Known criteria: Alekseyev showed convergence requires $\mu(\pi)\le5/2$; Meiburg showed $\mu(\pi)<5/2$ suffices, both leaving the boundary $5/2$ open. Theorem 1.1 supplies the condition. Lemma 5.1 (dyadic spacing): if $\|q\alpha\|\ge cq^{1-\nu}$, then $\sum 1/(q^3\|q\alpha\|^2)<\infty$, since $2\nu-5<0$.`},
    {t:60.8,end:71.4,zh:String.raw`推论 5.2（广义判据）：对固定 $a,b>0$，$\sum 1/(n^a|\sin n|^b)$ 收敛当且仅当 $a>\max\{1,b\}$。收敛用间距估计；发散一侧 $a\le1$ 由 $|\sin n|\le1$，$1<a\le b$ 用 $\pi$ 的连分数收敛子 $p_j/q_j$ 与 $|\sin p_j|\le q_j^{-1}$。`,
     en:String.raw`Corollary 5.2 (generalized criterion): for fixed $a,b>0$, $\sum 1/(n^a|\sin n|^b)$ converges if and only if $a>\max\{1,b\}$. Convergence uses spacing; for divergence $a\le1$ follows from $|\sin n|\le1$, while $1<a\le b$ uses continued-fraction convergents $p_j/q_j$ of $\pi$ with $|\sin p_j|\le q_j^{-1}$.`},
    {t:75.8,end:82.8,zh:String.raw`定量逼近史：Mahler 1953 用 $\log$ 的多项式组合给 $\mu(\pi)\le42$（后改 $30$）；Mignotte 得 $21$（渐近 $20$）；Chudnovsky 用 Hermite–Padé；随后 Hata $8.016$、Salikhov $7.606$、Zeilberger–Zudilin $7.1032$、Bai 2026 的 $7.10186$。这些全是背景，不是证明输入。`,
     en:String.raw`Quantitative history: Mahler 1953 used polynomial combinations of $\log$ to get $\mu(\pi)\le42$ (later $30$); Mignotte reached $21$ (asymptotically $20$); Chudnovsky used Hermite–Padé; then Hata $8.016$, Salikhov $7.606$, Zeilberger–Zudilin $7.1032$, and Bai 2026's $7.10186$. All of these are context, not inputs to the proof.`},
    {t:83.2,end:90.4,zh:String.raw`证明用多变量插值定理构造非零行列式 $\Delta_H$，再比较绝对值的两种不相容估计：算术下清分母给出下界，解析上把行平移到精确对数周期 $\omega=2\pi i$ 给出上界。组织方式属于插值行列式方法（Laurent §6），与 Roth 的多变量方法同源。`,
     en:String.raw`The proof uses a multivariable interpolation theorem to construct a nonzero determinant $\Delta_H$, then compares two incompatible estimates of its size: clearing denominators gives an arithmetic lower bound, while translating rows to the exact logarithmic periods $\omega=2\pi i$ gives an analytic upper bound. This is the interpolation-determinant method (Laurent §6), akin to Roth's several-variable approach.`},
    {t:91.2,end:101.4,zh:String.raw`预设：jet 是有限 Taylor 系数包。给坐标 $Y,X_1,\dots,X_m$ 正权重，做换元 $Y=1+t$、$X_i=c_{ji}+u_i+\log(1+t)$，$t$ 沿对数曲线走、$u_i$ 是横向位移。取有限多个极好逼近，令 $c_{ji}=2ij\,p_i/q_i$，使 $c_{ji}$ 逼近公共对数周期 $2\pi ij$。`,
     en:String.raw`Setup: a jet is a finite packet of Taylor coefficients. Give coordinates $Y,X_1,\dots,X_m$ positive weights and substitute $Y=1+t$, $X_i=c_{ji}+u_i+\log(1+t)$: $t$ runs along the logarithmic curve and $u_i$ are transverse displacements. Choose finitely many excellent approximations and set $c_{ji}=2ij\,p_i/q_i$, so $c_{ji}$ approximates the common logarithmic period $2\pi ij$.`},
    {t:105.8,end:112.8,zh:String.raw`对正有理权重向量 $W$，$\deg_W(Y^hX^\alpha)=w_0h+\sum w_i\alpha_i$；$P_W(H)$ 是加权次数 $\le H$ 的多项式空间。令 $J_V(H)$ 为 $\mathbb C[[t,u_1,\dots,u_m]]$ 模掉所有 $V$-权重 $\ge H$ 的级数：其中的包由满足 $v_0s+\sum v_i\beta_i<H$ 的系数索引（严格不等号）。`,
     en:String.raw`For a positive rational weight vector $W$, $\deg_W(Y^hX^\alpha)=w_0h+\sum w_i\alpha_i$; $P_W(H)$ is the space of polynomials of weighted degree at most $H$. Let $J_V(H)$ be $\mathbb C[[t,u_1,\dots,u_m]]$ modulo all series of $V$-weight at least $H$: its packets are indexed by $v_0s+\sum v_i\beta_i<H$ (a strict inequality).`},
    {t:113.2,end:120.4,zh:String.raw`定理 2.1（分离权重插值）：给定 $m,K,w_0,v_0,\theta$ 满足 $K\theta^m<1$ 与 $K(w_0/v_0)\theta^m<1$，存在依次的正权下界 $w_1,\dots,w_m$（只依赖先前权重）。令 $W=(w_0,\dots,w_m)$、$V=(v_0,w_1/\theta,\dots,w_m/\theta)$，则对每坐标两两不同的中心 $a_j$，映射到 $\bigoplus_j J_V(H)$ 对充分大、充分可除的 $H$ 满射。`,
     en:String.raw`Theorem 2.1 (separated-weight interpolation): given $m,K,w_0,v_0,\theta$ with $K\theta^m<1$ and $K(w_0/v_0)\theta^m<1$, there are successive lower thresholds $w_1,\dots,w_m$ depending only on the earlier weights. Let $W=(w_0,\dots,w_m)$, $V=(v_0,w_1/\theta,\dots,w_m/\theta)$; then for centers $a_j$ with pairwise distinct coordinates, the map into $\bigoplus_j J_V(H)$ is onto for all large, sufficiently divisible $H$.`},
    {t:121.2,end:131.4,zh:String.raw`要点是均匀性：坐标权重 $w_i$ 的下界依赖前面的权重，却不依赖中心的位置；插值开始满射的次数 $H$ 可以依赖点，但可除性只依赖权重。这使“先定权重、再选中心、最后让 $H\to\infty$”成为可能，避免循环论证。`,
     en:String.raw`The point is uniformity: the threshold for $w_i$ depends on earlier weights but not on the locations of the centers; the degree $H$ where interpolation becomes onto may depend on the points, but the divisibility requirement only on the weights. This makes 'fix the weights, choose the centers, then let $H\to\infty$' possible, without circularity.`},
    {t:135.8,end:142.8,zh:String.raw`引理 2.2（加权横截重数）：交换向量场 $D_i$ 赋成本 $\kappa_i$，若 $D^\gamma f_\ell=0$ 于 $Z$ 上只要 $\sum\kappa_b\gamma_b<\varepsilon N$，则 $\prod_{a\in A}\rho_a\le 2^kk!\varepsilon^{-k}\prod_{b\in B}\kappa_b$。证明：沿场流动取坐标 $(z,b)$ 得单形计数，再用普通 Bézout 上界，两者合并。`,
     en:String.raw`Lemma 2.2 (weighted transverse multiplicity): give commuting fields $D_i$ costs $\kappa_i$; if $D^\gamma f_\ell=0$ on $Z$ whenever $\sum\kappa_b\gamma_b<\varepsilon N$, then $\prod_{a\in A}\rho_a\le 2^kk!\varepsilon^{-k}\prod_{b\in B}\kappa_b$. Proof: flow boxes give coordinates $(z,b)$ and a simplex count, while ordinary Bézout bounds the same length from above.`},
    {t:143.2,end:150.4,zh:String.raw`曲线不等式（命题 2.3）：$\deg_W C$ 是各支上 $\operatorname{ord}_P Y,\operatorname{ord}_P X_i$ 负部的加权最大，$h_P$ 是过中心处 $Y-1$ 与 $X_i-c_{ji}-\log Y$ 的最小加权阶。当权重满足分离条件时 $\deg_W C\ge(1+\sigma)\sum_{P\mapsto a_j}h_P$：若不然，线性代数造出过量接触的多项式 $F_N$，而帧 $D_0=Y\partial_Y+\sum\partial_{X_i}$、$D_i=\partial_{X_i}$ 把接触转成大量导数的消失，与极点次数矛盾。`,
     en:String.raw`Curve inequality (Proposition 2.3): $\deg_W C$ is the weighted maximum of the negative parts of $\operatorname{ord}_P Y$ and $\operatorname{ord}_P X_i$; $h_P$ is the minimum weighted order of $Y-1$ and $X_i-c_{ji}-\log Y$ at a center. With separated weights $\deg_W C\ge(1+\sigma)\sum_{P\mapsto a_j}h_P$: otherwise linear algebra produces a polynomial $F_N$ with excess contact, and the frame $D_0=Y\partial_Y+\sum\partial_{X_i}$, $D_i=\partial_{X_i}$ turns contact into vanishing of many derivatives, contradicting the pole bound.`},
    {t:151.2,end:161.4,zh:String.raw`从曲线不等式到 jet 生成：普通爆破 $X'$ 上有 $A\cdot\Gamma=R\deg_W p(\Gamma)$、$E\cdot\Gamma=R\sum h_P$，故 $A-E$ 为 nef 与 ample 之和，因而 ample。Serre 消失给 $p_*O_{X'}(-nE)=I^n$，且 $I^n$ 含于权重 $\ge nR$ 的局部级数；取 $H=nR$ 即得定理 2.1 的满射。`,
     en:String.raw`From the curve inequality to jet generation: on the ordinary blowup $X'$ one has $A\cdot\Gamma=R\deg_W p(\Gamma)$ and $E\cdot\Gamma=R\sum h_P$, so $A-E$ is a positive sum of a nef class and an ample class, hence ample. Serre vanishing gives $p_*O_{X'}(-nE)=I^n$, and $I^n$ consists of local series of weight at least $nR$; taking $H=nR$ gives the surjectivity of Theorem 2.1.`},
    {t:165.8,end:172.8,zh:String.raw`算术下界（引理 3.1）：$\Lambda=4\log2$，$E_{\mathrm{ar}}=\Lambda F_0m/v_0+\Lambda\sum 1/w_i+\theta/w_*$，则 $\log|\Delta_H|/(MH)\ge-(1-\bar b)-E_{\mathrm{ar}}$。证明：缩放行列式的列与行后清分母，得 $\mathbb Z[i]$ 上非零矩阵；用 $\log\mathrm{lcm}(1,\dots,n)\le\Lambda n$ 与 $0\le w_i-\log q_i<1$。`,
     en:String.raw`Arithmetic lower bound (Lemma 3.1): with $\Lambda=4\log2$ and $E_{\mathrm{ar}}=\Lambda F_0m/v_0+\Lambda\sum 1/w_i+\theta/w_*$, one has $\log|\Delta_H|/(MH)\ge-(1-\bar b)-E_{\mathrm{ar}}$. Proof: scaling rows and columns and clearing denominators produces a nonzero matrix over $\mathbb Z[i]$; use $\log\mathrm{lcm}(1,\dots,n)\le\Lambda n$ and $0\le w_i-\log q_i<1$.`},
    {t:173.2,end:180.4,zh:String.raw`解析上界：对每个横截指标 $a$ 与选列 $P$，$f_{a,P}(z)=[u^a]P(e^z,z+u_1,\dots,z+u_m)$ 是整函数；引理 3.2 把每行写成至多 $Q_H$ 个平移行之和。引理 3.3（碰撞估计）：同组内重复的 Taylor 次数使项消失，于是 $|\det T|\le\exp\{-c\sum n_a^2+MH(E_{\mathrm{hol}}+\rho_H)\}$。`,
     en:String.raw`Analytic upper bound: for each transverse index $a$ and selected column $P$, $f_{a,P}(z)=[u^a]P(e^z,z+u_1,\dots,z+u_m)$ is entire; Lemma 3.2 writes each row as a sum of at most $Q_H$ translated rows. Lemma 3.3 (collision estimate): repeated Taylor degrees within a group cancel terms, so $|\det T|\le\exp\{-c\sum n_a^2+MH(E_{\mathrm{hol}}+\rho_H)\}$.`},
    {t:181.2,end:191.4,zh:String.raw`命题 3.4（二择一）：令 $g=\nu(A(1-\eta)-\theta)-(1-\theta)$、$L=\eta^2K\theta^m/((m+1)v_0A^m)$。若 $g>0$、$E_{\mathrm{ar}}+E_{\mathrm{an}}<g$ 且 $cL>1+E_{\mathrm{ar}}+E_{\mathrm{an}}$，则逼近假设与插值假设不能同时成立：以 $AH$ 为阈值，要么 $\ge\eta M$ 行小指标，碰撞给 $-cL$；要么 $>(1-\eta)M$ 行大指标，误差给 $-\nu(A(1-\eta)-\bar b)$。`,
     en:String.raw`Proposition 3.4 (two alternatives): let $g=\nu(A(1-\eta)-\theta)-(1-\theta)$ and $L=\eta^2K\theta^m/((m+1)v_0A^m)$. If $g>0$, $E_{\mathrm{ar}}+E_{\mathrm{an}}<g$ and $cL>1+E_{\mathrm{ar}}+E_{\mathrm{an}}$, then the approximation and interpolation hypotheses cannot both hold: with cutoff $AH$, either at least $\eta M$ rows have small index and collisions give $-cL$, or more than $(1-\eta)M$ rows have large index and the approximation error gives $-\nu(A(1-\eta)-\bar b)$.`},
    {t:195.4,end:201.6,zh:String.raw`引理 4.1（选参数）：对每个 $\nu>2$ 存在有理数 $\theta<A<B$ 与 $C>1$：$\nu(A-\theta)>1-\theta$、$B<1/C$、$B<C\theta<1$，并可取 $\eta$ 使 $g>0$。构造：取 $1/2<b<1-1/\nu$ 与充分小 $\delta$，令 $\theta=1-\delta$、$A=1-b\delta$，则 $\nu(A-\theta)-(1-\theta)=(\nu(1-b)-1)\delta>0$ 且 $A^2<\theta$。`,
     en:String.raw`Lemma 4.1 (choosing parameters): for every $\nu>2$ there are rationals $\theta<A<B$ and $C>1$ with $\nu(A-\theta)>1-\theta$, $B<1/C$ and $B<C\theta<1$, and one can choose $\eta$ with $g>0$. Construction: take $1/2<b<1-1/\nu$ and small $\delta$, set $\theta=1-\delta$, $A=1-b\delta$; then $\nu(A-\theta)-(1-\theta)=(\nu(1-b)-1)\delta>0$ and $A^2<\theta$.`},
    {t:201.8,end:208.0,zh:String.raw`定理 1.1 的证明：固定 $\nu>2$，反设存在任意大 $q$ 与整数 $p$ 使 $|\pi-p/q|\le q^{-\nu}$。取 $\varepsilon_0=\min(g/2,1/2)$ 与 $F_0$ 使 $\nu/F_0<\varepsilon_0/3$；令 $K=\lfloor C^m\rfloor$、$w_0=B^{-m}$、$v_0=2K\theta^mw_0$。$m$ 大使 $cL>2$ 且各项误差 $<\varepsilon_0/3$。`,
     en:String.raw`Proof of Theorem 1.1: fix $\nu>2$ and suppose there are arbitrarily large $q$ and integers $p$ with $|\pi-p/q|\le q^{-\nu}$. Take $\varepsilon_0=\min(g/2,1/2)$ and $F_0$ with $\nu/F_0<\varepsilon_0/3$; put $K=\lfloor C^m\rfloor$, $w_0=B^{-m}$, $v_0=2K\theta^mw_0$. Choose $m$ large so that $cL>2$ and each error term is below $\varepsilon_0/3$.`},
    {t:208.2,end:214.2,zh:String.raw`再依次取极好逼近 $p_i/q_i$，令 $w_i=\lceil\log q_i\rceil$ 足够大：因 $q_i$ 无界，可同时满足定理 2.1 与误差和界。权重分离的阈值不依赖中心；$q_i$ 充分大时 $c_{ji}$ 两两不同。最后 $E_{\mathrm{ar}}+E_{\mathrm{an}}<\varepsilon_0<g$ 且 $cL>2$，命题 3.4 给矛盾；次数 $H\to\infty$ 在一切参数固定之后。`,
     en:String.raw`Then choose excellent approximations $p_i/q_i$ successively and set $w_i=\lceil\log q_i\rceil$ large enough: since the $q_i$ are unbounded, the demands of Theorem 2.1 and of the error sum can be met at once. The weight-separation thresholds do not depend on the centers, and $c_{ji}$ are pairwise distinct for large $q_i$. Finally $E_{\mathrm{ar}}+E_{\mathrm{an}}<\varepsilon_0<g$ and $cL>2$, so Proposition 3.4 gives a contradiction; the degree $H\to\infty$ only after all parameters are fixed.`},
    {t:214.4,end:221.4,zh:String.raw`为什么 $\mu(\pi)\ge2$：把 $[0,1)$ 分 $N$ 等份，对 $0,\pi,\dots,N\pi$ 用鸽巢，得 $0<|\pi-p/q|\le1/(qN)\le1/q^2$；既约后误差仍不超过既约分母平方的倒数。误差趋于零促使既约分母无界，故每个 $\nu<2$ 都出现无穷多次——与上界合并得 $\mu(\pi)=2$。`,
     en:String.raw`Why $\mu(\pi)\ge2$: divide $[0,1)$ into $N$ equal parts and apply pigeonhole to $0,\pi,\dots,N\pi$ to get $0<|\pi-p/q|\le1/(qN)\le1/q^2$; after reduction the error stays at most the inverse square of the reduced denominator. The errors tend to zero so the reduced denominators are unbounded, and every $\nu<2$ occurs infinitely often — combined with the upper bound, $\mu(\pi)=2$.`},
    {t:225.8,end:232.8,zh:String.raw`Lean 形式化：017 已收录于 lean/docs/017.md，比较陈述在 PiExponent.lean。形式化证明 $\mu(\pi)=2$：对每个 $\nu>2$，所有充分大的正分母 $q$ 与整数分子 $p$ 满足 $|\pi-p/q|\ge q^{-\nu}$；并给出用无穷多逼近的上确界刻画。Flint–Hills 级数收敛的推论不在所选陈述之内。`,
     en:String.raw`Lean formalization: 017 is in lean/docs/017.md, with the comparator statement in PiExponent.lean. It proves $\mu(\pi)=2$: for every $\nu>2$, all sufficiently large positive denominators $q$ and integer numerators $p$ satisfy $|\pi-p/q|\ge q^{-\nu}$; it also states the supremum characterization via infinitely many approximations. The Flint–Hills convergence consequence is outside the selected statement.`},
    {t:233.6,end:240.4,zh:String.raw`范围的边界：阈值 $Q(\nu)$ 非有效，常数随 $\nu\downarrow2$ 增大；定理只给最终下界，不确定哪些分母是例外。也不涉及连分数部分商是否有界或例外分母的分布。它不使用任何 $\pi$ 的先前逼近界，所有估计对 $\pi$ 只通过 $p_i/q_i$ 的误差出现。`,
     en:String.raw`The limits of the statement: the threshold $Q(\nu)$ is ineffective and blows up as $\nu\downarrow2$; the theorem gives only an eventual lower bound and does not determine which denominators are exceptional. It says nothing about bounded partial quotients or the distribution of exceptional denominators. It uses no prior approximation bound for $\pi$; the only place $\pi$ enters is the error of $p_i/q_i$.`},
    {t:241.2,end:247.0,zh:String.raw`为何这次能到 $2$：所有先前结果都是显式大常数 $42,21,8.016,7.103$，源于构造逼近；本文反过来排除逼近：分离权重插值使全单形计数中“行数”超出“指标数”一个随 $m$ 增大的碰撞节约，恰好压过近似误差与算术代价。`,
     en:String.raw`Why $2$ is reachable now: all earlier results are explicit large constants $42,21,8.016,7.103$ coming from constructing approximations; this paper excludes approximations instead. Separated-weight interpolation makes the row count in dimension $m+1$ exceed the index count in dimension $m$ by a collision saving growing with $m$, which beats both the approximation error and the arithmetic cost.`},
    {t:247.6,end:251.4,zh:String.raw`017 是单篇论文，没有同族分支；手稿是原始研究数据，未经同行评议，本片只做内容梳理。`,
     en:String.raw`017 is a single paper with no companion branches; the manuscript is raw research data, not peer-reviewed, and this film only organizes its content.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 320px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('π',960,560);ctx.restore();
      txt('论文讲解 · 017',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('π 的无理性指数是 2',960,452,68,lt,.15,{ls:.04});
      txt2('THE IRRATIONALITY EXPONENT OF π IS 2',960,524,{size:17,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(480,572,960,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('017 · 数论 / 丢番图逼近 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('对每个 ν > 2：分母充分大时恒有 |π − p/q| ≥ q⁻ν',960,714,{size:25,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE MAIN THEOREM · THEOREM 1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\mu(\pi)=2:\qquad \forall\,\nu>2\ \ \exists\,Q(\nu)\ \ \forall\,p\in\mathbb Z,\ q\ge Q(\nu):\quad \Bigl|\pi-\frac{p}{q}\Bigr|\ \ge\ q^{-\nu}`,192,242,{size:17.5,alpha:fadeIn(cl,.6,.5)});
      txt2('对一切整数分子与分母（不必既约）成立；阈值依赖 ν，论证不给它的有效值',192,286,{size:15.5,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 左：定义
      cardFrame(160,334,780,216,cl,1.0,{label:'DEFINITION · IRRATIONALITY EXPONENT'});
      mtex(String.raw`\mu(x)=\sup\bigl\{\nu>0:\ 0<|x-p/q|<q^{-\nu}\ \text{有无穷多组解 }(p,q)\in\mathbb Z^2\bigr\}`,190,410,{size:12,alpha:fadeIn(cl,1.1,.5)});
      txt2('鸽巢原理（Dirichlet）给 μ(x) ≥ 2；上界限制例外接近能发生得多频繁',190,446,{size:14.5,alpha:fadeIn(cl,1.25,.5)});
      txt2('无理性本身不给任何有限上界；对 π 的预期值是 2（Waldschmidt 的 ε-依赖逼近问题）',190,480,{size:14.5,alpha:fadeIn(cl,1.4,.5)});
      txt2('μ(π)=2 允许“指数略大于 2”的逼近无穷多次，但排除任何 2 + ε 的无穷多次',190,512,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：不断言
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'WHAT THE THEOREM DOES AND DOES NOT SAY'});
      txt2('断言：对每个 ν > 2，例外逼近 |π − p/q| < q⁻ν 只有有限多组',1000,408,{size:15,alpha:fadeIn(cl,1.9,.5)});
      txt2('不断言：一致下界 c/q² —— 那等价于 π 的连分数部分商有界',1000,442,{size:15,alpha:fadeIn(cl,2.05,.5)});
      txt2('不断言：Q(ν) 的有效值、逼近的显式界、π 的连分数结构',1000,476,{size:15,alpha:fadeIn(cl,2.2,.5)});
      txt2('不假设：任何 π 的先前无理性或逼近界作为输入',1000,510,{size:15,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：为何难
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY THE LOWER BOUND IS EASY AND THE UPPER BOUND HARD',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('下界 μ ≥ 2：狄利克雷鸽巢把 [0,1) 等分，用 0, π, …, Nπ 找 p/q，误差 ≤ 1/(qN) ≤ 1/q²',192,636,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('上界 μ ≤ 2：Mahler 以来只有显式大常数——42、21、8.016、7.103；这次直接到 2',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('机制：不构造逼近，而是构造一个行列式，让算术下界与解析上界互相矛盾',192,706,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('代价：完全非有效——定理不告诉 Q(ν) 多大，也不知道哪些分母是例外',192,738,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · Flint–Hills 级数 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：推论 1.2
      rect(160,168,1590,158,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,158,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE CONSEQUENCE · COROLLARY 1.2 · FLINT–HILLS SERIES',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\sum_{n\ge1}\frac{1}{n^3\sin^2 n}<\infty\qquad (\text{角度用弧度})`,192,246,{size:19,alpha:fadeIn(cl,.6,.5)});
      txt2('整数接近 π 的整数倍时 sin n 很小；有理逼近界控制小分母出现的频率，而不只是单个值',192,286,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('Alekseyev：收敛要求 μ(π) ≤ 5/2；Meiburg：μ(π) < 5/2 充分；定理 1.1 正好给出',192,316,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：引理 5.1
      cardFrame(160,332,780,214,cl,1.1,{label:'LEMMA 5.1 · DYADIC SPACING ESTIMATE'});
      mtex(String.raw`\|q\alpha\|\ge c\,q^{1-\nu}\ \Longrightarrow\ \sum_{q\ge1}\frac{1}{q^3\|q\alpha\|^2}<\infty`,190,406,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('K ≤ q < 2K 上 {qα} 两两 d-分离且离 0 至少 d；半圆上第 j 个距离 ≥ jd',190,442,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('块和 ≤ O(K^{2ν−5})；2ν − 5 < 0，对 K = 1, 2, 4, … 求和收敛',190,476,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('取一个固定 ν（2 < ν < 5/2）与定理 1.1 的非有效阈值 Q(ν)',190,510,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.65,.5)});
      // 右：推论 5.2
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'COROLLARY 5.2 · GENERALIZED FLINT–HILLS'});
      mtex(String.raw`\sum_{n\ge1}\frac{1}{n^a|\sin n|^b}<\infty\iff a>\max\{1,b\}`,1000,406,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('收敛：μ(π)=2 给 ∥qπ∥ ≥ c_ε q^{−1−ε} 对所有 q，取 a > max{1,b} + bε',1000,442,{size:14.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('发散：a ≤ 1 由 |sin n| ≤ 1 与 ∑ n^{−a} 发散',1000,475,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('1 < a ≤ b：用 π 的连分数收敛子 p_j/q_j 且 |sin p_j| ≤ q_j^{−1}',1000,507,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：归约
      rect(160,556,1590,196,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY CONVERGENCE FOLLOWS FROM THE EXPONENT',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('每个 n 配最近的 πq（|n − qπ| ≤ π/2）；同一 q 最多 4 个整数，且 n ≥ πq/2、|sin n| ≥ (2/π)|n − qπ|',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('该组贡献 ≤ 8/(π q³∥qπ∥²)，求和归约到引理 5.1；π 无理性保证 sin n ≠ 0',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('广义族的角度也全是弧度；判据在边界 a = max{1,b} 处是不收敛',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('注意：Flint–Hills 的收敛性不在 Lean 017 选定陈述之内，它是本文的推论',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第三幕 · 定量逼近与证明轮廓 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：历史
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE HISTORY · QUANTITATIVE IRRATIONALITY MEASURES OF π',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('Mahler 1953：log 的多项式构造给 μ ≤ 42（后改 30）· Mignotte 21（渐近 20）· Chudnovsky：Hermite–Padé',192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('Hata 8.01604539… · Salikhov 7.606308… · Zeilberger–Zudilin 7.103205334137… · Bai 2026：7.101862832357',192,276,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('全部是显式常数界：本文的背景，不是输入；本文不假设任何 π 的先前逼近界',192,308,{size:15,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：证明轮廓
      cardFrame(160,346,780,204,cl,1.1,{label:'THE PROOF IN OUTLINE · INTERPOLATION DETERMINANT'});
      txt2('反设：对某 ν > 2 存在任意大的 q 与整数 p 使 |π − p/q| ≤ q⁻ν',190,420,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('取有限多个这种逼近，令 c_{ji} = 2ij·p_i/q_i 逼近 2πij',190,452,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('插值造非零行列式 Δ_H：算术下界（清分母）对比解析上界（平移 + 碰撞）',190,484,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('两者不相容即矛盾——属插值行列式方法（Laurent §6），Roth 多变量方法的精神',190,514,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：jet 设定
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'HOW THE JET IS SET UP · SUBSTITUTION'});
      txt2('jet = 有限 Taylor 系数包；坐标 Y, X₁, …, X_m 赋正有理权重',1000,420,{size:14.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`Y=1+t,\qquad X_i=c_{ji}+u_i+\log(1+t)`,1000,458,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('t 沿对数曲线走，u_i 是横向位移；c_{ji} 近似公共对数周期 2πij',1000,492,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('每个坐标上的中心两两不同；权重在中心位置确定前先选定',1000,522,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：两种估计
      rect(160,560,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('TWO INCOMPATIBLE ESTIMATES OF THE SAME DETERMINANT',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('算术下界：清分母后行列式是 Z[i] 中非零元，模 ≥ 1，故 log|Δ_H| 不能太小（引理 3.1）',192,630,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('解析上界：行平移到精确周期再展开；同一横截指标组内重复 Taylor 次数迫使项消失',192,666,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('全单形计数：行数在 m+1 维、指标数在 m 维，二者之差随 m 增大',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('顺序：固定 ν → 选维数 m、权重与中心 → 取近似分母 → 最后让次数 H → ∞',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 分离权重插值 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：定理 2.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THEOREM 2.1 · SEPARATED-WEIGHT INTERPOLATION',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`K\theta^m<1,\qquad K\frac{w_0}{v_0}\theta^m<1;\qquad W=(w_0,w_1,\dots,w_m),\quad V=\bigl(v_0,w_1/\theta,\dots,w_m/\theta\bigr)`,192,242,{size:14.5,alpha:fadeIn(cl,.6,.5)});
      txt2('给定 m, K ≥ 1 与 w₀, v₀, θ：存在依次的下界 w₁, …, w_m（只依赖固定数据与先前权重）',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('对任意中心 a_j = (1, c_{j1}, …, c_{jm})（每坐标两两不同），映射到 ⊕_j J_V(H) 对充分大可除 H 满射',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：加权次数与包
      cardFrame(160,334,780,214,cl,1.1,{label:'WEIGHTED DEGREE · JET PACKETS'});
      mtex(String.raw`\deg_W(Y^{h}X_1^{\alpha_1}\cdots X_m^{\alpha_m})=w_0h+\sum_{i=1}^m w_i\alpha_i`,190,408,{size:13.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`J_V(H)=\mathbb C[[t,u_1,\dots,u_m]]\Big/\Bigl\{\textstyle\sum v_0s+\sum v_i\beta_i\ge H\Bigr\}`,190,444,{size:13.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('包指标：v₀s + Σ v_i β_i < H（严格不等号）',190,478,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('P_W(H)：W-次数 ≤ H 的多项式空间；满射 = 每个包都能同时实现',190,510,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：为何权重先行
      cardFrame(970,334,780,214,cl,1.9,{accent:true,label:'WHY THE WEIGHTS COME FIRST'});
      txt2('关键均匀性：每个坐标权重的下界依赖前面的权重，但不依赖中心位置',1000,408,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('满射开始的次数 H 可以依赖全部已固定的数据（包括点）',1000,442,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('可除性要求只能依赖权重；其余阈值的分歧留给点',1000,476,{size:15,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('避免循环：先定权重与点，再让 H → ∞，最后才作行列式估计',1000,510,{size:15,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      // 底：证明结构
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('PROOF STRUCTURE · FROM A CURVE INEQUALITY TO JET GENERATION',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('① 加权横截重数（引理 2.2）：坐标法基与交换微分法基的重数比较',192,636,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('② 曲线不等式（命题 2.3）：把总接触度用曲线的加权次数界住',192,672,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('③ 普通爆破：曲线不等式给 A − E 的 nef-plus-ample 性',192,706,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('④ Serre 消失：I^n 生成权重 nR 以下的全部包，取 H = nR 完成',192,738,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · 局部重数与曲线不等式 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：引理 2.2
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 2.2 · WEIGHTED TRANSVERSE MULTIPLICITY',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      txt2('坐标权重 ρ，交换解析向量场 D₁, …, D_d 构成标架并赋成本 κ；f₁, …, f_r 加权次数 ≤ N，Z 为余维 k 的不可约分量',192,242,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('设 D^γ f_ℓ = 0 于 Z 上，只要 Σ κ_b γ_b < εN；则对坐标法基 A 与 D-场法基 B（各 k 个）：',192,274,{size:15,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\prod_{a\in A}\rho_a\ \le\ 2^k k!\,\varepsilon^{-k}\prod_{b\in B}\kappa_b`,192,304,{size:14,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：证明
      cardFrame(160,332,780,214,cl,1.1,{label:'PROOF · FLOW BOXES AND THE SIMPLEX COUNT'});
      txt2('沿 B 的场流动得局部坐标 (z, b)，b 为 k 个横向参数；交换性使这些场就是 b 方向导数',190,406,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('条件说：B-权重 < εN 的所有系数沿 Z 恒为零',190,438,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      mtex(String.raw`\#\bigl\{\alpha\in\mathbb Z_{\ge0}^k:\ \textstyle\sum\kappa_b\alpha_b<\varepsilon N\bigr\}\ \ge\ \frac{(\varepsilon N)^k}{k!\prod_b\kappa_b}`,190,474,{size:13,alpha:fadeIn(cl,1.5,.5)});
      txt2('普通 Bézout：清分母替换后 ≤ N^k/∏ρ；合并即得 (2.4)，常数与方程、分量、标架无关',190,508,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：曲线不等式
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'PROPOSITION 2.3 · CURVE INEQUALITY'});
      mtex(String.raw`\deg_W C=\sum_P\max\Bigl(0,-\frac{\operatorname{ord}_P Y}{w_0},\dots,-\frac{\operatorname{ord}_P X_m}{w_m}\Bigr)`,1000,406,{size:12.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`h_P=\min\Bigl\{\frac{\operatorname{ord}_P(Y-1)}{v_0},\ \frac{\operatorname{ord}_P(X_i-c_{ji}-\log Y)}{v_i}\Bigr\}`,1000,444,{size:12,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`\deg_W C\ \ge\ (1+\sigma)\sum_{P\mapsto a_j} h_P`,1000,482,{size:14,color:C.accent,alpha:fadeIn(cl,2.3,.5)});
      txt2('若不等式失败：线性代数给次数 ≤ N、在每点 V-阶 ≥ (1+3σ)N 的非零 F_N',1000,514,{size:14,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：爆破与消失
      rect(160,560,1590,190,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('FROM THE CURVE INEQUALITY TO JETS · BLOWUP AND VANISHING',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('帧 D₀ = Y∂_Y + Σ∂_{X_i}（保加权次数 ≤ N），D_i = ∂_{X_i}；在 t, u 坐标里是 (1+t)∂_t 与 ∂_{u_i}',192,630,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('总零点阶超过极点次数 N deg_W C ⇒ 所有低成本 D^γ F_N 在 C 上消失（导数持续法）',192,666,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('普通爆破 X′ 上：A·Γ = R deg_W p(Γ)，E·Γ = R Σ h_P ⇒ A − E 为 nef + ample 之和，因而是 ample',192,700,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('Serre 消失给 p_*O_{X′}(−nE) = I^n 且 I^n ⊆ {权重 ≥ nR 的级数} ⇒ 取 H = nR 得满射',192,734,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 行列式的两个估计 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：引理 3.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 3.1 · ARITHMETIC LOWER BOUND',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\Lambda=4\log 2,\qquad E_{\mathrm{ar}}=\frac{\Lambda F_0 m}{v_0}+\Lambda\sum_{i=1}^m\frac{1}{w_i}+\frac{\theta}{w_*};\qquad \frac{\log|\Delta_H|}{MH}\ \ge\ -(1-\bar b)-E_{\mathrm{ar}}`,192,242,{size:13,alpha:fadeIn(cl,.6,.5)});
      txt2('0 ≤ w_i − log q_i < 1；log lcm(1, …, n) ≤ Λn 由阶乘赋值公式按二进区间求和',192,276,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('缩放列 Y^h X^α 与行 (j, s, β)，清分母后得 Z[i] 上非零矩阵，行列式模 ≥ 1',192,308,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：平移
      cardFrame(160,332,780,214,cl,1.1,{label:'LEMMA 3.2 · EXACT ROW TRANSLATION'});
      mtex(String.raw`f_{a,P}(z)=[u^a]\,P(e^z,z+u_1,\dots,z+u_m)`,190,404,{size:13.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`P=Y^hX^\alpha:\quad f_{a,P}(z)=\binom{\alpha}{a}e^{hz}z^{|\alpha|-|a|}\quad (a\le\alpha)`,190,438,{size:13,alpha:fadeIn(cl,1.35,.5)});
      mtex(String.raw`\rho=(j,s,\beta)\ \leadsto\ \le Q_H=(\lfloor H\rfloor+1)^{2m}(\lfloor H/v_0\rfloor+1)\ \text{ 个平移行}`,190,472,{size:12.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('平移行 [t^ℓ] f_{a,P}(jω + log(1+t))：a ≥ β、w_a ≤ H、ℓ ≤ s；ω 是 2πi 的固定次幂',190,506,{size:13.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：碰撞
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'LEMMA 3.3 · COLLISION ESTIMATE'});
      txt2('同一横截指标组内重复的 Taylor 次数使行列式项相消 ⇒ 非零项在各组内次数互异',1000,404,{size:14,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`|\det T|\le\exp\Bigl\{-c\sum_a n_a^2+MH\bigl(E_{\mathrm{hol}}+\rho_H\bigr)\Bigr\},\quad c=\tfrac{\log 2}{4}`,1000,440,{size:12.5,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`E_{\mathrm{hol}}=\frac{100K}{w_0}+\frac{\log 2\,\log(200K)}{v_0}+\frac{\log 2}{w_*}`,1000,478,{size:12.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('Cauchy 估计 |c_{a,d,P}| ≤ D_H，|z| ≤ R = 100K，Σℓ ≤ MH/v₀；ρ_H → 0 只依赖固定参数',1000,512,{size:13.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：命题 3.4
      rect(160,556,1590,196,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('PROPOSITION 3.4 · THE TWO ALTERNATIVES',192,592,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`g=\nu\bigl(A(1-\eta)-\theta\bigr)-(1-\theta),\quad L=\frac{\eta^2K\theta^m}{(m+1)v_0A^m};\qquad g>0,\ \ E_{\mathrm{ar}}+E_{\mathrm{an}}<g,\ \ cL>1+E_{\mathrm{ar}}+E_{\mathrm{an}}`,192,630,{size:12.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('以 AH 为横截权重阈值：若 ≥ ηM 行有 w_a ≤ AH，Cauchy–Schwarz 给碰撞节约 −cL',192,666,{size:15,alpha:fadeIn(cl,3.15,.5)});
      txt2('否则 > (1 − η)M 行有 w_a > AH：误差给 −ν(A(1 − η) − b̄)，与 1 − b̄ 的差至少 g',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('两种情形都严格低于算术下界阈值，与引理 3.1 矛盾 ⇒ 逼近与插值假设不能同时成立',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 参数选择与定理证明 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：引理 4.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 4.1 · CHOOSING θ, A, B, C, AND η',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`0<\theta<A<B<1,\quad \nu(A-\theta)>1-\theta,\quad C>1,\quad B<\tfrac{1}{C},\quad B<C\theta<1`,192,240,{size:15,alpha:fadeIn(cl,.6,.5)});
      txt2('取 1/2 < b < 1 − 1/ν 与充分小 δ：θ = 1 − δ、A = 1 − bδ；ν(A−θ) − (1−θ) = (ν(1−b)−1)δ > 0',192,272,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('δ 小时 A² < θ，取 C ∈ (A/θ, 1/A)，再取 B ∈ (A, min{1/C, Cθ})；最后取小 η 使 g > 0',192,302,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：设定尺度
      cardFrame(160,332,780,212,cl,1.1,{label:'PROOF OF THEOREM 1.1 · SETTING THE SCALES'});
      txt2('固定 ν > 2，反设存在任意大的 q 与 p 使 |π − p/q| ≤ q⁻ν；取 ε₀ = min(g/2, 1/2)',190,406,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('取 F₀ > 2/θ 使 ν/F₀ < ε₀/3；对维数 m 令 K = ⌊C^m⌋、w₀ = B^{−m}、v₀ = 2Kθ^m w₀',190,438,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('Kθ^m < 1 且 K(w₀/v₀)θ^m = 1/2；m → ∞ 时 K/w₀ → 0、v₀ → ∞、m/v₀ → 0、L → ∞',190,470,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('取 m 大使 ΛF₀m/v₀ + 2log2/w₀ + 100K/w₀ < ε₀/3 且 cL > 2',190,502,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.65,.5)});
      txt2('此刻 K, w₀, v₀ 已固定；此后的界只依赖这些数据',190,530,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：完成与鸽巢
      cardFrame(970,332,780,212,cl,1.9,{accent:true,label:'FINISHING · PIGEONHOLE FOR μ ≥ 2'});
      txt2('再依次取近似 p_i/q_i，令 w_i = ⌈log q_i⌉ 足够大：同时满足定理 2.1 与误差和界 (4.9)',1000,406,{size:14.5,alpha:fadeIn(cl,2.0,.5)});
      txt2('q_i 无界故可达；权重分离的阈值不依赖中心；q_i 大时 c_{ji} 两两不同',1000,438,{size:14.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('E_ar + E_an < ε₀ 且 cL > 2 ⇒ 命题 3.4 适用 ⇒ 矛盾；H → ∞ 在全部参数固定后',1000,470,{size:14.5,color:C.accent,alpha:fadeIn(cl,2.3,.5)});
      txt2('下界：把 [0,1) 分 N 等份对 0, π, …, Nπ 用鸽巢，得 0 < |π − p/q| ≤ 1/(qN) ≤ 1/q²',1000,500,{size:14.5,alpha:fadeIn(cl,2.45,.5)});
      txt2('定理也排除 π 有理；故 μ(π) ≥ 2 与上界合并得 μ(π) = 2',1000,528,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：选择的顺序
      rect(160,556,1590,196,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('ORDER OF CHOICES · WHY NOTHING IS CIRCULAR',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('先定 ν 与 θ, A, B, C, η, F₀；再定维数 m 与 K, w₀, v₀；再取近似分母与权重 w₁, …, w_m',192,628,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('最后才让多项式次数 H → ∞：H 的阈值可依赖点，但命题 3.4 在参数固定后对充分大 H 成立',192,664,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('关键比较：碰撞节约 cL 可任意大（L → ∞），而误差 ν/F₀、2log2/w₀、权重项都可压到 ε₀ 以下',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('允许非既约分数与零误差；结论对每个 ν > 2 给出最终下界（严格不等式）',192,732,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 形式化与边界 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：Lean
      rect(160,168,1590,164,{fill:'rgba(246,239,215,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE FORMALIZATION · LEAN 017',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('lean/docs/017.md 已收录：形式化证明“π 的无理性指数恰为 2”',192,240,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('对每个 ν > 2，所有充分大的正分母 q 与整数分子 p 满足 |π − p/q| ≥ q⁻ν；并给出用无穷多逼近的上确界刻画',192,274,{size:15.5,alpha:fadeIn(cl,.75,.5)});
      txt2('比较陈述：PiExponent.lean · The irrationality exponent of π equals two',192,310,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,.9,.5)});
      // 两卡
      cardFrame(160,344,780,166,cl,1.1,{label:'SCOPE OF THE LEAN STATEMENT'});
      txt2('证明：无理性指数恰为 2；对每个 ν > 2 的最终下界',190,418,{size:15,alpha:fadeIn(cl,1.2,.5)});
      txt2('精确上确界刻画：用无穷多有理逼近定义 μ(π)',190,442,{size:15,alpha:fadeIn(cl,1.35,.5)});
      txt2('Flint–Hills 级数收敛的推论在所选陈述之外',190,466,{size:15,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('形式化与手稿的证明路线不必逐行相同',190,490,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      cardFrame(970,344,780,166,cl,1.9,{accent:true,label:'WHAT THE PAPER LEAVES OPEN'});
      txt2('阈值 Q(ν) 非有效：论证不给数值，也无法计算',1000,418,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('例外分母的分布、连分数部分商是否有界：均未涉及',1000,442,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('更强断言（如有界部分商）本文不主张，也不使用',1000,466,{size:15,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('参数与维数都依赖 ν；ν ↓ 2 时所有常数爆炸',1000,490,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 三卡
      cardFrame(160,520,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('μ(π) = 2 已证',190,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('对每个 ν > 2 有最终下界',190,620,{size:14.5,alpha:fadeIn(cl,2.6,.5)});
      txt2('完全非有效',190,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,520,510,146,cl,2.7,{label:'MECHANISM'});
      txt2('分离权重插值（定理 2.1）',730,594,{size:14.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('算术下界 vs 解析上界',730,620,{size:14.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('碰撞节约 + 误差二择一',730,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,520,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('Lean 017 已收录',1270,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('PiExponent.lean',1270,620,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('Flint–Hills 在所选陈述外',1270,646,{size:14,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 017 · The irrationality exponent of π is 2 · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
