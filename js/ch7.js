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
            { type: "教材", file: "Gonz《数字图像处理》第四版", loc: "p469" }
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
            { expr: "A ⊖ B = { z | (B)z ⊆ A }", meaning: "腐蚀：B 平移后完全包含于 A 的原点集合" }
          ],
          relations: ["膨胀", "开运算", "边界提取"],
          pitfalls: ["腐蚀使前景对象变小、变细；不能只收缩不考虑连通性。"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p14–18" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p472" }
          ]
        },
        {
          id: "c7-2-2", title: "膨胀", level: "掌握",
          definition: "集合 A 被 B 膨胀：结果是所有使反射后的 B 平移后与 A 至少有一个元素重叠的点 z 的集合。膨胀是加厚运算：可架接缺口、修复断裂和凹陷，同时放大对象。",
          formulas: [
            { expr: "A ⊕ B = { z | (B̂)z ∩ A ≠ ∅ }", meaning: "膨胀：反射后的 B 平移后与 A 相交的原点集合" }
          ],
          relations: ["腐蚀", "闭运算"],
          pitfalls: ["膨胀使前景对象变大、变粗；与腐蚀互为对偶。"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p19–22" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p474" }
          ]
        },
        {
          id: "c7-2-3", title: "腐蚀与膨胀的对偶性", level: "掌握",
          definition: "腐蚀与膨胀相对于集合补和反射互为对偶：一幅图像的腐蚀就是其背景的膨胀（当 SE 对称时）。",
          relations: ["腐蚀", "膨胀"],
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
            { expr: "A ∘ B = (A ⊖ B) ⊕ B", meaning: "开运算：先腐蚀后膨胀" }
          ],
          relations: ["腐蚀", "膨胀", "闭运算"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p25–27" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        },
        {
          id: "c7-3-2", title: "闭运算", level: "掌握",
          definition: "A 被 B 闭运算：先用 B 膨胀 A，再用 B 对结果腐蚀。几何上 B 在边界外侧滚动；闭运算圆化内凹角，弥合细小缺口和裂缝。",
          formulas: [
            { expr: "A • B = (A ⊕ B) ⊖ B", meaning: "闭运算：先膨胀后腐蚀" }
          ],
          relations: ["开运算", "膨胀", "腐蚀"],
          pitfalls: ["开运算先腐后胀，闭运算先胀后腐；二者互为对偶。"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p28–30" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p476" }
          ]
        },
        {
          id: "c7-3-3", title: "开/闭运算性质与形态学滤波", level: "理解",
          definition: "开运算、闭运算都满足传递性（再次运算不再产生变化）。先开运算再闭运算可在尽量少扭曲图像的前提下消除噪声：去除背景亮点和内部暗噪声，保持目标结构。",
          relations: ["开运算", "闭运算", "噪声去除"],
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
            { expr: "β(A) = A − (A ⊖ B)", meaning: "边界提取：原图减腐蚀结果" }
          ],
          relations: ["腐蚀", "区域填充"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p43–44" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p483" }
          ]
        },
        {
          id: "c7-4-2", title: "孔洞填充", level: "掌握",
          definition: "给定边界内一个种子点，用十字形 SE 反复膨胀 X_k，每次与 A^c 求交集，迭代到 X_k=X_{k−1} 为止，可填充被边界包围的孔洞。",
          formulas: [
            { expr: "X_k = (X_{k−1} ⊕ B) ∩ A^c", meaning: "孔洞填充迭代式；A^c 把结果限制在背景内" }
          ],
          relations: ["膨胀", "连通分量"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p45–49" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p483" }
          ]
        },
        {
          id: "c7-4-3", title: "连通分量提取", level: "掌握",
          definition: "给定连通分量上一个种子点，用正方形 SE 反复膨胀并与 A 求交集，迭代到稳定，可提取整个连通分量；与孔洞填充类似，只是使用 A 而不是 A^c。",
          relations: ["连通性", "孔洞填充"],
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
            { expr: "形态学梯度 = δ(f) − ε(f)", meaning: "膨胀减腐蚀，突出边缘" }
          ],
          relations: ["灰度腐蚀", "灰度膨胀", "边缘检测"],
          sources: [
            { type: "PPT课件", file: "Chapter_09_Mathematical_Morphologyv2_中文.pptx", loc: "p95–103" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p502" }
          ]
        },
        {
          id: "c7-5-3", title: "顶帽变换与底帽变换", level: "了解",
          definition: "顶帽变换 = 原图 − 开运算结果，保留亮细节；底帽变换 = 闭运算结果 − 原图，保留暗细节。重要应用是修正非均匀照明，作为分割前的一步。",
          formulas: [
            { expr: "顶帽：T = f − (f ∘ b)", meaning: "保留小于 SE 的亮细节" },
            { expr: "底帽：B = (f • b) − f", meaning: "保留小于 SE 的暗细节" }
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
    }
  ]
};
