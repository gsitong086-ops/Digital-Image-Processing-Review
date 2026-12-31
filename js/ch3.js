// 第3章 灰度变换与空间滤波（大纲第3章；教材第3章 p90–147）
window.KB_CH3 = {
  id: "ch3", no: 3, title: "灰度变换与空间滤波",
  objective: "掌握空间域增强的概念、目的与主要技术；掌握直接灰度变换、直方图均衡化与规定化；掌握空间域平滑与锐化技术。",
  sections: [
    {
      id: "ch3-1", title: "灰度变换（点处理）", level: "掌握",
      points: [
        {
          id: "c3-1-1", title: "图像增强与空间域/频率域", level: "掌握",
          definition: "图像增强是让图像更有用的过程，目的包括突出有趣细节、去除噪声、提升视觉吸引力。增强技术分两大类：空间域技术直接操作图像像素；频率域技术操作图像的傅里叶（或小波）变换。",
          bullets: [
            "基本空间域增强形式：g(x,y) = T[f(x,y)]，f 为输入、g 为输出、T 是在 (x,y) 某邻域上定义的算子。",
            "点处理是邻域退化为像素本身的最简单空间域操作：s = T(r)，r 为原始像素值，s 为处理后像素值。"
          ],
          relations: ["空间滤波", "频率域滤波"],
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p4,9,12,13" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p90–92" }
          ]
        },
        {
          id: "c3-1-2", title: "图像反转（负片）", level: "掌握",
          definition: "灰度级范围 [0, L−1] 时，反转变换 s = (L−1) − r，可增强嵌入在暗区域中的白色或灰色细节（如钼靶 X 光片）。",
          formulas: [{ expr: "s = L − 1 − r", latex: "s=L-1-r", meaning: "灰度反转，输出值顺序与输入相反" }],
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p14–15" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p92" }
          ]
        },
        {
          id: "c3-1-3", title: "对数变换", level: "掌握",
          definition: "对数变换 s = c·log(1+r)，把窄范围的低输入灰度映射到宽范围输出值；反对数变换相反。适用于输入灰度取值范围很大的情况（如傅里叶频谱显示）。通常 c 取 1，灰度需归一化到 [0,1]。",
          bullets: [
            "压低高灰度、抬升低灰度，扩展暗部细节。"
          ],
          formulas: [
            { expr: "s = c · ln(1 + r)", latex: "s=c\\ln(1+r)", meaning: "对数灰度变换；c 为比例常数" }
          ],
          relations: ["幂律变换", "频域频谱显示"],
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p20–22" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p93" }
          ]
        },
        {
          id: "c3-1-4", title: "幂律（伽马）变换", level: "掌握",
          definition: "幂律变换 s = c·r^γ，改变 γ 得到一整套曲线族；γ<1 抬升暗部、扩展暗细节，γ>1 压暗图像、突出高灰度细节。c 通常取 1，灰度归一化到 [0,1]。",
          bullets: [
            "伽马校正：显示设备对不同强度并非线性响应，可用幂律/对数变换校正这种非线性。",
            "γ 越小暗部越亮，γ 越大亮部越被压缩；γ 过大可能把细节处理得过火。"
          ],
          formulas: [
            { expr: "s = c · r^γ", latex: "s=c\\,r^{\\gamma}", meaning: "幂律（伽马）变换；γ 为伽马指数，c 为比例常数" }
          ],
          relations: ["对数变换", "伽马校正"],
          pitfalls: ["γ 与 c 的作用不同：c 是幅度缩放，γ 是曲线形状。"],
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p23–34" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p94" }
          ]
        },
        {
          id: "c3-1-5", title: "分段线性变换、阈值化与灰度分层", level: "理解",
          definition: "分段线性变换允许用户自定义折点折线，用于对比度拉伸；阈值化把图像二值化，便于把目标从背景分离（为分割服务）；灰度级分层把特定灰度范围突出显示。",
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p16–18,35–37" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p97" }
          ]
        },
        {
          id: "c3-1-5c", title: "灰度倒置（反相 / 负片）", level: "掌握",
          definition: "灰度倒置把黑变白、白变黑，输出灰度 s = L−1−r（L 为灰度级数）。用于突出深色背景中的浅色细节，或把浅色背景中的深色目标反衬出来。本条与“图像反转（负片）”（c3-1-2）为同一灰度变换，仅来源与表述角度不同。",
          bullets: [
            "倒置与对数、反对数、幂律变换一样是单调点运算；对数变换压低高灰度、抬升低灰度，反对数方向相反，二者互为逆变换，变换方向选反会把想要增强的细节压暗。",
            "反相不改变直方图形状，只把直方图沿灰度轴镜像翻转。"
          ],
          formulas: [
            { expr: "s = (L − 1) − r", latex: "s=(L-1)-r", meaning: "灰度倒置（负片变换）；L 为灰度级数，8 位图 L=256" }
          ],
          relations: ["对数变换", "幂律（伽马）变换"],
          sources: [
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p91" },
            { type: "实验报告", file: "实验报告_实验1 灰度变换与空间滤波.docx", loc: "一、点运算；思考题 1" }
          ]
        },
        {
          id: "c3-1-6", title: "位平面分层", level: "了解",
          definition: "按像素值的每一二进位分离图像：高位比特承载大部分重要视觉信息，低位比特包含细微细节；位平面分层对图像压缩有用，可由各位平面重建原图像。",
          sources: [
            { type: "PPT课件", file: "Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", loc: "p38–52" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p98" }
          ]
        }
      ]
    },
    {
      id: "ch3-2", title: "直方图处理", level: "掌握",
      points: [
        {
          id: "c3-2-1", title: "图像直方图", level: "掌握",
          definition: "图像直方图显示图像中各灰度级的分布（出现频率），在图像处理与分割中都很有用。高对比度图像的直方图分布更均匀、更舒展。",
          bullets: [
            "直方图相同的图像，其灰度分布相似，但空间排布可能完全不同。"
          ],
          relations: ["直方图均衡化", "直方图规定化"],
          sources: [
            { type: "PPT课件", file: "Chapter_03b_Intensity_Transformations_(Histogram_Processing)_中文.pptx", loc: "p3–14" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p101" }
          ]
        },
        {
          id: "c3-2-2", title: "直方图均衡化", level: "掌握",
          definition: "利用累积分布函数（CDF）作变换 T(r)，把原灰度分布拉伸展开为近似均匀的分布，改善偏暗或褪色图像。T 需单调递增且取值范围覆盖 [0, L−1]，以保证灰度顺序不反转、输出范围不变。",
          principle: "均衡化以灰度的累积分布作为映射函数：先统计每个灰度级出现的频数与概率，再逐灰度级累加得到 CDF；映射把偏斜的直方图沿灰度轴拉伸，使各级灰度出现机会更接近均匀。变换函数必须单调递增，否则会反转原有灰度大小关系；取值须覆盖 [0, L−1]，否则输出越界。",
          bullets: [
            "连续情形：变换取强度 r 的累积分布函数，可使输出概率密度近似均匀。",
            "离散情形：sₖ = (L−1)/MN · Σ(j=0…k) nⱼ，其中 rₖ 为输入强度，nⱼ 为强度 j 的频率，MN 为像素总数。",
            "受离散化影响，得到的直方图很少完全平坦，但会被拉伸展开。"
          ],
          formulas: [
            { expr: "sₖ = (L−1)/MN · Σ(j=0…k) nⱼ", latex: "s_k=\\frac{L-1}{MN}\\sum_{j=0}^{k}n_j", meaning: "离散直方图均衡化；nⱼ 为强度 j 像素数，MN 为总像素数" }
          ],
          relations: ["直方图规定化", "CDF"],
          pitfalls: ["均衡化是自动全局处理，可能增强平滑区域中的微弱噪声；此时宜用局部直方图处理。"],
          examFocus: [
            "大纲掌握级：掌握直方图均衡化的技术细节与完整计算流程。",
            "录音重点（REC_20261230_140206 17:55）：牢记 S_K=(L−1)·CDF（课本 3.15）；规定化只需掌握原理与基本流程，不要求全步骤计算。",
            "典型计算题：给定各级计数求概率与 CDF，再按映射公式求均衡化结果，并判断是否出现空灰度级及原因。"
          ],
          summary: "均衡化就是按累积分布函数自动拉伸灰度分布；离散化后结果不会完全平坦，且可能放大平滑区噪声，需要时改用局部直方图处理。",
          sources: [
            { type: "PPT课件", file: "Chapter_03b_Intensity_Transformations_(Histogram_Processing)_中文.pptx", loc: "p16–33" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p102" }
          ]
        },
        {
          id: "c3-2-3", title: "直方图规定化（匹配）", level: "掌握",
          definition: "当均衡化不能得到满意结果时，指定目标直方图 p_z(z)，求变换 z=T(r) 把原图像映射到目标分布。做法：先对原图像做均衡化，再对目标直方图做均衡化得到 G(z)，通过逆映射 z=G⁻¹(s) 连接。",
          bullets: [
            "G(z) 可能不是严格单调，逆映射存在歧义时取与 sₖ 最接近的最小 z 值。",
            "受离散化影响，结果直方图也不会与期望直方图完全相同。"
          ],
          relations: ["直方图均衡化"],
          sources: [
            { type: "PPT课件", file: "Chapter_03b_Intensity_Transformations_(Histogram_Processing)_中文.pptx", loc: "p34–46" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p107" }
          ]
        },
        {
          id: "c3-2-4", title: "局部直方图处理", level: "了解",
          definition: "在像素的小邻域内做直方图处理，可揭示接近图像主体尺寸的小结构；全局均衡化可能放大平滑区域噪声，局部处理可弥补这一不足。",
          sources: [
            { type: "PPT课件", file: "Chapter_03b_Intensity_Transformations_(Histogram_Processing)_中文.pptx", loc: "p47" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p112" }
          ]
        }
      ]
    },
    {
      id: "ch3-3", title: "空间滤波", level: "掌握",
      points: [
        {
          id: "c3-3-1", title: "邻域运算与空间滤波过程", level: "掌握",
          definition: "邻域运算处理的范围比点运算大，通常是以中心像素为中心的矩形；空间滤波是把滤波核在图像上滑动，在每个位置把核系数与对应像素相乘再求和。简单邻域运算包括取邻域最小值、最大值、中值。",
          bullets: [
            "3×3 滤波：输出 = Σ(核系数 × 对应像素)，对每个像素重复。",
            "中值：一组数排序后的中点值；对脉冲噪声（椒盐噪声）常比平均效果好，且能更好保持边缘。"
          ],
          relations: ["平滑滤波器", "锐化滤波器", "相关与卷积"],
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p3–7" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p115" }
          ]
        },
        {
          id: "c3-3-2", title: "平滑（低通）空间滤波器", level: "掌握",
          definition: "平滑滤波平均中心邻域内像素，用于去除噪声、突出整体细节，代价是模糊边缘。",
          bullets: [
            "盒式（均值）滤波：3×3 核系数均为 1/9。",
            "加权平均：离中心越近权重越大，如高斯型 3×3 核权重 1 2 1 / 2 4 2 / 1 2 1，除以 16。",
            "中值滤波器是非线性滤波器，对椒盐噪声（脉冲噪声）效果好，需对像素排序，对 50% 以内脉冲噪声具有鲁棒性，比平均滤波更能保持边缘。",
            "核尺寸越大，细节越消失、模糊越明显。"
          ],
          formulas: [
            { expr: "g(s,t) = (1/(mn)) Σ((x,y)∈S) f(x,y)", latex: "g(s,t)=\\frac{1}{mn}\\sum_{(x,y)\\in S}f(x,y)", meaning: "邻域算术均值滤波；S 为 mn 像素邻域" }
          ],
          relations: ["空间滤波", "噪声模型", "中值滤波器"],
          pitfalls: ["均值滤波会模糊边缘；中值滤波是非线性的，不能用加权平均表示。"],
          compare: {
            title: "均值滤波与中值滤波对比",
            head: ["对比项", "算术均值滤波", "中值滤波"],
            rows: [
              ["是否线性", "线性（邻域像素加权求和）", "非线性（排序后取中位值）"],
              ["对椒盐脉冲噪声", "效果一般，噪声被摊薄为灰雾", "效果好，孤立脉冲被直接剔除"],
              ["计算方式", "邻域像素求和后除以 mn", "邻域排序后取中位值"],
              ["主要代价", "边缘与细节一同被模糊", "需排序，计算量较大"]
            ]
          },
          examFocus: [
            "大纲掌握级：掌握空间域平滑（低通）滤波的方法与适用条件。",
            "录音重点（REC_20261230_140206 20:05）：盒式、高斯核为平滑低通核；中值为非线性滤波，需与线性均值区分。",
            "易混点：均值线性、中值非线性；判断对边缘保持能力与噪声类型的选择。"
          ],
          summary: "平滑滤波以邻域平均抑制高频噪声：均值线性但模糊边缘，中值非线性且更能保持边缘；核尺寸越大，细节损失与模糊越明显。",
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p8–18" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p123–131" }
          ]
        },
        {
          id: "c3-3-3", title: "图像边缘的处理方式", level: "了解",
          definition: "在图像边缘缺少像素构成邻域，常见处理：省略缺失像素；用全白/全黑填充；复制边缘像素；截断图像；允许像素在图像四周环绕（循环卷积式，可能产生伪影）。",
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p19–21" }
          ]
        },
        {
          id: "c3-3-4", title: "相关与卷积", level: "掌握",
          definition: "相关直接把核与图像对齐相乘求和；卷积需要先把核关于原点翻转（上下、左右各翻一次）再滑动相乘求和。对称滤波器相关与卷积结果相同。",
          bullets: [
            "卷积 = 核翻转 + 滑动相乘求和；这是卷积与相关的唯一微妙区别。",
            "线性空间滤波在原理上对应卷积；工程中核对称时常可直接按相关实现。"
          ],
          relations: ["空间滤波", "二维卷积", "循环卷积"],
          pitfalls: ["卷积必须先翻转核，相关不翻转；判断二者区别看核是否关于原点对称。"],
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p22" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p116" }
          ]
        },
        {
          id: "c3-3-5", title: "空间微分：一阶与二阶导数", level: "掌握",
          definition: "微分度量函数的变化率。一阶导数在恒定强度处为零、在阶跃或斜坡起点非零、沿斜坡非零；二阶导数在恒定强度处为零、在阶跃或斜坡起点和终点处非零、沿恒定斜率斜坡为零。",
          bullets: [
            "一阶导数：后续值之差，度量变化率。",
            "二阶导数：同时考虑当前值前后两侧的值；在斜坡边缘过零点，产生符号相反的双重响应。",
            "一阶导数通常产生较粗的边缘；二阶导数对细线等小细节响应更强，对灰度阶跃产生双重响应（便于检测过零点）。"
          ],
          relations: ["拉普拉斯算子", "梯度", "Sobel 算子"],
          pitfalls: ["一阶导数响应斜坡，二阶导数响应斜坡的起止点；边缘粗细不同。"],
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p31–39,64" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p132" }
          ]
        },
        {
          id: "c3-3-6", title: "拉普拉斯算子（二阶锐化）", level: "掌握",
          definition: "拉普拉斯是各向同性的二阶导数锐化算子：∇²f = ∂²f/∂x² + ∂²f/∂y²。对图像作用后突出边缘和不连续处；拉普拉斯结果本身不是增强图像，需与原图像组合。",
          bullets: [
            "锐化图像 g = f − ∇²f（核中心取负号时），使边缘和细小细节更明显；整个过程可合并为一次滤波操作。",
            "常用 3×3 拉普拉斯核中心为正或负，对应“减去拉普拉斯”的不同写法。"
          ],
          formulas: [
            { expr: "∇²f = ∂²f/∂x² + ∂²f/∂y²", latex: "\\nabla^2 f=\\frac{\\partial^2 f}{\\partial x^2}+\\frac{\\partial^2 f}{\\partial y^2}", meaning: "二维拉普拉斯算子" },
            { expr: "g(x,y) = f(x,y) − ∇²f(x,y)", latex: "g(x,y)=f(x,y)-\\nabla^2 f(x,y)", meaning: "用拉普拉斯结果与原图组合得到锐化图像" }
          ],
          relations: ["二阶导数", "锐化滤波器", "频域拉普拉斯"],
          examFocus: [
            "大纲掌握级：掌握锐化（高通）空间滤波方法。",
            "录音重点（REC_20261230_140206 20:05）：拉普拉斯为二阶差分算子。"
          ],
          summary: "拉普拉斯是各向同性二阶导数算子，对边缘、孤立点和细线响应强；其结果本身不是增强图像，必须与原图组合（减去拉普拉斯分量）才得到锐化图。",
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p40–50" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p134" }
          ]
        },
        {
          id: "c3-3-7", title: "反锐化掩模与高提升滤波", level: "理解",
          definition: "由模糊图像 b = Blur{f} 得到掩模 g_mask = f − b，再 g = f + k·g_mask；k≥0。k>1 时称为高提升滤波。",
          bullets: [
            "掩模来自原图与平滑图之差；高提升滤波放大掩模的锐化作用。"
          ],
          formulas: [
            { expr: "g_mask = f − b", latex: "g_{\\text{mask}}=f-b", meaning: "非锐化掩模（原图减模糊图）" },
            { expr: "g = f + k · g_mask", latex: "g=f+k\\,g_{\\text{mask}}", meaning: "反锐化掩模；k>1 为高提升滤波" }
          ],
          relations: ["平滑滤波器", "锐化滤波器"],
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p51–53" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p137" }
          ]
        },
        {
          id: "c3-3-8", title: "梯度与 Sobel 算子（一阶锐化）", level: "掌握",
          definition: "函数 f 在 (x,y) 处的梯度为列向量 ∇f = [Gₓ Gᵧ]ᵀ，指向强度增长最快的方向；梯度幅值给出边缘强度。实际中常简化为 |Gₓ|+|Gᵧ| 或平方和开方。Sobel 算子用两个 3×3 核分别求 x、y 方向梯度，再把结果相加。",
          bullets: [
            "Sobel 边缘检测常用：两方向滤波后合成梯度幅值。",
            "梯度幅值：M(x,y) = √(Gₓ²+Gᵧ²)，近似 M ≈ |Gₓ|+|Gᵧ|。"
          ],
          formulas: [
            { expr: "∇f = [Gₓ Gᵧ]ᵀ", latex: "\\nabla f=[G_x\\ G_y]^{T}", meaning: "图像梯度向量" },
            { expr: "M(x,y) = √(Gₓ² + Gᵧ²)", latex: "M(x,y)=\\sqrt{G_x^2+G_y^2}", meaning: "梯度幅值（边缘强度）" }
          ],
          relations: ["一阶导数", "边缘检测", "拉普拉斯算子"],
          examFocus: [
            "大纲掌握级：掌握一阶锐化（梯度 / Sobel）方法。",
            "录音重点（REC_20261230_140206 20:05）：Sobel 对应梯度；需区分 Sobel x、Sobel y 两个核分别检测的边缘方向。"
          ],
          summary: "梯度指向强度增长最快的方向，其幅值即边缘强度；Sobel 用两个 3×3 核分别求 x、y 方向梯度，再合成为梯度幅值。",
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p55–59" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p138" }
          ]
        },
        {
          id: "c3-3-9", title: "组合空间增强方法", level: "了解",
          definition: "成功的图像增强通常组合一系列技术：先做拉普拉斯/Sobel 锐化，再用平滑掩模、掩模乘积、叠加与幂律变换等分步得到最终效果，而非单一操作完成。",
          sources: [
            { type: "PPT课件", file: "Chapter_03c_Spatial_Filtering-2_中文.pptx", loc: "p65–69" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p143" }
          ]
        }
      ]
    },
    {
      id: "ch3-4", title: "实验专题（实验一、实验二）", level: "理解",
      points: [
        {
          id: "c3-4-1", title: "图像代数运算（加、减、掩模相乘）", level: "理解",
          definition: "对两幅或多幅已配准图像做逐像素算术运算：加法用于多幅含噪图像平均去噪或叠加掩模；减法用于背景相减、差分检测运动或变化；相乘（掩模）用掩模图逐像素乘，把感兴趣区域保留、其余置零。",
          bullets: [
            "减法恢复条件：两幅混合图除待分离的目标分量外，其余灰度必须一致，相减后才能把目标分量恢复出来。",
            "加法平均去噪的前提是参与图像严格配准、噪声零均值且不相关。"
          ],
          relations: ["空间域增强", "K 幅图像平均去噪"],
          sources: [
            { type: "实验报告", file: "实验报告_实验1 灰度变换与空间滤波.docx", loc: "一、点运算；二、代数运算" }
          ]
        },
        {
          id: "c3-4-2", title: "几何变换：缩放、旋转与插值失真", level: "理解",
          definition: "缩放分为比例缩放（各向同性）与非比例缩放（各向异性）；非比例缩放改变长宽比，结果不能复原为原几何形状。旋转分为整倍角（90° 倍数）与非整倍角：整倍角旋转像素仍落在网格上，无插值失真；非整倍角后像素映射到非整数坐标，需最近邻或双线性插值，产生边缘锯齿与细节失真。",
          bullets: [
            "比例缩放保持形状，非比例缩放会把矩形拉成不同长宽比的图形。",
            "几何畸变需通过几何变换校正恢复；插值方法越简单，锯齿与块效应越明显。"
          ],
          relations: ["几何校正", "灰度插值"],
          sources: [
            { type: "实验报告", file: "实验报告_实验1 灰度变换与空间滤波.docx", loc: "三、缩放；四、旋转" }
          ]
        },
        {
          id: "c3-4-3", title: "高斯平滑与盒式（均值）平滑对比", level: "理解",
          definition: "高斯核中心权重大、权重随距离衰减较快，边缘过渡自然、振铃弱；σ 越小核越小、峰值越集中、平滑范围越小，核尺寸可取 ⌈6σ⌉ 的最小奇数。盒式（均值）核等权、边缘过渡较生硬。要达到同样的平滑程度，盒式核通常需要比高斯核更大的尺寸。",
          bullets: [
            "σ 越大、核越大，高频细节丢失越多、模糊程度越高。",
            "高斯系数之和应归一化为 1，否则平滑后整体亮度会偏移。"
          ],
          relations: ["均值/高斯平滑", "低通滤波器"],
          sources: [
            { type: "实验报告", file: "实验报告_实验2 空间滤波.docx", loc: "一、高斯滤波" }
          ]
        },
        {
          id: "c3-4-4", title: "直方图均衡化手算例题（5×4 矩阵）", level: "掌握",
          definition: "已知 5×4、8 个灰度级（0–7）的灰度矩阵，按四步手工均衡化：①统计各灰度频数 nₖ；②算概率 p(k)=nₖ/N；③累加得累积分布 CDF；④按 s=round((L−1)·CDF) 映射。",
          bullets: [
            "本例映射结果：0→1、1→1、2→3、3→4、4→5、5→6、6→7、7→7，均衡后灰度分布被拉平、对比度增强。",
            "MATLAB 函数：histcounts 统计各区间频数（只算不绘图），cumsum 累积求和得 CDF，bar 绘制柱状图。"
          ],
          formulas: [
            { expr: "sₖ = round( (L−1) · Σ(j=0…k) nⱼ / N )", latex: "s_k=\\operatorname{round}\\!\\left(\\frac{(L-1)\\sum_{j=0}^{k}n_j}{N}\\right)", meaning: "离散直方图均衡化映射；N 为总像素数，L 为灰度级数" }
          ],
          relations: ["直方图均衡化", "图像直方图"],
          sources: [
            { type: "实验报告", file: "实验报告_实验2 空间滤波.docx", loc: "五、直方图均衡化" }
          ]
        },
        {
          id: "c3-4-5", title: "空间滤波工程结论（边界、归一化、噪声与流水线顺序）", level: "理解",
          definition: "实验思考题结论：①边界处理——补零会在四周产生暗边和振铃伪影，replicate 复制与 symmetric 镜像边界更自然，边界处理主要影响边缘几像素；②核归一化——核系数和为 1 才能保证平坦区灰度不变，和小于 1 变暗、大于 1 变亮；③拉普拉斯是二阶高通算子，对噪声高频进一步放大，带噪图像直接锐化会出现雪花状散布亮暗噪点，应先低通去噪再锐化；④流水线顺序为“先降噪→再增强/提取→后处理”，先锐化后滤波会先把噪声放大，后续难以完全消除。",
          bullets: [
            "阈值选择（归属第 8 章阈值分割，见 c8-3-1 / c8-3-3）：固定阈值适合光照恒定、光源可控场景；Otsu 适合背景与目标可分但光照有波动的场景；局部（分块）阈值适合光照不均、有反光的场景。",
            "拉普拉斯对孤立点、细线敏感并产生双边缘响应，Sobel 对边缘方向敏感，二者可互补。"
          ],
          relations: ["拉普拉斯锐化", "Sobel 边缘检测", "中值滤波器"],
          pitfalls: ["相减/锐化前不要对拉普拉斯图像先归一化，否则差值图像会近乎黑色。"],
          sources: [
            { type: "实验报告", file: "实验报告_实验2 空间滤波.docx", loc: "六、思考题 1–4" }
          ]
        }
      ]
    }
  ]
};
