// 算法与图像处理专题（依据课件/教材整理）
// formulas 为对象数组：expr 为可读表达式，latex 供本地 KaTeX 渲染
window.KB_ALGORITHMS = [
  {
    id: "a-heq", name: "直方图均衡化", chapter: "ch3",
    principle: "用累积分布函数作为灰度变换，把原灰度分布拉伸为近似均匀分布。",
    io: "输入：灰度图像；输出：对比度增强后的灰度图像。",
    steps: [
      "统计各灰度级像素数 nⱼ 与总像素数 MN。",
      "计算累积分布 sₖ = (L−1)/MN · Σ(j=0…k) nⱼ。",
      "按 sₖ 映射每个像素的输出灰度。"
    ],
    formulas: [
      { expr: "sₖ = (L−1)/MN · Σ(j=0…k) nⱼ", latex: "s_k=\\frac{L-1}{MN}\\sum_{j=0}^{k}n_j", meaning: "离散均衡化映射；nⱼ 为强度 j 的像素数，MN 为总像素数" }
    ],
    pros: "自动、全局提升对比度，无需人工设定参数。", cons: "离散化后直方图不完全平坦；可能放大平滑区域微弱噪声。",
    app: "改善偏暗、褪色图像；考试常考均衡化灰度映射计算。", examType: "计算题、简答题", related: ["直方图规定化", "局部直方图处理"]
  },
  {
    id: "a-median", name: "中值滤波器", chapter: "ch3",
    principle: "非线性顺序统计滤波：邻域内像素排序后取中值替换中心像素。",
    io: "输入：含噪声灰度图；输出：去噪后的灰度图。",
    steps: ["取中心像素邻域窗口", "窗口内像素排序", "取中位值作为中心输出"],
    formulas: [
      { expr: "g(x,y) = med{ f(s,t) | (s,t)∈S }", latex: "g(x,y)=\\operatorname{med}_{(s,t)\\in S}\\{f(s,t)\\}", meaning: "邻域 S 内像素排序后取中值；非线性滤波，不能用加权平均表示" }
    ],
    pros: "对椒盐（脉冲）噪声效果好，比均值滤波更能保持边缘。", cons: "排序计算量较大；高密度脉冲噪声下需自适应中值。",
    app: "椒盐噪声去除；考试常考与均值滤波对比。", examType: "简答题、算法分析题", related: ["均值滤波", "自适应中值滤波"]
  },
  {
    id: "a-smooth", name: "均值/高斯平滑", chapter: "ch3",
    principle: "邻域像素加权平均，低通抑制高频噪声。",
    io: "输入：含噪图像；输出：平滑图像。",
    steps: ["选择窗口与权重（盒式等权或高斯加权）", "窗口滑动相乘求和", "归一化输出"],
    formulas: [
      { expr: "g(s,t) = (1/mn) Σ_{(x,y)∈S} f(x,y)", latex: "g(s,t)=\\frac{1}{mn}\\sum_{(x,y)\\in S}f(x,y)", meaning: "邻域算术均值；高斯平滑时权重按高斯分布加权，系数和归一化为 1" }
    ],
    pros: "实现简单，抑制高斯噪声效果好。", cons: "模糊边缘与细节。",
    app: "去噪、突出整体细节；实验2 空间滤波。", examType: "计算题、算法分析题", related: ["中值滤波", "低通滤波器"]
  },
  {
    id: "a-sobel", name: "Sobel 边缘检测", chapter: "ch3",
    principle: "一阶导数：两个 3×3 核分别求 x、y 方向梯度，合成梯度幅值作为边缘强度。",
    io: "输入：灰度图；输出：边缘强度图（二值化后为边缘图）。",
    steps: ["用水平核求 Gₓ", "用垂直核求 Gᵧ", "M = √(Gₓ²+Gᵧ²)（或 |Gₓ|+|Gᵧ|）", "按阈值提取边缘"],
    formulas: [
      { expr: "M(x,y) = √(Gₓ² + Gᵧ²)", latex: "M(x,y)=\\sqrt{G_x^2+G_y^2}", meaning: "梯度幅值（边缘强度）" },
      { expr: "M ≈ |Gₓ| + |Gᵧ|", latex: "M\\approx |G_x|+|G_y|", meaning: "幅值的一阶近似，省去开方运算" }
    ],
    pros: "检测水平/垂直边缘，实现简单。", cons: "对细弱边缘响应有限；不区分边缘方向完整性。",
    app: "边缘检测、图像分割前处理。", examType: "算法分析题", related: ["梯度", "拉普拉斯算子", "边缘连接"]
  },
  {
    id: "a-laplace", name: "拉普拉斯锐化", chapter: "ch3",
    principle: "二阶导数锐化，突出边缘与细小细节；结果与原图组合得到锐化图。",
    io: "输入：模糊图像；输出：锐化图像。",
    steps: ["用拉普拉斯核卷积得到 ∇²f", "g = f − ∇²f（按核符号）", "必要时调整幅度"],
    formulas: [
      { expr: "∇²f = ∂²f/∂x² + ∂²f/∂y²", latex: "\\nabla^2 f=\\frac{\\partial^2 f}{\\partial x^2}+\\frac{\\partial^2 f}{\\partial y^2}", meaning: "二维拉普拉斯算子（各向同性二阶导数）" },
      { expr: "g(x,y) = f(x,y) − ∇²f(x,y)", latex: "g(x,y)=f(x,y)-\\nabla^2 f(x,y)", meaning: "拉普拉斯结果与原图组合得到锐化图像" }
    ],
    pros: "各向同性，对细节响应强。", cons: "对噪声敏感；阶跃边缘产生双重响应。",
    app: "图像锐化；考试常考拉普拉斯核与组合公式。", examType: "计算题、算法分析题", related: ["二阶导数", "反锐化掩模", "频域拉普拉斯"]
  },
  {
    id: "a-lpf", name: "频域低通/高通滤波", chapter: "ch4",
    principle: "DFT 后乘以低通（保留低频、去模糊/去噪）或高通（保留高频、锐化）传递函数，再 IDFT。",
    io: "输入：图像；输出：平滑或锐化图像。",
    steps: ["对图像做 DFT 并中心化", "选择 ILPF/高斯/巴特沃斯传递函数 H", "G=H·F", "IDFT 取实部"],
    formulas: [
      { expr: "G(u,v) = H(u,v) · F(u,v)", latex: "G(u,v)=H(u,v)\\,F(u,v)", meaning: "频域相乘：传递函数 H 与频谱 F 逐点相乘" }
    ],
    pros: "频域实现清晰；大图像上效率较高。", cons: "理想低通有振铃；零填充不足会混叠。",
    app: "去噪、锐化；实验3 频率域滤波。", examType: "简答题、算法分析题", related: ["卷积定理", "FFT", "振铃效应"]
  },
  {
    id: "a-wiener", name: "维纳滤波复原", chapter: "ch5",
    principle: "最小均方误差复原，利用图像与噪声功率谱在频域权衡逆滤波与噪声放大。",
    io: "输入：退化（模糊+噪声）图像；输出：复原图像。",
    steps: ["估计退化函数 H 与功率谱 S_ff、S_ηη", "计算 H_W = H*/(|H|²+S_ηη/S_ff)", "F̂ = H_W·G，IDFT 得复原图"],
    formulas: [
      { expr: "H_W = H* / (|H|² + S_ηη/S_ff)", latex: "H_W=\\frac{H^*}{|H|^2+S_{\\eta\\eta}/S_{ff}}", meaning: "维纳滤波器传递函数；S_ff 为信号功率谱，S_ηη 为噪声功率谱" },
      { expr: "F̂ = H_W · G", latex: "\\hat{F}=H_W\\,G", meaning: "复原图像频谱，再经 IDFT 得空域复原图" }
    ],
    pros: "在噪声较大时优于纯逆滤波。", cons: "需要功率谱统计量；假设平稳、不相关。",
    app: "模糊退化图像复原；实验4 图像复原。", examType: "简答题、算法分析题", related: ["逆滤波", "约束最小二乘滤波", "退化模型"]
  },
  {
    id: "a-fbp", name: "滤波反投影（FBP）重建", chapter: "ch5",
    principle: "依据傅里叶切片定理，先对各角度投影做斜坡滤波再反投影叠加，克服简单反投影模糊。",
    io: "输入：多角度投影（正弦图）；输出：断层重建图像。",
    steps: ["各角度投影做一维 DFT", "乘斜坡 |ω|（加窗）", "一维逆 FT 得滤波投影", "沿原方向反投影叠加"],
    formulas: [
      { expr: "p̂(ω) = |ω| · p(ω)", latex: "\\hat{p}(\\omega)=|\\omega|\\,p(\\omega)", meaning: "斜坡（Ram-Lak）滤波；高频加权补偿简单反投影的模糊" }
    ],
    pros: "重建清晰，CT 主流算法。", cons: "采样不足会混叠；斜坡滤波在高频截断需加窗抑振铃。",
    app: "CT 层析成像。", examType: "简答题", related: ["拉东变换", "傅里叶切片定理", "反投影"]
  },
  {
    id: "a-morph", name: "二值腐蚀/膨胀与开/闭运算", chapter: "ch7",
    principle: "用结构元素对二值集合做集合运算：腐蚀收缩、膨胀加厚；先腐后胀为开，先胀后腐为闭。",
    io: "输入：二值图像；输出：形态学处理后的二值图。",
    steps: ["选择结构元素并指定原点", "腐蚀：B 平移后完全包含于 A 的点", "膨胀：反射 B 平移后与 A 相交的点", "按需组合为开运算/闭运算"],
    formulas: [
      { expr: "A ⊖ B = { z | (B)z ⊆ A }", latex: "A\\ominus B=\\{z\\mid (B)_z\\subseteq A\\}", meaning: "腐蚀：结构元素平移后完全包含于 A 的原点集合" },
      { expr: "A ⊕ B = { z | (B̂)z ∩ A ≠ ∅ }", latex: "A\\oplus B=\\{z\\mid (\\hat{B})_z\\cap A\\neq\\varnothing\\}", meaning: "膨胀：反射后的结构元素平移后与 A 相交的原点集合" }
    ],
    pros: "去除小噪声、连接断裂、提取形状结构。", cons: "结构元素形状尺寸影响结果明显。",
    app: "噪声去除、边界提取、孔洞填充；实验5 形态学处理。", examType: "计算题、算法分析题", related: ["结构元素", "边界提取", "孔洞填充"]
  },
  {
    id: "a-threshold", name: "阈值分割（Otsu）", chapter: "ch8",
    principle: "选择门限把像素分为前景/背景；Otsu 自动最大化类间方差求最优阈值。",
    io: "输入：灰度图；输出：二值分割图。",
    steps: ["计算灰度直方图", "遍历阈值，计算类间方差", "取类间方差最大的阈值", "按阈值二值化"],
    formulas: [
      { expr: "g = { 1, f>T ; 0, f≤T }", latex: "g(x,y)=\\begin{cases}1,&f(x,y)>T\\\\0,&f(x,y)\\le T\\end{cases}", meaning: "阈值二值化；T 为分割门限" },
      { expr: "σ_B² = w₀w₁(μ₀−μ₁)²", latex: "\\sigma_B^2=w_0w_1(\\mu_0-\\mu_1)^2", meaning: "Otsu 类间方差；w、μ 分别为两类的概率与灰度均值，取其最大对应的 T" }
    ],
    pros: "简单快速，Otsu 无需人工设定。", cons: "光照不均或灰度重叠时失效，需可变阈值。",
    app: "目标与背景分离；分割前处理。", examType: "简答题", related: ["直方图", "区域生长", "可变阈值"]
  },
  {
    id: "a-amf", name: "自适应中值滤波器（AMF）", chapter: "ch5",
    principle: "在 3×3 到 Smax×Smax 之间按判定条件自适应扩大窗口：先判断中值是否可信，再判断中心像素是否为噪声，只对确认的噪声像素用中值替换。",
    io: "输入：含椒盐噪声图；输出：去噪且细节保留较好的图像。",
    steps: [
      "阶段 A：若 zmin<zmed<zmax，中值不是脉冲，转阶段 B；否则中值本身是脉冲，扩大窗口，未超 Smax 则重复阶段 A，超过则输出 zmed。",
      "阶段 B：若 zmin<zxy<zmax，中心像素不是脉冲，保留 zxy；否则输出 zmed。"
    ],
    formulas: [
      { expr: "zxy ← med{ zmin, zmed, zmax }（仅判定为噪声时替换）", latex: "z_{xy}\\leftarrow \\operatorname{med}\\{z_{\\min},z_{\\mathrm{med}},z_{\\max}\\}", meaning: "中心像素经阶段 B 判定为脉冲时才替换为中值，非噪声点原样保留" }
    ],
    pros: "非噪声像素原样保留，细节与边缘损失小；高密度脉冲下仍有效。", cons: "多窗口求序统计量，运算量约为 3×3 中值的 10~20 倍。",
    app: "脉冲密度高或未知、细节重要的医学影像、工业检测、字符识别；实验4 复原。", examType: "算法分析题", related: ["中值滤波器", "顺序统计滤波器"]
  },
  {
    id: "a-contraharmonic", name: "反谐波（反调和）滤波器", chapter: "ch5",
    principle: "邻域灰度的幂次加权平均，阶数 Q 的符号决定被抑制的噪声极性：Q>0 大灰度占优去椒（暗点），Q<0 小灰度占优去盐（亮点）。",
    io: "输入：单一极性脉冲噪声图；输出：去噪图像。",
    steps: ["取奇数邻域窗口", "分子对 f 的 (Q+1) 次幂求和、分母对 f 的 Q 次幂求和", "输出分子/分母"],
    formulas: [
      { expr: "f̂(x,y) = Σ f^(Q+1) / Σ f^Q", latex: "\\hat{f}(x,y)=\\frac{\\sum_{(s,t)\\in S}f(s,t)^{Q+1}}{\\sum_{(s,t)\\in S}f(s,t)^{Q}}", meaning: "反谐波均值；Q 阶数符号决定抑制暗点或亮点" }
    ],
    pros: "可定向去除已知极性的单极值脉冲。", cons: "不能同时消除椒盐混合噪声；极性取反会把噪声由点扩散成斑，比不滤波更差。",
    app: "已知极性的固定黑点/白点去除；实验4 复原。", examType: "计算题、简答题", related: ["算术均值平滑", "调和均值", "顺序统计滤波器"]
  },
  {
    id: "a-recon", name: "形态学重建（测地重建）", chapter: "ch7",
    principle: "标记图像在模板图像约束下迭代测地膨胀（或腐蚀），每步与模板求交/取小，直到结果不再变化；以原图为模板保留被腐蚀结构的原形状。",
    io: "输入：标记图 F、模板图 G（处处 F≤G）；输出：重建后的标记生长结果。",
    steps: ["由腐蚀得到标记图像", "对标记做结构元膨胀，逐点与模板 G 取小", "迭代到结果稳定即得重建"],
    formulas: [
      { expr: "Xₖ = (X(k−1) ⊕ B) ∩ G", latex: "X_k=(X_{k-1}\\oplus B)\\cap G", meaning: "测地膨胀迭代式；与模板 G 求交，保证标记生长不超出模板范围，迭代至 Xₖ=X(k−1)" }
    ],
    pros: "去细节但保住形状，优于普通开运算的均匀生长；用于背景估计、顶帽平整、区域填充。", cons: "多步迭代，计算量高于普通形态学运算。",
    app: "不均匀照明背景平整、区域提取；实验5 形态学。", examType: "简答题", related: ["形态学重建", "重建开操作", "顶帽变换"]
  }
];
