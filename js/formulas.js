// 公式速查（来源：课件/教材；符号以课件原件为准）
// expr 为离线兜底纯文本；latex 供本地 KaTeX 排版渲染。两条口径一致，未提取到的 OMML 公式保留文字说明并标注“以课件原件为准”，不编造表达式。
window.KB_FORMULAS = [
  {
    id: "f-mean-avg", name: "K 幅图像平均去噪", chapter: "ch2",
    expr: "ḡ(x,y) = (1/K) Σᵢ gᵢ(x,y)；Var[ḡ] = Var[η]/K",
    latex: "\\bar{g}(x,y)=\\frac{1}{K}\\sum_{i}g_i(x,y);\\quad \\mathrm{Var}[\\bar{g}]=\\frac{\\mathrm{Var}[\\eta]}{K}",
    symbols: [{ s: "gᵢ", m: "第 i 幅配准的含噪图像" }, { s: "K", m: "参与平均的图像幅数" }, { s: "Var[η]", m: "噪声方差" }],
    meaning: "零均值、空间不相关噪声在 K 幅配准图像平均后方差降为 1/K，标准差降为 1/√K。",
    condition: "参与图像必须严格配准对齐。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p65" }]
  },
  {
    id: "f-invert", name: "图像反转（负片）", chapter: "ch3",
    expr: "s = L − 1 − r",
    latex: "s=L-1-r",
    symbols: [{ s: "r", m: "原始像素值" }, { s: "s", m: "处理后像素值" }, { s: "L", m: "灰度级数" }],
    meaning: "灰度反转，增强暗区域中的亮细节。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p92" }]
  },
  {
    id: "f-log", name: "对数变换", chapter: "ch3",
    expr: "s = c · ln(1 + r)",
    latex: "s=c\\ln(1+r)",
    symbols: [{ s: "r", m: "输入灰度" }, { s: "s", m: "输出灰度" }, { s: "c", m: "比例常数" }],
    meaning: "把窄范围低灰度映射到宽范围输出，扩展暗部细节，适合频谱等大动态范围显示。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p93" }]
  },
  {
    id: "f-power", name: "幂律（伽马）变换", chapter: "ch3",
    expr: "s = c · r^γ",
    latex: "s=c\\,r^{\\gamma}",
    symbols: [{ s: "γ", m: "伽马指数" }, { s: "c", m: "比例常数" }, { s: "r", m: "输入灰度，归一化到 [0,1]" }],
    meaning: "γ<1 抬升暗部，γ>1 压暗图像；用于伽马校正。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p94" }]
  },
  {
    id: "f-heq", name: "直方图均衡化", chapter: "ch3",
    expr: "sₖ = (L−1)/MN · Σ(j=0…k) nⱼ",
    latex: "s_k=\\frac{L-1}{MN}\\sum_{j=0}^{k}n_j",
    symbols: [{ s: "nⱼ", m: "灰度 j 的像素数" }, { s: "MN", m: "图像总像素数" }, { s: "L", m: "灰度级数" }],
    meaning: "用累积分布函数把灰度分布拉伸为近似均匀分布。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p102" }]
  },
  {
    id: "f-mean", name: "算术均值平滑", chapter: "ch3",
    expr: "g(s,t) = (1/(mn)) Σ((x,y)∈S) f(x,y)",
    latex: "g(s,t)=\\frac{1}{mn}\\sum_{(x,y)\\in S}f(x,y)",
    symbols: [{ s: "S", m: "mn 像素邻域" }, { s: "f", m: "输入像素" }, { s: "g", m: "平滑后像素" }],
    meaning: "邻域平均去噪，代价是边缘模糊。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p124" }]
  },
  {
    id: "f-lap", name: "拉普拉斯算子", chapter: "ch3",
    expr: "∇²f = ∂²f/∂x² + ∂²f/∂y²",
    latex: "\\nabla^2 f=\\frac{\\partial^2 f}{\\partial x^2}+\\frac{\\partial^2 f}{\\partial y^2}",
    symbols: [{ s: "f", m: "输入图像" }],
    meaning: "各向同性二阶导数锐化，突出边缘与不连续处。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p134" }]
  },
  {
    id: "f-lap-sharp", name: "拉普拉斯锐化组合", chapter: "ch3",
    expr: "g(x,y) = f(x,y) − ∇²f(x,y)",
    latex: "g(x,y)=f(x,y)-\\nabla^2 f(x,y)",
    symbols: [{ s: "f", m: "原图" }, { s: "∇²f", m: "拉普拉斯结果" }, { s: "g", m: "锐化图像" }],
    meaning: "原图减去拉普拉斯结果，使边缘和细小细节更明显。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p134" }]
  },
  {
    id: "f-usm", name: "反锐化掩模（USM）", chapter: "ch3",
    expr: "g_mask = f − b；g = f + k · g_mask",
    latex: "g_{\\text{mask}}=f-b;\\quad g=f+k\\,g_{\\text{mask}}",
    symbols: [{ s: "b", m: "模糊图像" }, { s: "g_mask", m: "非锐化掩模" }, { s: "k", m: "掩模权重，k>1 为高提升滤波" }],
    meaning: "从原图减去模糊图得到掩模，再加回原图实现锐化。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p137" }]
  },
  {
    id: "f-grad", name: "梯度与梯度幅值", chapter: "ch3",
    expr: "∇f = [Gₓ Gᵧ]ᵀ；M = √(Gₓ² + Gᵧ²) ≈ |Gₓ| + |Gᵧ|",
    latex: "\\nabla f=[G_x\\ G_y]^{T};\\quad M=\\sqrt{G_x^2+G_y^2}\\approx |G_x|+|G_y|",
    symbols: [{ s: "Gₓ,Gᵧ", m: "x、y 方向梯度分量" }, { s: "M", m: "梯度幅值（边缘强度）" }],
    meaning: "梯度指向强度增长最快方向，幅值给出边缘强度。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p138" }]
  },
  {
    id: "f-dft1", name: "一维 DFT / IDFT", chapter: "ch4",
    expr: "F(u) = Σ f[n]·exp(−j2πun/N)；f[n] = (1/N) Σ F(u)·exp(j2πun/N)",
    latex: "F(u)=\\sum_{n=0}^{N-1}f[n]\\,e^{-j2\\pi un/N};\\quad f[n]=\\frac{1}{N}\\sum_{u=0}^{N-1}F(u)\\,e^{j2\\pi un/N}",
    symbols: [{ s: "N", m: "信号长度" }, { s: "f[n]", m: "时域离散信号" }, { s: "F(u)", m: "频域谱" }],
    meaning: "离散信号与其谱的傅里叶变换对。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p168" }]
  },
  {
    id: "f-dft2", name: "二维 DFT / IDFT", chapter: "ch4",
    expr: "F(u,v) = Σ_{x=0}^{M-1} Σ_{y=0}^{N-1} f(x,y)·exp(−j2π(ux/M+vy/N))；f(x,y) = (1/MN) Σ_{u=0}^{M-1} Σ_{v=0}^{N-1} F(u,v)·exp(j2π(ux/M+vy/N))",
    latex: "\\begin{aligned}\nF(u,v)&=\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}f(x,y)\\,e^{-j2\\pi\\left(\\frac{ux}{M}+\\frac{vy}{N}\\right)}\\\\f(x,y)&=\\frac{1}{MN}\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}F(u,v)\\,e^{j2\\pi\\left(\\frac{ux}{M}+\\frac{vy}{N}\\right)}\\end{aligned}",
    symbols: [{ s: "M×N", m: "图像尺寸（M 行、N 列）" }, { s: "f(x,y)", m: "空间域输入图像，x=0…M−1，y=0…N−1" }, { s: "F(u,v)", m: "二维傅里叶谱，u=0…M−1，v=0…N−1" }, { s: "1/MN", m: "IDFT 归一化因子（教材约定放在逆变换一侧）" }],
    meaning: "二维图像与其傅里叶谱的变换对，可分离为两次一维 DFT；DFT 取负指数、IDFT 取正指数，IDFT 含 1/MN 归一化因子。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p163 式(4.67)(4.68)" }]
  },
  {
    id: "f-conv", name: "卷积定理", chapter: "ch4",
    expr: "f * h  ⟺  F · H",
    latex: "f*h \\Longleftrightarrow F\\cdot H",
    symbols: [{ s: "f*h", m: "空间域卷积" }, { s: "F·H", m: "频域逐元素乘积" }],
    meaning: "空间域卷积对应频域乘积，是频域滤波的理论基础。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p188" }]
  },
  {
    id: "f-zero-pad", name: "循环卷积=线性卷积的零填充条件", chapter: "ch4",
    expr: "N ≥ N₁ + N₂ − 1",
    latex: "N\\ge N_1+N_2-1",
    symbols: [{ s: "N₁,N₂", m: "两序列长度" }, { s: "N", m: "零填充后长度" }],
    meaning: "长度足够时循环卷积等于线性卷积，避免时间混叠。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p188" }]
  },
  {
    id: "f-filt", name: "频域滤波模型", chapter: "ch4",
    expr: "G(u,v) = H(u,v) · F(u,v)",
    latex: "G(u,v)=H(u,v)\\,F(u,v)",
    symbols: [{ s: "F", m: "图像谱" }, { s: "H", m: "滤波器传递函数" }, { s: "G", m: "滤波后谱" }],
    meaning: "DFT 后乘滤波器，再 IDFT 得到滤波图像。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p193" }]
  },
  {
    id: "f-glpf", name: "高斯低通滤波器", chapter: "ch4",
    expr: "H_Gauss(u,v) = exp(−D²(u,v)/(2D₀²))",
    latex: "H_{\\mathrm{Gauss}}(u,v)=\\exp\\!\\left(-\\frac{D^2(u,v)}{2D_0^2}\\right)",
    symbols: [{ s: "D(u,v)", m: "到频域原点距离 √(u²+v²)" }, { s: "D₀", m: "截止频率" }],
    meaning: "平滑过渡、无振铃的低通滤波器。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p205" }]
  },
  {
    id: "f-bblpf", name: "巴特沃斯低通滤波器", chapter: "ch4",
    expr: "H_BLPF(u,v) = 1 / [1 + (D(u,v)/D₀)²ⁿ]",
    latex: "H_{\\mathrm{BLPF}}(u,v)=\\frac{1}{1+\\left[D(u,v)/D_0\\right]^{2n}}",
    symbols: [{ s: "n", m: "阶数" }, { s: "D₀", m: "截止频率" }],
    meaning: "阶数越高过渡越陡、越接近理想滤波器，振铃越明显。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p206" }]
  },
  {
    id: "f-hp", name: "高通滤波器（由低通互补）", chapter: "ch4",
    expr: "H_hp(u,v) = 1 − H_lp(u,v)",
    latex: "H_{hp}(u,v)=1-H_{lp}(u,v)",
    symbols: [{ s: "H_lp", m: "低通传递函数" }, { s: "H_hp", m: "高通传递函数" }],
    meaning: "只让高频通过，突出边缘和细节。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p210" }]
  },
  {
    id: "f-degrad", name: "线性位置不变退化模型", chapter: "ch5",
    expr: "g(x,y) = h(x,y) * f(x,y) + η(x,y)；G = H·F + N",
    latex: "g(x,y)=h(x,y)*f(x,y)+\\eta(x,y);\\quad G=H\\cdot F+N",
    symbols: [{ s: "h", m: "退化函数（点扩散函数）" }, { s: "f", m: "原始图像" }, { s: "η", m: "噪声" }, { s: "g", m: "退化图像" }],
    meaning: "退化建模为卷积退化加噪声。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p258" }]
  },
  {
    id: "f-inv", name: "逆滤波", chapter: "ch5",
    expr: "F̂(u,v) = G(u,v) / H(u,v)",
    latex: "\\hat{F}(u,v)=\\frac{G(u,v)}{H(u,v)}",
    symbols: [{ s: "H", m: "退化函数谱" }, { s: "G", m: "观测谱" }, { s: "F̂", m: "复原谱" }],
    meaning: "无噪声时直接除 H；H 接近零处会放大噪声。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p263" }]
  },
  {
    id: "f-wiener", name: "维纳滤波（MMSE）", chapter: "ch5",
    expr: "H_W(u,v) = H*(u,v) / [ |H(u,v)|² + S_η(u,v)/S_f(u,v) ]；F̂(u,v) = H_W(u,v)·G(u,v)",
    latex: "\\begin{aligned}\nH_W(u,v)&=\\frac{H^{*}(u,v)}{|H(u,v)|^{2}+\\dfrac{S_{\\eta}(u,v)}{S_{f}(u,v)}}\\\\\\widehat{F}(u,v)&=H_W(u,v)\\,G(u,v)\\end{aligned}",
    symbols: [{ s: "H(u,v)", m: "退化传递函数（空间退化的傅里叶变换）" }, { s: "H*(u,v)", m: "H(u,v) 的复共轭" }, { s: "S_η(u,v)", m: "噪声功率谱，S_η=|N(u,v)|²" }, { s: "S_f(u,v)", m: "未退化原始图像功率谱，S_f=|F(u,v)|²" }, { s: "G(u,v)", m: "退化且含噪图像的傅里叶变换" }, { s: "H_W(u,v)", m: "维纳（最小均方误差）滤波器" }, { s: "F̂(u,v)", m: "复原图像的傅里叶谱，再经 IDFT 得到复原图" }],
    meaning: "最小均方误差复原；噪声为零时 S_η=0，维纳滤波退化为逆滤波。滤波器在频域使复原结果与原图的均方误差最小。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p249 式(5.81)" }]
  },
  {
    id: "f-ramp", name: "滤波反投影斜坡滤波", chapter: "ch5",
    expr: "H(ω) = |ω|",
    latex: "H(\\omega)=|\\omega|",
    symbols: [{ s: "ω", m: "频率" }],
    meaning: "FBP 反投影前在频域乘 |ω| 做高通滤波，消除简单反投影的模糊。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p280" }]
  },
  {
    id: "f-erode", name: "二值腐蚀", chapter: "ch7",
    expr: "A ⊖ B = { z | (B)z ⊆ A }",
    latex: "A\\ominus B=\\{z\\mid (B)_z\\subseteq A\\}",
    symbols: [{ s: "A", m: "前景集合" }, { s: "B", m: "结构元素" }],
    meaning: "收缩前景，剥离凸出部分。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p472" }]
  },
  {
    id: "f-dilate", name: "二值膨胀", chapter: "ch7",
    expr: "A ⊕ B = { z | (B̂)z ∩ A ≠ ∅ }",
    latex: "A\\oplus B=\\{z\\mid (\\hat{B})_z\\cap A\\neq\\varnothing\\}",
    symbols: [{ s: "B̂", m: "反射后的结构元素" }],
    meaning: "加厚前景，架接缺口、修复断裂。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p474" }]
  },
  {
    id: "f-open", name: "开运算", chapter: "ch7",
    expr: "A ∘ B = (A ⊖ B) ⊕ B",
    latex: "A\\circ B=(A\\ominus B)\\oplus B",
    meaning: "先腐蚀后膨胀，移除小突出对象，圆化外凸角。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }]
  },
  {
    id: "f-close", name: "闭运算", chapter: "ch7",
    expr: "A • B = (A ⊕ B) ⊖ B",
    latex: "A\\bullet B=(A\\oplus B)\\ominus B",
    meaning: "先膨胀后腐蚀，弥合缺口裂缝，圆化内凹角。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }]
  },
  {
    id: "f-bound", name: "边界提取", chapter: "ch7",
    expr: "β(A) = A − (A ⊖ B)",
    latex: "\\beta(A)=A-(A\\ominus B)",
    meaning: "原图减腐蚀结果得到单像素厚边界。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p483" }]
  },
  {
    id: "f-grad-m", name: "形态学梯度", chapter: "ch7",
    expr: "δ(f) − ε(f)",
    latex: "\\delta(f)-\\varepsilon(f)",
    symbols: [{ s: "δ(f)", m: "灰度膨胀结果" }, { s: "ε(f)", m: "灰度腐蚀结果" }],
    meaning: "膨胀减腐蚀，突出区域边界，平坦区域被抑制。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p504" }]
  },
  {
    id: "f-tophat", name: "顶帽 / 底帽变换", chapter: "ch7",
    expr: "顶帽 T = f − (f ∘ b)；底帽 B = (f • b) − f",
    latex: "\\text{顶帽 }T=f-(f\\circ b);\\quad \\text{底帽 }B=(f\\bullet b)-f",
    symbols: [{ s: "f", m: "灰度图像" }, { s: "b", m: "结构元素" }],
    meaning: "顶帽提取亮细节，底帽提取暗细节，用于校正非均匀光照。",
    source: [{ type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p504" }]
  },
  {
    id: "f-contraharmonic", name: "反谐波（反调和）均值", chapter: "ch5",
    expr: "ĝ(x,y) = Σ f^(Q+1) / Σ f^Q",
    latex: "\\hat{g}(x,y)=\\frac{\\sum f^{Q+1}}{\\sum f^{Q}}",
    symbols: [{ s: "Q", m: "滤波器阶数：Q>0 去椒，Q<0 去盐" }, { s: "f", m: "邻域内像素" }],
    meaning: "幂次加权平均；Q=0 退化为算术均值，Q=−1 退化为调和均值，极性取反会放大噪声。",
    source: [{ type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "二、反谐波滤波器" }]
  },
  {
    id: "f-freq-lap", name: "频域拉普拉斯乘子", chapter: "ch4",
    expr: "H(u,v) = −4π²(u² + v²)，g = f − ℒ²f",
    latex: "H(u,v)=-4\\pi^2(u^2+v^2),\\quad g=f-\\mathcal{L}^2 f",
    symbols: [{ s: "u,v", m: "归一化频率" }, { s: "ℒ²f", m: "频域乘子反变换得到的拉普拉斯分量" }],
    meaning: "频域实现拉普拉斯锐化，与空域 3×3 核卷积数学等价；高频增益随频率平方增长，对噪声更敏感。",
    source: [{ type: "实验报告", file: "实验报告_实验3 频率域滤波.docx", loc: "五、频率域拉普拉斯锐化" }]
  },
  {
    id: "f-recon-open", name: "重建开操作与重建顶帽", chapter: "ch7",
    expr: "O_R(f) = R_f^D[ f ⊖ nb ]；T_R = f − O_R(f)",
    latex: "O_R(f)=R_f^{D}[f\\ominus n_b];\\quad T_R=f-O_R(f)",
    symbols: [{ s: "R_f^D", m: "以 f 为模板的测地膨胀重建" }, { s: "nb", m: "长度 n 的水平线结构元" }],
    meaning: "先腐蚀作标记、再以原图为模板重建；重建顶帽减去背景估计，压平不均匀照明并保留窄亮细节。",
    source: [{ type: "实验报告", file: "实验报告_实验5形态学图像处理实验.docx", loc: "四、灰度级形态学重建" }]
  }
];
