// 第5章 图像复原与重建（大纲第5章；教材第5章 p234–289）
window.KB_CH5 = {
  id: "ch5", no: 5, title: "图像复原与重建",
  objective: "理解退化/复原模型；掌握常用空间滤波去噪方法；理解频率域复原方法、逆滤波、维纳滤波与投影重建基本原理。",
  sections: [
    {
      id: "ch5-1", title: "复原概念与噪声模型", level: "理解",
      points: [
        {
          id: "c5-1-1", title: "图像复原与增强的区别", level: "理解",
          definition: "图像复原试图复原已经退化的图像：识别退化过程并尝试逆转它。与图像增强相似，但复原更客观，依赖退化模型与统计特性。",
          relations: ["图像增强", "噪声模型"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p5" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p234" }
          ]
        },
        {
          id: "c5-1-2", title: "噪声模型与噪声类型", level: "掌握",
          definition: "含噪图像建模 g(x,y) = f(x,y) + η(x,y)，f 为原始像素，η 为噪声项。噪声产生于采集（数字化）和传输过程。常见噪声概率密度：高斯、瑞利、爱尔朗（伽马）、指数、均匀、脉冲（椒盐噪声）；周期噪声通常由电气或电磁干扰引起。",
          bullets: [
            "高斯噪声最常见；脉冲噪声表现为盐（亮）点和椒（暗）点。",
            "周期噪声在频谱中表现为规则的离散尖峰，适合用频域陷波/带阻去除。"
          ],
          formulas: [
            { expr: "g(x,y) = f(x,y) + η(x,y)", latex: "g(x,y)=f(x,y)+\\eta(x,y)", meaning: "噪声叠加模型" }
          ],
          relations: ["空间滤波", "周期噪声", "陷波滤波"],
          pitfalls: ["噪声项 η 的统计特性（分布、均值、相关性）决定选用哪种复原滤波器。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p6–12" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p235" }
          ]
        }
      ]
    },
    {
      id: "ch5-2", title: "空间滤波去噪", level: "掌握",
      points: [
        {
          id: "c5-2-1", title: "均值类滤波器", level: "掌握",
          definition: "对无噪声的纯噪声退化，可用空间均值滤波器平滑：",
          bullets: [
            "算术均值：邻域内取平均，实现简单，但会模糊图像。",
            "几何均值：与算术均值平滑效果相近，但丢失的图像细节更少。",
            "调和均值：对盐噪声效果好，对椒噪声无效，对高斯噪声表现良好。",
            "反调和均值：Q 为阶数，Q>0 可消除椒噪声，Q<0 可消除盐噪声，不能同时消除两者；Q=0 退化为算术均值，Q=−1 退化为调和均值。"
          ],
          relations: ["平滑滤波器", "噪声模型"],
          pitfalls: ["反调和均值 Q 选错方向会放大对应噪声；不能同时消除盐噪声和椒噪声。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p14–22" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p241" }
          ]
        },
        {
          id: "c5-2-2", title: "顺序统计滤波器", level: "掌握",
          definition: "基于对邻域内像素值排序的非线性空间滤波器：",
          bullets: [
            "中值滤波器：噪声去除表现出色，没有其他平滑滤波器的平滑效应，椒盐噪声下尤其有效。",
            "最大值滤波器：对椒噪声（暗点）有效；最小值滤波器：对盐噪声（亮点）有效。",
            "中点滤波器：对随机高斯噪声和均匀噪声有效。",
            "Alpha 修剪均值：先删去 d/2 个最低和 d/2 个最高灰度，再对剩余像素取平均。"
          ],
          relations: ["中值滤波器", "平滑滤波器"],
          pitfalls: ["最大值滤波保留亮值→去掉暗椒点；最小值滤波保留暗值→去掉亮盐点，二者不要记反。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p23–29" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p244" }
          ]
        },
        {
          id: "c5-2-3", title: "自适应中值滤波器", level: "理解",
          definition: "普通中值滤波器在脉冲噪声空间密度较大时效果下降；自适应中值滤波器根据邻域特征改变窗口尺寸，三个目的：去除脉冲噪声、平滑其他噪声、减少对对象边界的过度细化或加粗。",
          bullets: [
            "阶段 A：判断 zmed 是否为脉冲（zmed−zmin 与 zmed−zmax 符号），若是则增大窗口，否则进入阶段 B。",
            "阶段 B：判断当前像素 zxy 是否为脉冲，不是则保留 zxy，否则取 zmed。"
          ],
          relations: ["中值滤波器", "自适应滤波"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p31–38" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p248" }
          ]
        },
        {
          id: "c5-2-4", title: "周期噪声的频域去除", level: "理解",
          definition: "周期噪声通常由电气/电磁干扰引起，在图像中产生规则图案；傅里叶域中的带阻、陷波滤波器去除其特定频率范围，是最有效的方法。",
          relations: ["陷波滤波器", "带阻滤波器", "周期噪声"],
          sources: [
            { type: "PPT课件", file: "Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", loc: "p39–42" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p251" }
          ]
        }
      ]
    },
    {
      id: "ch5-3", title: "线性复原方法", level: "掌握",
      points: [
        {
          id: "c5-3-1", title: "线性、位置不变退化模型", level: "理解",
          definition: "退化建模 g = h * f + η，h 为退化函数冲激响应（点扩散函数），卷积意味着退化是线性且位置不变的。傅里域中 G = H·F + N。若退化函数未知，同时恢复 f 和 h 的问题称为盲去卷积。",
          formulas: [
            { expr: "g(x,y) = h(x,y) * f(x,y) + η(x,y)", latex: "g(x,y)=h(x,y)*f(x,y)+\\eta(x,y)", meaning: "线性位置不变退化模型（卷积形式）" },
            { expr: "G(u,v) = H(u,v)F(u,v) + N(u,v)", latex: "G(u,v)=H(u,v)F(u,v)+N(u,v)", meaning: "退化模型的频域形式" }
          ],
          relations: ["逆滤波", "维纳滤波", "卷积定理"],
          pitfalls: ["位置不变指退化机制只取决于像素值，不取决于像素所处位置。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", loc: "p10–12" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p258" }
          ]
        },
        {
          id: "c5-3-2", title: "逆滤波与伪逆滤波", level: "理解",
          definition: "无噪声时，逆滤波 F̂ = G/H。问题：当 H(k,l) 为零或很小时无法逆滤波；有噪声时 H 很小的频率上噪声项占主导。伪逆滤波在 H=0 的位置作特殊处理。",
          bullets: [
            "逆滤波在退化函数接近零的频率上会放大噪声，实际常把恢复限制在原点附近 H 不可能为零的频率上（带截止的逆滤波）。"
          ],
          formulas: [
            { expr: "F̂(u,v) = G(u,v) / H(u,v)", latex: "\\hat{F}(u,v)=G(u,v)/H(u,v)", meaning: "逆滤波；H=0 处无法复原" }
          ],
          relations: ["维纳滤波", "逆滤波"],
          pitfalls: ["纯逆滤波在低 H 处会被噪声淹没，噪声一大就不能直接用。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", loc: "p14–25" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p263" }
          ]
        },
        {
          id: "c5-3-3", title: "维纳滤波（最小均方误差 MMSE）", level: "掌握",
          definition: "把图像和噪声视为随机变量，寻找使估计与真实图像之间均方误差最小的线性估计。维纳滤波在频域实现，在 H 为双重分块循环矩阵、图像与噪声广义平稳时成立。",
          bullets: [
            "假设图像与噪声不相关；S_ff 为图像功率谱，S_ηη 为噪声功率谱。",
            "特殊情形：无噪声时退化为逆滤波；无模糊时输出为观测本身。"
          ],
          formulas: [
            { expr: "H_W(u,v) = H*(u,v) / [|H(u,v)|² + S_ηη(u,v)/S_ff(u,v)]", latex: "H_W(u,v)=\\frac{H^*(u,v)}{|H(u,v)|^2+S_{\\eta\\eta}/S_{ff}}", meaning: "维纳滤波器传递函数（H* 为 H 的共轭）" },
            { expr: "F̂(u,v) = H_W(u,v) · G(u,v)", latex: "\\hat{F}(u,v)=H_W(u,v)\\cdot G(u,v)", meaning: "维纳复原输出" }
          ],
          relations: ["逆滤波", "约束最小二乘滤波", "功率谱"],
          pitfalls: ["维纳滤波需要图像与噪声的功率谱统计量；不知道功率谱时退而求其次用 CLS。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", loc: "p26–44" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p264" }
          ]
        },
        {
          id: "c5-3-4", title: "约束最小二乘滤波（CLS）", level: "了解",
          definition: "当没有功率谱信息时，维纳滤波不是最优；CLS 在准则中引入平滑项（Q 为高通算子，如拉普拉斯），最小化平滑项与数据保真项，λ 控制平滑程度。",
          bullets: [
            "低噪声时维纳与 CLS 结果相近；高噪声时若 λ 选择得当，CLS 可优于维纳；选 λ 比估计 SNR 更容易。"
          ],
          relations: ["维纳滤波", "拉普拉斯算子"],
          sources: [
            { type: "PPT课件", file: "Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", loc: "p45–49" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p267" }
          ]
        },
        {
          id: "c5-3-5", title: "复原性能度量", level: "了解",
          definition: "常用均方误差 MSE 与信噪比 SNR 评价复原图像与原始图像的接近程度。",
          bullets: [
            "MSE 衡量复原图与原图对应像素差值的平方平均；数值越小表示越接近原图。",
            "SNR（以及峰值信噪比 PSNR）以信号功率与噪声/误差功率之比衡量复原质量，比值越大越好。",
            "这类客观度量需以原始未退化图像为参照；无原图时只能做主观或基于退化模型的判断。"
          ],
          relations: ["图像复原"],
          sources: [
            { type: "PPT课件", file: "Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", loc: "p50–51" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p267" }
          ]
        }
      ]
    },
    {
      id: "ch5-4", title: "由投影重建图像", level: "理解",
      points: [
        {
          id: "c5-4-1", title: "CT 原理与拉东变换", level: "理解",
          definition: "CT 通过从许多不同方向照射物体，由投影重建内部结构。平行射线束投影可建模为沿直线 xcosθ+ysinθ=ρ 的射线和（线积分），这就是拉东变换；g(ρ,θ) 以 ρ、θ 为坐标表示的图像称为正弦图。",
          bullets: [
            "简单反投影把一维信号沿光束方向复制回去，得到的是模糊图像。",
            "只考虑 0–180° 投影，相差 180° 的投影互为镜像。"
          ],
          relations: ["傅里叶切片定理", "滤波反投影"],
          sources: [
            { type: "PPT课件", file: "Chapter_05c_Image_Restoration_(Reconstruction_from_Projections)_中文.pptx", loc: "p4–18" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p273" }
          ]
        },
        {
          id: "c5-4-2", title: "傅里叶切片定理", level: "理解",
          definition: "某角度下投影的一维傅里叶变换，是图像二维傅里叶变换在该方向上的一个切片（中心切片）。它是图像重建方法的理论基础。",
          bullets: ["设 u=ωcosθ、v=ωsinθ，投影一维 FT 在频率 ω 处的值等于图像二维 FT 在 (u,v) 处的值。"],
          relations: ["拉东变换", "滤波反投影"],
          sources: [
            { type: "PPT课件", file: "Chapter_05c_Image_Restoration_(Reconstruction_from_Projections)_中文.pptx", loc: "p25–29" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p279" }
          ]
        },
        {
          id: "c5-4-3", title: "滤波反投影（FBP）", level: "理解",
          definition: "直接反投影结果模糊；FBP 在反投影前先用斜坡滤波器 |ω| 对投影进行高通滤波：计算投影一维 FT，乘以 |ω|（再乘合适窗函数，如汉明窗），一维逆 FT，再反投影叠加。",
          bullets: [
            "斜坡滤波器 H(ω)=|ω| 在无穷远处不可积，需在频域截断，常用盒形窗或汉明窗以减小振铃。",
            "采样角度数量与射线数量决定重建图像质量，需防止混叠。"
          ],
          formulas: [
            { expr: "H(ω) = |ω|", latex: "H(\\omega)=|\\omega|", meaning: "滤波反投影中的斜坡（高通）滤波函数" }
          ],
          relations: ["反投影", "傅里叶切片定理"],
          pitfalls: ["简单反投影模糊；FBP 先在频域用斜坡滤波，再做反投影，二者区别是考试重点。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05c_Image_Restoration_(Reconstruction_from_Projections)_中文.pptx", loc: "p30–43" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p280" }
          ]
        }
      ]
    },
    {
      id: "ch5-5", title: "实验专题（实验四：图像复原）", level: "理解",
      points: [
        {
          id: "c5-5-1", title: "六种噪声的分布特征与直方图判定", level: "掌握",
          definition: "高斯噪声以原灰度为中心对称钟形展开，平均灰度不变，方差与亮度无关；瑞利、爱尔朗（伽马）、指数为单边右偏分布，直方图峰值贴近 0、向高灰度拖尾，整体把图像抬亮；均匀噪声直方图呈矩形，方差只由区间宽度决定；脉冲（椒盐）噪声在 0 与 255 处各形成一根孤立 δ 尖峰。",
          bullets: [
            "判定依据：对称展宽且均值不变按高斯处理；整体右移、峰值贴 0 属瑞利/伽马/指数类单边噪声；两端出现孤立尖峰属脉冲噪声。",
            "前五类连续分布可用线性平滑滤波抑制；脉冲噪声必须用统计排序（中值）类滤波器，线性平均只会把极值点摊成灰斑。"
          ],
          relations: ["噪声模型与噪声类型", "中值滤波器", "均值类滤波器"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "一、带噪图像及其直方图" }
          ]
        },
        {
          id: "c5-5-2", title: "反谐波滤波器 Q 值机理与适用边界", level: "理解",
          definition: "反谐波（反调和）均值是窗口内灰度的幂次加权平均：Q>0 时大灰度占优，输出被拉向亮像素，从而去掉 0 值椒噪声；Q<0 时小灰度占优，去掉 255 盐噪声。极性取反时，极值像素在分母中贡献极大项，输出被拉到该极值附近，噪声由“点”扩散成“斑”。",
          bullets: [
            "Q=0 退化为算术均值，Q=−1 退化为调和均值；|Q| 越大去点越彻底，但正常区域灰度也向极值偏移，数值稳定性下降。",
            "只对单一极性脉冲有效：椒、盐同时存在时任何 Q 都只能抑制一种而放大另一种；使用前必须已知噪声极性，极性错误比不滤波更差。"
          ],
          formulas: [
            { expr: "ĝ = Σ f^(Q+1) / Σ f^Q", latex: "\\hat{g}=\\frac{\\sum f^{Q+1}}{\\sum f^{Q}}", meaning: "反谐波（反调和）均值滤波器，Q 为阶数" }
          ],
          relations: ["均值类滤波器", "顺序统计滤波器"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "二、均值滤波器（反谐波）" }
          ]
        },
        {
          id: "c5-5-3", title: "中值与自适应中值滤波对比及选用", level: "理解",
          definition: "普通中值滤波窗口固定：窗口越大去噪越彻底，但对细结构（细引脚、字符）破坏也越大；当局部脉冲密度超过 50%，窗口内中值本身被污染，固定窗口中值失效。自适应中值滤波器先判断中值是否可信、再判断中心像素是否为噪声，只有确认中心像素是噪声才用中值替换，非噪声像素原样保留。",
          bullets: [
            "AMF 细节保留好，代价是为每个像素在多个窗口求序统计量，运算量约为 3×3 中值的 10~20 倍。",
            "选用：脉冲密度低、实时性要求高（视频流预处理）用 3×3 中值；脉冲密度高或未知、且细节重要（医学影像、工业检测、字符识别）用自适应中值，Smax 应大于最大脉冲团块尺寸。"
          ],
          relations: ["自适应中值滤波器", "中值滤波器"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "三、中值与自适应中值滤波器" }
          ]
        },
        {
          id: "c5-5-4", title: "线性与非线性滤波对条带几何的影响（习题）", level: "理解",
          definition: "同一幅细条带图像上：算术平均只降低对比度、条带几何宽度不变，峰值按窗口内白像素比例下降；最大值滤波等价于灰度膨胀，亮结构向四周扩张，条带变粗、缝隙变窄，方形结构元下四角保持直角；中点滤波输出 (zmax+zmin)/2，跨边界窗口输出中灰，亮结构视觉宽度收缩、被中灰包围，缝隙变宽。",
          bullets: [
            "线性滤波改变的是灰度；非线性排序统计与形态学滤波改变的是几何形状。",
            "最大值滤波使宽高各增加 s−1（s 为窗口边长）；中点滤波使可见白宽收缩、缝隙相应扩大。"
          ],
          relations: ["顺序统计滤波器", "最大值滤波器", "形态学膨胀"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "四、习题 5.1 / 5.7 / 5.9" }
          ]
        },
        {
          id: "c5-5-5", title: "正弦图中的点、直线、圆轨迹", level: "理解",
          definition: "雷登变换后：空间中的一点在正弦图中成为一条正弦曲线（位于图像中心的点退化为一条水平直线）；一条直线在其法向角度收缩成一个亮点，其余角度展开为斜带；旋转对称的圆在任何角度投影都是同样的边缘双峰，表现为两条与 θ 无关的水平亮带。",
          bullets: [
            "体现中心切片定理：固定 θ 的投影做一维傅里叶变换，等于图像二维频谱中过原点、垂直于该方向的那条切片。",
            "工程上用“结构—轨迹”对应识别伪影：直线伪影对应正弦图点状异常，环形坏道对应固定整行异常，角度欠采样对应 θ 方向条纹。"
          ],
          relations: ["CT 原理与拉东变换", "傅里叶切片定理"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "六、思考题 3" }
          ]
        },
        {
          id: "c5-5-6", title: "去噪与增强的顺序，正弦图阶段处理", level: "理解",
          definition: "直方图均衡是单调点变换，不改变信噪比，只会把噪声与信号一起拉伸；先均衡化再去噪会放大噪声相对对比度，使后续更难区分信号，正确顺序是先去噪、后增强。CT 流程中越靠前的环节噪声模型越简单，能在正弦图阶段处理的问题应在反投影前处理，否则局部误差会被反投影抹成整幅伪影。",
          bullets: [
            "正弦图阶段推荐顺序：坏道检测与补全→投影域去噪→稀疏角度补全→金属轨迹修复→滤波反投影或迭代重建。",
            "先修坏道（确定性缺陷，幅度远大于噪声）再去噪；先补角度再修金属，因为角度补全依赖完整角度采样结构。"
          ],
          relations: ["滤波反投影（FBP）", "直方图均衡化", "周期噪声"],
          sources: [
            { type: "实验报告", file: "实验报告_实验4 图像复原实验.docx", loc: "六、思考题 2、4" }
          ]
        }
      ]
    }
  ]
};
