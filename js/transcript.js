// 第二阶段：老师课堂复习录音增量接口（当前为空预留结构）
// 说明：录音只用于知识整理与重点优化，网站不提供音频播放器；
// 录音到手后转写、交叉验证，按下列结构写入 data/transcript-import.js（或追加到本文件），
// 由 app.js 在启动时与教材/PPT/作业知识库合并，不重做网站、不覆盖已有数据。
window.KB_TRANSCRIPT = {
  status: "pending",            // pending（未导入） / ready（已导入）
  source: {
    fileName: "",               // 录音文件名
    recordDate: "",             // 录音日期
    duration: ""                // 时长（mm:ss）
  },
  policy: {
    "highlight": "老师明确强调、明确点名的考试重点，类型标注为 highlight",
    "explained": "老师课堂实际讲解的内容，类型标注为 explained",
    "inferred": "AI 据录音归纳的推测重点，类型标注为 inferred，不得表述为老师明确指出",
    "rule": "每条必须保留录音文件名与时间戳，并关联章节与知识点；与教材/PPT 冲突时保留冲突标记，不擅自修改"
  },
  highlights: [],               // 老师明确强调的考试重点（条目 id 列表）
  entries: [
    // 示例结构（录音导入后替换为空）：
    // {
    //   id: "t-001",
    //   ts: "12:35",
    //   chapter: "ch3",
    //   knowledge: "直方图均衡化",
    //   type: "highlight",       // highlight | explained | inferred
    //   content: "老师强调：均衡化映射计算是必考计算题。",
    //   source: { file: "复习录音.mp3", ts: "12:35" },
    //   linkedFormula: "f-heq",
    //   linkedKnowledge: "c3-2-2",
    //   status: "verified"       // verified（与课件/教材一致） | conflict（冲突待核）
    // }
  ],
  "stage2Plan": [
    "转写录音并保留时间戳",
    "识别老师强调的概念、公式、算法步骤、典型题型、易错点与考试范围",
    "与教材、PPT、作业交叉验证，冲突项标记",
    "更新章节知识库、重点模块、高频知识点、公式速查、考前速查与答题助手依据",
    "inferred 条目与老师明确强调条目严格区分"
  ]
};
