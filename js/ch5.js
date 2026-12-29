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
            { expr: "g(x,y) = f(x,y) + η(x,y)", meaning: "噪声叠加模型" }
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
            { expr: "g(x,y) = h(x,y) * f(x,y) + η(x,y)", meaning: "线性位置不变退化模型（卷积形式）" },
            { expr: "G(u,v) = H(u,v)F(u,v) + N(u,v)", meaning: "退化模型的频域形式" }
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
            { expr: "F̂(u,v) = G(u,v) / H(u,v)", meaning: "逆滤波；H=0 处无法复原" }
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
            { expr: "H_W(u,v) = H*(u,v) / [|H(u,v)|² + S_ηη(u,v)/S_ff(u,v)]", meaning: "维纳滤波器传递函数（H* 为 H 的共轭）" },
            { expr: "F̂(u,v) = H_W(u,v) · G(u,v)", meaning: "维纳复原输出" }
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
            { expr: "H(ω) = |ω|", meaning: "滤波反投影中的斜坡（高通）滤波函数" }
          ],
          relations: ["反投影", "傅里叶切片定理"],
          pitfalls: ["简单反投影模糊；FBP 先在频域用斜坡滤波，再做反投影，二者区别是考试重点。"],
          sources: [
            { type: "PPT课件", file: "Chapter_05c_Image_Restoration_(Reconstruction_from_Projections)_中文.pptx", loc: "p30–43" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p280" }
          ]
        }
      ]
    }
  ]
};
