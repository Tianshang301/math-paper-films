/* ============================================================
   第 015 期 · 环面束等分布：素数次、四次、六次
   依据：
     preprints/Equidistribution-of-Prime-Degree-Torus-Packets-with-Arbitrary-Local-Type-September-24-2026/paper.pdf
     preprints/Equidistribution-of-Primitive-Quartic-Torus-Packets-for-Arbitrary-Orders-October-5-2026/quartic-torus-packets.pdf
     preprints/Equidistribution-of-Primitive-Sextic-Torus-Packets-October-5-2026/primitive-sextic-torus-packets.pdf
     lean/docs/015.md · ComparatorChallenges/DukePrimeDegree.lean
   ============================================================ */
window.STORY = {
  id:'015',
  duration:252,
  hudTitle:'论文讲解 · 015',
  hudEn:'PAPER EXPLAINER · HOMOGENEOUS DYNAMICS',
  hudMarks:[[0,'μ → mₙ'],[12,'Theorem 1.1'],[42,'local homothety'],[72,'weighted ideal sum'],[102,'residue κ_K'],[132,'ball bound rⁿ'],[162,'positive entropy'],[192,'Haar limit'],[224,'Lean 已收录']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',                   en:'',                        meta:'',                                     line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',              en:'THE PACKET THEOREM IN PRIME DEGREE', meta:'μ_{K,M,σ} → mₙ · 无质量逃逸', line1:'任意局部同伦型的体积加权环面束等分布于 Haar'},
    {t:42,  tag:'第二幕', roman:'II',  title:'束与局部同伦型',      en:'PACKETS, LOCAL HOMOTHETY, SIGN TRANSLATES', meta:'局部型 · 符号平移 · 轨道体积', line1:'按局部同伦型分组，而不是按乘子序分组'},
    {t:72,  tag:'第三幕', roman:'III', title:'展开为加权理想和',    en:'UNFOLDING INTO A WEIGHTED IDEAL SUM', meta:'q = [RM : M] · Q = q√D · P(a)', line1:'把格计数写进极大序理想的和，并保留局部权'},
    {t:102, tag:'第四幕', roman:'IV',  title:'留数相对的解析输入',  en:'RESIDUE-RELATIVE ANALYTIC INPUTS', meta:'Stark 例外零 · 一致 Shiu · Prop 4.2', line1:'不需要 subconvexity：保留 ζ_K 的留数即可控制计数'},
    {t:132, tag:'第五幕', roman:'V',   title:'不出逃与普通球界',    en:'NONESCAPE AND ORDINARY BALL BOUNDS', meta:'尖点 O(θⁿ) · μ(xB(r)) ≤ C_Ω rⁿ', line1:'两个尺度：绕零的立方体与远离坐标超平面的盒子'},
    {t:162, tag:'第六幕', roman:'VI',  title:'从球界到正熵',        en:'FROM BALL BOUNDS TO POSITIVE ENTROPY', meta:'ELMV 管状判据 · Lemma 6.2', line1:'球界给管状估计，管状估计给正熵'},
    {t:192, tag:'第七幕', roman:'VII', title:'测度分类与主特例',    en:'MEASURE CLASSIFICATION AND SPECIALIZATIONS', meta:'EKL · 极大序 · 阿德尔形式', line1:'素数次分类迫使每个遍历分量为 Haar'},
    {t:224, tag:'尾声',   roman:'VIII',title:'家族与形式化',        en:'THE FAMILY AND ITS FORMALIZATION', meta:'四次 · 六次 · Lean 已收录', line1:'同一计数→刚性机制，三个次数，一份 Lean 比较器'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[42.3,960,540,48],[72.3,960,540,56],
         [102.3,960,540,48],[132.3,960,540,56],[162.3,960,540,48],[192.3,960,540,56],
         [224.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`双曲格空间 $X_n=\mathrm{SL}_n(\mathbb Z)\backslash\mathrm{SL}_n(\mathbb R)$ 上，全实 $n$ 次域的理想类编码为对角环面 $A_n$ 的紧轨道。Duke 型问题问：当判别式增长时，这些轨道的完备族是否等分布于 $X_n$ 的 Haar 概率 $m_n$？本期讲 015 家族：素数次 $n\ge5$（任意局部型）、四次（任意序）、六次（极大序）。`,
     en:String.raw`On the space of unimodular lattices $X_n=\mathrm{SL}_n(\mathbb Z)\backslash\mathrm{SL}_n(\mathbb R)$, ideal classes of totally real fields of degree $n$ are encoded as compact orbits of the diagonal torus $A_n$. The Duke-type question asks whether complete families of these orbits become equidistributed with respect to the Haar probability $m_n$ as discriminants grow. This episode covers the 015 family: prime degree $n\ge5$ (arbitrary local type), quartic degree (arbitrary orders), sextic degree (maximal orders).`},
    {t:6.0,end:11.6,zh:String.raw`定理 1.1：固定素数 $n\ge5$。对全实 $n$ 次域 $K$、满格 $M\subset K$ 与嵌入序 $\sigma$，令 $D(M)=|\mathrm{Disc}(K)|[\mathcal O_K:\mathcal O(M)]^2$。则对任何 $D(M_i)\to\infty$ 的序列，体积加权的束概率满足 $\mu_{K_i,M_i,\sigma_i}\to m_n$，弱收敛且无质量逃向尖点。`,
     en:String.raw`Theorem 1.1: fix a prime $n\ge5$. For a totally real field $K$ of degree $n$, a full lattice $M\subset K$ and an ordering $\sigma$ of the embeddings, let $D(M)=|\mathrm{Disc}(K)|[\mathcal O_K:\mathcal O(M)]^2$. Then for any sequence with $D(M_i)\to\infty$, the volume-weighted packet probabilities satisfy $\mu_{K_i,M_i,\sigma_i}\to m_n$, weakly and with no escape of mass into the cusp.`},
    {t:15.8,end:22.4,zh:String.raw`记号与对象。$A_n=\{\mathrm{diag}(e^{u_1},\dots,e^{u_n}):\sum_j u_j=0\}$，$m_n$ 为 $\mathrm{SL}_n(\mathbb R)$-不变概率，Haar 为 $du_1\cdots du_{n-1}$。$M$ 的乘子序是 $\mathcal O(M)=\{\alpha\in K:\alpha M\subset M\}$；满格 $M,M'$ 局部同伦，指对每个素数 $\ell$ 有 $M'_\ell=c_\ell M_\ell$。`,
     en:String.raw`Notation. $A_n=\{\mathrm{diag}(e^{u_1},\dots,e^{u_n}):\sum_j u_j=0\}$, $m_n$ is the $\mathrm{SL}_n(\mathbb R)$-invariant probability, and Haar measure is $du_1\cdots du_{n-1}$. The multiplier order of $M$ is $\mathcal O(M)=\{\alpha\in K:\alpha M\subset M\}$; full lattices $M,M'$ are locally homothetic if $M'_\ell=c_\ell M_\ell$ for every prime $\ell$.`},
    {t:23.0,end:30.4,zh:String.raw`$X_n$ 是协体积 1 的行格空间，$m_n$ 是它的 $\mathrm{SL}_n(\mathbb R)$-不变概率，$A_n$ 的维数为 $n-1$。$K$ 全实、$[K:\mathbb Q]=n$ 为素数且 $\ge5$，$M\subset K$ 是秩 $n$ 的满格；$\mathcal O(M)$ 是乘子序，$D(M)=|\mathrm{Disc}(K)|\,[\mathcal O_K:\mathcal O(M)]^2$。$M$ 可来自非极大序，指数无界；$D(M)$ 是定理中趋于无穷的量。`,
     en:String.raw`$X_n$ is the space of covolume-one row lattices, $m_n$ its $\mathrm{SL}_n(\mathbb R)$-invariant probability, and $A_n$ has dimension $n-1$. $K$ is totally real with $[K:\mathbb Q]=n$ prime and $\ge5$, and $M\subset K$ is a full lattice of rank $n$; $\mathcal O(M)$ is the multiplier order and $D(M)=|\mathrm{Disc}(K)|\,[\mathcal O_K:\mathcal O(M)]^2$. $M$ may come from a nonmaximal order of unbounded index, and $D(M)$ is the quantity that tends to infinity.`},
    {t:31.2,end:41.4,zh:String.raw`定理断言：对每个固定局部同伦型与每个序列 $(K_i,M_i,\sigma_i)$，只要 $D(M_i)\to\infty$ 就有 $\mu_{K_i,M_i,\sigma_i}\to m_n$，弱收敛、无质量逃逸，且紧性与全部子列同一极限成立。它不断言单个轨道等分布，不给收敛速率，不处理合数次；允许域判别式有界而指数增长，也允许域随序列变化。`,
     en:String.raw`What the theorem asserts: for each fixed local homothety type and each sequence $(K_i,M_i,\sigma_i)$, $D(M_i)\to\infty$ implies $\mu_{K_i,M_i,\sigma_i}\to m_n$ weakly, with no escape of mass, and with tightness and a unique subsequential limit. It does not assert equidistribution of an individual orbit, gives no convergence rate, and does not treat composite degrees; field discriminants may stay bounded while indices grow, and the fields may vary.`},
    {t:45.8,end:52.8,zh:String.raw`束的定义：在 $M$ 的局部同伦型内，每个 $K^\times$-同伦类取一个代表 $M'$，归一化 $\Lambda_{M',\sigma}=\mathrm{covol}(\sigma(M'))^{-1/n}\sigma(M')$，再取符号群 $W_n=\{(\epsilon_j):\epsilon_j=\pm1,\ \prod_j\epsilon_j=1\}$ 的平移。束 $\mathcal P_{K,M,\sigma}$ 由不同轨道 $\Lambda_{M',\sigma}wA_n$ 组成；轨道紧、个数有限，测度按轨道体积加权：$\mu_{K,M,\sigma}=\sum_O\mathrm{vol}(O)\nu_O/\sum_O\mathrm{vol}(O)$。`,
     en:String.raw`The packet: within the local homothety type of $M$, choose a representative $M'$ of each $K^\times$-homothety class, normalize $\Lambda_{M',\sigma}=\mathrm{covol}(\sigma(M'))^{-1/n}\sigma(M')$, and take translates by the sign group $W_n=\{(\epsilon_j):\epsilon_j=\pm1,\ \prod_j\epsilon_j=1\}$. The packet $\mathcal P_{K,M,\sigma}$ consists of the distinct orbits $\Lambda_{M',\sigma}wA_n$; they are compact and finite in number, and the measure is weighted by orbit volume: $\mu_{K,M,\sigma}=\sum_O\mathrm{vol}(O)\nu_O/\sum_O\mathrm{vol}(O)$.`},
    {t:53.2,end:60.4,zh:String.raw`为什么要按局部同伦型分组：一个局部同伦型确定一个完整束，而只给乘子序会把几个束混在一起；不同局部型可以有相同的乘子序。$q$、$Q$、$\mathcal O(M)$、$D(M)$ 在局部同伦下不变，结论对每个型逐一成立，不跨型平均，也不把局部模块选择当成随机数据。`,
     en:String.raw`Why group by local homothety type: one local homothety type specifies a complete packet, while a multiplier order alone can combine several packets; different local types may have the same multiplier order. $q$, $Q$, $\mathcal O(M)$ and $D(M)$ are invariant under local homothety, and the conclusion holds for each type separately, with no averaging across types and no treating local module choices as random data.`},
    {t:60.8,end:71.4,zh:String.raw`极大型特例 $M=\mathcal O_K$：局部型内的格恰是分数 $\mathcal O_K$-理想，其同伦类就是理想类；束由每个理想类一个代表、协体积归一化、再取正对角轨道的不同符号平移组成。于是对任何 $|\mathrm{Disc}(K)|\to\infty$ 的全实 $n$ 次域序列，这些束测度都趋于 $m_n$。被平均的对象是理想类束，而不是某个理想类。`,
     en:String.raw`Maximal-order case $M=\mathcal O_K$: lattices in the local type are exactly fractional $\mathcal O_K$-ideals, whose homothety classes are ordinary ideal classes; the packet embeds one representative per ideal class, normalizes its covolume, and takes the distinct sign translates of its positive diagonal orbit. Hence for any sequence of totally real degree-$n$ fields with $|\mathrm{Disc}(K)|\to\infty$, these packet measures converge to $m_n$. What is averaged is the ideal-class packet, not an individual ideal class.`},
    {t:75.8,end:82.8,zh:String.raw`证明从精确展开开始。命题 2.2：设 $R=\mathcal O_K$、$D=|\mathrm{Disc}(K)|$、$\kappa_K=\mathrm{Res}_{s=1}\zeta_K(s)$，则对非负可积 $f$，$\int_{X_n}f\,d\mu^*=\frac{1}{\sqrt D\,\kappa_K}\sum_{a\subset R,\ a\neq0}P(a)\,V_f(Na/Q)$，其中 $P(a)=\prod_\ell P_\ell(a_\ell)$ 是局部包含概率，$V_f(z)$ 是格计数核。$M=R$ 时 $q=1$、$P(a)=1$，回到极大型公式。`,
     en:String.raw`The proof begins with an exact unfolding. Proposition 2.2: with $R=\mathcal O_K$, $D=|\mathrm{Disc}(K)|$ and $\kappa_K=\mathrm{Res}_{s=1}\zeta_K(s)$, for nonnegative integrable $f$, $\int_{X_n}f\,d\mu^*=\frac{1}{\sqrt D\,\kappa_K}\sum_{a\subset R,\ a\neq0}P(a)\,V_f(Na/Q)$, where $P(a)=\prod_\ell P_\ell(a_\ell)$ is the local containment probability and $V_f(z)$ is the lattice-counting kernel. When $M=R$, $q=1$ and $P(a)=1$, recovering the maximal-order formula.`},
    {t:83.2,end:90.4,zh:String.raw`局部权来自哪里：令 $J_0=RM$、$q=[J_0:M]$、$Q=q\sqrt D$，并写 $(J_0)_\ell=j_\ell R_\ell$、$L_\ell=j_\ell^{-1}M_\ell$，则 $L_\ell\subset R_\ell$、$R_\ell L_\ell=R_\ell$、$[R_\ell:L_\ell]=q_\ell$、$q=\prod_\ell q_\ell$；且 $qR\subset\mathcal O(M)\subset R$，故 $D(M)\le Dq^{2n}\le Q^{2n}$。$P_\ell(k_\ell)$ 是壳层中落在 $L_\ell$ 的比例；对每个理想类，附着的格标签集 $N(I)$ 有限、$[I:N]=q$。`,
     en:String.raw`Where the local weights come from: set $J_0=RM$, $q=[J_0:M]$, $Q=q\sqrt D$, and write $(J_0)_\ell=j_\ell R_\ell$, $L_\ell=j_\ell^{-1}M_\ell$; then $L_\ell\subset R_\ell$, $R_\ell L_\ell=R_\ell$, $[R_\ell:L_\ell]=q_\ell$, $q=\prod_\ell q_\ell$; moreover $qR\subset\mathcal O(M)\subset R$, so $D(M)\le Dq^{2n}\le Q^{2n}$. $P_\ell(k_\ell)$ is the fraction of the shell lying in $L_\ell$; for each ideal class the attached label set $N(I)$ is finite with $[I:N]=q$.`},
    {t:91.2,end:101.4,zh:String.raw`引理 3.1：总质量恒等式 $\sum_k P(k)/d(k)=Z_S/q$，其中 $Z_S=\prod_{\ell\in S}\prod_{p\mid\ell}(1-\ell^{-f_p})^{-1}$；正矩界 $\sum_k P(k)d(k)^{s-1}\ll_{n,\varepsilon}q^\varepsilon/q$，$s=1/(2n)$。取 $\varepsilon=s/16$ 得尾部 $\sum_{d(k)>Q^{1/8}}P(k)/d(k)\ll_n Q^{-s/16}$；又 $D(M)\le Q^{2n}$，故 $D(M)\to\infty\Rightarrow Q\to\infty$。局部因子 $q$ 恰好抵消展开里的 Euler 因子与局部归一化。`,
     en:String.raw`Lemma 3.1: the total-mass identity $\sum_k P(k)/d(k)=Z_S/q$ with $Z_S=\prod_{\ell\in S}\prod_{p\mid\ell}(1-\ell^{-f_p})^{-1}$, and the positive moment bound $\sum_k P(k)d(k)^{s-1}\ll_{n,\varepsilon}q^\varepsilon/q$ for $s=1/(2n)$. Taking $\varepsilon=s/16$ gives the tail $\sum_{d(k)>Q^{1/8}}P(k)/d(k)\ll_n Q^{-s/16}$; since $D(M)\le Q^{2n}$, $D(M)\to\infty$ forces $Q\to\infty$. The local factor $q$ cancels exactly the Euler factors and local normalization in the unfolding.`},
    {t:105.8,end:112.8,zh:String.raw`解析输入的核心是保留 $\zeta_K$ 的留数。引理 4.1：$D$ 充分大时 $h\zeta_K(1+h)\asymp_n\kappa_K$，$0<h\le4/\log D$，且 $\kappa_K^{-1}\ll_n\log D$。机制：Stark 的例外零定理说，若存在偏离 1 的实零点，则 $K$ 有二次子域——$n$ 为奇素数，排除；于是所有非平凡零点满足 $|1-\rho|\ge c_n/L$，用 Hadamard 恒等式与 Euler 积即得。`,
     en:String.raw`The core of the analytic input is retaining the residue of $\zeta_K$. Lemma 4.1: for $D$ sufficiently large, $h\zeta_K(1+h)\asymp_n\kappa_K$ for $0<h\le4/\log D$, and $\kappa_K^{-1}\ll_n\log D$. Mechanism: Stark's exceptional-zero theorem says that a real zero away from $1$ forces a quadratic subfield of $K$ — excluded since $n$ is an odd prime; hence every nontrivial zero satisfies $|1-\rho|\ge c_n/L$, and the Hadamard identity with the Euler product gives the claim.`},
    {t:113.2,end:120.4,zh:String.raw`第二个输入是一致 Shiu 定理：对乘法非负、被 $d_n$ 界住的 $b$，$\sum_{u-v<m\le u}b(m)\ll_n\frac{v}{\log u}\exp\bigl(\sum_{\ell\le u}\frac{b(\ell)}{\ell}\bigr)$（$u^{1/2}\le v\le u$）。用它得命题 4.2：$\sum_{x-y<Na\le x}P(a)\ll_n\kappa_K y/q$，对 $Q^{3/4}\le x\le A_0Q$、$\eta x\le y\le x$ 一致。与 ELMV 三次情形的 subconvexity 不同，这里只做上界，奇数次数正好排除了 Stark 例外。`,
     en:String.raw`The second input is a uniform form of Shiu's theorem: for nonnegative multiplicative $b$ bounded by $d_n$, $\sum_{u-v<m\le u}b(m)\ll_n\frac{v}{\log u}\exp\bigl(\sum_{\ell\le u}\frac{b(\ell)}{\ell}\bigr)$ for $u^{1/2}\le v\le u$. It yields Proposition 4.2: $\sum_{x-y<Na\le x}P(a)\ll_n\kappa_K y/q$, uniformly for $Q^{3/4}\le x\le A_0Q$ and $\eta x\le y\le x$. Unlike the subconvexity used in the cubic case of ELMV, only an upper bound is needed here, and the odd degree rules out the Stark exception.`},
    {t:121.2,end:131.4,zh:String.raw`与 ELMV 三次情形使用 subconvexity 不同，这里只需上界：把 $\zeta_K$ 的留数保留在展开里，用 Stark 的例外零下降与一致 Shiu 上界代替。奇数次数排除 Stark 例外所对应的二次子域——这是“素数 $n$”的第一个用途；代价是没有渐近、没有速率，换来无条件与对每个域、每个局部型的统一。`,
     en:String.raw`Unlike the cubic case of ELMV, which uses subconvexity, only an upper bound is needed here: keep the residue of $\zeta_K$ in the unfolding and replace subconvexity by Stark's exceptional-zero descent and the uniform Shiu bound. Odd degree excludes the quadratic subfield produced by the Stark exception — the first use of "$n$ prime"; the price is no asymptotic and no rate, in exchange for an unconditional statement uniform in every field and every local type.`},
    {t:135.8,end:142.8,zh:String.raw`现在把加权计数用于两类测试函数。第一类：绕零的立方体 $f=1_{[-\theta,\theta]^n}$，控制尖点。命题 5.1 给出 $\limsup\mu^*\{\Lambda:\exists\,0\neq v\in\Lambda,\ \|v\|_\infty<\theta\}\le C_n\theta^n$；因此序列紧（Mahler 紧性），且每个弱极限子列 $A_n$-不变（极限是概率）。`,
     en:String.raw`Now apply the weighted count to two kinds of test functions. First: the cube around zero, $f=1_{[-\theta,\theta]^n}$, controlling the cusp. Proposition 5.1 gives $\limsup\mu^*\{\Lambda:\exists\,0\neq v\in\Lambda,\ \|v\|_\infty<\theta\}\le C_n\theta^n$; hence the sequence is tight (Mahler's compactness criterion) and every weak subsequential limit is $A_n$-invariant (the limits are probabilities).`},
    {t:143.2,end:150.4,zh:String.raw`第二类：远离坐标超平面的小盒子，控制普通球邻域。命题 5.2：对每个紧集 $\Omega\subset X_n$，存在 $C_\Omega,r_\Omega>0$ 使 $\mu(xB(r))\le C_\Omega r^n$（$x\in\Omega$、$0<r<r_\Omega$）。证明在每个 $x$ 附近选一个坐标全非零的格向量（基向量的 $(1,N,\dots,N^{n-1})$ 组合），用盒子 $1_{w+[-b_0r,b_0r]^n}$ 与命题 4.2（$x=(z_w+2Cr)Q$、$y=4CrQ$），得 $r^{n-1}\cdot r=r^n$。`,
     en:String.raw`Second: small boxes away from the coordinate hyperplanes, controlling ordinary balls. Proposition 5.2: for each compact $\Omega\subset X_n$ there are $C_\Omega,r_\Omega>0$ with $\mu(xB(r))\le C_\Omega r^n$ for $x\in\Omega$ and $0<r<r_\Omega$. The proof selects near each $x$ a lattice vector with no zero coordinate (a combination of basis vectors with coefficients $(1,N,\dots,N^{n-1})$), then uses the box $1_{w+[-b_0r,b_0r]^n}$ and Proposition 4.2 with $x=(z_w+2Cr)Q$, $y=4CrQ$, giving $r^{n-1}\cdot r=r^n$.`},
    {t:151.2,end:161.4,zh:String.raw`两个尺度：绕零的立方体控制尖点，给出紧性；远离坐标超平面的盒子控制普通邻域，给出球界 $\mu(xB(r))\le C_\Omega r^n$。指数是 $n=\dim A_n+1$，而不是 $n-1$：这个“多出的一维”在管状估计中变成指数衰减 $e^{-\lambda t}$，从而给出正熵。`,
     en:String.raw`Two scales: the cube around zero controls the cusp and gives tightness; boxes away from the coordinate hyperplanes control ordinary neighborhoods and give the ball bound $\mu(xB(r))\le C_\Omega r^n$. The exponent is $n=\dim A_n+1$, not $n-1$: this extra dimension turns into the exponential decay $e^{-\lambda t}$ in the tube estimate and hence into positive entropy.`},
    {t:165.8,end:172.8,zh:String.raw`球界给正熵。令 $B=B(b)$、$T_t=\bigcup_{j=1}^{N_t}d_jB(Cr)$，则由球界 $N_t\le Cr^{-(n-1)}$ 有 $\xi(xT_t)\le C_{\Omega,b,c}r^{-(n-1)}\cdot r^n=C_{\Omega,b,c}e^{-\lambda t}$。ELMV 管状判据（$B^{(-t,t)}=a(-t)Ba(t)$）：若 $t_i\to\infty$ 时 $\xi_i(xB^{(-t_i,t_i)})\le C_\Omega e^{-2\eta t_i}$，则 $h_\xi(a(1))\ge\eta$。取 $\eta=\lambda/3$ 即得。`,
     en:String.raw`The ball bound yields positive entropy. With $B=B(b)$ and $T_t=\bigcup_{j=1}^{N_t}d_jB(Cr)$, the ball bound gives $N_t\le Cr^{-(n-1)}$, hence $\xi(xT_t)\le C_{\Omega,b,c}r^{-(n-1)}\cdot r^n=C_{\Omega,b,c}e^{-\lambda t}$. The ELMV tube criterion ($B^{(-t,t)}=a(-t)Ba(t)$): if $\xi_i(xB^{(-t_i,t_i)})\le C_\Omega e^{-2\eta t_i}$ with $t_i\to\infty$, then $h_\xi(a(1))\ge\eta$. Taking $\eta=\lambda/3$ gives the claim.`},
    {t:173.2,end:180.4,zh:String.raw`还要把正熵通过遍历分解传下去：命题 6.1 说，每个被极限的有限倍支配的 $A_n$-不变概率都有正熵——不只是极限本身。引理 6.2：若 $h_{\nu_z}(T)=0$ 的分量集 $Z_0$ 有正权重 $w$，令 $\xi=\frac1w\int_{Z_0}\nu_z\,d\tau$，则 $\xi\le w^{-1}\mu$ 而 $h_\xi(T)=0$，与命题 6.1 矛盾；故几乎每个 $A_n$-遍历分量都有正熵。`,
     en:String.raw`Positive entropy must also pass through the ergodic decomposition: Proposition 6.1 says that every $A_n$-invariant probability dominated by a finite multiple of the limit has positive entropy — not only the limit itself. Lemma 6.2: if the component set $Z_0=\{z:h_{\nu_z}(T)=0\}$ had positive weight $w$, then $\xi=\frac1w\int_{Z_0}\nu_z\,d\tau$ would satisfy $\xi\le w^{-1}\mu$ and $h_\xi(T)=0$, contradicting Proposition 6.1; hence almost every $A_n$-ergodic component has positive entropy.`},
    {t:181.2,end:191.4,zh:String.raw`测度分类收尾：Einsiedler–Katok–Lindenstrauss 定理说，$n\ge3$ 素数时，$X_n$ 上 $A_n$-不变、$A_n$-遍历的概率，只要某个对角单参数子群有正熵，就是 Haar。作用方向由 $\Gamma g\mapsto g^{-1}\Gamma$ 把右作用换成左作用，熵不变。故每个弱极限 $\mu$ 的遍历分量都是 $m_n$，积分得 $\mu=m_n$；所有子列同一极限加紧性，定理 1.1 成立。`,
     en:String.raw`Measure classification finishes the proof: the Einsiedler–Katok–Lindenstrauss theorem states that for prime $n\ge3$, an $A_n$-invariant, $A_n$-ergodic probability on $X_n$ with positive entropy for some diagonal one-parameter subgroup is Haar. The map $\Gamma g\mapsto g^{-1}\Gamma$ turns the right action into a left action and preserves entropy. Thus every ergodic component of a weak limit $\mu$ is $m_n$, and integrating gives $\mu=m_n$; all subsequences share the limit and tightness gives Theorem 1.1.`},
    {t:195.4,end:201.6,zh:String.raw`把证明串起来：$D(M)\to\infty\Rightarrow Q\to\infty$；命题 5.1 给紧性与 $A_n$-不变极限；命题 5.2 给球界 $\mu(xB(r))\le C_\Omega r^n$；ELMV 管状判据给 $h_\mu(a(1))>0$；引理 6.2 把它传到几乎每个遍历分量；EKL 素数次分类迫使每个分量为 $m_n$，积分得 $\mu=m_n$。所有估计对每个局部型单独成立，从未对不同局部型平均。`,
     en:String.raw`Putting the proof together: $D(M)\to\infty\Rightarrow Q\to\infty$; Proposition 5.1 gives tightness and an $A_n$-invariant limit; Proposition 5.2 gives the ball bound $\mu(xB(r))\le C_\Omega r^n$; the ELMV tube criterion gives $h_\mu(a(1))>0$; Lemma 6.2 passes it to almost every ergodic component; the EKL prime-degree classification forces every component to be $m_n$, and integrating gives $\mu=m_n$. All estimates hold for each local type separately; no averaging over different local types is used.`},
    {t:201.8,end:208.0,zh:String.raw`极大型特例与阿德尔形式。取 $M=\mathcal O_K$ 时，束就是每个理想类一个代表加全部符号平移，按轨道体积加权；任何 $|\mathrm{Disc}(K)|\to\infty$ 的序列都满足定理 1.1。附录 A 的命题 A.1：这一构造等于阿德尔环面 Haar 概率的推前，与有理基和有限格表示无关，并覆盖非极大序上的非可逆模。`,
     en:String.raw`Maximal-order specialization and the adelic form. For $M=\mathcal O_K$, the packet is one representative per ideal class together with all sign translates, weighted by orbit volume; any sequence with $|\mathrm{Disc}(K)|\to\infty$ satisfies Theorem 1.1. Proposition A.1 in Appendix A identifies this construction with the pushforward of adelic torus Haar probability, independently of the rational basis and finite-lattice presentation, and covers noninvertible modules over nonmaximal orders.`},
    {t:208.2,end:214.2,zh:String.raw`与既有工作的位置：Linnik 的遍历方法、Duke 的测地线等分布；ELMV 的三次定理结合 subconvexity、局部分析与测度分类，并且他们的束构造已区分局部同伦与乘子序。素数次的扩展在 ELMV §1.6.3 中条件于 subconvexity；Khayutin 在极大序与二重传递假设下给出熵界；Lemke Oliver–Thorner–Zaman 在例外族外对每个固定素数次证明等分布。本文：无条件、每个域、每个局部型。`,
     en:String.raw`Position among prior work: Linnik's ergodic method and Duke's geodesic equidistribution; the cubic theorem of ELMV combines subconvexity, local analysis and measure classification, and their packet construction already distinguishes local homothety from multiplier order. The prime-degree extension in ELMV §1.6.3 was conditional on subconvexity; Khayutin obtained entropy bounds under maximal-order and two-transitivity hypotheses; Lemke Oliver–Thorner–Zaman proved equidistribution in each fixed prime degree outside a small exceptional family. This paper: unconditional, every field, every local type.`},
    {t:214.4,end:221.4,zh:String.raw`定理的边界：允许非极大序、指数无界；域判别式可以有界而指数增长；域可以随序列变化；结论逐局部同伦型成立，不跨型平均。不断言单个轨道等分布，不给收敛速率，不处理合数次 $n$；“无质量逃逸”是极限结论，而不是有效估计。`,
     en:String.raw`Scope of the theorem: nonmaximal orders of unbounded index are allowed; field discriminants may stay bounded while indices grow; the fields may vary along the sequence; and the statement holds for each local homothety type separately, with no averaging across types. No assertion is made about a single orbit, no convergence rate is given, and composite degrees are not treated; nonescape of mass is a limit statement, not an effective bound.`},
    {t:225.8,end:232.8,zh:String.raw`这个结果家族已被 Lean 形式化收录：lean/docs/015.md 说明形式化范围是素数次 $n\ge5$ 的体积加权环面束；对乘子序判别式趋于无穷的满格序列，束测度弱收敛到 Haar 概率并构成紧族（无质量逃逸）；允许任意局部同伦型，域可随序列变化。比较器为 DukePrimeDegree.lean。`,
     en:String.raw`This results family is covered by Lean: lean/docs/015.md states that the formalization proves equidistribution of volume-weighted torus packets in every fixed prime degree at least five; for any sequence of full lattices with multiplier-order discriminants tending to infinity, the packet measures converge weakly to Haar probability and form a tight family (no escape of mass); arbitrary local homothety types are allowed and the fields may vary. The comparator is DukePrimeDegree.lean.`},
    {t:233.6,end:240.4,zh:String.raw`家族的平行结果之一：$K$ 遍历无真中间域的全实四次域，$\mathcal O$ 是 $K$ 的任意序；附着于可逆 $\mathcal O$-理想类的周期对角轨道束，按轨道体积加权，在 $|\mathrm{Disc}(\mathcal O)|\to\infty$ 时等分布且无质量逃逸。证明把测度刚性与三次预解式估计结合，后者在整除序指数的素数处仍一致。`,
     en:String.raw`One companion result: $K$ ranges over totally real quartic fields with no proper intermediate field, and $\mathcal O$ is an arbitrary order in $K$; the packets of periodic diagonal orbits attached to invertible $\mathcal O$-ideal classes, weighted by orbit volume, equidistribute with no escape of mass as $|\mathrm{Disc}(\mathcal O)|\to\infty$. The proof combines measure rigidity with a cubic-resolvent estimate that stays uniform at primes dividing the order index.`},
    {t:241.2,end:247.0,zh:String.raw`另一个平行结果：$K$ 遍历无真中间域的全实六次域，取极大序；完整理想类束包含所有坐标符号平移，按对角轨道体积加权；当域判别式趋于无穷，它们在酉模格空间中等分布于 Haar 概率，且无质量逃逸。`,
     en:String.raw`Another companion result: $K$ ranges over totally real sextic fields with no proper intermediate field, with maximal orders; the complete ideal-class packets include all coordinate-sign translates and are weighted by diagonal-orbit volume; as field discriminants tend to infinity they become equidistributed with respect to Haar probability in the space of unimodular lattices, with no escape of mass.`},
    {t:247.6,end:251.4,zh:String.raw`边界：素数次保证排除 Stark 例外所对应的二次子域，并使 EKL 分类可用；合数次、单轨道、收敛速率与有效紧性都不在文中。三篇合起来看，机制是同一个：精确展开 → 留数相对的计数 → 球界 → 正熵 → 测度分类。手稿是原始研究数据，未经同行评议，本片只做内容梳理。`,
     en:String.raw`Limits: prime degree excludes the quadratic subfield produced by the Stark exception and makes the EKL classification available; composite degrees, individual orbits, convergence rates and effective tightness are not addressed. Across the three papers the mechanism is the same: exact unfolding, residue-relative counting, ball bounds, positive entropy, measure classification. The manuscript is raw research data, not peer-reviewed, and this film only organizes its content.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 200px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('μ → m',960,560);ctx.restore();
      txt('论文讲解 · 015',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('环面束的等分布',960,452,78,lt,.15,{ls:.06});
      txt2('TORUS-PACKET EQUIDISTRIBUTION IN PRIME, QUARTIC, AND SEXTIC DEGREES',960,524,{size:17,color:C.soft,ls:3,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(500,572,920,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('015 · 齐性动力学 / Duke 型等分布 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('素数次任意局部型 · 四次任意序 · 六次极大序：无质量逃逸地趋于 Haar',960,714,{size:25,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1
      rect(160,168,1590,150,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,150,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE PACKET THEOREM · THEOREM 1.1',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\mu_{K_i,M_i,\sigma_i}\ \longrightarrow\ m_n\qquad\text{as }D(M_i)\to\infty`,192,248,{size:21,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`\text{固定素数 }n\ge5;\quad \text{弱收敛；无质量逃向尖点}`,192,290,{size:18,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 左：空间与群
      cardFrame(160,334,780,216,cl,1.0,{label:'AMBIENT SPACE · X_n AND A_n'});
      mtex(String.raw`X_n=\mathrm{SL}_n(\mathbb Z)\backslash\mathrm{SL}_n(\mathbb R),\qquad A_n=\bigl\{\mathrm{diag}(e^{u_1},\dots,e^{u_n}):\ \textstyle\sum_j u_j=0\bigr\}`,190,408,{size:13.5,alpha:fadeIn(cl,1.1,.5)});
      txt2('X_n：协体积 1 的行格空间；A_n 右作用；m_n 为 SL_n(R)-不变概率测度',190,444,{size:15,alpha:fadeIn(cl,1.25,.5)});
      txt2('Haar：du₁⋯du_{n−1}（对数坐标）；A_n 的维数为 n − 1',190,478,{size:15,color:C.soft,alpha:fadeIn(cl,1.4,.5)});
      txt2('紧对角轨道编码全实域的理想类与单位',190,512,{size:15,color:C.soft,alpha:fadeIn(cl,1.55,.5)});
      // 右：算术数据
      cardFrame(970,334,780,216,cl,1.8,{accent:true,label:'ARITHMETIC DATA · K, M, O(M), D(M)'});
      mtex(String.raw`K\ \text{全实},\ [K:\mathbb Q]=n\ \text{素数}\ \ge5;\qquad M\subset K\ \text{秩 }n\ \text{的满格}`,1000,408,{size:14,alpha:fadeIn(cl,1.9,.5)});
      mtex(String.raw`\mathcal O(M)=\{\alpha\in K:\alpha M\subset M\},\qquad D(M)=|\mathrm{Disc}(K)|\,[\mathcal O_K:\mathcal O(M)]^2`,1000,446,{size:13,alpha:fadeIn(cl,2.05,.5)});
      txt2('M 允许来自非极大序，指数可无界；域判别式可有界而指数增长',1000,480,{size:14.5,alpha:fadeIn(cl,2.2,.5)});
      txt2('D(M) 称乘子序判别式：它是定理中趋于无穷的量',1000,512,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.35,.5)});
      // 底：断言与不断言
      rect(160,566,1590,186,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHAT THE THEOREM ASSERTS — AND WHAT IT DOES NOT',192,600,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('断言：对每个固定局部同伦型与每个序列 (Kᵢ, Mᵢ, σᵢ)，只要 D(Mᵢ) → ∞，就有 μ → m_n（紧 + 全部子列同一极限）',192,636,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('语境：Duke 型高维问题；ELMV 三次定理已无条件，素数次的扩展原先条件于 subconvexity；本文去掉该条件',192,672,{size:15,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('不断言：单个轨道等分布 · 收敛速率 · 合数次 n · 跨局部型平均',192,708,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('无质量逃逸是极限结论（紧族），不是有效估计',192,738,{size:15,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第二幕 · 束与局部同伦型 */
    {t0:42,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：定义
      rect(160,168,1590,164,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE PACKET · LOCAL HOMOTHETY, NORMALIZATION, SIGNS',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`M\equiv M'\ (\text{局部同伦})\iff M'_\ell=c_\ell M_\ell\ \ \forall\ell;\qquad \Lambda_{M',\sigma}=\mathrm{covol}\bigl(\sigma(M')\bigr)^{-1/n}\sigma(M')`,192,240,{size:14,alpha:fadeIn(cl,.6,.5)});
      txt2('固定 K, M, σ：在 M 的局部型内取每个 K^×-同伦类的代表 M′；再取符号群 W_n 的平移（对每个 ε，乘以 diag(ε₁,…,εₙ)）',192,280,{size:14.5,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('W_n = { (ε_j) : ε_j = ±1, ∏ ε_j = 1 }；n 为奇数时每对相反符号型恰有一个代表',192,312,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：束与测度
      cardFrame(160,346,780,204,cl,1.1,{label:'THE PACKET AND ITS VOLUME-WEIGHTED MEASURE'});
      mtex(String.raw`\mathcal P_{K,M,\sigma}=\bigl\{\Lambda_{M',\sigma}\,wA_n\bigr\},\qquad \mu_{K,M,\sigma}=\frac{\sum_{O\in\mathcal P}\mathrm{vol}(O)\,\nu_O}{\sum_{O\in\mathcal P}\mathrm{vol}(O)}`,190,420,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('轨道紧、个数有限（Lemma 2.1 的双射）；ν_O 为轨道上的不变概率',190,454,{size:15,alpha:fadeIn(cl,1.35,.5)});
      txt2('权重是轨道体积：一个束是“完整的理想类集合”，不是单个理想类',190,486,{size:15,color:C.soft,alpha:fadeIn(cl,1.5,.5)});
      txt2('Lemma 2.1：(N, t) → (Q·N(I))^{−1/n} σ(N)·t 给出标签集到束的配对',190,516,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：极大型特例
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'MAXIMAL-ORDER SPECIALIZATION · M = O_K'});
      txt2('M = O_K：局部型内的格恰为分数 O_K-理想，K^×-同伦类 = 理想类',1000,420,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('束 = 每个理想类一个代表 → 协体积归一化 → 正对角轨道的不同符号平移',1000,452,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('对任何全实 n 次域序列，|Disc(K)| → ∞ 时 D(O_K) → ∞，定理给 μ → m_n',1000,484,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('这说明：被平均的对象是理想类束，而不是某个理想类',1000,514,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,2.45,.5)});
      // 底：为何按局部型分组
      rect(160,558,1590,194,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('WHY GROUP BY LOCAL HOMOTHETY TYPE?',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('一个局部同伦型指定一个完整束；只给乘子序会把几个不同的束合并，局部模块的选择就会丢失',192,628,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('不同局部型可以有相同的乘子序；q、Q、O(M)、D(M) 在局部同伦下不变',192,664,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('定理 1.1 对每个局部型逐一陈述与证明——不跨型平均，也不把局部选择当成随机数据混在一起',192,700,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('下一幕：把这个束测度精确展开成极大序理想的和',192,736,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第三幕 · 展开为加权理想和 */
    {t0:72,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：尺度与局部模
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('SCALES AND LOCAL MODULES · SETUP FOR PROPOSITION 2.2',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`R=\mathcal O_K,\quad D=|\mathrm{Disc}(K)|,\quad \kappa_K=\mathrm{Res}_{s=1}\zeta_K(s);\qquad J_0=RM,\quad q=[J_0:M],\quad Q=q\sqrt D`,192,238,{size:14,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`J_{0,\ell}=j_\ell R_\ell,\quad L_\ell=j_\ell^{-1}M_\ell:\quad L_\ell\subset R_\ell,\quad R_\ell L_\ell=R_\ell,\quad [R_\ell:L_\ell]=q_\ell,\quad q=\prod_\ell q_\ell`,192,276,{size:14,alpha:fadeIn(cl,.8,.5)});
      mtex(String.raw`qR\subset\mathcal O(M)\subset R,\qquad D(M)\le Dq^{2n}\le Q^{2n};\qquad \ell\notin S\Rightarrow L_\ell=R_\ell`,192,312,{size:14.5,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：命题 2.2
      cardFrame(160,346,780,208,cl,1.1,{label:'PROPOSITION 2.2 · UNFOLDING WITH LOCAL WEIGHTS'});
      mtex(String.raw`\int_{X_n}f\,d\mu^*=\frac{1}{\sqrt D\,\kappa_K}\sum_{a\subset R,\ a\neq0}P(a)\,V_f\!\left(\frac{Na}{Q}\right)`,190,420,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`P(a)=\prod_\ell P_\ell(a_\ell),\qquad V_f(z)=\int_C f\bigl(z^{-1/n}\sigma(N)t\bigr)\,\frac{dt}{\mathrm{vol}(F)}`,190,458,{size:12.5,color:C.soft,alpha:fadeIn(cl,1.35,.5)});
      txt2('P_ℓ(k_ℓ) = 壳层 k_ℓ 中落在 L_ℓ 的比例（局部包含概率）',190,490,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('证明：Lemma 2.1 写成 (h_K vol F)^{−1} Σ_I Σ_{α∈I∖0} P((α)I^{−1}) f(·)，再按 E-轨道展开；M = R 时 q = 1、P = 1',190,520,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：Lemma 3.1
      cardFrame(970,346,780,208,cl,1.9,{accent:true,label:'LEMMA 3.1 · TOTAL MASS AND A POSITIVE MOMENT'});
      mtex(String.raw`\sum_k\frac{P(k)}{d(k)}=\frac{Z_S}{q},\qquad Z_\ell=\prod_{p\mid\ell}(1-\ell^{-f_p})^{-1},\quad Z_S=\prod_{\ell\in S}Z_\ell`,1000,420,{size:13,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\sum_k P(k)\,d(k)^{s-1}\ll_{n,\varepsilon}\frac{q^\varepsilon}{q}\qquad\bigl(s=\tfrac1{2n}\bigr)`,1000,456,{size:14.5,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('L_ℓ 的每个分量投影含一个单位 ⇒ Pr(v_p ≥ k) ≤ ℓ^{−⌈k/e_p⌉}',1000,490,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('不要求分量独立，也不要求 L_ℓ 可逆；壳层求和给出精确分解',1000,522,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 底：尾部与 Q
      rect(160,564,1590,188,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('TAIL, SCALE, AND WHY Q → ∞',192,598,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\sum_{d(k)>Q^{1/8}}\frac{P(k)}{d(k)}\ll_n Q^{-s/16}\quad\Bigl(\varepsilon=\frac{s}{16}\Bigr);\qquad D(M)\le Q^{2n}\ \Longrightarrow\ D(M)\to\infty\Rightarrow Q\to\infty`,192,636,{size:15,alpha:fadeIn(cl,3.0,.5)});
      txt2('局部因子 q 在展开中恰好抵消 Euler 因子与局部归一化；M = R 时 Q = √D，回到极大型公式',192,672,{size:15,alpha:fadeIn(cl,3.15,.5)});
      txt2('由 (2.3)：局部型内每个理想类的格标签集 N(I) 有限、[I : N] = q、|N(I)| = T；标签数 T 不必等于饱和指数 q',192,706,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('展开系数：vol(F) = 2^{n−1} R_K，h_K vol(F) = √D κ_K（解析类数公式）',192,738,{size:14.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第四幕 · 留数相对的解析输入 */
    {t0:102,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：Lemma 4.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LEMMA 4.1 · A RESIDUE-RELATIVE ZETA ESTIMATE',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\kappa_K=\mathrm{Res}_{s=1}\zeta_K(s);\qquad h\,\zeta_K(1+h)\ \asymp_n\ \kappa_K\quad\Bigl(0<h\le\frac{4}{\log D}\Bigr),\qquad \kappa_K^{-1}\ll_n\log D`,192,240,{size:15,color:C.accent,alpha:fadeIn(cl,.6,.5)});
      txt2('D 充分大时成立；其余有限多个域在充分小 h 下一致。记 L = log D',192,282,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('关键：只比较到常数倍，不追求渐近；常数只依赖 n，对域一致',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：为何没有例外零
      cardFrame(160,334,780,214,cl,1.1,{label:'WHY NO EXCEPTIONAL ZERO OBSTRUCTS'});
      txt2('Stark：Re s ≥ 1 − (4L)^{−1}、|Im s| ≤ (4L)^{−1} 内至多一个零点，且为实单零点',190,406,{size:14.5,alpha:fadeIn(cl,1.2,.5)});
      txt2('Stark：实零点 β ≥ 1 − (4n!L)^{−1} 会强迫 K 有二次子域——n 为奇数，排除',190,438,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,1.35,.5)});
      txt2('于是存在 c_n > 0 使所有非平凡零点 |1 − ρ| ≥ c_n / L',190,470,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('Hadamard 恒等式 + Euler 积：S_K(σ) ≪_n L（1 < σ ≤ 1 + 4/L）；F_K = (σ−1)ζ_K 给 F_K′/F_K = O_n(L)',190,500,{size:14,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      txt2('积分区间长 ≤ 4/L 得比较；σ₀ 处 ζ_K(σ₀) ≥ 1 给 κ_K ≫_n L^{−1}',190,530,{size:14,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：Shiu + Prop 4.2
      cardFrame(970,334,780,214,cl,1.9,{accent:true,label:'UNIFORM SHIU AND A WEIGHTED IDEAL COUNT'});
      mtex(String.raw`\sum_{u-v<m\le u}b(m)\ll_n\frac{v}{\log u}\exp\Bigl(\sum_{\ell\le u}\frac{b(\ell)}{\ell}\Bigr)\qquad(u^{1/2}\le v\le u)`,1000,406,{size:13,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\sum_{x-y<Na\le x}P(a)\ \ll_n\ \frac{\kappa_K\,y}{q}\qquad(Q^{3/4}\le x\le A_0Q,\ \ \eta x\le y\le x)`,1000,440,{size:13.5,color:C.accent,alpha:fadeIn(cl,2.15,.5)});
      txt2('b(m) = a_K(m)·1_{(m,q)=1}：非负、乘法、被 d_n 界住；再按 (k) 部分与互素部分分解',1000,474,{size:14,alpha:fadeIn(cl,2.3,.5)});
      txt2('Shiu 的 Pollack 一致形式（4.2）；(k) 部分用尾部估计吸入误差，截止 x/d ≥ 1 用 Σm≤z d_n(m) 界住',1000,504,{size:14,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      txt2('隐含常数不依赖 A₀ 与 η；对每个局部型一致',1000,532,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：去掉 subconvexity
      rect(160,560,1590,192,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('THE PRICE OF DROPPING SUBCONVEXITY',192,594,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('ELMV 的三次情形：用全局与局部 subconvexity 得渐近，供计数→刚性的管道使用',192,630,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('本文只需上界：把 Dedekind ζ 的留数留在展开里，改用 Stark 的例外零下降 + Shiu 的一致上界',192,666,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('奇数次数正好排除 Stark 例外零所对应的二次子域；这正是“素数 n ≥ 5”的第一个用途',192,702,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('代价：没有渐近、没有速率；换来的是无条件与对每个域、每个局部型的统一',192,736,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第五幕 · 不出逃与普通球界 */
    {t0:132,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：Prop 5.1
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROPOSITION 5.1 · TIGHTNESS AND THE CUSP',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\limsup_{Q\to\infty}\mu^*\bigl\{\Lambda:\ \exists\,0\neq v\in\Lambda,\ \|v\|_\infty<\theta\bigr\}\ \le\ C_n\,\theta^n\qquad(0<\theta<1)`,192,242,{size:15.5,color:C.accent,alpha:fadeIn(cl,.6,.5)});
      txt2('任何 Q → ∞ 的束概率序列紧；每个弱极限子列是 A_n-不变的（先证极限为概率，再用紧支撑测试函数）',192,282,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('Mahler 紧性准则：发生上述短向量事件的集合之外是紧的；当事件发生时 E f ≥ 1',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：尖点
      cardFrame(160,332,780,214,cl,1.1,{label:'CUSP CONTROL · CUBES ABOUT ZERO'});
      mtex(String.raw`f=1_{[-\theta,\theta]^n},\qquad V_f(z)=\frac{2^n}{(n-1)!}\max\{0,\log(\theta^n/z)\}^{n-1}`,190,402,{size:14,alpha:fadeIn(cl,1.2,.5)});
      txt2('X = θⁿ Q，U = Q^{3/4}；首 n−1 个对数 ≤ log θ，最后一坐标界住它们到 log θ 的差',190,434,{size:14.5,alpha:fadeIn(cl,1.35,.5)});
      txt2('对 U < Na ≤ X 用截断累计和 A_U(t) 与命题 4.2（x = y = t），再 Tonelli',190,466,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('Σ P(a)(log(X/Na))^{n−1} ≪_n (κ_K/q) X；除以 √D κ_K 得 O_n(θⁿ)',190,498,{size:14.5,color:C.accent,alpha:fadeIn(cl,1.65,.5)});
      txt2('先选 θ 再取 Q，故整序列紧（有限多个早期束也紧）',190,528,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.8,.5)});
      // 右：球界
      cardFrame(970,332,780,214,cl,1.9,{accent:true,label:'ORDINARY BALLS · PROPOSITION 5.2'});
      mtex(String.raw`\mu\bigl(xB(r)\bigr)\ \le\ C_\Omega\,r^n\qquad(x\in\Omega,\ 0<r<r_\Omega)`,1000,402,{size:16,color:C.accent,alpha:fadeIn(cl,2.0,.5)});
      txt2('选向量：每个满格都有坐标全非零的向量（基向量的 (1, N, …, N^{n−1}) 组合）',1000,434,{size:14.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('局部提升 + 有限覆盖 ⇒ 在紧集 V ⊂ (R^×)ⁿ 中取到 w',1000,466,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('盒子 1_{w+[−b₀r,b₀r]ⁿ}：V_f(z) ≤ C r^{n−1} 1_{[z_w−Cr, z_w+Cr]}',1000,498,{size:14.5,alpha:fadeIn(cl,2.45,.5)});
      txt2('命题 4.2 取 x = (z_w+2Cr)Q、y = 4CrQ ⇒ (r^{n−1}κ_K rQ/q)/(√D κ_K) = r^n',1000,528,{size:14,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：两个尺度
      rect(160,558,1590,194,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('TWO SCALES, ONE PURPOSE',192,592,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('立方体绕 0：控制尖点（短向量）→ 紧性；坐标全非零的盒子：控制远离坐标超平面处的邻域 → 球界',192,628,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('球界指数为 n = dim A_n + 1，而不是 n − 1：这个“多出的一维”在管状估计中变成指数衰减',192,664,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('常数只依赖 Ω（以及 b₀, c），与 r 无关；阈值 Q 可依赖 r',192,698,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('下一步：B(r) 的球界 → 管状集合 T_t 的指数小测度 → 正熵',192,734,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第六幕 · 从球界到正熵 */
    {t0:162,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 顶：判据
      rect(160,168,1590,168,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,168,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE ELMV TUBE CRITERION · POSITIVE ENTROPY',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`B^{(s,t)}=a(-s)Ba(s)\cap a(-t)Ba(t);\qquad t_i\to\infty,\quad \xi_i\bigl(xB^{(-t_i,t_i)}\bigr)\le C_\Omega e^{-2\eta t_i}\ \ (x\in\Omega)\ \Longrightarrow\ h_\xi(a(1))\ge\eta`,192,240,{size:13.5,alpha:fadeIn(cl,.6,.5)});
      txt2('ELMV [3, Corollary 3.3]：判据在非紧格空间上适用；它要求极限是概率——所以先证紧性',192,282,{size:15,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      txt2('取 ξ_i = ξ（常序列）、B = B(b)、t_i = i、η = λ/3；B(b)^{(−t,t)} = T_t',192,314,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：管状估计
      cardFrame(160,346,780,204,cl,1.1,{label:'THE TUBE ESTIMATE'});
      mtex(String.raw`T_t\subset\bigcup_{j=1}^{N_t}d_jB(Cr),\qquad N_t\le C\,r^{-(n-1)}`,190,420,{size:15,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\xi(xT_t)\le C_{\Omega,b,c}\,r^{-(n-1)}\cdot r^{n}=C_{\Omega,b,c}\,e^{-\lambda t}`,190,454,{size:15,color:C.accent,alpha:fadeIn(cl,1.35,.5)});
      txt2('覆盖数 N_t 的界来自约化理论；球界由命题 5.2 给出（Ω 取包含 ΩD 的紧集）',190,488,{size:14.5,alpha:fadeIn(cl,1.5,.5)});
      txt2('有限多个整数时刻用常数吸收；于是 ξ 对 a(1) 有正熵，至少 λ/3',190,520,{size:14.5,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：遍历分量
      cardFrame(970,346,780,204,cl,1.9,{accent:true,label:'ERGODIC COMPONENTS · LEMMA 6.2'});
      txt2('命题 6.1：被极限的有限倍支配的每个 A_n-不变概率都有正熵——不只是极限 μ 本身',1000,420,{size:14.5,color:C.accent,weight:700,alpha:fadeIn(cl,2.0,.5)});
      txt2('若 Z₀ = {z : h_{ν_z}(T) = 0} 有正权重 w，令 ξ = (1/w)∫_{Z₀} ν_z dτ',1000,454,{size:14.5,alpha:fadeIn(cl,2.15,.5)});
      txt2('则 ξ 是 A_n-不变概率，ξ ≤ w^{−1} μ，而熵积分公式给 h_ξ(T) = 0，矛盾',1000,488,{size:14.5,alpha:fadeIn(cl,2.3,.5)});
      txt2('故几乎每个 A_n-遍历分量对 a(1) 有正熵（遍历分解只作为测度论事实使用）',1000,520,{size:14.5,alpha:fadeIn(cl,2.45,.5)});
      // 底：分类
      rect(160,560,1590,192,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.8,.5)});
      txt2('MEASURE CLASSIFICATION · EINSIEDLER–KATOK–LINDENSTRAUSS',192,594,{size:16,color:C.teal,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('EKL [2, Theorem 1.3 & Corollary 1.4]：n ≥ 3 素数，A_n-不变、A_n-遍历概率，若某对角单参数子群有正熵 ⇒ 就是 Haar',192,630,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('作用方向：Γg ↦ g^{−1}Γ 把右作用 a(t) 变为左作用 a(−t)，熵在可逆变换下不变，故分类适用',192,666,{size:15.5,color:C.soft,alpha:fadeIn(cl,3.15,.5)});
      txt2('结论：每个遍历分量 = m_n ⇒ 积分得 μ = m_n ⇒ 所有子列同一极限 + 紧性 ⇒ μ_i → m_n',192,702,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.3,.5)});
      txt2('这就是“素数 n”的第二个用途：EKL 分类要求 n 为素数',192,736,{size:15,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 第七幕 · 测度分类与主特例 */
    {t0:192,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      // 顶：定理 1.1 证明骨架
      rect(160,168,1590,156,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,156,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PROOF OF THEOREM 1.1 · SKELETON',192,200,{size:16.5,color:C.accent,weight:700,ls:1.8,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`D(M)\to\infty\ \Rightarrow\ Q\to\infty;\qquad \mu_{i_j}\rightharpoonup\mu\ \Rightarrow\ \mu|_{A_n\text{-erg}}\ \text{正熵}\ \Rightarrow\ \mu=m_n\ \Rightarrow\ \mu_i\to m_n`,192,242,{size:14.5,color:C.accent,alpha:fadeIn(cl,.6,.5)});
      txt2('所有估计对每个固定局部同伦型单独成立；从未对不同局部型取平均',192,282,{size:15,alpha:fadeIn(cl,.8,.5)});
      txt2('每一步的输入：D(M) ≤ Q^{2n}（§2）· Prop 5.1（§5）· Prop 5.2（§5）· Prop 6.1 + Lemma 6.2（§6）· EKL（§6）',192,312,{size:15,color:C.soft,alpha:fadeIn(cl,.95,.5)});
      // 左：证明回顾
      cardFrame(160,332,780,212,cl,1.1,{label:'PUTTING IT TOGETHER'});
      txt2('① D(M) → ∞ ⇒ Q → ∞（计数尺度）',190,406,{size:15,alpha:fadeIn(cl,1.2,.5)});
      txt2('② Prop 5.1：紧；子列极限 A_n-不变',190,436,{size:15,alpha:fadeIn(cl,1.32,.5)});
      txt2('③ Prop 5.2：球界 μ(xB(r)) ≤ C_Ω rⁿ，满足 Prop 6.1',190,466,{size:15,alpha:fadeIn(cl,1.44,.5)});
      txt2('④ Lemma 6.2 + EKL：每个遍历分量 = m_n',190,496,{size:15,alpha:fadeIn(cl,1.56,.5)});
      txt2('⑤ 积分 + 紧性：μ_i → m_n，无质量逃逸',190,526,{size:15,color:C.accent,weight:700,alpha:fadeIn(cl,1.7,.5)});
      // 右：极大型序列
      cardFrame(970,332,780,212,cl,1.9,{accent:true,label:'MAXIMAL ORDER · SEQUENCES OF FIELDS'});
      txt2('取 M = O_K：D(O_K) = |Disc K| → ∞，定理 1.1 直接适用',1000,406,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('束 = 每个理想类一个代表 + 全部符号平移，按轨道体积加权',1000,438,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('Prop A.1：这个构造等于阿德尔环面 Haar 概率的推前',1000,470,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('与有理基、有限格表示无关；含非极大序上的非可逆模',1000,500,{size:15,alpha:fadeIn(cl,2.45,.5)});
      txt2('故正交群/环面上的阿德尔表述也是同一结论',1000,528,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：边界
      rect(160,554,1590,198,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.8,.5)});
      txt2('SCOPE · WHAT IS AND IS NOT CLAIMED',192,588,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('允许：非极大序、无界指数；域判别式有界而指数增长；域随序列变化；任意局部同伦型',192,624,{size:15.5,alpha:fadeIn(cl,3.0,.5)});
      txt2('不断言：单个轨道的等分布、收敛速率、合数次、有效紧性、跨局部型平均',192,660,{size:15.5,alpha:fadeIn(cl,3.15,.5)});
      txt2('位置：ELMV 素数次的扩展原条件于 subconvexity；Khayutin 需极大序与二重传递；LO–Thorner–Zaman 有例外族',192,696,{size:15,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      txt2('本文：无条件、每个域、每个局部型；方法是“计数 → 刚性”，不是分类环面轨道',192,730,{size:15.5,color:C.accent,alpha:fadeIn(cl,3.45,.5)});
    }},
    /* 尾声 · 家族与形式化 */
    {t0:224,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[8]);return;}
      const cl=lt-3.6;
      // 顶：家族
      rect(160,168,1590,164,{fill:'rgba(246,239,215,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,164,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE FAMILY 015 · THREE DEGREES, ONE MECHANISM',192,200,{size:16.5,color:C.accent,weight:700,ls:1.6,alpha:fadeIn(cl,.4,.5)});
      txt2('素数次 n ≥ 5：任意局部同伦型、任意满格，乘子序判别式 → ∞，极限为 Haar',192,238,{size:15.5,alpha:fadeIn(cl,.6,.5)});
      txt2('四次：任意序、可逆理想类；六次：极大序、完整理想类束——均无质量逃逸',192,274,{size:15.5,alpha:fadeIn(cl,.75,.5)});
      txt2('Lean 已收录：lean/docs/015.md · 比较器 ComparatorChallenges/DukePrimeDegree.lean',192,310,{size:15.5,color:C.accent,weight:700,alpha:fadeIn(cl,.9,.5)});
      // 两卡
      cardFrame(160,344,780,166,cl,1.1,{label:'QUARTIC · PRIMITIVE FIELDS, ARBITRARY ORDERS'});
      txt2('K：无真中间域的全实四次域；O 为 K 的任意序',190,416,{size:15,alpha:fadeIn(cl,1.2,.5)});
      txt2('周期对角轨道束：附着于可逆 O-理想类，按轨道体积加权',190,440,{size:15,alpha:fadeIn(cl,1.35,.5)});
      txt2('|Disc(O)| → ∞ 时等分布、无质量逃逸',190,464,{size:15,alpha:fadeIn(cl,1.5,.5)});
      txt2('证明：测度刚性 + 三次预解式估计（整除序指数处一致）',190,488,{size:15,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      cardFrame(970,344,780,166,cl,1.9,{accent:true,label:'SEXTIC · MAXIMAL ORDERS'});
      txt2('K：无真中间域的全实六次域；取极大序',1000,416,{size:15,alpha:fadeIn(cl,2.0,.5)});
      txt2('完整理想类束：包含所有坐标符号平移',1000,440,{size:15,alpha:fadeIn(cl,2.15,.5)});
      txt2('按对角轨道体积加权；在酉模格空间中趋于 Haar 概率',1000,464,{size:15,alpha:fadeIn(cl,2.3,.5)});
      txt2('无质量逃逸；条件为域判别式 → ∞',1000,488,{size:15,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      // 三卡
      cardFrame(160,520,510,146,cl,2.4,{label:'OUTCOME'});
      txt2('定理 1.1 无条件成立',190,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('素数次 n ≥ 5 · 任意局部型',190,620,{size:14.5,alpha:fadeIn(cl,2.6,.5)});
      txt2('无 subconvexity 假设',190,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      cardFrame(700,520,510,146,cl,2.7,{label:'MECHANISM'});
      txt2('精确展开 → 留数相对计数',730,594,{size:14.5,weight:700,alpha:fadeIn(cl,2.8,.5)});
      txt2('球界 rⁿ → 正熵 → 测度分类',730,620,{size:14.5,alpha:fadeIn(cl,2.9,.5)});
      txt2('Stark 例外零 + 一致 Shiu',730,646,{size:14.5,color:C.soft,alpha:fadeIn(cl,3.0,.5)});
      cardFrame(1240,520,510,146,cl,3.0,{label:'FORMALIZATION'});
      txt2('Lean 已收录 015',1270,594,{size:16,weight:700,color:C.accent,alpha:fadeIn(cl,3.1,.5)});
      txt2('lean/docs/015.md',1270,620,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.2,.5)});
      txt2('DukePrimeDegree.lean',1270,646,{size:14,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.3,.5)});
      txt2('openai/math · 015 · Torus-packet equidistribution in prime, quartic, and sextic degrees · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
