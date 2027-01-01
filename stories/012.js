/* ============================================================
   第 012 期 · 相邻整数的联合 Dickman 律
   依据：
     preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf
     lean/docs/012.md · lean/ComparatorChallenges/JointDickman.lean
   ============================================================ */
window.STORY = {
  id:'012',
  duration:230,
  hudTitle:'论文讲解 · 012',
  hudEn:'PAPER EXPLAINER · ANALYTIC NUMBER THEORY',
  hudMarks:[[0,'P⁺(n), P⁺(n+1)'],[12,'Theorem 1.1'],[40,'bin labels'],[68,'short averages'],[98,'amplifier'],[128,'endpoint kernel'],[158,'energy'],[186,'ρ(1/a)ρ(1/b)'],[208,'1/2']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                        meta:'',                                     line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',         en:'THE JOINT DICKMAN LAW FOR CONSECUTIVE INTEGERS', meta:'P⁺(n) ≤ nᵃ · P⁺(n+1) ≤ nᵇ · ρ(1/a)ρ(1/b)', line1:'两个相邻整数的最大素因子，在普通自然密度下渐近独立'},
    {t:40,  tag:'第二幕', roman:'II',  title:'从计数到字符',   en:'FROM COUNTS TO BIN CHARACTERS', meta:'二相位字符 · 混合去相关 · 短平均', line1:'把最大素因子换成分箱字符，再用 Fourier 反演分离两坐标'},
    {t:68,  tag:'第三幕', roman:'III', title:'短平均输入',     en:'THE SHORT-AVERAGE INPUTS', meta:'引理 2.3 · 定理 2.4 · 定理 2.5 · 引理 2.6', line1:'均值平方的短平均为零：实与复两条短区间定理'},
    {t:98,  tag:'第四幕', roman:'IV',  title:'放大器与算术图', en:'DIVISOR AMPLIFIER AND ARITHMETIC GRAPH', meta:'放大器 D · Cauchy–Schwarz 能量 · 位点核', line1:'把非零相关放大成移位图上的正二次能量'},
    {t:128, tag:'第五幕', roman:'V',   title:'端点核与对数通道', en:'ENDPOINT KERNEL AND LOGARITHMIC CHANNELS', meta:'行矩 ≤ B⁻⁰·²¹ · 粗特征 Vₗ · 通道 c₇ = 1/200', line1:'独立位点核的矩有界，公平分裂给出粗特征'},
    {t:158, tag:'第六幕', roman:'VI',  title:'能量消失',       en:'VANISHING OF THE MAIN ENERGY', meta:'积分比较 · 抽样 · G(B,v) · 主能量 → 0', line1:'特征能量化为短平均乘积，与非零能量矛盾'},
    {t:186, tag:'第七幕', roman:'VII', title:'从分箱到联合律', en:'FROM BINS TO THE JOINT LAW AND THE ORDERING', meta:'ρ 边缘 · Xᶜ, Xᵈ 固定阈值 · 排序 1/2', line1:'包含–排除给 Dickman 边缘，再夹逼到固定与移动阈值'},
    {t:208, tag:'尾声',   roman:'VIII',title:'答案与边界',     en:'WHAT IS NOW PROVED — AND WHAT IS NOT', meta:'联合 Dickman 律 · 排序 1/2 · Lean 已收录', line1:'从两个相邻整数的最大素因子到一个完整极限定理'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[40.3,960,540,48],[68.3,960,540,56],
         [98.3,960,540,48],[128.3,960,540,56],[158.3,960,540,48],[186.3,960,540,56],
         [208.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`对整数 $n$，记 $P^+(n)$ 为最大素因子。经典 Dickman 理论只管单个 $n$：$P^+(n)\le n^a$ 的密度是 $\rho(1/a)$。这篇手稿问的是相邻两个整数：$\log P^+(n)/\log n$ 与 $\log P^+(n+1)/\log n$ 在普通自然密度下是否独立？`,
     en:String.raw`For an integer $n$, let $P^+(n)$ be its largest prime factor. Classical Dickman theory treats a single $n$: the density of $P^+(n)\le n^a$ is $\rho(1/a)$. This paper asks about two consecutive integers: are $\log P^+(n)/\log n$ and $\log P^+(n+1)/\log n$ independent in ordinary natural density?`},
    {t:6.0,end:11.6,zh:String.raw`答案是肯定的，而且是最强的普通密度版本：极限是乘积 $\rho(1/a)\rho(1/b)$，没有例外尺度，也没有对数平均。于是 $P^+(n)<P^+(n+1)$ 的自然密度是 $1/2$。这正面解决了 Erdős–Pomerance 1978 年提出的联合 Dickman 猜想。`,
     en:String.raw`The answer is yes, in the strongest ordinary-density form: the limit is the product $\rho(1/a)\rho(1/b)$, with no exceptional scales and no logarithmic averaging. Hence $P^+(n)<P^+(n+1)$ has natural density $1/2$. This resolves the Erdős–Pomerance joint Dickman conjecture of 1978 positively.`},

    {t:15.8,end:23.0,zh:String.raw`主定理：对每个固定 $a,b\in(0,1)$，普通等权计数满足 $\frac1X\#\{2\le n\le X:\ P^+(n)\le n^a,\ P^+(n+1)\le n^b\}\to\rho(1/a)\rho(1/b)$。极限取遍所有实数 $X$，而 Dickman–de Bruijn 函数 $\rho$ 由 $\rho|_{[0,1]}\equiv1$ 与 $u\rho'(u)=-\rho(u-1)$ 定义。`,
     en:String.raw`Main theorem: for every fixed $a,b\in(0,1)$, ordinary unweighted counting gives $\frac1X\#\{2\le n\le X:\ P^+(n)\le n^a,\ P^+(n+1)\le n^b\}\to\rho(1/a)\rho(1/b)$. The limit is through all real $X$, and the Dickman–de Bruijn function $\rho$ is defined by $\rho|_{[0,1]}\equiv1$ and $u\rho'(u)=-\rho(u-1)$ for $u>1$.`},
    {t:23.4,end:30.4,zh:String.raw`推论 1.2：$\frac1X\#\{2\le n\le X:\ P^+(n)<P^+(n+1)\}\to\frac12$，反向同密度。因为极限边缘连续，乘积测度在对角线上为零，再由极限对的对称性即得——不需要任何定量分离估计。`,
     en:String.raw`Corollary 1.2: $\frac1X\#\{2\le n\le X:\ P^+(n)<P^+(n+1)\}\to\frac12$, and the reverse ordering has the same density. Since the limiting marginal is continuous, the product measure gives zero mass to the diagonal, and symmetry of the limiting pair finishes the proof — with no quantitative separation estimate needed.`},
    {t:30.8,end:39.4,zh:String.raw`历史：Erdős–Pomerance 证出两种排序都有正下密度，显式下界 $0.0099$；后续依次推到 $0.05544$、$0.05866$、$0.1063$、$0.1356$、$0.2017$，Yang 的最新预印本给到 $0.280$。这些都只是下密度界。对数密度下 Teräväinen 已得乘积律；Tao–Teräväinen 在例外尺度外得到普通平均。本文是每个充分大尺度上的无条件普通极限。`,
     en:String.raw`History: Erdős–Pomerance proved both orderings have positive lower density, with explicit bound $0.0099$; improved successively to $0.05544$, $0.05866$, $0.1063$, $0.1356$, $0.2017$, and Yang's recent preprint gives $0.280$. All are lower-density bounds. Teräväinen obtained the product law in logarithmic density; Tao–Teräväinen got ordinary averages outside an exceptional set of scales. Here we get an unconditional ordinary limit at every sufficiently large scale.`},

    {t:43.8,end:50.4,zh:String.raw`证明的第一步：把最大素因子换成分箱素数计数。固定 $J\ge2$，把 $(x^{1/J},x]$ 中的素数分进 $B_{k,x}=(x^{k/J},x^{(k+1)/J}]$，取单位复数 $\zeta_k$ 与另一组相位 $\xi_k$，定义完全乘性标签 $f_x(n)=\prod_{k=1}^{J-1}\zeta_k^{\Omega_{B_{k,x}}(n)}$ 与 $g_x(n)$，再用 $F_x=f_x-\mu$ 中心化。`,
     en:String.raw`First step: replace the largest prime factor by finitely many prime counts. Fix $J\ge2$, place the primes in $(x^{1/J},x]$ into bins $B_{k,x}=(x^{k/J},x^{(k+1)/J}]$, choose unit complex numbers $\zeta_k$ and a second phase vector $\xi_k$, and define completely multiplicative labels $f_x(n)=\prod_{k=1}^{J-1}\zeta_k^{\Omega_{B_{k,x}}(n)}$ and $g_x(n)$, then center by $F_x=f_x-\mu$.`},
    {t:50.8,end:57.6,zh:String.raw`有限 Fourier 反演把联合分布化为混合去相关：对每对相位向量，$\frac1x\sum_{n<x}g_x(n)F_x(n+1)\to0$。两组相位可以独立选取，这正是两个计数向量独立的原因。注意 $F_x$ 不再乘性，但它有两条救命性质：固定乘子不变性 $F_x(un)=F_x(n)$、$g_x(un)=g_x(n)$；以及在短区间上的加权平均。`,
     en:String.raw`Finite Fourier inversion reduces the joint law to mixed decorrelation: for every pair of phase vectors, $\frac1x\sum_{n<x}g_x(n)F_x(n+1)\to0$. The two phase vectors may be chosen independently, and that freedom is exactly why the two count vectors decouple. Note $F_x$ is not multiplicative, but it has two saving properties: fixed-multiplier invariance $F_x(un)=F_x(n)$, $g_x(un)=g_x(n)$, and weighted cancellation on short intervals.`},
    {t:58.0,end:67.4,zh:String.raw`短平均的权是 $G_{B,v}(n)=\prod_{p\in P_B,\ p\mid n}\bigl(\frac12+\frac{p^{-v/B}}2\bigr)=\mathbb E_{\mathrm{split}}\exp(-v\log b/B)$，其中每个位点素数以公平硬币决定是否进入 $b$。引理 2.3 断言：对趋于无穷的移位长度 $L_B$ 与固定模 $D$ 的剩余类，$F_x(n+i)G_{B,v}(n+i)$ 的归一化短平均均方，在先 $x\to\infty$ 再 $B\to\infty$ 的双极限下为零。所有尺度顺序都是「大尺度 $x$ 先走」。`,
     en:String.raw`The short-average weight is $G_{B,v}(n)=\prod_{p\in P_B,\ p\mid n}(\frac12+\frac{p^{-v/B}}2)=\mathbb E_{\mathrm{split}}\exp(-v\log b/B)$, where each site prime enters $b$ by a fair coin. Lemma 2.3 says: for shift length $L_B\to\infty$ and a fixed residue class mod $D$, the normalized short average of $F_x(n+i)G_{B,v}(n+i)$, in mean square, vanishes in the iterated limit $x\to\infty$ first, then $B\to\infty$. Throughout, the original scale goes to infinity before the auxiliary scale.`},

    {t:71.8,end:78.4,zh:String.raw`引理 2.3 的精确形式：固定 $0<s_0<s_1$、$D\ge1$、剩余类 $r$ 与 $v\ge0$，让 $P_B$ 取有限素数集且最小元趋于无穷，$T=T(B)\to\infty$、$L_B\to\infty$。则 $\lim_{B\to\infty}\limsup_{x\to\infty}\frac1{Tx}\sum_{s_0Tx\le n\le s_1Tx}\bigl|\frac1{L_B}\sum_{i\in I_B,\ i\equiv r\,(D)}F_x(n+i)G_{B,v}(n+i)\bigr|^2=0$。`,
     en:String.raw`Precise form of Lemma 2.3: fix $0<s_0<s_1$, $D\ge1$, a residue $r$, and $v\ge0$; let $P_B$ be finite prime sets with minimum tending to infinity, and $T=T(B)\to\infty$, $L_B\to\infty$. Then $\lim_{B\to\infty}\limsup_{x\to\infty}\frac1{Tx}\sum_{s_0Tx\le n\le s_1Tx}\bigl|\frac1{L_B}\sum_{i\in I_B,\ i\equiv r\,(D)}F_x(n+i)G_{B,v}(n+i)\bigr|^2=0$.`},
    {t:78.8,end:85.6,zh:String.raw`证明靠插值：固定 $B$ 后，在相关范围 $n=O_B(x)$ 上每个 bin 的计数只取有限多个值，所以中心化函数 $F_x$ 可由固定有限个实、非负的乘性函数线性表出。解掉 $i\equiv r\,(D)$ 用 Dirichlet 特征：主特征要用长均值与短均值比较，非主特征要短平均自己就小。`,
     en:String.raw`The proof interpolates: for fixed $B$, on the relevant range $n=O_B(x)$ each bin count takes only finitely many values, so the centered function $F_x$ is a fixed finite linear combination of real, nonnegative multiplicative functions. Dirichlet characters resolve $i\equiv r\,(D)$: the principal character needs short averages compared with long means, while for nonprincipal characters the short averages themselves must be small.`},
    {t:86.0,end:92.8,zh:String.raw`第一条输入是 Matomäki–Radziwiłł 的实短区间定理：对实乘性 $g\colon\mathbb N\to[-1,1]$ 与 $2\le H\le X$，有 $\frac1X\int_X^{2X}|A_Hg(z)-L_Xg|^2dz\le r(H)\to0$，其中 $A_H$ 是长度 $H$ 的短平均、$L_X$ 是长平均。主特征项就归约到它。`,
     en:String.raw`The first input is the real short-interval theorem of Matomäki–Radziwiłł: for real multiplicative $g\colon\mathbb N\to[-1,1]$ and $2\le H\le X$, $\frac1X\int_X^{2X}|A_Hg(z)-L_Xg|^2dz\le r(H)\to0$, where $A_H$ is the short average over length $H$ and $L_X$ the long mean. The principal-character term reduces to this.`},
    {t:93.2,end:97.6,zh:String.raw`第二条是 Matomäki–Radziwiłł–Tao 的复短平均定理（修正版）：$\frac1X\int_X^{2X}|A_Hg(z)|^2dz\ll(1+M)e^{-M}+\bigl(\frac{\log\log H}{\log H}\bigr)^2+(\log X)^{-1/50}$，其中 $M=\inf_{|t|\le X}D(g,n^{it};X)^2$。只要 $M\to\infty$ 就足够；引理 2.6 用 $\chi$ 在短素数上的取值与 Vinogradov–Korobov 界保证固定非主特征时 $M\to\infty$。`,
     en:String.raw`The second is the complex short-average theorem of Matomäki–Radziwiłł–Tao (corrected version): $\frac1X\int_X^{2X}|A_Hg(z)|^2dz\ll(1+M)e^{-M}+(\frac{\log\log H}{\log H})^2+(\log X)^{-1/50}$, where $M=\inf_{|t|\le X}D(g,n^{it};X)^2$. Divergence of $M$ suffices; Lemma 2.6 uses the values of $\chi$ on small primes and a Vinogradov–Korobov bound to force $M\to\infty$ for fixed nonprincipal $\chi$.`},

    {t:101.8,end:108.4,zh:String.raw`若混合相关沿子列远离零，先取轮廓：以 $\frac1x\sum_{n\ge1}\delta_{(n/x,n)}$ 与 $\frac1x\sum_{n\ge1}g_x(n)F_x(n+1)\delta_{(n/x,n)}$ 在 $(0,\infty)\times\hat{\mathbb Z}$ 上取弱极限，紧致性给出有界轮廓 $W$，并取固定光滑 $\phi\ge0$ 使 $\beta^*=\int\phi W>0$。接着构造除子放大器 $D_B$：把 $n=am$ 与 $n+1=cl_a$ 相乘，限制 $e^B<c<e^{2B}$、$Tc<a<2Tc$。`,
     en:String.raw`If the mixed correlation stays away from zero along a subsequence, first extract a profile: the weak limits on $(0,\infty)\times\hat{\mathbb Z}$ of $\frac1x\sum_{n\ge1}\delta_{(n/x,n)}$ and $\frac1x\sum_{n\ge1}g_x(n)F_x(n+1)\delta_{(n/x,n)}$ give bounded $W$ by compactness, and one fixes smooth $\phi\ge0$ with $\beta^*=\int\phi W>0$. Then build the divisor amplifier $D_B$: combine $n=am$ with $n+1=cl_a$, restricted by $e^B<c<e^{2B}$ and $Tc<a<2Tc$.`},
    {t:108.8,end:116.0,zh:String.raw`放大器只是这些分解的非负加权计数；固定 $B$ 时系数表有限，且只依赖截断以上素数处的剩余类。引理 4.1 给出 $\|D_B\|_{L^2(\hat{\mathbb Z})}\ll1$ 与 $\int_{\hat{\mathbb Z}}D_B\ge d_0>0$，证明走「独立公平分裂」比较模型。引理 4.4 把轮廓保持：$\int H(t,w)D_B(w)\,dtdw$ 趋于 $\bigl(\int H\bigr)\bigl(\int D_B\bigr)$，于是相关有一个与 $B$ 无关的正下界。`,
     en:String.raw`The amplifier is just a nonnegative weighted count of these factorizations; for fixed $B$ its coefficient list is finite and depends only on residues at primes above a cutoff. Lemma 4.1 gives $\|D_B\|_{L^2(\hat{\mathbb Z})}\ll1$ and $\int D_B\ge d_0>0$, proved via an independent fair-split comparison model. Lemma 4.4 preserves the profile: $\int H(t,w)D_B(w)\,dtdw$ tends to $(\int H)(\int D_B)$, so the correlation has a positive lower bound uniform in $B$.`},
    {t:116.4,end:123.0,zh:String.raw`写成 $n=am$ 并用固定乘子不变性，$g_x(am)=g_x(m)$ 把单位模因子搬到平方外；对 $(c,m)$ 用 Cauchy–Schwarz 得到非负二次能量 $I_{2,x}$，命题 4.5 给 $\liminf_B\liminf_x I_{2,x}/(BT)\ge c_5>0$，而对角线（同一下标）在同极限下可忽略。于是不同下标 $a\ne b$ 留下正贡献：$c$ 同时整除 $am+1$ 与 $bm+1$，$m$ 模 $c$ 可逆，且 $a-b=jc$，$0<|j|<T$。`,
     en:String.raw`Write $n=am$; using fixed-multiplier invariance, $g_x(am)=g_x(m)$ moves the unit-modulus factor outside the square, and Cauchy–Schwarz in $(c,m)$ yields a nonnegative quadratic energy $I_{2,x}$. Proposition 4.5 gives $\liminf_B\liminf_x I_{2,x}/(BT)\ge c_5>0$, while the diagonal (equal indices) is negligible in the same iterated limit. So distinct indices $a\ne b$ leave a positive contribution: $c$ divides both $am+1$ and $bm+1$, $m$ is a unit mod $c$, and $a-b=jc$ with $0<|j|<T$.`},
    {t:123.4,end:127.6,zh:String.raw`关键的精确代换：令 $l_a=(am+1)/c$、$l_b=(bm+1)/c$，则 $n'=bl_a$、$n'+j=al_b$ 把标签乘积变成 $F_x(n')F_x(n'+j)$（再用固定乘子 $a,b,c$ 的不变性）。非对角能量于是成为普通加法移位的加权图；把端点按 $M=\lceil C_6T\rceil$ 分块，位点素数的整除集与独立 $1/p$ 位点集在期望切范数下比较，得引理 5.1 的平均边质量 $\mathbb E_uK_j\ll\Sigma(j)/T$。`,
     en:String.raw`The key exact substitution: with $l_a=(am+1)/c$ and $l_b=(bm+1)/c$, setting $n'=bl_a$, $n'+j=al_b$ turns the label product into $F_x(n')F_x(n'+j)$, again by invariance under the fixed multipliers $a,b,c$. The off-diagonal energy thus becomes a weighted graph of ordinary additive shifts; grouping endpoints into blocks of size $M=\lceil C_6T\rceil$ and comparing site-prime divisibility sets with independent $1/p$ site sets in expected cut norm gives the mean edge mass $\mathbb E_uK_j\ll\Sigma(j)/T$ of Lemma 5.1.`},

    {t:131.8,end:138.4,zh:String.raw`独立根比较（命题 5.3）的关键恒等式：候选端点处的剩余参数是 $m=\frac{c(u+i)-b}{ab}=\frac{c}{ab}(u-r)$，其中 $r=\frac bc-i=\frac ac-k$。两个候选共享同一 $r$ 会强迫同一分母 $c$，从而由同一对位置唯一确定；其余路径要命中第三个位点，概率至多 $1/(Tc)$，候选数与 $c\ge e^B$ 使它可忽略。`,
     en:String.raw`The key identity of the independent-root comparison (Proposition 5.3): the remaining argument at a candidate endpoint is $m=\frac{c(u+i)-b}{ab}=\frac{c}{ab}(u-r)$, where $r=\frac bc-i=\frac ac-k$. Two candidates sharing $r$ must share the denominator $c$ and are then uniquely determined by the same pair of positions; other routes must hit a third site, with probability at most $1/(Tc)$, negligible by candidate bounds and $c\ge e^B$.`},
    {t:138.8,end:145.4,zh:String.raw`这就得到对称核 $L_{ik}(S_i,S_k;s)$。命题 6.1 控制它的积分行矩：$\sum_{k\ne i}\mathbb E L_{ik}^2\ll B^{-0.21}$（$1\le i\le M$），总质量的第二矩有界。证明用到截断权的总计数界：$h_0=(1-\log2)/2$，$\kappa_1=1-5h_0=0.232867951\ldots$；再用引理 6.2 的表示重数界 $B^{0.009}$ 保证每个分解不会有太多替代表示。`,
     en:String.raw`This yields the symmetric kernel $L_{ik}(S_i,S_k;s)$. Proposition 6.1 controls its integrated row moments: $\sum_{k\ne i}\mathbb E L_{ik}^2\ll B^{-0.21}$ for $1\le i\le M$, and the normalized total mass has bounded second moment. The proof uses total-count bounds for truncated weights with $h_0=(1-\log2)/2$ and $\kappa_1=1-5h_0=0.232867951\ldots$, plus the representation multiplicity bound $B^{0.009}$ of Lemma 6.2, which keeps alternative decompositions rare.`},
    {t:145.8,end:152.4,zh:String.raw`目标是把端点核换成双线性特征组合。对一个端点类型 $S$，以概率 $1/2$ 独立保留每个素数得到 $b$，写 $x_b=\log b/B$；取固定的对数区间粗分划 $I_l$，定义特征 $V_l(S)=\frac1{|I_l|}\mathbb P_{\mathrm{split}}(x_b\in I_l\mid S)$。公平分裂压制剩余类依赖，使这些对数输出在分划上一致可逼近。`,
     en:String.raw`The goal is to replace the endpoint kernel by bilinear combinations of features. For an endpoint type $S$, retain each prime independently with probability $1/2$ to form $b$, and write $x_b=\log b/B$; fix a coarse partition of the logarithmic interval into $I_l$ and define $V_l(S)=\frac1{|I_l|}\mathbb P_{\mathrm{split}}(x_b\in I_l\mid S)$. Fair splitting suppresses residue dependence and makes these logarithmic outputs uniformly approximable on the partition.`},
    {t:152.8,end:157.6,zh:String.raw`命题 7.1 的一致通道界：对每个固定粗分划与 $1\le d\le B$，$\|U_d\|\ll1$ 且 $\|(1-P_{\mathrm{av}})U_d\|\ll B^{-c_7}$，$c_7=1/200$；并且对任意 $\epsilon_1>0$ 可选固定 $m_1$ 使 $\limsup_{B\to\infty}\sup_{\|g\|_2\le1}\|u_g-P_{m_1}u_g\|_2\le\epsilon_1$。推论 7.4 则说 $P_{m_1}u_g$ 在 $I_l$ 上的粗值恰是 $\mathbb E[g(S)V_l(S)]$——特征替换因此可行。`,
     en:String.raw`The uniform channel bounds of Proposition 7.1: for every fixed coarse partition and $1\le d\le B$, $\|U_d\|\ll1$ and $\|(1-P_{\mathrm{av}})U_d\|\ll B^{-c_7}$ with $c_7=1/200$; moreover, for every $\epsilon_1>0$ one can choose a fixed $m_1$ with $\limsup_{B\to\infty}\sup_{\|g\|_2\le1}\|u_g-P_{m_1}u_g\|_2\le\epsilon_1$. Corollary 7.4 then identifies the coarse value of $P_{m_1}u_g$ on $I_l$ as $\mathbb E[g(S)V_l(S)]$, so the feature replacement is possible.`},

    {t:161.8,end:168.4,zh:String.raw`命题 8.2 是积分比较：令 $E_{ik}=L_{ik}-M_{ik}$，$M_{ik}=\sum_l c_{l,B}(j,s)V_l(S_i)V_l(S_k)$（$j=k-i$），则对所有取值于 $[-1,1]$ 的实测试 $g_i,h_k$，$\sup\frac1M\sum_{i,k}\mathbb E_{S_i,S_k}[E_{ik}g_i(S_i)h_k(S_k)]\le Ce^{-c_3C^*}+C_\eta\epsilon_1+o(1)$。系数把只依赖 $|j|$ 的算术因子与只依赖 $|j|/T$、$s$ 的光滑因子分离；证明用 Fourier 探测 $a-b=jc$ 及 Montgomery–Vaughan 的指数和估计处理 minor arcs。`,
     en:String.raw`Proposition 8.2 is the integral comparison: put $E_{ik}=L_{ik}-M_{ik}$ and $M_{ik}=\sum_l c_{l,B}(j,s)V_l(S_i)V_l(S_k)$ with $j=k-i$. Then for all real tests $g_i,h_k$ valued in $[-1,1]$, $\sup\frac1M\sum_{i,k}\mathbb E_{S_i,S_k}[E_{ik}g_i(S_i)h_k(S_k)]\le Ce^{-c_3C^*}+C_\eta\epsilon_1+o(1)$. The coefficients separate an arithmetic factor in $|j|$ from a smooth factor in $|j|/T$ and $s$; the proof uses Fourier detection of $a-b=jc$ and the Montgomery–Vaughan exponential-sum bound on minor arcs.`},
    {t:168.8,end:175.4,zh:String.raw`但实际测试可以依赖整个位点配置。命题 9.1 用抽列把比较升级为期望切范数：只取 $m_2=\lfloor MB^{-0.18}\rfloor$ 列的样本来逼近最优割，得 $\mathbb E_{ik}[\square]$ 的期望不超过 $E_0+\epsilon_2+o(1)$。关键矩估计是 $\sum_k\mathbb E E_{ik}^2\le q_B=C_1B^{-0.21}$ 与 $H_{ik}=L_{ik}+|M_{ik}|$ 的同类界，再用 McDiarmid 有界差分集中和度事件 $G_B$。`,
     en:String.raw`But the actual tests may depend on the whole site configuration. Proposition 9.1 upgrades the comparison to expected cut norm by sampling columns: using only $m_2=\lfloor MB^{-0.18}\rfloor$ columns to approximate an optimizing cut gives expected $\mathbb E_{ik}[\square]$ at most $E_0+\epsilon_2+o(1)$. The key moment bounds are $\sum_k\mathbb E E_{ik}^2\le q_B=C_1B^{-0.21}$ and the same for $H_{ik}=L_{ik}+|M_{ik}|$, combined with McDiarmid's bounded-differences concentration and a degree event $G_B$.`},
    {t:175.8,end:182.0,zh:String.raw`最后把特征送回短平均。引理 10.1：对数窗指示量可由固定多项式 $p_l(t)=\sum_v\alpha_{l,v}t^v$ 逼近，$\widetilde V_{l,B}(S)=\sum_v\alpha_{l,v}\prod_{p\in S}\frac{1+p^{-v/B}}2$，在整数端点上恰是 $G_{B,v}$，且 $\|V_l-\widetilde V_{l,B}\|_2\le\zeta$。引理 10.2：周期函数 $S_{P_1}(j)$（周期 $\prod_{p\le P_1}p$）在均值下逼近 $S(j)$，并令 $P_1\to\infty$。`,
     en:String.raw`Finally, send the features back to short averages. Lemma 10.1: the log-window indicator is approximated by fixed polynomials $p_l(t)=\sum_v\alpha_{l,v}t^v$: $\widetilde V_{l,B}(S)=\sum_v\alpha_{l,v}\prod_{p\in S}(1+p^{-v/B})/2$, which at integer endpoints is exactly $G_{B,v}$, with $\|V_l-\widetilde V_{l,B}\|_2\le\zeta$. Lemma 10.2: the periodic function $S_{P_1}(j)$, of period $\prod_{p\le P_1}p$, approximates $S(j)$ in mean as $P_1\to\infty$.`},
    {t:182.4,end:185.6,zh:String.raw`命题 10.3：把每个位置块按长度至多 $\delta T$ 细分、在每个区间对上冻结光滑因子并把周期因子按剩余类展开，特征能量就化成引理 2.3 型加权短平均的乘积，于是 $\lim_B\limsup_x|Q^{\mathrm{main}}_{B,x}|=0$，与 $I_{2,x}\ge c_5BT$ 矛盾。因此混合去相关 (2.10) 对每对相位向量成立，有限 Fourier 反演给出固定阈值联合律。`,
     en:String.raw`Proposition 10.3: subdividing each position block into intervals of length at most $\delta T$, freezing the smooth factor on each interval pair, and expanding the periodic factor into residue classes turns the feature energy into products of weighted short averages of Lemma 2.3. Hence $\lim_B\limsup_x|Q^{\mathrm{main}}_{B,x}|=0$, contradicting $I_{2,x}\ge c_5BT$. Therefore the mixed decorrelation (2.10) holds for every pair of phase vectors, and Fourier inversion gives the fixed-threshold joint law.`},

    {t:189.8,end:196.0,zh:String.raw`第七幕先补边缘：引理 11.1，对固定 $c\in(0,1)$，$\frac1x\#\{1\le m\le x:\ P^+(m)\le x^c\}\to\rho(1/c)$。对有理 $c=k_0/J$，令 $N_{c,x}(m)=\sum_{k\ge k_0}\Omega_{B_{k,x}}(m)$，用下降阶乘恒等式 $\mathbf 1_{\{N=0\}}=\sum_{h=0}^J\frac{(-1)^h}{h!}(N)_h$ 展开，逐项求极限后得到 $H(u)$；它满足 $uH'(u)=-H(u-1)$ 且 $H|_{[0,1]}\equiv1$，故 $H=\rho$。`,
     en:String.raw`The seventh act first supplies the marginal: Lemma 11.1, for fixed $c\in(0,1)$, $\frac1x\#\{1\le m\le x:\ P^+(m)\le x^c\}\to\rho(1/c)$. For rational $c=k_0/J$, put $N_{c,x}(m)=\sum_{k\ge k_0}\Omega_{B_{k,x}}(m)$ and expand by the falling-factorial identity $\mathbf 1_{\{N=0\}}=\sum_{h=0}^J\frac{(-1)^h}{h!}(N)_h$; termwise limits give $H(u)$, which satisfies $uH'(u)=-H(u-1)$ and $H|_{[0,1]}\equiv1$, so $H=\rho$.`},
    {t:196.4,end:202.0,zh:String.raw`于是 $D(t)=\rho(1/t)$（$0<t<1$）、$0$（$t\le0$）、$1$（$t\ge1$）是连续分布函数且无原子。固定阈值下，对 $0<c,d<1$，$\frac1X\#\{2\le n\le X:\ P^+(n)\le X^c,\ P^+(n+1)\le X^d\}\to\rho(1/c)\rho(1/d)$；包含–排除与两个边缘给上尾独立 $\to(1-D(c))(1-D(d))$，正是 Erdős–Pomerance 第 311 页的猜想。`,
     en:String.raw`Hence $D(t)=\rho(1/t)$ for $0<t<1$, $0$ for $t\le0$, $1$ for $t\ge1$, is a continuous distribution function with no atoms. At fixed thresholds, for $0<c,d<1$, $\frac1X\#\{2\le n\le X:\ P^+(n)\le X^c,\ P^+(n+1)\le X^d\}\to\rho(1/c)\rho(1/d)$; inclusion–exclusion with the two marginals gives upper-tail independence with limit $(1-D(c))(1-D(d))$, exactly the Erdős–Pomerance conjecture on page 311.`},
    {t:202.4,end:207.6,zh:String.raw`最后是排序：令 $U_n=\frac{\log P^+(n)}{\log n}$、$V_n=\frac{\log P^+(n+1)}{\log n}$，则 $U_n<V_n$ 恰是 $P^+(n)<P^+(n+1)$。连续分布函数的乘积测度给对角线零质量；独立极限对可交换，于是两种排序各占 $1/2$。这里用的是极限律的对称性，不假设有限相邻对对称；把 $V_n$ 截断到 1 也不影响极限。`,
     en:String.raw`Finally the ordering: let $U_n=\frac{\log P^+(n)}{\log n}$ and $V_n=\frac{\log P^+(n+1)}{\log n}$; then $U_n<V_n$ is exactly $P^+(n)<P^+(n+1)$. The product measure of a continuous distribution function gives the diagonal zero mass, and the independent limit pair is exchangeable, so both orderings get density $1/2$. This uses symmetry of the limiting law, not of the finite pairs; clamping $V_n$ at $1$ does not change the limit.`},

    {t:211.8,end:218.0,zh:String.raw`把结果放在一起：定理 1.1 给出 $\log P^+(n)/\log n$ 与 $\log P^+(n+1)/\log n$ 在普通自然密度下的渐近独立，边缘为 Dickman 律；推论 1.2 给出两种排序各 $1/2$。证明先把最大素因子换成分箱字符，用两个独立相位向量把联合律化为混合去相关，再用轮廓、放大器、独立位点核、公平分裂特征和短平均推出矛盾。`,
     en:String.raw`Putting it together: Theorem 1.1 gives asymptotic independence of $\log P^+(n)/\log n$ and $\log P^+(n+1)/\log n$ in ordinary natural density with Dickman marginals, and Corollary 1.2 gives density $1/2$ for each ordering. The proof replaces the largest prime factor by bin characters, uses two independent phase vectors to reduce the joint law to mixed decorrelation, then derives a contradiction through the profile, the amplifier, independent-site kernels, fair-split features, and short averages.`},
    {t:218.4,end:224.0,zh:String.raw`边界也要说清：定理对固定 $a,b$ 成立，不声称增长参数的一致性或定量误差项；它没有给出新的边缘分布，也不是对数平均的独立性陈述。与 Tao–Teräväinen 的定量结果相比，本文的区别是每个充分大尺度上的无条件普通极限；所有光滑性参数在原始尺度 $x\to\infty$ 时固定。`,
     en:String.raw`Limits of the claim: the theorem is for fixed $a,b$ and asserts no uniformity for growing parameters or quantitative error term; it gives no new marginal distribution and is not a logarithmically averaged independence statement. Compared with the quantitative Tao–Teräväinen results, the distinction is the unconditional ordinary limit at every sufficiently large scale, with all smoothness parameters fixed as $x\to\infty$.`},
    {t:224.4,end:229.4,zh:String.raw`这个结果家族已被 Lean 形式化收录：lean/docs/012.md 说明联合 Dickman 律与两种排序密度 $1/2$ 均已形式化，比较器为 JointDickman.lean。照例提醒：手稿是原始研究数据，未经同行评议；本片只做内容梳理，不构成数学正确性背书。`,
     en:String.raw`This result family is covered by Lean: lean/docs/012.md states that the joint Dickman law and the equal ordering densities $1/2$ are formalized, with comparator JointDickman.lean. As always, the manuscripts are raw research data, not peer-reviewed; this film only organizes the content and endorses no correctness claim.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 190px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('ρ(1/a)ρ(1/b)',960,560);ctx.restore();
      txt('论文讲解 · 012',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('相邻整数的联合 Dickman 律',960,452,74,lt,.15,{ls:.04});
      txt2('THE JOINT DICKMAN LAW FOR CONSECUTIVE INTEGERS',960,524,{size:20,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(540,572,840,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('012 · 解析数论 / 相邻整数 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('P⁺(n) 与 P⁺(n+1) 渐近独立，各服从 Dickman 边缘分布',960,714,{size:27,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE JOINT DICKMAN LAW · THEOREM 1.1',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\lim_{X\to\infty}\frac1X\#\{2\le n\le X:\ P^+(n)\le n^a,\ P^+(n+1)\le n^b\}=\rho(1/a)\rho(1/b)\qquad(0<a,b<1)`,192,252,{size:22,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{普通等权计数};\quad X\to\infty\ \text{取遍实数};\quad \rho|_{[0,1]}\equiv1,\quad u\rho'(u)=-\rho(u-1)\ (u>1)`,192,292,{size:17,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：边缘
      cardFrame(160,334,780,220,cl,1.0,{label:'CLASSICAL MARGINAL · DICKMAN–DE BRUIJN'});
      mtex(String.raw`\frac1X\#\{1\le n\le X:\ P^+(n)\le X^c\}\ \longrightarrow\ \rho(1/c)`,190,410,{size:21,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\text{Dickman (1930) · Ramaswami (1949) · de Bruijn (1951)}`,190,450,{size:17,color:C.soft,alpha:fadeIn(cl,1.25,.5)});
      mtex(String.raw`\text{已知：单个整数的边缘；未知：相邻整数的联合分布}`,190,490,{size:18,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('最大素因子只是第一坐标；全部 bin 计数都要独立',190,530,{size:17,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：推论 1.2
      cardFrame(970,334,780,220,cl,1.9,{accent:true,label:'COROLLARY 1.2 · ORDERING DENSITY'});
      mtex(String.raw`\lim_{X\to\infty}\frac1X\#\{2\le n\le X:\ P^+(n)<P^+(n+1)\}=\frac12`,1000,408,{size:22,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\text{极限边缘连续}\ \Rightarrow\ \text{乘积测度在对角线上为 }0`,1000,452,{size:18,color:C.soft,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`\text{极限对独立且可交换}\ \Rightarrow\ \text{两种排序各占 }1/2`,1000,488,{size:18,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('不需要任何定量分离估计',1000,530,{size:17,color:C.accent,weight:700,alpha:fadeIn(cl,2.45,.5)});
      // 底：历史
      rect(160,572,1590,182,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('LOWER NATURAL DENSITY OF AN ORDERING · THE ROAD TO 0.280',192,606,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`0.0099\ (\text{Erdős–Pomerance 1978})\ \to\ 0.05544\ \to\ 0.05866\ \to\ 0.1063,\ 0.1356\ \to\ 0.2017\ \to\ 0.280\ (\text{Yang 2026})`,192,646,{size:17,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{以上都只是下密度界；对数密度下 Teräväinen (2018) 已得乘积律；Tao–Teräväinen 在例外尺度外得普通平均}`,192,684,{size:17,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      mtex(String.raw`\text{本文：固定 }a,b\text{，普通等权、无例外尺度、每个充分大实数 }X\text{ 的无条件极限}`,192,722,{size:19,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第二幕 · 从计数到字符 */
    {t0:40,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：分箱与相位
      rect(160,168,1590,170,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,170,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('BIN CHARACTERS · TWO INDEPENDENT PHASE VECTORS',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`B_{k,x}=(x^{k/J},x^{(k+1)/J}],\quad f_x(n)=\prod_{k=1}^{J-1}\zeta_k^{\Omega_{B_{k,x}}(n)},\quad g_x(n)=\prod_{k=1}^{J-1}\xi_k^{\Omega_{B_{k,x}}(n)}`,192,250,{size:20,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`J\ge2\ \text{固定};\quad |\zeta_k|=|\xi_k|=1;\quad F_x=f_x-\mu,\ \mu=\text{极限均值};\quad x\ \text{取整数尺度}`,192,292,{size:17,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：Fourier 反演
      cardFrame(160,352,780,196,cl,1.0,{label:'FINITE FOURIER INVERSION'});
      mtex(String.raw`\frac1x\sum_{1\le n<x}g_x(n)F_x(n+1)\ \longrightarrow\ 0\qquad\forall\,(\zeta_k),(\xi_k)`,190,418,{size:19,color:C.accent,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\text{两组相位独立选取}\ \Rightarrow\ \text{两侧 bin 计数向量独立}`,190,458,{size:18,alpha:fadeIn(cl,1.25,.5)});
      mtex(String.raw`F_x\ \text{不再乘性——非乘性中心化函数是全部难点}`,190,494,{size:18,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      // 右：公平分裂权
      cardFrame(970,352,780,196,cl,1.9,{accent:true,label:'FAIR-SPLIT WEIGHTS · SHORT AVERAGES'});
      mtex(String.raw`G_{B,v}(n)=\prod_{\substack{p\in P_B\\ p\mid n}}\Bigl(\frac12+\frac{p^{-v/B}}2\Bigr)=\mathbb E_{\mathrm{split}}\exp\Bigl(-\frac{v\log b}{B}\Bigr)`,1000,414,{size:17,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\text{固定乘子不变性：}F_x(un)=F_x(n),\ g_x(un)=g_x(n)\quad(u\ \text{固定})`,1000,458,{size:17,color:C.soft,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`\text{尺度顺序：先 }x\to\infty\text{，再 }B\to\infty;\ \min P_B\to\infty`,1000,494,{size:17,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      // 底：矛盾架构
      rect(160,566,1590,186,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.7,.5)});
      txt2('CONTRADICTION ARCHITECTURE · SUPPOSE MIXED CORRELATION STAYS NONZERO',192,600,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\text{紧致性给轮廓 }W(t,w),\ \int\phi W>0\ \Rightarrow\ \text{放大器 }D_B\ \Rightarrow\ \text{Cauchy–Schwarz 能量}\ \ge c_5BT`,192,638,{size:18,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\text{精确代换 }n'=bl_a,\ n'+j=al_b\ \Rightarrow\ \text{移位图}\ \Rightarrow\ \text{独立位点核 }L_{ik}`,192,674,{size:18,alpha:fadeIn(cl,3.05,.5)});
      mtex(String.raw`\text{粗特征 }V_l\ \Rightarrow\ G_{B,v}\ \Rightarrow\ \text{短平均}=0\ \Rightarrow\ \text{矛盾}`,192,710,{size:18,color:C.accent,alpha:fadeIn(cl,3.2,.5)});
    }},
    /* 第三幕 · 短平均输入 */
    {t0:68,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：引理 2.3
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 2.3 · WEIGHTED SHORT AVERAGES IN MEAN SQUARE',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\lim_{B\to\infty}\limsup_{x\to\infty}\frac1{Tx}\sum_{s_0Tx\le n\le s_1Tx}\Bigl|\frac1{L_B}\sum_{\substack{i\in I_B\\ i\equiv r\,(\mathrm{mod}\,D)}}F_x(n+i)G_{B,v}(n+i)\Bigr|^2=0`,192,250,{size:17,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`T=T(B)\to\infty,\ L_B\to\infty\ \text{整数};\quad 0<s_0<s_1,\ D\ge1,\ r\bmod D,\ v\ge0\ \text{固定};\quad P_B\ \text{有限素数集},\ \min P_B\to\infty`,192,294,{size:15.5,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：定理 2.4
      cardFrame(160,338,780,222,cl,1.0,{label:'THEOREM 2.4 · REAL SHORT-INTERVAL COMPARISON'});
      mtex(String.raw`A_Hg(z)=\frac1H\sum_{z<n\le z+H}g(n),\qquad L_Xg=\frac1X\sum_{X<n\le2X}g(n)`,190,406,{size:17,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\frac1X\int_X^{2X}|A_Hg(z)-L_Xg|^2dz\ \le\ r(H)\ \to\ 0`,190,452,{size:20,color:C.accent,alpha:fadeIn(cl,1.25,.5)});
      txt2('g 实乘性，取值 [−1,1]；2 ≤ H ≤ X',190,492,{size:16,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('Matomäki–Radziwiłł (2016)：主特征项归约到它',190,526,{size:16,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：定理 2.5
      cardFrame(970,338,780,222,cl,1.9,{accent:true,label:'THEOREM 2.5 · COMPLEX SHORT AVERAGES'});
      mtex(String.raw`\frac1X\int_X^{2X}|A_Hg(z)|^2dz\ll(1+M)e^{-M}+\Bigl(\frac{\log\log H}{\log H}\Bigr)^2+(\log X)^{-1/50}`,1000,402,{size:15,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`M=M(g;X)=\inf_{|t|\le X}D(g,n^{it};X)^2,\qquad D^2=\sum_{p\le X}\frac{1-\operatorname{Re}(g(p)p^{-it})}{p}`,1000,446,{size:15,color:C.soft,alpha:fadeIn(cl,2.15,.5)});
      txt2('|g| ≤ 1 乘性；X ≥ H ≥ 10；仅需 M → ∞',1000,490,{size:16,color:C.accent,weight:700,alpha:fadeIn(cl,2.3,.5)});
      txt2('Matomäki–Radziwiłł–Tao 附录 A.1（修正版）',1000,526,{size:16,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：证明
      rect(160,574,1590,176,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\text{固定 }B\text{ 后，}n=O_B(x)\text{ 上的 bin 计数只取有限多个值}\ \Rightarrow\ F_x\ \text{由固定有限个实非负乘性函数线性表出}`,192,612,{size:17,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\text{Dirichlet 特征解掉 }i\equiv r\,(D)\text{：主特征用定理 2.4；非主特征用引理 2.6：}`,192,648,{size:17,alpha:fadeIn(cl,3.05,.5)});
      mtex(String.raw`h_x(p)=\chi(p)\ (p\le x^{1/J},\ p\notin E)\ \Rightarrow\ \inf_{|t|\le CX}D(h_x,n^{it};X)^2\to\infty\ \Rightarrow\ \text{定理 2.5 压住}`,192,684,{size:16,color:C.accent,alpha:fadeIn(cl,3.2,.5)});
      txt2('两部分均方都趋于零，引理 2.3 得证；对任意序列 x → ∞ 的结论相同',192,720,{size:16,color:C.soft,alpha:fadeIn(cl,3.35,.5)});
    }},
    /* 第四幕 · 放大器与算术图 */
    {t0:98,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：放大器
      rect(160,168,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('DIVISOR AMPLIFIER · §4',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`n=am,\qquad n+1=cl_a,\qquad e^B<c<e^{2B},\qquad Tc<a<2Tc`,192,246,{size:21,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`D_B(n)\ge0\ \text{为这些分解的加权计数；固定 }B\text{ 时系数表有限，只依赖截断以上素数处的剩余类}`,192,286,{size:17,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\|D_B\|_{L^2(\hat{\mathbb Z})}\ll1,\qquad \int_{\hat{\mathbb Z}}D_B(w)\,dw\ge d_0>0\qquad(\text{引理 4.1})`,192,316,{size:18,color:C.accent,alpha:fadeIn(cl,.95,.5)});
      // 左：能量
      cardFrame(160,350,780,236,cl,1.2,{label:'CAUCHY–SCHWARZ ENERGY · PROP 4.5'});
      mtex(String.raw`\mathcal S_c(m)=\sum_{a\ge1:\ c\mid am+1}A(a)K(l_a)\psi\Bigl(\frac{a}{Tc}\Bigr)\phi\Bigl(\frac{am}{x}\Bigr)F_x(am+1)`,190,410,{size:14.5,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`I_{2,x}=\frac1x\sum_{c\ge1}\rho_0\Bigl(\frac{\log c}{B}\Bigr)A(c)\sum_{m\ge1}K(m)\,\bigl|\mathcal S_c(m)\bigr|^2`,190,452,{size:15,alpha:fadeIn(cl,1.45,.5)});
      mtex(String.raw`\liminf_{B\to\infty}\liminf_{x\to\infty}\frac{I_{2,x}}{BT}\ge c_5>0,\qquad \lim_{B\to\infty}\limsup_{x\to\infty}\frac{I_{2,x}^{\mathrm{diag}}}{BT}=0`,190,498,{size:15,color:C.accent,alpha:fadeIn(cl,1.6,.5)});
      txt2('|g_x(m)| = 1 在平方外；对角线（a = b）贡献可忽略',190,540,{size:16,color:C.soft,alpha:fadeIn(cl,1.75,.5)});
      // 右：精确代换
      cardFrame(970,350,780,236,cl,2.1,{accent:true,label:'EXACT SUBSTITUTION · OFF-DIAGONAL'});
      mtex(String.raw`a\ne b:\quad c\mid am+1,\ c\mid bm+1\ \Rightarrow\ a-b=jc,\quad 0<|j|<T`,1000,408,{size:16.5,alpha:fadeIn(cl,2.2,.5)});
      mtex(String.raw`l_a=\frac{am+1}{c},\quad l_b=\frac{bm+1}{c};\qquad n'=bl_a,\qquad n'+j=al_b`,1000,450,{size:17,alpha:fadeIn(cl,2.35,.5)});
      mtex(String.raw`F_x(n')F_x(n'+j)\qquad(\text{固定乘子 }a,b,c\text{ 的不变性})`,1000,494,{size:17.5,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('非对角能量 = 加法移位的加权图；边权依赖端点素数集与剩余数据',1000,536,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.65,.5)});
      // 底：分块与位点
      rect(160,604,1590,148,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`M=\lceil C_6T\rceil,\quad s=\frac{N}{Tx};\qquad S_i=\{p\in P:p\mid u+i\}\ \text{与独立 }1/p\text{ 位点集对比}`,192,642,{size:17,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\mathbb E_u K_{k-i}(u+i,s)\ \approx\ \mathbb E^{\mathrm{ind}}L_{ik}(S_i,S_k;s)\quad(\text{期望切范数，Prop 5.3})`,192,678,{size:17,alpha:fadeIn(cl,3.15,.5)});
      mtex(String.raw`\text{平均边质量（引理 5.1）：}\mathbb E_u K_j(u,s)\ll\frac{\Sigma(j)}{T},\quad \Sigma(j)=\prod_{p\mid j}\Bigl(1+\frac{C_2}{p}\Bigr),\quad \frac1T\sum_{|j|\le T}\Sigma(j)\ll1`,192,716,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第五幕 · 端点核与通道 */
    {t0:128,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：独立根
      rect(160,168,1590,134,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,134,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('INDEPENDENT-ROOT COMPARISON · EQ (5.11)',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`m=\frac{c(u+i)-b}{ab}=\frac{c}{ab}(u-r),\qquad r=\frac bc-i=\frac ac-k\qquad(\gcd(b,c)=1)`,192,246,{size:19,alpha:fadeIn(cl,.6,.5)});
      txt2('同一 r 强迫同一 c 与同一对位置；命中第三位点概率 ≤ 1/(Tc)，候选界与 c ≥ e^B 使误差可忽略',192,284,{size:16,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：行矩
      cardFrame(160,320,780,226,cl,1.0,{label:'INTEGRATED ROW MOMENTS · PROP 6.1'});
      mtex(String.raw`\sum_{k\ne i}\mathbb E\,L_{ik}^2\ll B^{-0.21}\qquad(1\le i\le M)`,190,388,{size:20,color:C.accent,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\mathbb E\Bigl(\frac1M\sum_{i,k}L_{ik}\Bigr)^2\ll1;\qquad \text{任意 }I\subseteq\{1,\dots,M\}\text{ 同样成立}`,190,428,{size:16.5,alpha:fadeIn(cl,1.25,.5)});
      mtex(String.raw`h_0=\frac{1-\log2}{2}=0.153426\ldots,\qquad \kappa_1=1-5h_0=0.232867951\ldots`,190,468,{size:16.5,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      mtex(String.raw`\text{表示重数（引理 6.2）：}\mathbb E_{\mathrm{tilt}}[\cdots]\ll B^{0.009}\quad(\text{网格与容差先固定})`,190,506,{size:16,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：公平分裂
      cardFrame(970,320,780,226,cl,1.9,{accent:true,label:'FAIR SPLIT & COARSE FEATURES · COR 7.4'});
      mtex(String.raw`b=\prod_{p\in S}\xi_p,\quad \xi_p\ \text{iid Bernoulli}(1/2);\qquad x_b=\frac{\log b}{B}`,1000,386,{size:17,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`V_l(S)=\frac1{|I_l|}\,\mathbb P_{\mathrm{split}}\bigl(x_b\in I_l\mid S\bigr),\qquad 0\le V_l\le |I_l|^{-1}`,1000,428,{size:18,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`I_l\ \text{为对数区间的固定粗分划（先于 }B\to\infty\text{ 选定）}`,1000,470,{size:16,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`\text{公平分裂压制剩余类依赖；特征只有固定多个，取值与系数可随 }B\text{ 变}`,1000,504,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：通道
      rect(160,570,1590,180,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('UNIFORM CHANNEL BOUNDS · PROPOSITION 7.1',192,604,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\|U_d\|\ll1,\qquad \|(1-P_{\mathrm{av}})U_d\|\ll B^{-c_7},\qquad c_7=\frac1{200}\qquad(1\le d\le B)`,192,642,{size:18,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\limsup_{B\to\infty}\sup_{\|g\|_2\le1}\|u_g-P_{m_1}u_g\|_2\le\epsilon_1\qquad(\text{固定 }m_1=m_1(\epsilon_1))`,192,678,{size:17,alpha:fadeIn(cl,3.15,.5)});
      mtex(String.raw`P_{m_1}u_g\ \text{在}\ I_l\ \text{上恰为}\ \mathbb E[g(S)V_l(S)]\ \Rightarrow\ \text{端点核换成双线性特征组合，对逐点测试一致}`,192,714,{size:17,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第六幕 · 能量消失 */
    {t0:158,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：积分比较
      rect(160,164,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,164,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('INTEGRAL COMPARISON · PROPOSITION 8.2',192,197,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`E_{ik}=L_{ik}-M_{ik},\qquad M_{ik}=\sum_l c_{l,B}(j,s)\,V_l(S_i)V_l(S_k),\qquad j=k-i`,192,237,{size:17,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\sup_{g_i,h_k}\ \frac1M\sum_{i,k}\mathbb E_{S_i,S_k}\Bigl[E_{ik}(S_i,S_k;s)\,g_i(S_i)h_k(S_k)\Bigr]\ \le\ Ce^{-c_3C^*}+C_\eta\epsilon_1+o(1)`,192,277,{size:16.5,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      txt2('系数分离 |j| 的算术因子与 |j|/T、s 的光滑因子；Fourier 探测 a − b = jc，minor arcs 用 Montgomery–Vaughan',192,313,{size:15.5,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      // 左：抽样
      cardFrame(160,340,780,206,cl,1.2,{label:'SAMPLING THE CUT NORM · PROP 9.1'});
      mtex(String.raw`\mathbb E\bigl[E_{ik}[\square]\bigr]\ \le\ E_0+\epsilon_2+o(1)\qquad(\epsilon_2>0\ \text{固定})`,190,402,{size:18,color:C.accent,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`m_2=\lfloor MB^{-0.18}\rfloor\ \text{列的样本逼近最优割；McDiarmid 有界差分集中}`,190,442,{size:16,color:C.soft,alpha:fadeIn(cl,1.45,.5)});
      mtex(String.raw`\sum_k\mathbb E H_{ik}^2\le q_B,\quad \sum_k\mathbb E E_{ik}^2\le q_B,\quad q_B=C_1B^{-0.21}`,190,480,{size:16,alpha:fadeIn(cl,1.6,.5)});
      txt2('H = L + |M|；度事件 G_B 概率 1 − O(B^(−0.01)) − O(B^(−0.03))',190,518,{size:15.5,color:C.soft,alpha:fadeIn(cl,1.75,.5)});
      // 右：特征到短平均
      cardFrame(970,340,780,206,cl,1.9,{accent:true,label:'FEATURES → SHORT AVERAGES · §10'});
      mtex(String.raw`\widetilde V_{l,B}(S)=\sum_{v=0}^{d_l}\alpha_{l,v}\prod_{p\in S}\frac{1+p^{-v/B}}{2}\quad(\text{整数端点上恰为 }G_{B,v})`,1000,398,{size:15,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\|V_l-\widetilde V_{l,B}\|_{L^2}\le\zeta;\qquad p_l(t)=\sum_v\alpha_{l,v}t^v\ \text{固定，不依赖 }B`,1000,440,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`S_{P_1}(j)=\prod_{p\le P_1}\Bigl(1-\frac1p\Bigr)^{-1}\prod_{\substack{p\le P_1\\ p\nmid j}}\Bigl(1-\frac1{(p-1)^2}\Bigr)`,1000,480,{size:16,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`\text{周期 }D=\prod_{p\le P_1}p;\qquad \limsup_{P_1\to\infty}\frac1T\sum_{j\le T}|S(j)-S_{P_1}(j)|=0`,1000,518,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：主能量消失
      rect(160,560,1590,190,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('VANISHING OF THE MAIN ENERGY · PROPOSITION 10.3',192,594,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\lim_{B\to\infty}\limsup_{x\to\infty}\bigl|Q^{\mathrm{main}}_{B,x}\bigr|=0`,192,636,{size:21,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\text{分块 }I_l\text{ 内归一化滞后变化}\le2\delta;\ \text{光滑因子逐块常数化；周期因子按剩余类分解}`,192,674,{size:16.5,alpha:fadeIn(cl,3.15,.5)});
      mtex(String.raw`\Rightarrow\ \text{特征能量化为引理 2.3 型加权短平均的乘积}\ \Rightarrow\ \text{趋于零，与 }I_{2,x}\ge c_5BT\ \text{矛盾}`,192,710,{size:16.5,alpha:fadeIn(cl,3.3,.5)});
      mtex(String.raw`\text{故 (2.10) 对每对相位向量成立}\ \Rightarrow\ \text{有限 Fourier 反演给出全部固定阈值联合分布}`,192,740,{size:16.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 从分箱到联合律 */
    {t0:186,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：边缘
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('DICKMAN MARGINAL FROM INCLUSION–EXCLUSION · LEMMA 11.1',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\lim_{x\to\infty}\frac1x\#\{1\le m\le x:\ P^+(m)\le x^c\}=\rho(1/c)\qquad(0<c<1\ \text{固定})`,192,246,{size:19,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`c=\frac{k_0}{J}:\quad N_{c,x}(m)=\sum_{k\ge k_0}\Omega_{B_{k,x}}(m),\qquad \mathbf 1_{\{N=0\}}=\sum_{h=0}^{J}\frac{(-1)^h}{h!}(N)_h`,192,286,{size:16.5,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`\text{单项式积分合并 bin}\ \Rightarrow\ H(u)=1+\sum_{h\ge1}\frac{(-1)^h}{h!}I_h(u),\quad uH'(u)=-H(u-1),\ H|_{[0,1]}\equiv1\ \Rightarrow\ H=\rho`,192,316,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：固定阈值
      cardFrame(160,342,780,222,cl,1.2,{label:'FIXED THRESHOLDS & UPPER TAIL · §11.3'});
      mtex(String.raw`\frac1X\#\{2\le n\le X:\ P^+(n)\le X^c,\ P^+(n+1)\le X^d\}\ \to\ \rho(1/c)\rho(1/d)`,190,408,{size:16,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`D(t)=\rho(1/t)\ (0<t<1),\quad D(t)=0\ (t\le0),\quad D(t)=1\ (t\ge1)`,190,448,{size:16,color:C.soft,alpha:fadeIn(cl,1.45,.5)});
      mtex(String.raw`\frac1X\#\{P^+(n)>X^c,\ P^+(n+1)>X^d\}\ \to\ (1-D(c))(1-D(d))`,190,490,{size:17.5,color:C.accent,alpha:fadeIn(cl,1.6,.5)});
      txt2('包含–排除 + 两个边缘：Erdős–Pomerance (1978, p.311) 上尾独立猜想',190,530,{size:15.5,color:C.soft,alpha:fadeIn(cl,1.75,.5)});
      // 右：排序
      cardFrame(970,342,780,222,cl,1.9,{accent:true,label:'ORDERING DENSITY 1/2 · COROLLARY 1.2'});
      mtex(String.raw`\frac1X\#\{2\le n\le X:\ P^+(n)<P^+(n+1)\}\ \longrightarrow\ \frac12`,1000,408,{size:22,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`U_n=\frac{\log P^+(n)}{\log n},\quad V_n=\frac{\log P^+(n+1)}{\log n};\quad U_n<V_n\iff P^+(n)<P^+(n+1)`,1000,450,{size:15,alpha:fadeIn(cl,2.15,.5)});
      mtex(String.raw`\text{极限边缘连续}\ \Rightarrow\ \mathbb P(U=V)=0;\quad \text{独立极限对可交换}\ \Rightarrow\ \mathbb P(U<V)=\frac12`,1000,492,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      txt2('不假设有限相邻对对称；连续性集论证直接给弱收敛',1000,530,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：从固定到移动阈值
      rect(160,584,1590,150,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      mtex(String.raw`\text{有理 }c,d\ \to\ \text{实指数与实 }X\text{（有理夹逼）}\ \to\ \text{移动阈值：在 }\epsilon X\le n\le X\text{ 上夹住 }n^a,n^b`,192,622,{size:16.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`X^{c_-}\le n^a\le X^{c_+},\quad X^{d_-}\le n^b\le X^{d_+};\qquad \text{丢弃 }n<\epsilon X\text{ 至多损失 }\epsilon;\quad \epsilon\downarrow0,\ c_\pm\to a,\ d_\pm\to b`,192,660,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.05,.5)});
      mtex(String.raw`\rho\text{ 连续}\ \Rightarrow\ \frac1X\#\{2\le n\le X:P^+(n)\le n^a,\ P^+(n+1)\le n^b\}\to\rho(1/a)\rho(1/b)\quad(\text{定理 1.1})`,192,700,{size:17,color:C.accent,alpha:fadeIn(cl,3.2,.5)});
    }},
    /* 尾声 */
    {t0:208,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      cardFrame(160,168,780,246,cl,.3,{label:'WHAT IS NOW PROVED'});
      mtex(String.raw`\frac1X\#\{2\le n\le X:\ P^+(n)\le n^a,\ P^+(n+1)\le n^b\}\to\rho(1/a)\rho(1/b)`,190,238,{size:16.5,color:C.accent,alpha:fadeIn(cl,.5,.5)});
      txt2('普通自然密度、无例外尺度、X 取遍实数；固定 a, b ∈ (0, 1)',190,276,{size:16,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      mtex(String.raw`\frac1X\#\{P^+(n)<P^+(n+1)\}\to\frac12,\qquad \text{反向同密度}`,190,316,{size:18,alpha:fadeIn(cl,.85,.5)});
      txt2('解决 Erdős–Pomerance 联合 Dickman 猜想；上尾独立同样成立',190,354,{size:16,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      cardFrame(970,168,780,246,cl,1.3,{accent:true,label:'HOW THE PROOF RUNS'});
      txt2('① bin 字符 + 两个独立相位 → 混合去相关（Prop 2.2）',1000,236,{size:16.5,weight:700,alpha:fadeIn(cl,1.4,.5)});
      txt2('② 引理 2.3：加权短平均均方为零（定理 2.4 + 2.5）',1000,272,{size:16.5,weight:700,alpha:fadeIn(cl,1.55,.5)});
      txt2('③ 轮廓 W + 放大器 + Cauchy–Schwarz 得正二次能量',1000,308,{size:16.5,weight:700,alpha:fadeIn(cl,1.7,.5)});
      txt2('④ 精确代换 → 位点核 → 公平分裂特征 → 主能量消失',1000,344,{size:16.5,weight:700,alpha:fadeIn(cl,1.85,.5)});
      txt2('尺度：原始 x → ∞ 先于辅助 B → ∞；参数先固定再取极限',1000,378,{size:15,color:C.soft,alpha:fadeIn(cl,2.0,.5)});
      // 三卡
      cardFrame(160,442,510,176,cl,2.3,{label:'OUTCOME'});
      txt2('联合 Dickman 律成立',190,516,{size:18,weight:700,alpha:fadeIn(cl,2.4,.5)});
      txt2('两种排序密度各 1/2',190,550,{size:16,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      txt2('上尾独立 · 无例外尺度',190,582,{size:16,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      cardFrame(700,442,510,176,cl,2.6,{label:'SCOPE'});
      txt2('固定 a, b；普通等权计数',730,516,{size:17,weight:700,alpha:fadeIn(cl,2.7,.5)});
      txt2('无定量误差项与增长参数一致性',730,550,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
      txt2('此前：下密度 0.280、对数密度',730,582,{size:15.5,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      cardFrame(1240,442,510,176,cl,2.9,{label:'FORMALIZATION'});
      txt2('Lean 已收录 012',1270,516,{size:18,weight:700,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('lean/docs/012.md',1270,550,{size:15.5,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.1,.5)});
      txt2('Comparator: JointDickman.lean',1270,582,{size:15.5,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('openai/math · 012 · Independent largest prime factors of consecutive integers · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
