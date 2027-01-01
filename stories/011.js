/* ============================================================
   第 011 期 · 素数前驱的泊松–狄利克雷律
   依据：
     preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf
     preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf
     preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf
   ============================================================ */
window.STORY = {
  id:'011',
  duration:180,
  hudTitle:'论文讲解 · 011',
  hudEn:'PAPER EXPLAINER · ANALYTIC NUMBER THEORY',
  hudMarks:[[0,'PD(1)'],[12,'Theorem 1.1'],[34,'two inputs'],[56,'Theorem 3.1'],[82,'Theorem 6.1'],[108,'Theorem 7.1'],[134,'companions'],[158,'PD(1)']],
  chapters:[
    {t:0,   tag:'序幕',   roman:'',    title:'',             en:'',                        meta:'',                                     line1:''},
    {t:12,  tag:'第一幕', roman:'I',   title:'主定理',         en:'THE LIMIT LAW FOR PRIME PREDECESSORS', meta:'Vⱼ(p) = log qⱼ(p) / log(p−1) · PD(1)',   line1:'p−1 的素因子，在日志尺度上收敛到同一极限分拆'},
    {t:34,  tag:'第二幕', roman:'II',  title:'两条解析输入',   en:'TWO ANALYTIC INPUTS · ONE ARCHITECTURE', meta:'定理 3.1 · 定理 6.1 · 定理 7.1',        line1:'行列式图与扩张图，各自负责一半'},
    {t:56,  tag:'第三幕', roman:'III', title:'带标记的 Type II 估计', en:'ONE-SIDED MARKED TYPE II ESTIMATE', meta:'定理 3.1 · Cauchy · 原始格向量 · 符号记忆', line1:'只在一端带除子标记，替换另一端的素数'},
    {t:82,  tag:'第四幕', roman:'IV',  title:'双向标记相关',   en:'TWO-SIDED MARKED CORRELATION', meta:'定理 6.1 · 长素多项式 · 有限除子模型',   line1:'两个端点同时带标记，困难频率被局部化'},
    {t:108, tag:'第五幕', roman:'V',   title:'从内部矩到全律', en:'FROM INTERIOR MOMENTS TO THE FULL LAW', meta:'定理 7.1 · 阶乘测度 · 大小偏置抽样',     line1:'先算开单纯形内部矩，再补边界与排序'},
    {t:134, tag:'第六幕', roman:'VI',  title:'两个伴随结果',   en:'SMOOTH PREDECESSORS, TOTIENT FIBERS, PARITY', meta:'Erdős 纤维 · 光滑前驱 · μ(p−1)=1',    line1:'同一扩张图机器的三个算术输出'},
    {t:158, tag:'尾声',   roman:'VII', title:'答案与边界',     en:'WHAT IS NOW PROVED — AND WHAT IS NOT', meta:'PD(1) · 全联合分布 · 无 Lean 形式化',    line1:'从最大素因子到完整极限分拆'}
  ],
  beats:[[1,960,540,48],[12.3,960,540,56],[34.3,960,540,48],[56.3,960,540,56],
         [82.3,960,540,48],[108.3,960,540,56],[134.3,960,540,48],[158.3,960,540,48]],
  cues:[
    {t:0.6,end:5.8,zh:String.raw`对典型整数，按对数尺度看，它的素因子组成一个总质量 1 的随机分拆。这一期问的是：对随机均匀选中的素数 p，它的前驱 p−1 是否服从同一个极限分拆？`,
     en:String.raw`For a typical integer, its prime factors on a logarithmic scale form a random partition of unit mass. Here we ask: does the predecessor p−1 of a uniformly chosen prime p obey the same limiting partition?`},
    {t:6.0,end:11.6,zh:String.raw`答案是肯定的：p−1 的素因子按降序排列，其归一化对数质量在所有有限联合分布中收敛到参数 1 的 Poisson–Dirichlet 律。这篇手稿证明 Ford–Konyagin–Luca 猜想，而不只是最大素因子的边缘分布。`,
     en:String.raw`The answer is yes: the prime factors of p−1, listed in decreasing order, have normalized log masses converging in every finite joint distribution to the Poisson–Dirichlet law with parameter one. This proves the Ford–Konyagin–Luca conjecture, not merely the largest-factor marginal.`},

    {t:15.8,end:22.0,zh:String.raw`先固定记号：把 $p-1$ 的素因子按重数、降序排成 $q_1(p)\ge q_2(p)\ge\cdots$，不足处补 $1$；第 $j$ 个归一化对数质量定义为 $V_j(p)=\log q_j(p)/\log(p-1)$。于是 $V_1\ge V_2\ge\cdots$，且所有 $V_j$ 之和恰为 $1$。`,
     en:String.raw`Fix notation: list the prime factors of $p-1$ with multiplicity in decreasing order as $q_1(p)\ge q_2(p)\ge\cdots$, padded by $1$; define the $j$-th normalized log mass $V_j(p)=\log q_j(p)/\log(p-1)$. Then $V_1\ge V_2\ge\cdots$ and the $V_j$ sum to exactly one.`},
    {t:22.4,end:27.8,zh:String.raw`极限对象是 $\mathrm{PD}(1)$。取独立均匀的 $U_1,U_2,\dots$，做折断操作 $B_1=1-U_1$、$B_j=(\prod_{i<j}U_i)(1-U_j)$，再把这串碎片降序排列，就得到参数 1 的 Poisson–Dirichlet 分布 $(L_1,L_2,\dots)$。`,
     en:String.raw`The limit object is $\mathrm{PD}(1)$. Take independent uniform $U_1,U_2,\dots$ and break a stick: $B_1=1-U_1$, $B_j=(\prod_{i<j}U_i)(1-U_j)$; arranging these fragments in decreasing order gives the Poisson–Dirichlet law $(L_1,L_2,\dots)$ with parameter one.`},
    {t:28.0,end:33.6,zh:String.raw`定理 1.1：对每个固定 $k\ge1$ 与每个有界连续函数 $F\colon[0,1]^k\to\mathbb R$，在普通等权平均下，$\frac1{\pi(x)-1}\sum_{3\le p\le x}F(V_1(p),\dots,V_k(p))$ 趋于 $\mathbb E F(L_1,\dots,L_k)$。没有大小偏置，$x$ 取任意实数。`,
     en:String.raw`Theorem 1.1: for every fixed $k\ge1$ and every bounded continuous $F\colon[0,1]^k\to\mathbb R$, under ordinary equal weighting, $\frac1{\pi(x)-1}\sum_{3\le p\le x}F(V_1(p),\dots,V_k(p))$ tends to $\mathbb E F(L_1,\dots,L_k)$. No size bias, and $x$ runs through all reals.`},

    {t:37.8,end:43.6,zh:String.raw`证明有两条解析输入。第一条是定理 3.1：一种只在「前驱一侧」带除子标记的 Type II 估计，也就是标记记录选定的小素因子；它允许把另一侧的一个素因子换成避开小素数的粗糙整数，并带上其局部密度。`,
     en:String.raw`The proof has two analytic inputs. The first is Theorem 3.1: a marked Type II estimate in which only the predecessor side carries divisor marks — weights recording selected small prime divisors. It lets a prime factor on the other side be replaced by a rough integer avoiding small primes, with its local density.`},
    {t:43.8,end:49.2,zh:String.raw`第二条是定理 6.1：两端都带标记的双向相关估计。把 S 的扩张图输入用在中心化长素因子统计量上，再证明所需的端点 Fourier 估计；小标记把困难频率限制到稀疏集合，长素多项式控制正元组项，有限除子模型控制常数项。`,
     en:String.raw`The second is Theorem 6.1: a two-sided correlation with marks at both endpoints. The dilation-graph inputs of S are applied to a centered long-prime divisor statistic, then new endpoint Fourier estimates are proved; a small mark restricts difficult frequencies to a sparse set, a long-prime polynomial controls the positive tuple term, and a finite divisor model controls the constant term.`},
    {t:49.4,end:55.8,zh:String.raw`两条估计在素数预处理处会合：先对 $u+1$ 做预筛，再用单向估计把复合项的素数槽换成粗糙槽；成功标记的项落入双向估计，而对不相交标记阵列做均方平均就把标记去掉，得到普通素数对的内部阶乘矩。`,
     en:String.raw`The two estimates meet at the prime stage: presieve $u+1$, then use the one-sided estimate to replace prime slots of composite terms by rough slots; successfully marked terms fall under the two-sided estimate, and a mean-square average over disjoint marking arrays removes the marks, yielding interior factorial moments for ordinary prime pairs.`},

    {t:59.8,end:66.2,zh:String.raw`第三幕的约定：$L=\log x$，粗筛截断 $W=\exp(L^{0.24})$，称整数为粗糙若它没有不超过 $W$ 的素因子。标记取自 $K$ 个对数波段 $\exp(L^{a_i})<p\le\exp(2L^{a_i})$，$0.1<a_i<0.2$；每个波段的倒数和 $V_i=\log2+o(1)$，权 $W(u)$ 被 $L$ 的固定 0 次幂控制。`,
     en:String.raw`Conventions for the third act: $L=\log x$, rough cutoff $W=\exp(L^{0.24})$, an integer being rough if it has no prime factor up to $W$. Marks live in $K$ log-bands $\exp(L^{a_i})<p\le\exp(2L^{a_i})$, $0.1<a_i<0.2$; each band has reciprocal sum $V_i=\log2+o(1)$, and the weight $W(u)$ is bounded by a fixed power of $L$.`},
    {t:66.4,end:73.2,zh:String.raw`定理 3.1 的机制：展开标记权 $\prod_i\omega_i(h)$，每组取一个素因子得 $b_0$，写 $mn-1=b_0h$；除去一组标记后用 Cauchy 不等式，把问题化成原始格向量之间的小行列式关系。对根平均时，指定射影直线出现的概率恰为 $1/(p+1)$。`,
     en:String.raw`Mechanism of Theorem 3.1: expand the marked weight $\prod_i\omega_i(h)$, select one prime from each group to form $b_0$, and write $mn-1=b_0h$; dividing out one tuple of marks and applying Cauchy's inequality reduces the problem to a small-determinant relation between primitive lattice vectors. Averaging over the root, a specified projective line has probability exactly $1/(p+1)$.`},
    {t:73.4,end:81.4,zh:String.raw`符号记忆把素因子在两次使用之间记住，使整除概率只付一次 $1/p$；再用秩展开恢复全局互异性：高秩提供许多点概率小因子，低秩只改变可忽略比例的边。结果是对任意固定 $D>0$ 有 $\ll XL^{-D}$，且所需 $K$ 与具体 $a_i$ 无关。`,
     en:String.raw`A signed memory records a prime between two uses so its divisibility probability is charged only once; a rank expansion then restores global distinctness: high rank supplies many small point-probability factors, while low rank alters only a negligible proportion of edges. The outcome is $\ll XL^{-D}$ for every fixed $D>0$, with the needed $K$ independent of the particular $a_i$.`},

    {t:85.8,end:92.2,zh:String.raw`第四幕把标记放到两端。取区间 $I_1,\dots,I_d$，下端至少 $x^\varepsilon$，上端乘积不超过 $x^{1-\varepsilon}$；让 $\ell=(\ell_1,\dots,\ell_d)$ 跑遍互异素数元组，记 $C_x$ 为倒数和、$F_x(n)$ 为带权中心化除子统计量。`,
     en:String.raw`The fourth act puts marks at both endpoints. Take intervals $I_1,\dots,I_d$ with lower endpoints at least $x^\varepsilon$ and the product of upper endpoints at most $x^{1-\varepsilon}$; let $\ell=(\ell_1,\dots,\ell_d)$ run over tuples of distinct primes, with $C_x$ the reciprocal sum and $F_x(n)$ the weighted centered divisor statistic.`},
    {t:92.4,end:99.2,zh:String.raw`定理 6.1：若 $G$ 在 $n$ 与 $n^*$ 上取值相同且 $|G|\le L^C\tau(n^*)^C$，则对任意固定紧支光滑 $\Psi$ 与 $A>0$，$\sum_{w\ge1}\frac{\Psi(w/x)}{w}F_x(w)G(w+1)W_1(w)W_1(w+1)\ll L^{-A}$。证明先用 S 的图输入得到任意对数节省，再区分原始项与比较项。`,
     en:String.raw`Theorem 6.1: if $G$ takes the same value at $n$ and $n^*$ with $|G|\le L^C\tau(n^*)^C$, then for every fixed smooth compactly supported $\Psi$ and every $A>0$, $\sum_{w\ge1}\frac{\Psi(w/x)}{w}F_x(w)G(w+1)W_1(w)W_1(w+1)\ll L^{-A}$. The proof first gets arbitrary log savings from the graph inputs of S, then separates raw and comparison terms.`},
    {t:99.4,end:107.4,zh:String.raw`两端除以公共素标记后，原始项就是单位平移相关；比较项带的是独立大组素数乘积的平移，用中心化的第一端点逐个界住，再相减恢复原始项。新端点估计随后处理频率：小标记制造稀疏性，长素多项式管正元组，有限除子模型管常数项。`,
     en:String.raw`After dividing common prime labels out of both endpoints, the raw term is the unit-shift correlation; comparison terms carry shifts that are products of independently sampled big-group primes, each bounded using the centered first endpoint, and subtraction recovers the raw term. The new endpoint estimates then handle frequencies: a small mark creates sparsity, the long-prime polynomial controls positive tuples, and a finite divisor model controls constant terms.`},

    {t:111.8,end:118.4,zh:String.raw`第五幕的入口是定理 7.1：对每个非负 $\Phi\in C_c^\infty((0,\infty))$，$\sum_{p}\Phi((p-1)/x)(f_x(p-1)-C_x)=o(x/\log x)$。这里 $f_x(u)$ 是素数槽指示量的和，$C_x$ 是它的倒数和极限；关键是把复合项打掉后只剩真正的素数平均。`,
     en:String.raw`The fifth act starts from Theorem 7.1: for every nonnegative $\Phi\in C_c^\infty((0,\infty))$, $\sum_{p}\Phi((p-1)/x)(f_x(p-1)-C_x)=o(x/\log x)$. Here $f_x(u)$ is the sum of prime-slot indicators and $C_x$ its reciprocal-sum limit; the point is that killing composite terms isolates the genuine prime average.`},
    {t:118.6,end:125.6,zh:String.raw`把 $p-1$ 的素因子看成带质量的球，质量为 $t=\log q/\log(p-1)$，总和为 1。固定 $d$，令 $\mu_{x,d}$ 为有序 $d$ 个互异球质量的期望计数测度；在开单纯形 $D_d=\{t_i>0,\ \sum t_i<1\}$ 的紧子集上，它收敛到密度 $\prod_i t_i^{-1}$。`,
     en:String.raw`View the prime factors of $p-1$ as balls with masses $t=\log q/\log(p-1)$, summing to one. For fixed $d$, let $\mu_{x,d}$ be the expected counting measure of ordered masses of $d$ distinct balls; on compact subsets of the open simplex $D_d=\{t_i>0,\ \sum t_i<1\}$ it converges to the density $\prod_i t_i^{-1}$.`},
    {t:125.8,end:133.6,zh:String.raw`然后做有放回不放回的「按质量大小偏置」抽样：第 $d$ 步联合密度为 $h_d(t)=\prod_{i=1}^d(1-t_1-\cdots-t_{i-1})^{-1}$。作变量替换 $A_i=t_i/(1-t_1-\cdots-t_{i-1})$，其 Jacobian 恰使 $h_d(t)\,dt=dA_1\cdots dA_d$，于是 $U_i=1-A_i$ 就给出折断碎片 $B_i$。总质量为 1 排除了边界逃逸，排序与二进分解则把结果推回任意实上端点。`,
     en:String.raw`Now sample successively without replacement, size-biased by mass: the joint density of the first $d$ draws is $h_d(t)=\prod_{i=1}^d(1-t_1-\cdots-t_{i-1})^{-1}$. Substituting $A_i=t_i/(1-t_1-\cdots-t_{i-1})$, the Jacobian gives $h_d(t)\,dt=dA_1\cdots dA_d$, so $U_i=1-A_i$ yields the stick fragments $B_i$. Total mass one rules out boundary escape, and sorting plus a dyadic decomposition promote the result to every real upper endpoint.`},

    {t:137.8,end:144.2,zh:String.raw`伴随手稿把同一套方法推进到三个算术结果。第一，Erdős 关于欧拉函数最大纤维的猜想：记 $g(n)=\#\{m\ge1:\varphi(m)=n\}$，对每个 $\varepsilon>0$，有无穷多个 $n$ 满足 $g(n)>n^{1-\varepsilon}$；而 $g(n)\ll_\eta n^{1+\eta}$，所以指数最优。`,
     en:String.raw`The companion manuscript pushes the same method to three arithmetic results. First, Erdős's conjecture on the largest fibers of Euler's totient: writing $g(n)=\#\{m\ge1:\varphi(m)=n\}$, for every $\varepsilon>0$ there are infinitely many $n$ with $g(n)>n^{1-\varepsilon}$, while $g(n)\ll_\eta n^{1+\eta}$, so the exponent is optimal.`},
    {t:144.4,end:150.8,zh:String.raw`第二，光滑前驱的定量下界：对每个固定 $0<\delta<1/4$，区间 $2x<p\le5x$ 中满足 $P^+(p-1)\le x^\delta$ 的素数至少有 $x^{1-o(1)}$ 个；更小的 $\delta$ 可通过缩小指数得到。此前 Baker–Harman 的阈值是 $0.2961$，Lichtman 是 $0.2844$；而 Dickman 律预测的是正比例，仍是更强的结论。`,
     en:String.raw`Second, a quantitative lower bound for smooth predecessors: for every fixed $0<\delta<1/4$, there are at least $x^{1-o(1)}$ primes $p$ in $2x<p\le5x$ with $P^+(p-1)\le x^\delta$; smaller $\delta$ follows by shrinking the exponent. Earlier thresholds were $0.2961$ (Baker–Harman) and $0.2844$ (Lichtman); the Dickman law predicts a positive proportion, which remains stronger.`},
    {t:151.0,end:157.4,zh:String.raw`第三，偶素因子个数的前驱：有无穷多个素数 $p$ 使 $p-1$ 平方自由且 $\Omega(p-1)$ 为偶数，等价于 $\mu(p-1)=1$。新的解析工作是允许长槽中放素数，并在两端保留同一个群支撑的 Liouville 符号；共享伸缩的符号在提升相关中按完全乘性抵消，再加素多项式估计与扭曲相关，得到非负选择权的 Type II 定理。`,
     en:String.raw`Third, predecessors with an even number of prime factors: infinitely many primes $p$ have $p-1$ squarefree with $\Omega(p-1)$ even, equivalently $\mu(p-1)=1$. The new analytic work allows a prime in the long slot and keeps the same group-supported Liouville sign at both endpoints; the sign of a shared dilation cancels by complete multiplicativity in the lifted correlation, and with the prime polynomial estimate and twisted correlation this gives a Type II theorem for the nonnegative parity-selecting weight.`},

    {t:161.8,end:168.2,zh:String.raw`把结果放在一起：定理 1.1 不仅证明最大素因子的边缘分布，而是给出 $p-1$ 素因子完整的极限分拆；它解决 Ford–Konyagin–Luca 猜想，也给出 Granville 对固定 $u$ 的光滑前驱渐近。方法的关键是两件独立输入：单向带标记 Type II 估计和双向标记相关。`,
     en:String.raw`Putting the results together: Theorem 1.1 proves not only the largest-factor marginal but the complete limiting partition of the prime factors of $p-1$; it resolves the Ford–Konyagin–Luca conjecture and yields Granville's fixed-$u$ asymptotics for smooth predecessors. The key is two independent inputs: a one-sided marked Type II estimate and a two-sided marked correlation.`},
    {t:168.4,end:174.6,zh:String.raw`与 Bharadwaj–Rodgers 的一般框架相比：在 Elliott–Halberstam 猜想下他们已得到完整律，无条件则只有水平 $1/2$ 与坐标和小于 $1/2$ 的相关；这里把内部统计推进到开单纯形的每个紧子集，再由概率论证控制边界，所有光滑性参数在 $x$ 增大时固定。`,
     en:String.raw`Compared with the general framework of Bharadwaj–Rodgers: under Elliott–Halberstam they already get the full law, while unconditionally they have level $1/2$ and correlations supported where the sum of log coordinates is less than $1/2$. Here interior statistics reach every compact subset of the open simplex, boundary is controlled probabilistically, and all smoothness parameters stay fixed as $x$ grows.`},
    {t:174.8,end:179.4,zh:String.raw`边界也要说清：结论只在普通等权素数平均下陈述，最大素因子的固定 $u$ 渐近由 Dickman 律给出；这套扩张图输入同时服务于三个伴随结果。该结果家族暂无 Lean 形式化，手稿是未经同行评议的原始研究数据。`,
     en:String.raw`Limits of the claim: the theorem is stated only for ordinary equal-weight prime averages, and the fixed-$u$ largest-factor asymptotic comes from the Dickman law; the dilation-graph inputs also serve the three companion results. This result family has no Lean formalization yet, and the manuscripts are non-peer-reviewed raw research data.`}
  ],
  scenes:[
    /* 序幕 */
    {t0:0,draw(lt){
      ctx.save();ctx.globalAlpha=.08*fadeIn(lt,0,.7);
      ctx.font=`italic 400 220px ${NUMF}`;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('PD(1)',960,560);ctx.restore();
      txt('论文讲解 · 011',960,286,{size:22,color:C.accent,weight:700,ls:8,align:'center'});
      line(760,318,1160,318,1,C.ink,.35*fadeIn(lt,.2,.7));
      titleRise('素数前驱的随机分拆',960,452,78,lt,.15,{ls:.05});
      txt2('THE POISSON–DIRICHLET LAW FOR PRIME PREDECESSORS',960,524,{size:20,color:C.soft,ls:4,align:'center',alpha:fadeIn(lt,.4,.6)});
      const mp=fadeIn(lt,.8,.6);
      rect(540,572,840,58,{stroke:C.ink,lw:1.2,alpha:mp});
      txt2('011 · 解析数论 / 素数前驱 · 2026-09-24',960,611,{size:22,align:'center',alpha:mp});
      txt2('把 p−1 的素因子按对数排序，其质量分布收敛到 PD(1)',960,714,{size:27,color:C.soft,align:'center',alpha:fadeIn(lt,1.2,.6)});
    }},
    /* 第一幕 · 主定理 */
    {t0:12,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[1]);return;}
      const cl=lt-3.6;
      // 顶：定义
      rect(160,168,1590,148,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,148,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('PRIME PREDECESSORS · ORDERED LOG MASSES',192,204,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`p-1=q_1(p)\cdots q_r(p),\qquad q_1(p)\ge q_2(p)\ge\cdots,\qquad V_j(p)=\frac{\log q_j(p)}{\log(p-1)}`,192,252,{size:24,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`V_1(p)\ge V_2(p)\ge\cdots,\qquad \sum_{j\ge1}V_j(p)=1`,192,292,{size:21,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：折断
      cardFrame(160,336,780,242,cl,1.0,{label:'THE LIMIT OBJECT · STICK-BREAKING'});
      mtex(String.raw`U_1,U_2,\dots\ \text{iid}\sim\mathrm{Unif}(0,1)`,190,414,{size:20,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`B_1=1-U_1,\qquad B_j=\Bigl(\prod_{i<j}U_i\Bigr)(1-U_j)`,190,456,{size:23,color:C.accent,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`(L_1,L_2,\dots)=\text{递减重排}(B_1,B_2,\dots)\sim\mathrm{PD}(1)`,190,500,{size:19,alpha:fadeIn(cl,1.5,.5)});
      txt2('碎片总和为 1；递减重排让它成为单位质量的分拆',190,540,{size:17,color:C.soft,alpha:fadeIn(cl,1.7,.5)});
      // 右：定理
      cardFrame(970,336,780,242,cl,2.0,{accent:true,label:'THEOREM 1.1'});
      mtex(String.raw`\lim_{x\to\infty}\frac1{\pi(x)-1}\sum_{3\le p\le x}F\bigl(V_1(p),\dots,V_k(p)\bigr)=\mathbb E F(L_1,\dots,L_k)`,1000,418,{size:19,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`k\ge1\ \text{固定};\quad F\colon[0,1]^k\to\mathbb R\ \text{有界连续}`,1000,462,{size:18,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`\text{普通等权素数平均};\quad x\to\infty\ \text{取遍实数}`,1000,496,{size:18,color:C.soft,alpha:fadeIn(cl,2.45,.5)});
      txt2('解决 Ford–Konyagin–Luca 猜想 5（联合分布版）',1000,540,{size:18,color:C.accent,weight:700,alpha:fadeIn(cl,2.6,.5)});
      // 底条
      rect(160,600,1590,100,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\text{猜想：}\#\{p\le x:P^+(p-1)\le x^{1/u}\}\sim\pi(x)\rho(u)\quad(u\ge1\ \text{固定});\quad \rho:[0,1]\equiv1,\ u\rho'(u)+\rho(u-1)=0`,192,650,{size:19,color:C.teal,alpha:fadeIn(cl,3.0,.5)});
      txt2('定理 1.1 蕴含固定 u 的 Dickman 渐近，但结论强得多：全部有限联合分布',192,682,{size:18,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
    }},
    /* 第二幕 · 两条解析输入 */
    {t0:34,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[2]);return;}
      const cl=lt-3.6;
      // 顶：新分析输入
      rect(160,168,1590,138,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,138,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('THE ONLY NEW ANALYTIC INPUT · THEOREM 3.1',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\sum_{m,n}\alpha_m\beta_n F(mn-1)W(mn-1)\ll XL^{-D}`,192,244,{size:25,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`H_m,H_n\ge x^\delta,\ X=H_mH_n\asymp x;\quad F(ph)=F(h)\ \text{对组内素数};\quad \alpha_m\ \text{素数减粗糙},\ \beta_n\ \text{粗糙}`,192,284,{size:17,color:C.soft,alpha:fadeIn(cl,.75,.5)});
      // 两列输入
      const bx=[160,970];
      rect(bx[0],322,780,112,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,.9,.5)});
      txt2('DETERMINANT GRAPH & SIGNED MEMORY · §§3–4',190,354,{size:16,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,1.0,.5)});
      txt2('Cauchy → 小行列式 → 原始格向量 → 交换符号记忆 → 主项估计 §5',190,392,{size:19,weight:700,alpha:fadeIn(cl,1.1,.5)});
      rect(bx[1],322,780,112,{fill:'rgba(246,239,223,.85)',stroke:C.line,lw:1.2,alpha:fadeIn(cl,1.3,.5)});
      txt2('DILATION-GRAPH INPUTS & ENDPOINTS · §6',1000,354,{size:16,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,1.4,.5)});
      txt2('扩张图传递 + 端点 Fourier 估计 → 双向相关定理 6.1',1000,392,{size:19,weight:700,alpha:fadeIn(cl,1.5,.5)});
      arrow(550,438,550,472,cl,1.7,{color:C.teal,lw:2});
      arrow(1360,438,1360,472,cl,1.7,{color:C.teal,lw:2});
      // 中：两相关
      rect(160,474,1590,96,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,2.0,.5)});
      mtex(String.raw`\textbf{ONE-SIDED}\ \text{Thm 3.1}:\ \alpha_m\ \text{带标记}\ \longrightarrow\ \text{替换另一端的素数槽}`,190,514,{size:21,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`\textbf{TWO-SIDED}\ \text{Thm 6.1}:\ \text{两端带标记}\ \longrightarrow\ \text{中心化长素因子统计}\ \ll L^{-A}`,190,548,{size:21,alpha:fadeIn(cl,2.25,.5)});
      arrow(960,572,960,604,cl,2.5,{color:C.teal,lw:2});
      // 下：提取
      rect(160,606,1590,94,{fill:'rgba(246,239,223,.9)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,2.8,.5)});
      txt2('PRESIEVE, REPLACE PRIME SLOTS, AVERAGE THE MARKS → INTERIOR MOMENTS · THEOREM 7.1',192,640,{size:16,color:C.accent,weight:700,ls:1.5,alpha:fadeIn(cl,2.9,.5)});
      mtex(String.raw`\text{复合项用 3.1 换成粗糙槽}\ \Rightarrow\ \text{成功标记落入 6.1}\ \Rightarrow\ \text{不相交标记阵列均方平均去掉权重}`,192,676,{size:20,alpha:fadeIn(cl,3.0,.5)});
      arrow(960,702,960,726,cl,3.3,{color:C.teal,lw:2});
      txt2('→ 大小偏置抽样 + 全质量 1 + 递减重排 → PD(1) 极限（定理 1.1）',960,750,{size:21,color:C.accent,weight:700,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }},
    /* 第三幕 · 定理 3.1 */
    {t0:56,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[3]);return;}
      const cl=lt-3.6;
      // 顶：约定
      rect(160,168,1590,132,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,132,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('CONVENTIONS · MARKING BANDS · ROUGH CUTOFF',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`L=\log x,\quad W=\exp(L^{0.24}),\quad P^-(m)>W\iff m\ \text{rough}`,192,244,{size:21,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`K\ \text{bands}\ \mathcal P_i=\{\exp(L^{a_i})<p\le\exp(2L^{a_i})\},\ 0.1<a_i<0.2;\quad V_i=\sum_{p\in\mathcal P_i}\frac1p=\log2+o(1)`,192,282,{size:18,color:C.soft,alpha:fadeIn(cl,.8,.5)});
      // 左：筛
      cardFrame(160,320,780,232,cl,1.0,{label:'SIEVE THE PRIME, REPLACE THE OTHER SIDE'});
      mtex(String.raw`\alpha_m=\mu_{\mathrm{iv}}\Bigl(1_{m\ \mathrm{prime}}-\frac{1_{m\ \mathrm{rough}}}{V(W)\log m}\Bigr),\qquad |v|\le L^C`,190,398,{size:18,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\text{素数检测的标准分解：素数项留下，粗糙项带走局部密度}`,190,436,{size:18,color:C.soft,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`\text{另一端的素数可换成粗糙整数}\ \beta_n\ \text{，误差 }O(XL^{-A})`,190,472,{size:19,color:C.accent,alpha:fadeIn(cl,1.5,.5)});
      txt2('K 重标记只付 L 的固定幂；q 选 1/2 即可',190,512,{size:17,color:C.soft,alpha:fadeIn(cl,1.65,.5)});
      // 右：几何
      cardFrame(970,320,780,232,cl,2.0,{accent:true,label:'CAUCHY & PRIMITIVE LATTICE VECTORS'});
      mtex(String.raw`\prod_i\omega_i(h):\ \text{每组取一个素因子}\ \to\ b_0,\quad mn-1=b_0h`,1000,398,{size:18,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`\text{除去一组标记，Cauchy 给出原始格向量的小行列式关系}`,1000,434,{size:18,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`\text{根平均：指定射影直线出现概率}=1/(p+1)`,1000,470,{size:19,color:C.accent,alpha:fadeIn(cl,2.45,.5)});
      txt2('行列式与插值：避开例外比例 {1, ε, ε⁻¹}',1000,512,{size:17,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      // 底：记忆与秩
      rect(160,572,1590,174,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\textbf{SIGNED MEMORY}\ \text{：素因子跨越两次使用的间隙被记住，整除概率只付一次；物理状态 = 整数 + 有序活跃素数表 + 原始格向量}`,192,612,{size:19,alpha:fadeIn(cl,3.1,.5)});
      mtex(String.raw`\textbf{RANK EXPANSION}\ \text{：按独立等式约束的秩 }r\text{ 分组——高秩给出 }\prod p^{-1}\text{ 节省；低秩只改变可忽略比例的边，}\Rightarrow\ \text{全局互异}`,192,648,{size:19,alpha:fadeIn(cl,3.3,.5)});
      mtex(String.raw`\text{结论：对每个固定 }D>0,\quad \sum_{m,n}\alpha_m\beta_n F(mn-1)W(mn-1)\ll XL^{-D}\text{，所需 }K\text{ 与 }a_i\text{ 无关}`,192,690,{size:20,color:C.accent,alpha:fadeIn(cl,3.5,.5)});
      mtex(String.raw`\text{独立于标记数目的精度是这一步最昂贵的部分：标记波段可以任意多，但只损失固定对数幂}`,192,722,{size:17,color:C.soft,alpha:fadeIn(cl,3.65,.5)});
    }},
    /* 第四幕 · 定理 6.1 */
    {t0:82,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[4]);return;}
      const cl=lt-3.6;
      // 顶：槽与统计量
      rect(160,168,1590,144,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,144,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('LONG-PRIME SLOTS & CENTERED DIVISOR STATISTIC',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\ell_i\in I_i,\ \min I_i\ge x^\varepsilon,\ \prod_i\max I_i\le x^{1-\varepsilon};\quad \ell=\ell_1\cdots\ell_d,\ \ell_i\ \text{distinct}`,192,244,{size:19,alpha:fadeIn(cl,.6,.5)});
      mtex(String.raw`C_x=\sum_{\ell}\frac{1}{\ell_1\cdots\ell_d},\qquad F_x(n)=W(n)\Bigl(\sum_{\ell}1_{\ell\mid n}-C_x\Bigr)`,192,284,{size:20,color:C.accent,alpha:fadeIn(cl,.8,.5)});
      // 定理条
      rect(160,328,1590,132,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`\textbf{THEOREM 6.1}\quad G(n)=G(n^*),\ |G(n)|\le L^C\tau(n^*)^C;\quad \Psi\ \text{fixed smooth, compact support}`,192,368,{size:18,color:C.accent,alpha:fadeIn(cl,1.2,.5)});
      mtex(String.raw`\sum_{w\ge1}\frac{\Psi(w/x)}{w}F_x(w)G(w+1)W_1(w)W_1(w+1)\ll_A L^{-A}`,192,420,{size:25,alpha:fadeIn(cl,1.4,.5)});
      // 左：两阶段
      cardFrame(160,480,780,176,cl,1.8,{label:'FROM GRAPH INPUTS TO THE RAW TERM'});
      mtex(String.raw`\text{S 的图输入先给任意对数节省；两端除以公共素标记}`,190,548,{size:18,alpha:fadeIn(cl,1.9,.5)});
      mtex(String.raw`\text{原始项：单位平移相关；比较项：独立大组素数乘积的平移}`,190,582,{size:17,color:C.soft,alpha:fadeIn(cl,2.05,.5)});
      mtex(String.raw`\text{用中心化第一端点逐个界住比较项，再相减恢复原始项}`,190,616,{size:18,color:C.soft,alpha:fadeIn(cl,2.2,.5)});
      // 右：端点估计
      cardFrame(970,480,780,176,cl,2.5,{accent:true,label:'NEW ENDPOINT ESTIMATES'});
      txt2('小标记 ⇒ 困难频率落进稀疏集合',1000,548,{size:19,weight:700,alpha:fadeIn(cl,2.6,.5)});
      txt2('长素多项式 ⇒ 正元组项；有限除子模型 ⇒ 常数项',1000,582,{size:18,color:C.soft,alpha:fadeIn(cl,2.75,.5)});
      txt2('局部 Fourier 能量 + 特征–Mellin 偏差 → 端点估计',1000,616,{size:18,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      // 底
      rect(160,676,1590,78,{fill:'rgba(46,90,102,.07)',stroke:C.teal,lw:1.2,alpha:fadeIn(cl,3.2,.5)});
      txt2('路线：预筛 u+1 → 复合项经 3.1 换槽 → 成功标记落入 6.1 → 对不相交标记阵列平均 → 内部矩定理 7.1',960,722,
        {size:20,weight:700,color:C.teal,align:'center',alpha:fadeIn(cl,3.3,.5)});
    }},
    /* 第五幕 · 内部矩到全律 */
    {t0:108,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[5]);return;}
      const cl=lt-3.6;
      // 顶：定理 7.1
      rect(160,168,1590,126,{fill:'rgba(246,239,223,.92)',stroke:C.ink,lw:1.4,alpha:fadeIn(cl,.3,.5)});
      rect(160,168,5,126,{fill:C.accent,alpha:fadeIn(cl,.3,.5)});
      txt2('INTERIOR PRIME STATISTIC · THEOREM 7.1',192,202,{size:17,color:C.accent,weight:700,ls:2,alpha:fadeIn(cl,.4,.5)});
      mtex(String.raw`\sum_{p\ \mathrm{prime}}\Phi\bigl((p-1)/x\bigr)\bigl(f_x(p-1)-C_x\bigr)=o(x/\log x)\qquad(\Phi\in C_c^\infty((0,\infty)),\ \Phi\ge0)`,192,250,{size:20,alpha:fadeIn(cl,.6,.5)});
      // 左：阶乘测度
      cardFrame(160,314,780,222,cl,1.0,{label:'FACTORIAL MEASURES IN THE OPEN SIMPLEX'});
      mtex(String.raw`\text{球}=p-1\text{ 的素因子（计重数）；质量 }t=\log q/\log(p-1),\ \sum t_i=1`,190,388,{size:17,alpha:fadeIn(cl,1.1,.5)});
      mtex(String.raw`D_d=\{t\in(0,1)^d:\ \sum_i t_i<1\};\quad \mu_{x,d}\ \text{有序 }d\text{ 个互异球的期望计数测度}`,190,424,{size:17,color:C.soft,alpha:fadeIn(cl,1.25,.5)});
      mtex(String.raw`\int_{D_d}\varphi\,d\mu_{x,d}\ \longrightarrow\ \int_{D_d}\varphi(t)\prod_{i=1}^d\frac{dt_i}{t_i}`,190,472,{size:21,color:C.accent,alpha:fadeIn(cl,1.45,.5)});
      txt2('对每个紧支光滑 φ；先在矩形上用素数槽，再取极限',190,512,{size:17,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      // 右：大小偏置
      cardFrame(970,314,780,222,cl,2.0,{accent:true,label:'SIZE-BIASED SAMPLING'});
      mtex(String.raw`w_d(t)=\prod_{i=1}^d\frac{t_i}{1-t_1-\cdots-t_{i-1}},\qquad h_d(t)=\prod_{i=1}^d\frac{1}{1-t_1-\cdots-t_{i-1}}`,1000,384,{size:17,alpha:fadeIn(cl,2.1,.5)});
      mtex(String.raw`A_i=\frac{t_i}{1-t_1-\cdots-t_{i-1}},\quad t_i=A_i\prod_{r<i}(1-A_r)`,1000,424,{size:18,color:C.soft,alpha:fadeIn(cl,2.3,.5)});
      mtex(String.raw`h_d(t)\,dt=dA_1\cdots dA_d;\qquad U_i=1-A_i\ \Longrightarrow\ B_i=\Bigl(\prod_{r<i}U_r\Bigr)(1-U_i)`,1000,472,{size:18,color:C.accent,alpha:fadeIn(cl,2.5,.5)});
      txt2('内部矩乘以 w_d 即为大小偏置抽样的前 d 步分布',1000,512,{size:17,color:C.soft,alpha:fadeIn(cl,2.65,.5)});
      // 底：边界、排序、素数平均
      rect(160,560,1590,176,{fill:'rgba(181,72,44,.07)',stroke:C.accent,lw:1.5,alpha:fadeIn(cl,3.0,.5)});
      mtex(String.raw`\textbf{NO BOUNDARY ESCAPE}\quad \int\chi h_d\,dt>1-\eta\ \Rightarrow\ \text{质量在 }D_d\text{ 内；边界、耗尽与补零合计 }<2\eta`,192,602,{size:18,alpha:fadeIn(cl,3.1,.5)});
      mtex(String.raw`\textbf{SORTING}\quad 0\le V_i-S_{d,i}\le r\ (r=\text{未选质量})\ \Rightarrow\ \text{Markov + 连续性把 }T_{x,i}\text{ 推到递减重排}`,192,640,{size:18,color:C.soft,alpha:fadeIn(cl,3.3,.5)});
      mtex(String.raw`\text{先在二进区间 }(x,2x]\text{ 证明，再用 }J_0\text{ 个二进块覆盖 }(X/2^{J_0},X]\text{，最后让 }J_0\to\infty`,192,678,{size:17,color:C.soft,alpha:fadeIn(cl,3.45,.5)});
      mtex(String.raw`\Rightarrow\ \frac1{\pi(X)-1}\sum_{3\le p\le X}F(V_1(p),\dots,V_k(p))\to\mathbb E F(L_1,\dots,L_k)`,192,714,{size:19,color:C.accent,alpha:fadeIn(cl,3.6,.5)});
    }},
    /* 第六幕 · 伴随结果 */
    {t0:134,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[6]);return;}
      const cl=lt-3.6;
      // 左：欧拉函数纤维
      cardFrame(160,168,780,250,cl,.3,{label:'ERDŐS TOTIENT FIBERS · THEOREM 1.1'});
      mtex(String.raw`g(n)=\#\{m\ge1:\varphi(m)=n\}`,190,248,{size:22,alpha:fadeIn(cl,.5,.5)});
      mtex(String.raw`\forall\varepsilon>0,\quad \exists\ \text{无穷多 }n:\ g(n)>n^{1-\varepsilon}`,190,296,{size:22,color:C.accent,alpha:fadeIn(cl,.7,.5)});
      mtex(String.raw`g(n)\ll_\eta n^{1+\eta}\quad\Rightarrow\quad \text{指数 }1\text{ 最优（Pomerance: }C=1\text{）}`,190,336,{size:18,color:C.soft,alpha:fadeIn(cl,.85,.5)});
      txt2('转移：许多光滑前驱素数 → 乘积凑同一 φ 值',190,376,{size:18,weight:700,alpha:fadeIn(cl,1.0,.5)});
      // 右：光滑前驱
      cardFrame(970,168,780,250,cl,1.2,{accent:true,label:'SMOOTH PREDECESSORS · THEOREM 1.2'});
      mtex(String.raw`\#\{p\ \mathrm{prime}:2x<p\le5x,\ P^+(p-1)\le x^\delta\}\ge x^{1-o(1)}`,1000,246,{size:19,alpha:fadeIn(cl,1.3,.5)});
      mtex(String.raw`0<\delta<1/4\ \text{固定};\quad \text{每个固定 }\delta>0\text{ 由缩小指数得到}`,1000,284,{size:17,color:C.soft,alpha:fadeIn(cl,1.45,.5)});
      mtex(String.raw`\text{此前：}0.2961\ (\text{Baker–Harman}),\quad 0.2844\ (\text{Lichtman})`,1000,320,{size:17,color:C.soft,alpha:fadeIn(cl,1.6,.5)});
      mtex(String.raw`\text{Dickman 律预测正比例}\quad \Rightarrow\ \text{仍是更强且未解的目标}`,1000,356,{size:17,color:C.accent,alpha:fadeIn(cl,1.75,.5)});
      // 下：奇偶
      cardFrame(160,442,1590,206,cl,2.3,{label:'EVEN NUMBER OF PRIME FACTORS · COMPANION THEOREM 1.1'});
      mtex(String.raw`\exists\ \text{无穷多素数 }p:\ p-1\ \text{平方自由，}\ \Omega(p-1)\ \text{为偶数}\ \iff\ \mu(p-1)=1`,192,520,{size:24,color:C.accent,alpha:fadeIn(cl,2.4,.5)});
      mtex(String.raw`\text{新工作：长槽放素数}\ +\ \text{两端同一群支撑 Liouville 符号};\ \text{共享伸缩的符号在提升相关中按完全乘性抵消}`,192,560,{size:18,alpha:fadeIn(cl,2.55,.5)});
      mtex(String.raw`\text{素多项式估计 + 扭曲相关（定理 4.1）}\Rightarrow\ \text{非负选择权的 Type II 定理}\Rightarrow\ \text{平衡半素数上界留下正素数质量}`,192,596,{size:17,color:C.soft,alpha:fadeIn(cl,2.7,.5)});
      txt2('平方自由条件消除「按重数 / 按不同素因子」两种计数约定的歧义',192,630,{size:17,color:C.soft,alpha:fadeIn(cl,2.85,.5)});
      txt2('同一扩张图传递与理想核机器服务于三篇手稿，最后一步计数转移是 Erdős–Pomerance 方法',960,682,{size:18,weight:700,color:C.teal,align:'center',alpha:fadeIn(cl,3.1,.5)});
    }},
    /* 尾声 */
    {t0:158,draw(lt){
      if(lt<3.6){chapterPlate(lt,STORY.chapters[7]);return;}
      const cl=lt-3.6;
      cardFrame(160,168,780,246,cl,.3,{label:'WHAT IS NOW PROVED'});
      mtex(String.raw`(V_1(p),\dots,V_k(p))\ \Longrightarrow\ (L_1,\dots,L_k)\sim\mathrm{PD}(1)`,190,242,{size:21,color:C.accent,alpha:fadeIn(cl,.5,.5)});
      txt2('对 p−1 的完整素因子分拆，不只是最大素因子',190,282,{size:17,color:C.soft,alpha:fadeIn(cl,.7,.5)});
      mtex(String.raw`\#\{p\le x:P^+(p-1)\le x^{1/u}\}\sim\pi(x)\rho(u)\quad(u\ge1\ \text{固定})`,190,322,{size:17,alpha:fadeIn(cl,.85,.5)});
      txt2('解决 Ford–Konyagin–Luca 猜想 5 与 Granville 的固定 u 预测',190,360,{size:17,color:C.soft,alpha:fadeIn(cl,1.0,.5)});
      cardFrame(970,168,780,246,cl,1.3,{accent:true,label:'HOW IT WORKS'});
      txt2('① 定理 3.1：单端标记 Type II（小行列式 + 符号记忆）',1000,240,{size:17,weight:700,alpha:fadeIn(cl,1.4,.5)});
      txt2('② 定理 6.1：双端标记相关（扩张图 + 端点 Fourier）',1000,278,{size:17,weight:700,alpha:fadeIn(cl,1.55,.5)});
      txt2('③ 定理 7.1：预筛 + 换槽 + 标记平均 → 内部矩',1000,316,{size:17,weight:700,alpha:fadeIn(cl,1.7,.5)});
      txt2('④ 第八节：阶乘测度 → 大小偏置 → 边界与排序 → 全律',1000,354,{size:17,weight:700,alpha:fadeIn(cl,1.85,.5)});
      // 三卡
      cardFrame(160,442,510,176,cl,2.3,{label:'OUTCOME'});
      txt2('PD(1) · p−1 全联合极限',190,518,{size:18,weight:700,alpha:fadeIn(cl,2.4,.5)});
      txt2('欧拉纤维 · 光滑前驱 · 偶 Ω 前驱',190,552,{size:16,color:C.soft,alpha:fadeIn(cl,2.5,.5)});
      txt2('偶 Ω(p−1) 无穷多 · μ(p−1)=1',190,584,{size:16,color:C.soft,alpha:fadeIn(cl,2.6,.5)});
      cardFrame(700,442,510,176,cl,2.6,{label:'SCOPE'});
      txt2('普通等权素数平均',730,518,{size:18,weight:700,alpha:fadeIn(cl,2.7,.5)});
      txt2('所有光滑性参数固定；x 取任意实数',730,552,{size:16,color:C.soft,alpha:fadeIn(cl,2.8,.5)});
      txt2('3 篇手稿 · 2026-09-17 / 09-24',730,584,{size:16,color:C.soft,alpha:fadeIn(cl,2.9,.5)});
      cardFrame(1240,442,510,176,cl,2.9,{label:'FORMALIZATION'});
      txt2('暂无 Lean 形式化',1270,518,{size:18,weight:700,color:C.accent,alpha:fadeIn(cl,3.0,.5)});
      txt2('lean/docs 无 011 条目',1270,552,{size:16,color:C.soft,f:MONOF,alpha:fadeIn(cl,3.1,.5)});
      txt2('原始研究数据 · 未经同行评议',1270,584,{size:16,color:C.soft,alpha:fadeIn(cl,3.2,.5)});
      txt2('openai/math · 011 · Prime-factor statistics of p−1 · 2026-09-24',960,700,
        {size:17,color:C.soft,align:'center',alpha:fadeIn(cl,3.5,.5)});
    }}
  ]
};
