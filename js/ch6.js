// 第6章 彩色图像处理（大纲第6章；教材第6章 p293–338）
window.KB_CH6 = {
  id: "ch6", no: 6, title: "彩色图像处理",
  objective: "掌握彩色基础、RGB 与 HSI 颜色模型的色度学基础与适用范围；了解常用彩色图像处理方法。",
  sections: [
    {
      id: "ch6-1", title: "彩色基础", level: "掌握",
      points: [
        {
          id: "c6-1-1", title: "颜色感知与三原色", level: "了解",
          definition: "人眼通过约 600–700 万个视锥细胞感知颜色：约 66% 对红光敏感、33% 对绿光敏感、2% 对蓝光敏感。描述色光光源用三个基本量：辐射率（光源流出总能量，瓦特）、亮度（感知能量，流明）、明度（主观感知）。",
          bullets: [
            "光的三原色为红、绿、蓝（RGB），为加色混合，三者相加产生白色。",
            "颜料（着色剂）三原色为青、品红、黄（CMY），为减色混合，吸收对应光原色，适当组合产生黑色。",
            "一种原色与其相对间色（如红与青）混合产生白色。"
          ],
          relations: ["RGB 模型", "CMY/CMYK 模型", "HSI 模型"],
          pitfalls: ["RGB 是加色混合，CMY 是减色混合；三原色组合规律不要混淆。"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p6–12" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p294" }
          ]
        },
        {
          id: "c6-1-2", title: "色调、饱和度、明度与色度", level: "掌握",
          definition: "区分颜色的属性：明度是强度的非彩色概念；色调是光波混合中的主波长（主色）；饱和度是纯色被白光稀释的程度。色调与饱和度合称为色度。形成特定颜色所需 R、G、B 的量称为三刺激值，用 X、Y、Z 表示。",
          bullets: ["位于 CIE 色度图边界上的颜色完全饱和；等能量点（PEE）为纯白标准。"],
          relations: ["HSI 模型", "三刺激值"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p13–15" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p294" }
          ]
        },
        {
          id: "c6-1-3", title: "CIE 色度图", level: "了解",
          definition: "CIE 色度图中 x 轴表示红色比例、y 轴表示绿色比例，蓝色比例 z=1−(x+y)。图上两点连线定义了两色加色混合所能得到的颜色；三种给定颜色只能生成其三角形包围范围内的颜色，任何三种原色都不能显示整个色域。",
          relations: ["RGB 模型", "色域"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p16–23" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p298" }
          ]
        }
      ]
    },
    {
      id: "ch6-2", title: "彩色模型", level: "掌握",
      points: [
        {
          id: "c6-2-1", title: "RGB 颜色模型", level: "掌握",
          definition: "RGB 模型中每种颜色以红、绿、蓝三个主要光谱分量表示，基于笛卡尔坐标系。R、G、B 位于立方体三个角，青、品红、黄位于另外三个角，黑色在原点，白色在离原点最远的角；不同颜色是立方体上或内部的点。",
          bullets: [
            "RGB 图像由三个分量图像组成，输入显示器后合成为复合彩色图像。",
            "表示每个像素的比特数称为颜色深度；24 位图像 R/G/B 各 8 位，共 256³=16777216 种颜色。"
          ],
          relations: ["HSI 模型", "三刺激值"],
          pitfalls: ["RGB 对硬件实现方便，但不是描述颜色最直观的方式。"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p25–28" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p299" }
          ]
        },
        {
          id: "c6-2-2", title: "CMY 与 CMYK 模型", level: "了解",
          definition: "CMY 以青、品红、黄三种颜料原色表示，为减色模型；CMYK 在其基础上增加黑色（K），用于印刷。",
          bullets: [
            "减色混合中，青吸收红光、品红吸收绿光、黄吸收蓝光；三种颜料等量叠加理论上得到黑色。",
            "实际印刷中 CMY 叠印难以得到足够深的黑，CMYK 单独加入黑版 K，保证暗部黑度并节省彩色油墨。"
          ],
          relations: ["RGB 模型", "减色混合"],
          sources: [
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p300" }
          ]
        },
        {
          id: "c6-2-3", title: "HSI 颜色模型与 RGB 转换", level: "掌握",
          definition: "HSI 用色调（H）、饱和度（S）、强度（I）描述颜色，符合人描述颜色的习惯。强度轴即 RGB 立方体从黑到白的对角线；饱和度是点到强度轴的距离；色调是绕强度轴相对参考方向（红）的夹角。",
          bullets: [
            "在 HSI 下操作图像：先 RGB→HSI，在 HSI 下处理，再 HSI→RGB。",
            "HSI 把强度与颜色（色调、饱和度）解耦，适合只处理强度分量的任务。",
            "由 R、G、B 可按几何公式计算 H、S、I；扇区不同，RGB→HSI 公式形式不同。"
          ],
          relations: ["RGB 模型", "色调", "饱和度"],
          pitfalls: ["HSI 的 I 分量与 RGB 强度对应，S 与离强度轴距离对应，H 是夹角，注意几何含义。"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p29–47" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p301" }
          ]
        }
      ]
    },
    {
      id: "ch6-3", title: "伪彩色与彩色图像处理", level: "理解",
      points: [
        {
          id: "c6-3-1", title: "伪（假）彩色处理", level: "理解",
          definition: "伪彩色处理按特定准则把灰度值分配给颜色，主要用于人的可视化：人眼可辨别数千种颜色，而灰度只有二十几种色调。",
          bullets: [
            "强度分层：在特定电平放置平行于坐标平面的分割面，把不同灰度级映射到不同颜色。",
            "强度到颜色变换：对强度做三个独立变换，结果输入 R、G、B 通道合成图像，突出特定灰度范围。"
          ],
          relations: ["RGB 模型", "图像增强"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p48–61" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p308" }
          ]
        },
        {
          id: "c6-3-2", title: "彩色变换、平滑与锐化", level: "理解",
          definition: "灰度图像的变换也可分别作用于各颜色分量：补色用于增强暗区域；颜色分层把目标从背景分离（迈向分割）；色调校正与彩色不平衡校正。彩色图像平滑可在各分量上分别进行；HSI 下处理强度分量可实现强度与颜色解耦。",
          bullets: [
            "补色在 RGB 空间中很简单，在 HSI 中没有等价变换。"
          ],
          relations: ["HSI 模型", "彩色分割"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p62–72" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p316" }
          ]
        },
        {
          id: "c6-3-3", title: "彩色图像梯度", level: "了解",
          definition: "彩色图像是向量值二维函数 c(x,y)=[R,G,B]ᵀ。标准的标量二维梯度不能直接套用；Di Zenzo 方法构造由 R、G、B 偏导组成的 gᵣᵣ、gᵣᵦ、gᵦᵦ 项，求最大变化率方向及其幅值。",
          relations: ["梯度", "Sobel 算子", "边缘检测"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p73–78" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p327" }
          ]
        },
        {
          id: "c6-3-4", title: "彩色图像中的噪声", level: "了解",
          definition: "灰度图像的噪声模型也适用于彩色；不同颜色通道受噪声影响程度可能不同。色调和饱和度分量因变换中的 cos、min 非线性而退化更明显，强度分量因三含噪分量平均而更平滑；单通道受噪声时转到 HSI 会把噪声传播到所有 HSI 分量。",
          relations: ["噪声模型", "HSI 模型"],
          sources: [
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p79–82" },
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p334" }
          ]
        },
        {
          id: "c6-3-5", title: "彩色图像压缩", level: "了解",
          definition: "彩色图像由多个颜色分量构成，分量之间以及分量内部都存在相关性；人眼对亮度细节比对色度细节更敏感，可利用这一心理视觉冗余压缩码率。",
          bullets: [
            "常见思路：先转换到 YCbCr/HSI 等分离亮度与色度的空间，对色度分量做降采样，再对各分量分别编码。",
            "可利用的冗余包括空间冗余、心理视觉冗余和编码冗余；在保持主观视觉质量的前提下降低数据量。",
            "彩色压缩与灰度压缩的基本冗余思想一致，区别在于需同时处理多个相关分量。"
          ],
          relations: ["RGB 模型", "HSI 模型", "彩色变换"],
          sources: [
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p336" }
          ]
        },
        {
          id: "c6-3-6", title: "基于彩色的图像分割", level: "理解",
          definition: "利用目标与背景在颜色空间（RGB 或 HSI）中的差异，按颜色距离或色调、饱和度阈值把颜色相近的像素归为同一区域，是灰度阈值分割在彩色空间的推广，对应教材 6.7 节。",
          principle: "先选择颜色空间：在 HSI 下用色调 H、饱和度 S 衡量颜色差异、可与强度 I 解耦，受光照起伏影响较小；在 RGB 下把像素看作向量，用颜色向量的欧氏距离或夹角度量相似性。再定义各类颜色的范围（阈值或聚类中心），逐像素判定归属，最后结合空间连通性把同类像素连成区域。",
          bullets: [
            "与灰度分割的区别：彩色由多个分量构成，相似性必须在颜色向量空间中度量，不能只比单通道灰度。",
            "颜色分层（把特定颜色范围从背景中分离）是迈向彩色分割的第一步；复杂场景常与聚类、区域生长结合。"
          ],
          relations: ["伪（假）彩色处理", "全局阈值分割", "聚类、超像素与分水岭"],
          pitfalls: ["不同颜色通道受噪声影响程度不同，颜色距离在低饱和、近灰度区域会不稳定，应结合空间约束。"],
          sources: [
            { type: "教材", file: "Gonzalez《数字图像处理》第四版", loc: "p330" },
            { type: "PPT课件", file: "Chapter_06-Colour_Image_Processing_中文.pptx", loc: "p62–72（颜色分层迈向分割）" }
          ]
        }
      ]
    }
  ]
};
