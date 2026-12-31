// 第4章 频率域滤波（大纲第4章；教材第4章 p152–227）
window.KB_CH4 = {
  id: "ch4", no: 4, title: "频率域滤波",
  objective: "了解傅里叶变换与频率域概念；掌握常用平滑与锐化滤波器的设计方法；理解 DFT 性质、卷积定理与空间/频域滤波的对应关系。",
  sections: [
    {
      id: "ch4-1", title: "傅里叶变换基础", level: "理解",
      points: [
        {
          id: "c4-1-1", title: "傅里叶分析核心思想", level: "了解",
          definition: "任何周期重复的函数都可表示为不同频率正弦、余弦之和，每一项乘以不同系数（傅里叶级数）；非周期函数的推广即傅里叶变换。傅里叶变换的变量是频率（Hz），不是角频率。",
          bullets: ["冲激（δ）具有取样（筛选）性质：∫δ(x−a)g(x)dx = g(a)。"],
          summary: "周期函数可表示为不同频率正弦、余弦之和（傅里叶级数），非周期函数的推广即傅里叶变换；变换变量是频率；冲激 δ 具有取样（筛选）性质。",
          relations: ["离散傅里叶变换", "卷积定理"],
          sources: [
            { type: "PPT课件", file: "Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", loc: "p4,10" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p154–157" }
          ]
        },
        {
          id: "c4-1-2", title: "取样、奈奎斯特定理与混叠", level: "掌握",
          definition: "取样是用冲激串对连续函数采样；取样后信号的频谱是原频谱以 1/ΔT 为间隔的重复。为避免混叠，取样频率应满足奈奎斯特准则（高于信号最高频率的两倍）。",
          bullets: [
            "欠采样出现混叠；临界采样以奈奎斯特频率取样，过采样高于奈奎斯特频率。",
            "在正确取样前提下，连续信号可由样本完美重建；混叠时重建不正确。",
            "图像处理中周期性/近似周期性场景（重叠网格、扫描网点）采样会产生莫尔条纹，是混叠的一种表现。"
          ],
          summary: "周期信号可分解为不同频率正弦、余弦的叠加，系数由正交积分求得；是频域分析的基础。",
          relations: ["离散傅里叶变换", "空间分辨率"],
          pitfalls: ["混叠是取样不足造成的不可恢复失真；印刷品扫描出现的莫尔条纹即属此类。"],
          sources: [
            { type: "PPT课件", file: "Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", loc: "p14–21,50–56" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p160–167" }
          ]
        }
      ]
    },
    {
      id: "ch4-2", title: "离散傅里叶变换", level: "掌握",
      points: [
        {
          id: "c4-2-1", title: "一维 DFT 与 IDFT", level: "掌握",
          definition: "长度为 N 的离散信号 f[n]，其 DFT 在 N 个频率点取值得到离散谱；DFT 以 N 为周期（复指数周期性）。IDFT 由复指数求和性质得到。",
          formulas: [
            { expr: "F(u) = Σ(n=0…N−1) f[n]·exp(−j2πun/N)", latex: "F(u)=\\sum_{n=0}^{N-1}f[n]\\,e^{-j2\\pi un/N}", meaning: "一维离散傅里叶变换" },
            { expr: "f[n] = (1/N) Σ(u=0…N−1) F(u)·exp(j2πun/N)", latex: "f[n]=\\frac{1}{N}\\sum_{u=0}^{N-1}F(u)\\,e^{j2\\pi un/N}", meaning: "一维逆离散傅里叶变换" }
          ],
          summary: "长度 N 的离散信号在 N 个频率点得到离散谱；DFT 以 N 为周期，IDFT 由复指数求和性质还原信号。",
          relations: ["二维 DFT", "循环卷积"],
          sources: [
            { type: "PPT课件", file: "Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", loc: "p22–29" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p168" }
          ]
        },
        {
          id: "c4-2-2", title: "二维 DFT", level: "掌握",
          definition: "大小 M×N 的图像 f[m,n] 的二维 DFT 与 IDFT；一维 DFT 的所有性质在二维都成立。二维冲激串、二维连续函数的傅里叶变换可分离。",
          bullets: [
            "可分离性：二维 DFT 可分解为两次一维 DFT 计算。",
            "例：f(x,y)=δ(x) 的变换为垂直于 x 轴的直条；f(x,y)=δ(x−y) 的变换为直线 μ+v=0。"
          ],
          formulas: [
            { expr: "F(u,v) = Σ(m=0…M−1) Σ(n=0…N−1) f[m,n]·exp(−j2π(mu/M + nv/N))", latex: "F(u,v)=\\sum_{m=0}^{M-1}\\sum_{n=0}^{N-1}f[m,n]\\,e^{-j2\\pi(mu/M+nv/N)}", meaning: "二维离散傅里叶变换" },
            { expr: "f[m,n] = (1/MN) Σ(u=0…M−1) Σ(v=0…N−1) F(u,v)·exp(j2π(mu/M + nv/N))", latex: "f[m,n]=\\frac{1}{MN}\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}F(u,v)\\,e^{j2\\pi(mu/M+nv/N)}", meaning: "二维逆 DFT" }
          ],
          summary: "一维 DFT 的所有性质在二维都成立；二维 DFT 可分离为两次一维 DFT 计算；可借助 δ 函数的变换理解频谱的几何形态。",
          relations: ["一维 DFT", "卷积定理"],
          sources: [
            { type: "PPT课件", file: "Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", loc: "p41–47,61" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p171–178" }
          ]
        },
        {
          id: "c4-2-3", title: "二维 DFT 的性质", level: "掌握",
          definition: "DFT 具有周期性、平移与旋转、对称性、频谱与相角分离等性质；图像在空间域平移，其频谱幅度不变，只改变相角。",
          bullets: [
            "周期性：DFT 覆盖 [0,M−1]，是两个背靠背的半周期；中心化后 F(0,0) 位于 (M/2,N/2)。",
            "平移：空间域平移对应频域乘复指数，幅度谱不变。",
            "幅度谱（频谱）反映各分量强度分布，相角反映结构信息。"
          ],
          summary: "DFT 具有周期性、平移与旋转、对称性、幅相分离等性质；空间域平移只改变相角、幅度谱不变；中心化后直流分量位于谱中心。",
          relations: ["二维 DFT", "频域中心化"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p8–15" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p178–187" }
          ]
        },
        {
          id: "c4-2-4", title: "循环移位、循环卷积与线性卷积", level: "掌握",
          definition: "循环移位是模 N 的移位，保证信号长度保持 N；循环卷积 g[n]=f[n]ⓗh[n] 使用循环移位。DFT 把循环卷积转为逐元素乘积。",
          bullets: [
            "线性卷积长度为 N1+N2−1。",
            "若把信号零填充到长度 N=N1+N2−1（二维 (M1+M2−1)×(N1+N2−1)），则循环卷积等于线性卷积，且 DFT 乘积的 IDFT 就是线性卷积结果。",
            "卷积定理：空间域卷积 ↔ 频率域逐元素乘积 G(u,v)=H(u,v)F(u,v)。"
          ],
          formulas: [
            { expr: "f * h ⟺ F · H", latex: "f*h \\Longleftrightarrow F\\cdot H", meaning: "卷积定理：空间域卷积对应频域乘积" },
            { expr: "N ≥ N1 + N2 − 1", latex: "N\\ge N_1+N_2-1", meaning: "零填充长度足够时循环卷积等价于线性卷积" }
          ],
          summary: "二维 DFT 可沿行、列各做一次一维 DFT；中心平移使直流分量位于谱图中心。",
          relations: ["线性卷积", "循环卷积", "相关与卷积"],
          pitfalls: ["DFT 直接得到的是循环卷积；零填充不足会发生时间混叠，结果不等于线性卷积。"],
          sources: [
            { type: "PPT课件", file: "Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", loc: "p30–40,62" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p188" }
          ]
        }
      ]
    },
    {
      id: "ch4-3", title: "频率域滤波基础", level: "掌握",
      points: [
        {
          id: "c4-3-1", title: "频域滤波步骤与模型", level: "掌握",
          definition: "频域滤波三步：计算图像 DFT 得到 F(u,v)；将 F 与滤波函数 H(u,v) 相乘；对结果做逆 DFT。基本模型 G(u,v)=H(u,v)F(u,v)，H 为滤波器传递函数。",
          bullets: [
            "零填充是频域滤波的重要前提，避免循环卷积混叠。",
            "空间域与频率域滤波可互相对应：空间域核的傅里叶变换就是频域传递函数。"
          ],
          formulas: [
            { expr: "G(u,v) = H(u,v) · F(u,v)", latex: "G(u,v)=H(u,v)\\,F(u,v)", meaning: "频域滤波模型" }
          ],
          summary: "频域滤波三步：计算 DFT 得 F(u,v)，与传递函数 H(u,v) 相乘，再做逆 DFT；模型 G=H·F；零填充是避免循环卷积混叠的重要前提，空间核的傅里叶变换即频域传递函数。",
          relations: ["卷积定理", "空间滤波"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p16,20–23,26" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p192" }
          ]
        }
      ]
    },
    {
      id: "ch4-4", title: "频域平滑与锐化滤波器", level: "掌握",
      points: [
        {
          id: "c4-4-1", title: "低通（平滑）滤波器", level: "掌握",
          definition: "频域平滑通过去掉高频分量实现。常用三种低通滤波器：",
          bullets: [
            "理想低通 ILPF：截断距原点 D₀ 之外的所有高频；空间域冲激响应为 sinc 函数，会产生振铃效应（主瓣造成模糊，旁瓣造成振铃）。",
            "高斯低通 GaussLPF：传递函数为高斯函数，平滑过渡、无振铃，但平滑程度也较低。",
            "巴特沃斯低通 BLPF：阶数 n 控制过渡陡度，介于理想与高斯之间；阶数越高越接近理想，振铃越明显。"
          ],
          formulas: [
            { expr: "D(u,v) = √(u² + v²)", latex: "D(u,v)=\\sqrt{u^2+v^2}", meaning: "频域点到原点的距离" },
            { expr: "H_Gauss(u,v) = exp(−D²(u,v)/(2D₀²))", latex: "H_{\\mathrm{Gauss}}(u,v)=\\exp(-D^2(u,v)/(2D_0^2))", meaning: "高斯低通传递函数" },
            { expr: "H_BLPF(u,v) = 1 / [1 + (D(u,v)/D₀)²ⁿ]", latex: "H_{\\mathrm{BLPF}}(u,v)=\\frac{1}{1+[D(u,v)/D_0]^{2n}}", meaning: "巴特沃斯低通（n 阶，截止频率 D₀）" }
          ],
          summary: "低通保留低频、衰减高频，使图像平滑、去噪并缩小细节；理想、巴特沃斯、高斯低通在振铃与平滑程度上各有权衡。",
          relations: ["高通滤波器", "振铃效应"],
          pitfalls: ["理想低通必然伴随振铃；高斯低通振铃最小但模糊最弱；巴特沃斯阶数越高越接近理想。"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p27–41" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p202" }
          ]
        },
        {
          id: "c4-4-2", title: "高通（锐化）滤波器", level: "掌握",
          definition: "图像边缘和细小细节对应高频，高通滤波器只让高频通过、去掉低频。高通可由低通反推：H_hp(u,v) = 1 − H_lp(u,v)。对应理想、巴特沃斯、高斯三种高通形式。",
          bullets: [
            "理想高通、巴特沃斯高通、高斯高通分别与其低通版本互补。",
            "高频强调滤波在高通基础上保留部分低频，再配合直方图均衡化增强。"
          ],
          formulas: [
            { expr: "H_hp(u,v) = 1 − H_lp(u,v)", latex: "H_{hp}(u,v)=1-H_{lp}(u,v)", meaning: "高通由低通互补得到" }
          ],
          summary: "边缘与细小细节对应高频，高通滤波器只让高频通过、去掉低频；高通可由低通互补得到 H_hp=1−H_lp；高频强调滤波保留部分低频后再配合直方图均衡化。",
          relations: ["低通滤波器", "频域拉普拉斯", "锐化空间滤波"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p42–54" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p210" }
          ]
        },
        {
          id: "c4-4-3", title: "频域拉普拉斯", level: "理解",
          definition: "拉普拉斯在频域中对应乘 −(u²+v²)（或对应系数），是高通型锐化；其逆 DFT 结果与空间域拉普拉斯核一致，可用于边缘锐化。",
          summary: "拉普拉斯在频域对应乘 −(u²+v²)（含比例系数），属高通型锐化；其逆 DFT 结果与空间域拉普拉斯核一致，可用于边缘锐化。",
          relations: ["拉普拉斯算子", "高通滤波器"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p55–56" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p214" }
          ]
        },
        {
          id: "c4-4-4", title: "同态滤波", level: "理解",
          definition: "基于图像模型 f(x,y)=i(x,y)·r(x,y)，i 为光照分量（低频），r 为反射分量（高频）。取对数把乘法变为加法，DFT 后用滤波器分别压低低频、抬升高频，逆变换后取指数还原。",
          bullets: [
            "作用：改善光照不均、压缩动态范围、增强暗部细节。",
            "流程：ln → DFT → H(u,v) 滤波 → IDFT → exp。"
          ],
          summary: "二阶导数在频域乘 −(u²+v²)，高频增益随频率平方增长；与空域拉普拉斯核等价。",
          relations: ["光照—反射模型", "频率域滤波"],
          pitfalls: ["同态滤波处理的是乘积型模型，先取对数把乘法转加法是关键一步。"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p57" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p217" }
          ]
        },
        {
          id: "c4-4-5", title: "带阻、带通与陷波滤波器", level: "了解",
          definition: "带阻滤波器拒绝某一频率段；带通滤波器只允许某一频率段通过；陷波滤波器阻挡（或通过）某一中心频率附近的窄带，常用于去除周期噪声的离散频率点。",
          summary: "带阻拒绝某一频率段，带通只允许某一频段通过，陷波阻挡（或通过）某中心频率附近的窄带；陷波常用于去除周期噪声的离散频率点。",
          relations: ["周期噪声", "图像复原"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p60–64" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p219" }
          ]
        }
      ]
    },
    {
      id: "ch4-5", title: "FFT 与空间/频域对应", level: "了解",
      points: [
        {
          id: "c4-5-1", title: "快速傅里叶变换（FFT）", level: "了解",
          definition: "基于傅里叶的技术之所以流行，得益于 FFT 算法：它把二维 DFT 的计算复杂度从直接计算的 O(N⁴) 降到 O(N²log N²)，使大图像的频域处理在合理时间内完成。",
          bullets: ["FFT 是 DFT 的快速算法，结果与 DFT 相同，只是更快。"],
          summary: "频域滤波模型 G=H·F，H 为传递函数；频域相乘等价于用对应空间核做卷积。",
          relations: ["二维 DFT", "频率域滤波"],
          pitfalls: ["FFT 不改变 DFT 的数学结果，只降低计算量。"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p67" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p224" }
          ]
        },
        {
          id: "c4-5-2", title: "空间域与频率域滤波的对应", level: "理解",
          definition: "类似的工作空间域和频域都能完成：空间域滤波更直观，频域滤波在大图像上往往更快；二者通过卷积定理和傅里叶变换一一对应。",
          summary: "同一工作在空域和频域都能完成：空域更直观，频域在大图像上往往更快；二者通过卷积定理和傅里叶变换一一对应。",
          relations: ["空间滤波", "卷积定理"],
          sources: [
            { type: "PPT课件", file: "Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", loc: "p68" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p199" }
          ]
        }
      ]
    },
    {
      id: "ch4-6", title: "实验专题（实验三：频率域滤波）", level: "理解",
      points: [
        {
          id: "c4-6-1", title: "平移与旋转对幅度谱的影响", level: "理解",
          definition: "空间域平移对应频域乘一个线性相位因子，幅度谱不变，只改变相位；空间域旋转对应幅度谱同角度旋转，幅值大小不变、方向改变，能量峰值仍留在图心。",
          bullets: [
            "判断图像“有没有这种结构”看幅度谱即可；判断结构“在哪”必须靠相位。",
            "矩形某方向尺寸越小，该方向频谱主瓣越宽、条纹越疏。"
          ],
          summary: "空间平移对应频域乘线性相位因子，幅度谱不变；空间旋转使幅度谱同角度旋转。判断图像“有没有这种结构”看幅度谱，判断结构“在哪”必须靠相位。",
          relations: ["二维 DFT 性质", "傅里叶变换对称性"],
          sources: [
            { type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "二、矩形函数的频谱" }
          ]
        },
        {
          id: "c4-6-2", title: "频域拉普拉斯与空域拉普拉斯的等价与差异", level: "理解",
          definition: "频域拉普拉斯乘子 H=−4π²(u²+v²)，合成式 g=f−∇²f 与空域 3×3 核卷积在数学上等价，实测归一化结果相关系数接近 1。差异：频域增益随频率平方无限增长，高频增益高于空域核，对噪声更敏感；FFT 隐含周期延拓，上下、左右边缘互相串接，空域卷积边界则由填充方式决定。",
          bullets: [
            "频域优势：传递函数可任意设计、计算量与核尺寸无关；代价是全局性强、边界周期延拓需额外处理。",
            "频域算子尺度必须按 M、N 归一，否则整体亮度会偏移。"
          ],
          summary: "频域拉普拉斯与空域 3×3 核卷积在数学上等价；差异是频域增益随频率平方增长、对噪声更敏感，且 FFT 隐含周期延拓。频域优势是传递函数可任意设计、计算量与核尺寸无关。",
          relations: ["拉普拉斯锐化", "频域低通/高通滤波", "卷积定理"],
          sources: [
            { type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "五、频率域拉普拉斯锐化" }
          ]
        },
        {
          id: "c4-6-3", title: "陷波滤波去除周期噪声", level: "掌握",
          definition: "周期噪声在频谱中表现为关于中心对称的成对（共轭）离散亮点。先对数显示频谱、屏蔽中心低频区，找局部极大值并按幅值排序取点；定一侧中心后，另一侧按共轭对称补齐，沿直线排列的多个谐波要成组处理。",
          bullets: [
            "陷波半径取到刚好覆盖冲激主瓣：再放大半径后条纹不再变淡、而图像细节开始变糊，即到边界。",
            "理想陷波硬挖圆孔、抑制最彻底，但空间域留有轻微振铃；巴特沃斯陷波（n=2~4）过渡平滑、振铃小，适合噪声频率有漂移或高画质要求场景。",
            "陷波只处理一侧会得到复数结果，取实部后出现明暗交替伪影，必须成对处理共轭点。"
          ],
          formulas: [
            { expr: "H_hp = 1 − H_lp", latex: "H_{hp}=1-H_{lp}", meaning: "高通（含陷波互补）由低通传递函数反推" }
          ],
          summary: "空域卷积定理对应频域相乘；二者通过傅里叶变换一一映射，可按计算量与设计便利选择。",
          relations: ["陷波滤波器", "周期噪声", "振铃效应"],
          pitfalls: ["陷波会同时挖掉该位置上图像本身的频率成分，点多时损伤累积，应优先从采集端消除干扰源。"],
          sources: [
            { type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "六、陷波滤波器；八、思考题 4" }
          ]
        },
        {
          id: "c4-6-4", title: "空域卷积与频域滤波的计算量比较", level: "理解",
          definition: "空域卷积乘加次数约为 N²M²（M 为核边长）；频域经两次 FFT，约 2L²log₂L。小核时空域快，大核时频域快；理论临界核尺寸较小，受 FFT 蝶形运算常数因子和空域优化影响，实测交叉点约在 50×50 附近。",
          bullets: [
            "工程判断：核在 30×30 以下用空域；核很大，或传递函数只在频域有解析形式（高斯、巴特沃斯、陷波）时用频域。",
            "大图分块需带 M−1 重叠（overlap-save），否则循环卷积在块边界留下接缝。"
          ],
          summary: "空域卷积乘加次数约 N²M²，频域经两次 FFT 约 2L²log₂L；小核空域快、大核频域快，实测交叉点约在 50×50 附近；大图分块需带 M−1 重叠（overlap-save）避免块边界接缝。",
          relations: ["卷积定理", "FFT", "空间域与频率域滤波对应"],
          sources: [
            { type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "八、思考题 2" }
          ]
        },
        {
          id: "c4-6-5", title: "摩尔纹的频谱表现与混叠成因", level: "理解",
          definition: "摩尔纹由两重周期栅格叠加产生，单一差频在频谱中表现为成对亮点；栅格周期在画面内不均匀时亮点被抹成短弧，宽带随机纹理才呈整片亮区。两栅格频率越接近差频越低、条纹越粗；夹角改变条纹方向与间距。",
          bullets: [
            "当屏幕栅格空间频率接近或超过传感器奈奎斯特频率时，频谱副本折叠回低频区，形成本不存在的低频条纹，即混叠。",
            "提高采样分辨率、靠近拍摄、采样前加抗混叠低通可减轻摩尔纹；陷波只能消除已经折叠进来的窄带成分。"
          ],
          summary: "两重周期栅格叠加产生差频，频谱表现为成对亮点；当采样率接近或超过奈奎斯特频率时频谱副本折叠回低频，形成本不存在的低频条纹即混叠；提高采样分辨率、采样前加抗混叠低通可减轻摩尔纹。",
          relations: ["取样、奈奎斯特定理与混叠", "陷波滤波器"],
          sources: [
            { type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "一、摩尔纹去除；八、思考题 1" }
          ]
        }
      ]
    }
  ]
};
