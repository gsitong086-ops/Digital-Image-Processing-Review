// 第7章 形态学图像处理（大纲第7章；教材第9章 p469–511）
window.KB_CH7 = {
  id: "ch7", no: 7, title: "形态学图像处理",
  objective: "掌握二值形态学与灰度形态学的基本操作及其在图像处理中的应用。",
  sections: [
    {
      id: "ch7-1", title: "预备知识", level: "掌握",
      points: [
        {
          id: "c7-1-1", title: "邻域、邻接与结构元素", level: "掌握",
          definition: "像素 p 的 4 邻域 N₄(p) 为四个水平、垂直相邻像素，N_D(p) 为四个对角相邻像素，合称 8-邻域。设 V 为定义邻接的灰度集合（二值图取 V={1}），可定义 4-邻接、8-邻接与 m-邻接（混合邻接）。",
          bullets: [
            "m-邻接在像素间定义唯一路径，避免 8-邻接的多重连接。",
            "结构元素（SE）是用于检查图像中感兴趣性质的小集合/子图像，必须指定原点；SE 补零成矩形形式，反射和平移用于形态学运算。"
          ],
          relations: ["连通分量", "腐蚀", "膨胀"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p4–13" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p469" }
          ]
        }
      ]
    },
    {
      id: "ch7-2", title: "腐蚀与膨胀", level: "掌握",
      points: [
        {
          id: "c7-2-1", title: "腐蚀", level: "掌握",
          definition: "集合 A 被结构元素 B 腐蚀：结果是所有使 B 平移后完全包含于 A 的点 z 的集合。腐蚀是收缩运算：分离相连对象、剥离凸出部分，同时使对象收缩。",
          formulas: [
            { expr: "A ⊖ B = { z | (B)z ⊆ A }", latex: "A\\ominus B=\\{z\\mid (B)_z\\subseteq A\\}", meaning: "腐蚀：B 平移后完全包含于 A 的原点集合" }
          ],
          relations: ["膨胀", "开运算", "边界提取"],
          pitfalls: ["腐蚀使前景对象变小、变细；不能只收缩不考虑连通性。"],
          summary: "腐蚀把前景对象向内收缩：结构元平移后必须完全落在 A 内才保留原点。用途是分离粘连对象、剥除小于结构元的凸出与毛刺；腐蚀结果与原图相减可得到对象边界，先腐蚀后膨胀即开运算。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p14–18" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p472" }
          ]
        },
        {
          id: "c7-2-2", title: "膨胀", level: "掌握",
          definition: "集合 A 被 B 膨胀：结果是所有使反射后的 B 平移后与 A 至少有一个元素重叠的点 z 的集合。膨胀是加厚运算：可架接缺口、修复断裂和凹陷，同时放大对象。",
          formulas: [
            { expr: "A ⊕ B = { z | (B̂)z ∩ A ≠ ∅ }", latex: "A\\oplus B=\\{z\\mid (\\hat{B})_z\\cap A\\neq\\varnothing\\}", meaning: "膨胀：反射后的 B 平移后与 A 相交的原点集合" }
          ],
          relations: ["腐蚀", "闭运算"],
          pitfalls: ["膨胀使前景对象变大、变粗；与腐蚀互为对偶。"],
          summary: "膨胀把前景对象向外加厚：反射后的结构元平移后只要与 A 有重叠即保留原点。用途是架接缺口、修复断裂与凹陷、连接相邻区域；先膨胀后腐蚀即闭运算，膨胀与腐蚀关于补集和映像互为对偶。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p19–22" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p474" }
          ]
        },
        {
          id: "c7-2-3", title: "腐蚀与膨胀的对偶性", level: "掌握",
          definition: "腐蚀与膨胀相对于集合补和反射互为对偶：一幅图像的腐蚀就是其背景的膨胀（当 SE 对称时）。",
          bullets: [
            "对偶关系可表述为：A 被结构元素腐蚀，等价于 A 背景补集被该结构元素反射后膨胀，再取补集；膨胀与腐蚀互为对偶。",
            "对偶性是形态学公式推导的常用性质，开闭运算等后续操作也建立在腐蚀、膨胀及其对偶关系之上。"
          ],
          relations: ["腐蚀", "膨胀"],
          summary: "腐蚀与膨胀相对于集合补集和反射互为对偶：对前景做腐蚀等价于对背景做膨胀，反之亦然。这条对偶性是开闭运算对偶、形态学公式推导与灰度形态学的基础。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p23" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        }
      ]
    },
    {
      id: "ch7-3", title: "开运算与闭运算", level: "掌握",
      points: [
        {
          id: "c7-3-1", title: "开运算", level: "掌握",
          definition: "A 被 B 开运算：先用 B 腐蚀 A，再用 B 对结果膨胀。几何上相当于 B 在 A 边界内部滚动，边界由最深入 A 内侧的点定义；开运算圆化外凸角，移除小于 SE 的突出对象。",
          formulas: [
            { expr: "A ∘ B = (A ⊖ B) ⊕ B", latex: "A\\circ B=(A\\ominus B)\\oplus B", meaning: "开运算：先腐蚀后膨胀" }
          ],
          relations: ["腐蚀", "膨胀", "闭运算"],
          summary: "开运算 = 先腐蚀后膨胀。结构元在 A 内侧滚动，圆化外凸角、移除小于结构元的突出物与孤立亮点，结果仍是 A 的子集（不会让物体变大）；常用于去除小的亮细节而保留大结构。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p25–27" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        },
        {
          id: "c7-3-2", title: "闭运算", level: "掌握",
          definition: "A 被 B 闭运算：先用 B 膨胀 A，再用 B 对结果腐蚀。几何上 B 在边界外侧滚动；闭运算圆化内凹角，弥合细小缺口和裂缝。",
          formulas: [
            { expr: "A • B = (A ⊕ B) ⊖ B", latex: "A\\bullet B=(A\\oplus B)\\ominus B", meaning: "闭运算：先膨胀后腐蚀" }
          ],
          relations: ["开运算", "膨胀", "腐蚀"],
          pitfalls: ["开运算先腐后胀，闭运算先胀后腐；二者互为对偶。"],
          summary: "闭运算 = 先膨胀后腐蚀。结构元在 A 外侧滚动，圆化内凹角、弥合细小缺口与裂缝、填充小孔洞，结果包含 A（不会让物体变小）；与开运算互为对偶。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p28–30" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        },
        {
          id: "c7-3-3", title: "开/闭运算性质与形态学滤波", level: "理解",
          definition: "开运算、闭运算都满足传递性（再次运算不再产生变化）。先开运算再闭运算可在尽量少扭曲图像的前提下消除噪声：去除背景亮点和内部暗噪声，保持目标结构。",
          relations: ["开运算", "闭运算", "噪声去除"],
          summary: "开闭运算都满足单调与幂等（重复运算不再改变结果）。先开后闭的组合可在尽量少扭曲目标的前提下同时去掉背景亮点和内部暗噪声；结构元尺寸须小于目标结构宽度，否则会伤及其余结构。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p32–38" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        },
        {
          id: "c7-3-4", title: "击中-击不中变换", level: "了解",
          definition: "形状检测的基本工具：在 A 中同时匹配目标形状 B 与其背景 W，两个结果取交集，定位形状 D 在图像中的位置。",
          relations: ["细化", "凸包", "结构元素"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p39–41" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p480" }
          ]
        }
      ]
    },
    {
      id: "ch7-4", title: "基本形态学算法", level: "掌握",
      points: [
        {
          id: "c7-4-1", title: "边界提取", level: "掌握",
          definition: "集合 A 的边界 β(A) = A − (A⊖B)，即原图减去腐蚀结果；3×3 SE 得到一像素厚的边界。",
          formulas: [
            { expr: "β(A) = A − (A ⊖ B)", latex: "\\beta(A)=A-(A\\ominus B)", meaning: "边界提取：原图减腐蚀结果" }
          ],
          relations: ["腐蚀", "区域填充"],
          summary: "边界提取用原图减去腐蚀结果：腐蚀剥掉最外一圈，相减后留下一像素厚的轮廓。这是腐蚀最直接的应用之一，常作为后续区域分析的前置步骤。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p43–44" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p483" }
          ]
        },
        {
          id: "c7-4-2", title: "孔洞填充", level: "掌握",
          definition: "给定边界内一个种子点，用十字形 SE 反复膨胀 Xₖ，每次与 Aᶜ 求交集，迭代到 Xₖ=X(k−1) 为止，可填充被边界包围的孔洞。",
          formulas: [
            { expr: "Xₖ = (X(k−1) ⊕ B) ∩ Aᶜ", latex: "X_k=(X_{k-1}\\oplus B)\\cap A^c", meaning: "孔洞填充迭代式；Aᶜ 把结果限制在背景内" }
          ],
          relations: ["膨胀", "连通分量"],
          summary: "孔洞填充从边界内一个种子点出发，用十字形结构元反复膨胀并与背景补集相交，把结果约束在背景内，迭代到不再变化即填满被边界包围的孔洞；与连通分量提取的区别是与补集相交而非与前景相交。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p45–49" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p483" }
          ]
        },
        {
          id: "c7-4-3", title: "连通分量提取", level: "掌握",
          definition: "给定连通分量上一个种子点，用正方形 SE 反复膨胀并与 A 求交集，迭代到稳定，可提取整个连通分量；与孔洞填充类似，只是使用 A 而不是 A 的补集。",
          relations: ["连通性", "孔洞填充"],
          summary: "连通分量提取从分量内一个种子点出发，用方形结构元反复膨胀并与前景 A 相交，迭代到稳定即把整个连通分量取出。流程与孔洞填充对偶：一个用前景 A 约束，一个用背景补集约束。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p50–53" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p485" }
          ]
        },
        {
          id: "c7-4-4", title: "凸包、细化、加粗与骨架", level: "了解",
          definition: "凸包是包含集合 A 的最小凸集，凸包与 A 的差为凸缺；细化借助击中-击不中变换把目标细化为单像素宽的线条，加粗是细化的对偶；骨架 S(A) 由能在 A 内找到的最大圆盘定义，可由腐蚀和开运算迭代得到并用于重建 A。",
          relations: ["击中-击不中变换", "腐蚀", "膨胀"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p54–69" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p486" }
          ]
        },
        {
          id: "c7-4-5", title: "形态学重建", level: "了解",
          definition: "形态学重建涉及两幅图像和一个 SE：标记图像 F 提供起始点，掩模图像 G 约束变换范围。测地膨胀/腐蚀每步与掩模求交/求并，保证标记生长或收缩不超出掩模；迭代到稳定得到重建结果。应用包括按重建的开运算、区域填充、边界清除。",
          relations: ["腐蚀", "膨胀", "孔洞填充"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p70–88" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p493" }
          ]
        }
      ]
    },
    {
      id: "ch7-5", title: "灰度形态学", level: "掌握",
      points: [
        {
          id: "c7-5-1", title: "灰度腐蚀与膨胀", level: "掌握",
          definition: "灰度腐蚀：SE 原点位于 (x,y) 时，取窗口内图像的最小值；灰度膨胀：取窗口内图像的最大值。对称平顶 SE 原点在中心。腐蚀使背景变暗、小亮点减小、暗特征变大；膨胀相反。",
          bullets: ["灰度腐蚀膨胀同样互为对偶。"],
          relations: ["二值腐蚀", "二值膨胀"],
          summary: "灰度腐蚀在结构元窗口内取图像最小值，灰度膨胀取最大值。腐蚀使背景变暗、小亮点减小、暗特征变大；膨胀相反。二者可看作二值形态学在灰度取值上的推广，仍互为对偶。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p89–94" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p500" }
          ]
        },
        {
          id: "c7-5-2", title: "灰度开、闭运算与形态学梯度", level: "掌握",
          definition: "灰度开运算移除小的亮细节，闭运算突出小的暗区域；形态学梯度 = 膨胀结果 − 腐蚀结果，突出区域之间的边界，平坦区域被抑制、边缘被增强。",
          bullets: [
            "灰度开运算：SE 向上顶住图像下表面所能达到的最高值；闭运算：SE 向下压到曲线上侧的最低值。"
          ],
          formulas: [
            { expr: "形态学梯度 = δ(f) − ε(f)", latex: "\\delta(f)-\\varepsilon(f)", meaning: "膨胀减腐蚀，突出边缘" }
          ],
          relations: ["灰度腐蚀", "灰度膨胀", "边缘检测"],
          summary: "灰度开运算移除小亮细节，闭运算突出小暗区域；形态学梯度 = 膨胀结果 − 腐蚀结果，平坦区域被抑制、边缘被增强，可用于灰度图像的边界提取。",
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p95–103" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p502" }
          ]
        },
        {
          id: "c7-5-3", title: "顶帽变换与底帽变换", level: "了解",
          definition: "顶帽变换 = 原图 − 开运算结果，保留亮细节；底帽变换 = 闭运算结果 − 原图，保留暗细节。重要应用是修正非均匀照明，作为分割前的一步。",
          formulas: [
            { expr: "顶帽：T = f − (f ∘ b)", latex: "\\text{顶帽 }T=f-(f\\circ b)", meaning: "保留小于 SE 的亮细节" },
            { expr: "底帽：B = (f • b) − f", latex: "\\text{底帽 }B=(f\\bullet b)-f", meaning: "保留小于 SE 的暗细节" }
          ],
          relations: ["灰度开运算", "灰度闭运算", "阈值分割"],
          pitfalls: ["顶帽提亮细节、底帽提暗细节；常用于校正不均匀光照。"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p104–106" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p504" }
          ]
        },
        {
          id: "c7-5-4", title: "粒度测定与纹理分割", level: "了解",
          definition: "用尺寸递增的 SE 做开运算，统计每次开运算后图像总强度之差，可间接测定颗粒尺寸分布（粒度测定）。用大于斑块的 SE 做闭运算或开运算可分离不同纹理区域，再用形态学梯度得到边界。",
          relations: ["灰度开运算", "形态学梯度"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p107–115" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p504" }
          ]
        }
      ]
    },
    {
      id: "ch7-6", title: "实验专题（实验五：形态学图像处理）", level: "理解",
      points: [
        {
          id: "c7-6-1", title: "腐蚀的作用与附加影响", level: "掌握",
          definition: "腐蚀使二值物体收缩、细化，本质是按形状筛除细节：把尺寸小于结构元的部分去掉，大于结构元的部分保留，但边界向内退。附加影响：面积与尺寸整体变小、边界内移约半个结构元宽度，不能直接用于尺寸测量；宽度小于结构元的细结构整体消失；外凸角被削圆、内凹角基本不变，窄颈被切断、连通区域可能分成两块；背景（孔洞）相对变大；结果强烈依赖结构元形状和尺寸；贴边物体会在图像边界处被截断。",
          bullets: [
            "结构元尺寸要与待删除细节尺度对应：超过目标细节尺度后会伤及有用结构。",
            "腐蚀适合做前端清理（去细线、去毛刺、断开粘连），不适合保形测量；需保形时改用开运算或重建开操作。"
          ],
          relations: ["腐蚀", "开运算", "结构元素"],
          sources: [
            { type: "实验报告", file: "实验报告_实验5形态学图像处理实验.docx", loc: "一、腐蚀" }
          ]
        },
        {
          id: "c7-6-2", title: "膨胀的作用与附加影响", level: "掌握",
          definition: "膨胀使物体“长胖”，用来填补断裂、窄缝和小孔，把断开的边界或区域连接起来。附加影响：面积增大、边界外移，尺寸测量会偏大；间距小于结构元的相邻目标容易粘连，且粘连后无法靠后续腐蚀分开；小孔和细缝被填平、细节丢失；贴边目标向外扩张时被边界截断；增长方向由结构元形状决定，十字形在对角方向不扩张，比 3×3 全方阵温和、字形失真更小。",
          bullets: [
            "膨胀与腐蚀关于补集和映像对偶：(A ⊕ B)ᶜ = Aᶜ ⊖ B̂，即对背景做腐蚀等价于对前景做膨胀。",
            "修复断裂的关键是结构元尺寸与断口宽度匹配；断口更宽需放大结构元，但粘连风险随之上升。"
          ],
          relations: ["膨胀", "腐蚀", "对偶性"],
          sources: [
            { type: "实验报告", file: "实验报告_实验5形态学图像处理实验.docx", loc: "二、膨胀" }
          ]
        },
        {
          id: "c7-6-3", title: "开/闭运算的性质与滤波选用", level: "掌握",
          definition: "开运算结果是 A 的子集（O(A)⊆A，不会让物体变大），闭运算结果包含 A（A⊆C(A)，不会让物体变小）；二者对包含关系单调，且都满足幂等性（重复运算不再改变结果）；开、闭互为对偶。开运算去掉腐蚀阶段已消失的小亮细节，膨胀阶段无法恢复，故表现为去小亮细节、保大结构；闭运算填小暗孔洞。",
          bullets: [
            "亮目标加亮噪声的图像单用开运算即可去噪且脊线宽度基本不变；既有亮点又有暗孔时，采用先开后闭的组合滤波。",
            "结构元尺寸不能超过目标结构宽度，否则细结构会被整段删掉；幂等性意味着对稳定结果重复开闭运算不再变化。"
          ],
          formulas: [
            { expr: "A ∘ B ⊆ A ⊆ A • B", latex: "A\\circ B\\subseteq A\\subseteq A\\bullet B", meaning: "开运算结果为子集、闭运算结果包含原图" },
            { expr: "(A ∘ B)ᶜ = Aᶜ • B̂", latex: "(A\\circ B)^c=A^c\\bullet \\hat{B}", meaning: "开、闭运算关于补集和映像互为对偶" }
          ],
          relations: ["开运算", "闭运算", "形态学滤波"],
          sources: [
            { type: "实验报告", file: "实验报告_实验5形态学图像处理实验.docx", loc: "三、开闭运算形态学滤波" }
          ]
        },
        {
          id: "c7-6-4", title: "形态学重建平整复杂背景", level: "理解",
          definition: "重建开操作先对图像做 n 次腐蚀作为标记，再以原图为模板做测地膨胀重建；与普通开运算“盲目按结构元尺寸均匀生长”不同，重建以原图为模板逐点迭代，被腐蚀保留的结构能按原形状长回去，不破坏形状。重建顶帽 = 原图 − 重建开操作的背景估计，可把缓慢变化的照明压平，只留下比结构元窄的亮细节，比普通顶帽更干净。",
          bullets: [
            "典型流水线：长水平线估计背景→重建顶帽拉出字符→更短线清理竖向残留→膨胀连接笔画、填断口→逐点取小限制范围→重建恢复完整字符。",
            "长度参数分工：长线估计背景（大于笔画宽度、小于按键横向尺度），短线清理竖向残留，中线连接笔画；参数与目标尺度不匹配会导致背景估不出或字符被一并删掉。"
          ],
          relations: ["形态学重建", "灰度开运算", "顶帽变换与底帽变换"],
          sources: [
            { type: "实验报告", file: "实验报告_实验5形态学图像处理实验.docx", loc: "四、灰度级形态学重建平整背景" }
          ]
        }
      ]
    }
  ]
};
