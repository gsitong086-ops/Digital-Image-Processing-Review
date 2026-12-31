// 第二、三阶段：图片 / 例题挂载映射（数据层，与渲染逻辑分离）
// 图片来源分两类：
//  1) 老师复习录音妙记中的两张 AI 考点总览画板（退化为静态图片）与四张对比表，为本目录入库副本；
//  2) assets/svg/ 下为本轮自绘矢量教学示意图（依据课件与教材常识重绘，非教材扫描页）。
// 路径相对站点根目录，不含本机绝对路径。
window.KB_ATTACHMENTS = {
  // 挂载到具体知识点卡片的图片
  pointImages: {
    "c2-2-1": [
      { src: "assets/svg/sampling-quantization.svg", caption: "取样与量化：取样在空间坐标上离散化为像素阵列，量化把连续亮度归入有限个离散灰度级（自绘示意图）" }
    ],
    "c2-2-3": [
      { src: "assets/img/table-interpolation.png", caption: "三种内插方法对比：最近邻 / 双线性 / 双三次（放大效果与计算复杂度递进）" }
    ],
    "c2-3-1": [
      { src: "assets/svg/neighborhood.svg", caption: "4-邻域、对角邻域与 8-邻域的位置关系（自绘示意图）" }
    ],
    "c2-3-2": [
      { src: "assets/svg/distances.svg", caption: "D4 / D8 / 欧氏三种距离的等值线形状：菱形、正方形、圆（自绘示意图）" },
      { src: "assets/img/table-distance.png", caption: "三种距离计算结果（右移 4、下移 3）：欧氏 5、城市街区 7、棋盘 4" }
    ],
    "c2-4-2": [
      { src: "assets/img/table-linear.png", caption: "线性与非线性运算对比：平均/高斯/拉普拉斯为线性；中值/最大/最小为非线性" }
    ],
    "c3-2-2": [
      { src: "assets/svg/histogram-eq.svg", caption: "直方图均衡化前后对比：原分布偏斜，经累积分布函数拉伸为近似均匀分布（自绘示意图）" }
    ],
    "c3-3-4": [
      { src: "assets/svg/convolution.svg", caption: "相关与卷积：卷积需先把核关于原点翻转（上下、左右各翻一次），对称核二者结果相同（自绘示意图）" }
    ],
    "c4-4-1": [
      { src: "assets/img/table-ringing.png", caption: "低通滤波器振铃效应对比：理想明显、巴特沃斯较弱、高斯无振铃" }
    ],
    "c6-2-1": [
      { src: "assets/svg/rgb-cube.svg", caption: "RGB 颜色立方体：R/G/B 与 C/M/Y、黑、白八个顶点（自绘示意图）" }
    ],
    "c7-2-1": [
      { src: "assets/svg/morphology.svg", caption: "腐蚀与膨胀：腐蚀使前景收缩、剥离凸出，膨胀使前景加厚、填补缺口（自绘示意图）" }
    ]
  },
  // 挂载到章节首页头部的图片
  chapterImages: {
    "ch1": [
      { src: "assets/img/wb-140206-overview.jpg", caption: "140206 复习录音考点总览框图（基础概念 / 公式计算 / 方法应用 + 考试规则，录音画板留档）" }
    ],
    "ch5": [
      { src: "assets/img/wb-144607-overview.jpg", caption: "144607 复习录音考点总览框图（噪声模型 / 均值滤波 / 排序与自适应滤波 / 计算题，录音画板留档）" }
    ]
  },
  // 挂载到首页总览的图片
  homeImages: [
    { src: "assets/svg/hero-overview.svg", caption: "数字图像处理八章知识体系总览（自绘矢量图，可点击放大查看）" }
  ],
  // 挂载到知识点卡片的例题（引用 KB_HOMEWORK.items 的 no）
  pointExamples: {
    "c6-2-1": ["1"],
    "c2-2-1": ["3"],
    "c2-3-2": ["3"],
    "c3-2-2": ["4"],
    "c3-3-4": ["5"]
  }
};
