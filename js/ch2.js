// 第2章 数字图像基础（大纲第2章；教材第2章 p38–85）
window.KB_CH2 = {
  id: "ch2", no: 2, title: "数字图像基础",
  objective: "了解视觉感知要素；理解图像数字化过程与分辨率的关系；掌握像素间联系的概念与常用距离测度。",
  sections: [
    {
      id: "ch2-1", title: "视觉感知与光", level: "了解",
      points: [
        {
          id: "c2-1-1", title: "人眼结构与亮度适应", level: "了解",
          definition: "晶状体将来自物体的光聚焦到视网膜；视网膜上有感光细胞：视锥细胞约 600–700 万个，集中在中央凹周围，对颜色敏感；视杆细胞约 7500 万–1.5 亿个，感受弱光。",
          bullets: [
            "人类视觉系统理论上可感知约 10¹⁰ 种不同光强度，但任一时刻只能辨别少得多的等级，这就是亮度适应。",
            "一个区域的感知强度还与它周围区域的光强度有关（同时对比）。"
          ],
          relations: ["强度级分辨率"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p4–13" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p38–42" }
          ]
        },
        {
          id: "c2-1-2", title: "光与电磁波谱", level: "了解",
          definition: "光只是电磁波谱中能被人眼感知的特定部分；电磁波谱按波长划分。感知到的颜色由物体反射光的性质决定：白光照射绿色物体时，大部分波长被吸收，绿光被反射。",
          bullets: ["可见光约覆盖 400–700 nm。"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p18–19" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p43" }
          ]
        }
      ]
    },
    {
      id: "ch2-2", title: "数字化与分辨率", level: "掌握",
      points: [
        {
          id: "c2-2-1", title: "图像感知、取样与量化", level: "掌握",
          definition: "入射能量落在对该能量敏感的传感器材料上产生电压；传感器排列起来采集图像（单点、条带、阵列传感器）。数字传感器只能在离散能量级上测量有限数量的采样值。取样是对空间坐标离散化，量化是把连续的模拟亮度值转换为数字表示。",
          bullets: [
            "数字图像由 M 行、N 列像素组成，每个像素存储一个值（灰度图像通常 0–255，0 黑、255 白）。",
            "取样和量化后得到的数字图像永远只是真实世界场景的一种近似。"
          ],
          relations: ["空间分辨率", "强度级分辨率"],
          pitfalls: ["取样决定空间离散程度，量化决定灰度离散程度，二者概念不要混淆。"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p21–32" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p45–54" }
          ]
        },
        {
          id: "c2-2-2", title: "空间分辨率与强度级分辨率", level: "掌握",
          definition: "空间分辨率由取样方式决定，指图像中最小的可辨别细节，通常用像素大小或每英寸点数（DPI）描述；强度级分辨率指表示图像所用强度级的数量，用存储每个强度级的比特数表示。",
          bullets: [
            "比特数 b 对应强度级数 2ᵇ：1 bit→2 级，3 bpp→8 级，4 bpp→16 级，7 bpp→128 级，8 bpp→256 级。",
            "强度级数越多，可辨别细节越精细；但细节丰富时，强度分辨率对质量的影响变得更次要。",
            "分辨率是否够用取决于图像内容和用途：能看清所需内容即为够用。"
          ],
          relations: ["取样和量化", "灰度级"],
          pitfalls: ["空间分辨率关注像素/细节，强度分辨率关注灰度级数，二者不可混为一谈。"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p37–50" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p55–59" }
          ]
        },
        {
          id: "c2-2-3", title: "图像内插", level: "了解",
          definition: "在图像放大、缩小或几何变换时，用已知像素值按某种方法估算空白位置的像素值，常用最近邻、双线性、双三次内插。",
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p51–52" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p59" }
          ]
        }
      ]
    },
    {
      id: "ch2-3", title: "像素间的关系", level: "掌握",
      points: [
        {
          id: "c2-3-1", title: "邻域、邻接与连通", level: "掌握",
          definition: "像素 p 的四个水平、垂直相邻像素称为 4-邻域 N₄(p)；四个对角相邻像素记为 N_D(p)；二者合称 8-邻域。设 V 为定义邻接性所用的灰度值集合（二值图像取 V={1}），可定义 4-邻接、8-邻接与 m-邻接（混合邻接）。",
          bullets: [
            "m-邻接用于在像素之间定义唯一的路径，避免 8-邻接可能产生的多重连接，广泛用于图像分析与处理算法。",
            "连通区域、边界与连通性建立在邻接关系之上。"
          ],
          relations: ["邻域", "连通分量", "图像分割"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p53" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p60–62" }
          ]
        },
        {
          id: "c2-3-2", title: "像素间距离测度", level: "掌握",
          definition: "对像素 p(x,y)、q(s,t)，距离函数 D 满足非负性、对称性与三角不等式。常用三种距离：",
          bullets: [
            "欧氏距离 D_e(p,q) = √[(x−s)² + (y−t)²]。",
            "D4 距离（曼哈顿/街区距离）D₄(p,q) = |x−s| + |y−t|，距中心 D4 距离 ≤ T 的像素形成菱形。",
            "D8 距离（棋盘距离）D₈(p,q) = max(|x−s|, |y−t|)，距中心 D8 距离 ≤ T 的像素形成正方形。"
          ],
          relations: ["邻域", "形态学图像处理"],
          pitfalls: ["D4 距离走横竖步长，D8 距离允许对角步长，注意与对应邻域 N₄、N₈ 对应。"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p55–57" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p62" }
          ]
        }
      ]
    },
    {
      id: "ch2-4", title: "基本数学工具与运算", level: "理解",
      points: [
        {
          id: "c2-4-1", title: "多幅图像平均去噪", level: "掌握",
          definition: "设 g(x,y) = f(x,y) + η(x,y)，噪声 η 为零均值、空间上不相关。对 K 幅配准（对齐）的含噪图像取平均，输出 ḡ = (1/K)Σgᵢ。",
          bullets: [
            "平均后噪声均值仍为零，像素强度均值保持在 f(x,y) 附近。",
            "噪声方差变为原来的 1/K，即标准差变为原来的 1/√K；K 增大，像素强度的变异性减小。",
            "前提：参与平均的图像必须正确配准（对齐）。"
          ],
          relations: ["图像平滑", "噪声模型"],
          pitfalls: ["多幅图像必须严格对齐，否则平均会产生模糊与重影。"],
          formulas: [
            { expr: "ḡ(x,y) = (1/K) Σᵢ gᵢ(x,y)", latex: "\\bar{g}(x,y)=\\frac{1}{K}\\sum_{i}g_i(x,y)", meaning: "K 幅配准含噪图像的算术平均" },
            { expr: "Var[ḡ] = Var[η]/K", latex: "\\mathrm{Var}[\\bar{g}]=\\frac{\\mathrm{Var}[\\eta]}{K}", meaning: "平均后噪声方差降为原噪声方差的 1/K" }
          ],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p60–65" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p65–68" }
          ]
        },
        {
          id: "c2-4-2", title: "算术、集合、逻辑与空间运算", level: "了解",
          definition: "图像算术运算包括加、减、乘、除：图像相减可增强两幅掩膜图像的差异（如注射介质前后的 X 射线减影）；图像相乘可做掩膜或光照校正。集合运算与逻辑运算（与、或、非）作用于二值/像素集合；空间运算包括邻域运算、几何变换与图像配准。",
          bullets: [
            "图像减法：突出两幅图像的差异；可用于最低有效位置零、掩膜差影。",
            "几何变换：坐标映射加内插；图像配准：把多幅图像对齐到同一坐标系。"
          ],
          relations: ["图像内插", "多幅图像平均"],
          sources: [
            { type: "PPT课件", file: "Chapter_02_Digital_Image_Fundamentals_中文.pptx", loc: "p58–76" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p63–84" }
          ]
        }
      ]
    }
  ]
};
