// 第二阶段：图片 / 例题挂载映射（数据层，与渲染逻辑分离）
// 图片来源：老师复习录音妙记中的两张 AI 考点总览画板（已退化为静态图片）与四张对比表；
// 原图保留在飞书汇总文档，本目录为入库副本。路径相对站点根目录，不含本机绝对路径。
window.KB_ATTACHMENTS = {
  // 挂载到具体知识点卡片的图片
  pointImages: {
    "c2-2-3": [
      { src: "assets/img/table-interpolation.png", caption: "三种内插方法对比：最近邻 / 双线性 / 双三次（放大效果与计算复杂度递进）" }
    ],
    "c2-4-2": [
      { src: "assets/img/table-linear.png", caption: "线性与非线性运算对比：平均/高斯/拉普拉斯为线性；中值/最大/最小为非线性" }
    ],
    "c2-3-2": [
      { src: "assets/img/table-distance.png", caption: "三种距离计算结果（右移 4、下移 3）：欧氏 5、城市街区 7、棋盘 4" }
    ],
    "c4-4-1": [
      { src: "assets/img/table-ringing.png", caption: "低通滤波器振铃效应对比：理想明显、巴特沃斯较弱、高斯无振铃" }
    ]
  },
  // 挂载到章节首页头部的图片
  chapterImages: {
    "ch5": [
      { src: "assets/img/wb-144607-overview.jpg", caption: "144607 复习录音考点总览框图（噪声模型 / 均值滤波 / 排序与自适应滤波 / 计算题）" }
    ]
  },
  // 挂载到首页总览的图片
  homeImages: [
    { src: "assets/img/wb-140206-overview.jpg", caption: "140206 复习录音考点总览框图（基础概念 / 公式计算 / 方法应用 + 考试规则）" }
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
