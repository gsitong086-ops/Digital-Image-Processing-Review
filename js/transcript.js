// 第二阶段：老师课堂复习录音增量接口
// 说明：录音只用于知识整理与重点优化，网站不提供音频播放器；
// 本文件由两份有效妙记转写后增量写入，未重做网站、未覆盖已有知识库。
// 录音来源：2026-12-30 六段 .aac，按 SHA256 去重为四段；其中两段含有效语音，两段无有效语音。
// 类型口径：highlight=老师明确强调/点名的考试重点；explained=老师课堂实际讲解；inferred=AI 据录音归纳的推测重点。
// 每条保留录音文件名与时间戳；与教材/PPT/既有知识库冲突时标 conflict，不擅自修改。
window.KB_TRANSCRIPT = {
  status: "ready",              // pending（未导入） / ready（已导入）
  source: {
    fileName: "REC_20261230_140206.aac / REC_20261230_144607.aac",
    recordDate: "2026-12-30",
    duration: "约 38:17 + 约 15:22（时间戳为妙记章节末值，近似）"
  },
  recordings: [
    {
      file: "REC_20261230_140206.aac",
      recordDate: "2026-12-30",
      duration: "约 38:17",
      state: "valid",
      docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd",
      note: "覆盖考试规则、第1~4章及第9章（站点形态学章）关联考点"
    },
    {
      file: "REC_20261230_144607.aac",
      recordDate: "2026-12-30",
      duration: "约 15:22",
      state: "valid",
      docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678",
      note: "覆盖第5章噪声与滤波器、第6章色彩模型、第9章形态学及容量/距离/均衡化计算题型"
    },
    {
      file: "REC_20261230_140150.aac",
      recordDate: "2026-12-30",
      duration: "约 0:20",
      state: "empty",
      docUrl: "https://my.feishu.cn/docx/U1XbdIaq6o3bCqxPSFNcmjYf6ag",
      note: "无有效语音，系统未生成总结，仅保留原始记录"
    },
    {
      file: "REC_20261230_150759.aac",
      recordDate: "2026-12-30",
      duration: "约 0:37",
      state: "empty",
      docUrl: "https://my.feishu.cn/docx/O6VMdDCcyoM5qwx0uT5cK7XJ6mg",
      note: "无有效语音，系统未生成总结，仅保留原始记录"
    }
  ],
  policy: {
    "highlight": "老师明确强调、明确点名的考试重点，类型标注为 highlight",
    "explained": "老师课堂实际讲解的内容，类型标注为 explained",
    "inferred": "AI 据录音归纳的推测重点，类型标注为 inferred，不得表述为老师明确指出",
    "rule": "每条必须保留录音文件名与时间戳，并关联章节与知识点；与教材/PPT 冲突时保留冲突标记，不擅自修改"
  },
  // 转写音译正名：妙记为语音转写，下列术语以教材规范名为准
  transcriptTermMap: {
    "瑞丽噪声": "瑞利噪声",
    "埃尔玛噪声": "爱尔朗噪声",
    "算数平均": "算术平均",
    "终点/中点滤波器": "中点滤波器",
    "集联分量": "连通分量",
    "终值（中值）": "中值",
    "限波滤波器": "陷波滤波器"
  },
  highlights: [
    "t-000", "t-008", "t-010", "t-017", "t-020", "t-024", "t-025"
  ],
  entries: [
    {
      id: "t-000",
      ts: "00:00",
      chapter: "meta",
      knowledge: "考试规则与范围",
      type: "highlight",
      content: "老师明确：考试 1 月 6 日开卷；范围为课本第 1~6 章加第 9 章，附加题不限范围；题型含选择、填空、判断、解答/计算、附加题；仅可携带原版课本与计算器，课本不得贴便利贴、夹手写笔记。",
      source: { file: "REC_20261230_140206.aac", ts: "00:00", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      status: "verified"
    },
    {
      id: "t-002",
      ts: "02:07",
      chapter: "ch1",
      knowledge: "基本概念、发展历史与成像载体",
      type: "explained",
      content: "1.1 节需掌握数字图像、强度、灰度、图像元素（像素）定义；数字图像处理首次应用于报纸领域，天文学与医学对发展促进最大；成像载体不局限于电磁波，声波、超声波、电子束也可成像。",
      source: { file: "REC_20261230_140206.aac", ts: "02:07", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c1-1-1",
      status: "verified"
    },
    {
      id: "t-003",
      ts: "03:57",
      chapter: "ch1",
      knowledge: "图像处理系统组成与 MATLAB 函数",
      type: "explained",
      content: "系统不仅含软件，还涵盖计算机、显示器、存储器等硬件（图 1.24）；需熟悉 MATLAB 读图、输出图、傅里叶变换、中心化等常用函数。",
      source: { file: "REC_20261230_140206.aac", ts: "03:57", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c1-3-2",
      status: "verified"
    },
    {
      id: "t-004",
      ts: "04:37",
      chapter: "ch2",
      knowledge: "人眼视觉细胞",
      type: "explained",
      content: "掌握中央凹、盲点、视杆细胞、视锥细胞；视杆细胞对应暗视觉（天黑只见轮廓不见颜色），视锥细胞对应亮视觉。",
      source: { file: "REC_20261230_140206.aac", ts: "04:37", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c2-1-1",
      status: "verified"
    },
    {
      id: "t-005",
      ts: "05:35",
      chapter: "ch2",
      knowledge: "图像传感器与成像模型",
      type: "explained",
      content: "传感器分单点式、条状（带状）式、二维阵列面传感器三类，CCD 为典型面传感器；成像模型 g(x,y)=t·f(x,y)、S=TR，即原灰度经转换函数得到变换后灰度。",
      source: { file: "REC_20261230_140206.aac", ts: "05:35", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c2-2-1",
      status: "verified"
    },
    {
      id: "t-006",
      ts: "06:53",
      chapter: "ch2",
      knowledge: "取样量化、存储容量、分辨率与内插",
      type: "explained",
      content: "坐标 XY 数字化为取样，幅值 F(X,Y) 数字化为量化；灰度图像比特数 b=MN·K，彩色再乘 3；空间、灰度分辨率均影响成像；内插分最近邻、双线性、双三次，放大效果依次提升。",
      source: { file: "REC_20261230_140206.aac", ts: "06:53", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c2-2-1",
      linkedFormula: "f-mean-avg",
      status: "verified"
    },
    {
      id: "t-007",
      ts: "09:33",
      chapter: "ch2",
      knowledge: "邻域邻接与距离测度",
      type: "explained",
      content: "掌握 4/8 邻域，4/8/M 邻接判定（M 邻接条件较复杂）；掌握欧氏、城市街区、棋盘三种距离计算。",
      source: { file: "REC_20261230_140206.aac", ts: "09:33", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c2-3-2",
      status: "verified"
    },
    {
      id: "t-008",
      ts: "10:08",
      chapter: "ch2",
      knowledge: "线性与非线性运算举例",
      type: "highlight",
      content: "该内容中期测试考过：平均、高斯、拉普拉斯滤波属线性运算；中值、最大/最小值滤波属非线性运算；集合运算、逻辑运算也属非线性。需能分别举出对应实例。",
      source: { file: "REC_20261230_140206.aac", ts: "10:08", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c2-4-2",
      status: "verified"
    },
    {
      id: "t-009",
      ts: "12:29",
      chapter: "ch3",
      knowledge: "灰度变换与位平面",
      type: "explained",
      content: "灰度反转 S=L−1−R；对数变换压缩直流分量亮度、凸显高频细节；伽马变换 γ>1 变暗、0<γ<1 变亮（对照图 3.6）；8bit 共 256 级灰度（0~255），高位平面信息更多。",
      source: { file: "REC_20261230_140206.aac", ts: "12:29", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c3-1-4",
      linkedFormula: "f-power",
      status: "verified"
    },
    {
      id: "t-010",
      ts: "17:55",
      chapter: "ch3",
      knowledge: "直方图均衡化与规定化",
      type: "highlight",
      content: "均衡化需掌握完整计算流程，熟悉 PDF、CDF，牢记 S_K=(L−1)·CDF（课本 3.15，28 页）；规定化仅需掌握原理与基本流程，不要求全步骤计算。直方图横轴为灰度级，纵轴为像素个数或概率。",
      source: { file: "REC_20261230_140206.aac", ts: "17:55", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c3-2-2",
      linkedFormula: "f-heq",
      status: "verified"
    },
    {
      id: "t-011",
      ts: "20:05",
      chapter: "ch3",
      knowledge: "相关与卷积、填充与可分离核",
      type: "explained",
      content: "核/kernel/模板/窗口同义；相关直接相乘相加，卷积需先将核旋转 180°；填充含 0、复制、镜像、循环四类，核 m=2a+1、n=2b+1 时上下填 a 行、左右填 b 列；秩为 1 的核可分离为两个列向量乘积，降低计算量。",
      source: { file: "REC_20261230_140206.aac", ts: "20:05", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c3-3-4",
      status: "verified"
    },
    {
      id: "t-012",
      ts: "20:05",
      chapter: "ch3",
      knowledge: "平滑与锐化空间滤波器",
      type: "explained",
      content: "盒式、高斯核为平滑低通核，高斯核尺寸取 6σ 并调整为正奇数；拉普拉斯为二阶差分算子；Sobel 对应梯度，需区分 Sobel x、Sobel y 检测的边缘方向；能按示意图区分低通/高通/带通/带阻。",
      source: { file: "REC_20261230_140206.aac", ts: "20:05", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c3-3-8",
      linkedFormula: "f-lap",
      status: "verified"
    },
    {
      id: "t-013",
      ts: "31:30",
      chapter: "ch4",
      knowledge: "卷积定理、混叠与频谱作用",
      type: "explained",
      content: "卷积定理：空间域卷积对应频域乘积（145 页）；混叠/摩尔纹由取样率过低导致，取样率需大于两倍最高频率（取等为临界，不满足条件）；幅度谱决定灰度强度，相位谱决定物体位置、轮廓。",
      source: { file: "REC_20261230_140206.aac", ts: "31:30", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c4-1-2",
      linkedFormula: "f-conv",
      status: "verified"
    },
    {
      id: "t-014",
      ts: "34:47",
      chapter: "ch4",
      knowledge: "频域滤波流程与振铃效应",
      type: "explained",
      content: "流程：DFT → 频谱中心化 → 对数变换得到可观测频谱；理想低通振铃明显，巴特沃斯较弱，高斯低通无振铃；频域低通半径越大，通过频率分量越多、滤波越弱；高通由低通互补得到，另需识别带通、带阻、陷波。",
      source: { file: "REC_20261230_140206.aac", ts: "34:47", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c4-4-1",
      linkedFormula: "f-glpf",
      status: "verified"
    },
    {
      id: "t-015",
      ts: "38:17",
      chapter: "ch4",
      knowledge: "FFT 与 DFT",
      type: "explained",
      content: "FFT 相比 DFT 运算效率有明显提升；傅里叶变换本身无需计算，重点标注 4.7.3，无需记忆易混淆的公式 4.14。",
      source: { file: "REC_20261230_140206.aac", ts: "38:17", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c4-5-1",
      status: "verified"
    },
    {
      id: "t-016",
      ts: "38:17",
      chapter: "ch7",
      knowledge: "结构元反射（形态学，老师口中的第 9 章）",
      type: "explained",
      content: "进行形态学运算时，需先对结构元做 180° 反转（反射）再计算。注：老师称“第 9 章”，对应站点形态学章 ch7。",
      source: { file: "REC_20261230_140206.aac", ts: "38:17", docUrl: "https://my.feishu.cn/docx/RAlDdIMs4oHPTtxEsZYcfEx96Xd" },
      linkedKnowledge: "c7-1-1",
      status: "verified"
    },
    {
      id: "t-017",
      ts: "00:00",
      chapter: "ch5",
      knowledge: "六种噪声模型",
      type: "highlight",
      content: "掌握高斯、瑞利、爱尔朗、指数、均匀、椒盐六种噪声定义；椒盐噪声为高频出题点，需明确盐噪声对应的灰度值特征。（妙记转写：瑞丽→瑞利，埃尔玛→爱尔朗。）",
      source: { file: "REC_20261230_144607.aac", ts: "00:00", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c5-5-1",
      status: "verified"
    },
    {
      id: "t-018",
      ts: "00:33",
      chapter: "ch5",
      knowledge: "均值类滤波器",
      type: "explained",
      content: "算术平均、几何均值、谐波平均、反谐波平均；反谐波效果与 Q 值相关，谐波平均无法处理高值噪声。几何均值：矩阵所有元素相乘后开元素总个数次方（3×3 开 9 次根、5×5 开 25 次根），含 0 则结果为 0。",
      source: { file: "REC_20261230_144607.aac", ts: "00:33", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c5-2-1",
      linkedFormula: "f-contraharmonic",
      status: "verified"
    },
    {
      id: "t-019",
      ts: "02:46",
      chapter: "ch5",
      knowledge: "统计排序滤波器与中值/中点区分",
      type: "explained",
      content: "排序滤波含最大值、最小值、中值、修正阿尔法滤波器；重点区分中值与中点：中值取排序后中位数，中点取最大、最小值的平均值。（妙记转写“终点/中点”→中点滤波器。）",
      source: { file: "REC_20261230_144607.aac", ts: "02:46", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c5-2-2",
      status: "verified"
    },
    {
      id: "t-020",
      ts: "03:17",
      chapter: "ch5",
      knowledge: "自适应中值滤波器",
      type: "highlight",
      content: "对应教材 235 页算法，按层级逐步判断条件，据此输出当前中值或扩大滤波窗口；例题需写清完整计算步骤，明确不同场景下的自适应中值输出。",
      source: { file: "REC_20261230_144607.aac", ts: "03:17", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c5-2-3",
      status: "verified"
    },
    {
      id: "t-021",
      ts: "09:49",
      chapter: "ch6",
      knowledge: "色彩模型与转换",
      type: "explained",
      content: "掌握 CMY、CMYK、RGB、HSI（亦称 HSV）四类模型定义，熟练记忆模型间转换公式。",
      source: { file: "REC_20261230_144607.aac", ts: "09:49", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c6-2-3",
      status: "verified"
    },
    {
      id: "t-022",
      ts: "10:11",
      chapter: "ch7",
      knowledge: "形态学概念、性质与应用算法",
      type: "explained",
      content: "掌握前景、背景定义，结构元反射触发条件，膨胀、击中-击不中、开/闭运算性质；能描述边界提取、连通分量、细化、粗化、骨架等 9.5 节应用算法，见公式符号可快速识别。（老师口中的第 9 章；妙记“集联分量”→连通分量。）",
      source: { file: "REC_20261230_144607.aac", ts: "10:11", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c7-4-3",
      status: "verified"
    },
    {
      id: "t-023",
      ts: "10:11",
      chapter: "ch7",
      knowledge: "灰度形态学：开运算削峰、闭运算填谷",
      type: "explained",
      content: "区分灰度图与二值图腐蚀/膨胀；灰度腐蚀取区域最小值、膨胀取最大值；灰度开运算削峰，闭运算填谷。",
      source: { file: "REC_20261230_144607.aac", ts: "10:11", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c7-5-2",
      status: "verified"
    },
    {
      id: "t-024",
      ts: "11:28",
      chapter: "ch2",
      knowledge: "图像存储容量计算题",
      type: "highlight",
      content: "对应第 2 章：按像素参数相乘后，依次除以 8、除以 1024，得到以 KB 为单位的容量（1024=2¹⁰）；做题需找准对应知识点、数据与公式。",
      source: { file: "REC_20261230_144607.aac", ts: "11:28", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c2-2-1",
      status: "verified"
    },
    {
      id: "t-025",
      ts: "14:23",
      chapter: "ch2",
      knowledge: "三种距离计算题（右 4 下 3）",
      type: "highlight",
      content: "同一标记点右移 4、下移 3：欧氏距离 De=√(4²+3²)=5，城市街区距离 D4=4+3=7，棋盘距离 D8=max(4,3)=4；可结合 (0,0) 到 (4,-3) 用公式或画图辅助。",
      source: { file: "REC_20261230_144607.aac", ts: "14:23", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c2-3-2",
      status: "verified"
    },
    {
      id: "t-026",
      ts: "15:22",
      chapter: "ch3",
      knowledge: "均衡化直方图数值含义",
      type: "explained",
      content: "直方图中灰度值对应的数字代表该灰度的像素个数，注意区分灰度值本身与像素数量；示例：灰度 0、1 各 1 个，2 有 4 个，3 有 2 个。",
      source: { file: "REC_20261230_144607.aac", ts: "15:22", docUrl: "https://my.feishu.cn/docx/YM9yd6Xo8oJhjhxp1ELc1Xb2678" },
      linkedKnowledge: "c3-2-2",
      status: "verified"
    }
  ],
  stage2Plan: [
    "转写录音并保留时间戳",
    "识别老师强调的概念、公式、算法步骤、典型题型、易错点与考试范围",
    "与教材、PPT、作业交叉验证，冲突项标记",
    "更新章节知识库、重点模块、高频知识点、公式速查、考前速查与答题助手依据",
    "inferred 条目与老师明确强调条目严格区分"
  ]
};
