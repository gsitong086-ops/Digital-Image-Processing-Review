// 数字图像处理复习系统 · 主逻辑（本地静态，无后端依赖）
(function () {
  "use strict";

  var LS_KEY = "dip_review_v1";
  var chapters = [window.KB_CH1, window.KB_CH2, window.KB_CH3, window.KB_CH4,
    window.KB_CH5, window.KB_CH6, window.KB_CH7, window.KB_CH8];

  // ---------- 汇总索引 ----------
  var points = [];   // 全部知识点
  var formulas = window.KB_FORMULAS || [];
  var terms = window.KB_GLOSSARY || [];
  var algorithms = window.KB_ALGORITHMS || [];
  var homework = (window.KB_HOMEWORK && window.KB_HOMEWORK.items) || [];
  var textbook = window.KB_TEXTBOOK || [];
  var transcript = window.KB_TRANSCRIPT || { status: "pending", entries: [] };
  var attachments = window.KB_ATTACHMENTS || { pointImages: {}, chapterImages: {}, homeImages: [], pointExamples: {} };
  var quizItems = (window.KB_QUIZ && window.KB_QUIZ.items) || [];

  // 大纲单元号(no)与 Gonzalez 第四版教材原章号的对应：站点第 7 单元对应教材第 9 章，第 8 单元对应教材第 10 章
  var TEXTBOOK_CH_NO = { ch1: 1, ch2: 2, ch3: 3, ch4: 4, ch5: 5, ch6: 6, ch7: 9, ch8: 10 };
  chapters.forEach(function (ch) {
    ch.textbookNo = TEXTBOOK_CH_NO[ch.id] || ch.no;
    ch.sections.forEach(function (sec) {
      sec.points.forEach(function (p) {
        p.chapterId = ch.id;
        p.chapterTitle = "教材第" + ch.textbookNo + "章 " + ch.title;
        p.sectionTitle = sec.title;
        points.push(p);
      });
    });
  });

  var formulaById = {}; formulas.forEach(function (f) { formulaById[f.id] = f; });
  var pointById = {}; points.forEach(function (p) { pointById[p.id] = p; });
  var hwById = {}; homework.forEach(function (h) { hwById[String(h.no)] = h; });
  // 作业编号 -> 挂载知识点（由 attachments.pointExamples 反查）
  var hwToPoint = {};
  Object.keys((attachments.pointExamples) || {}).forEach(function (pid) {
    (attachments.pointExamples[pid] || []).forEach(function (no) { hwToPoint[String(no)] = pid; });
  });

  // 录音台账按关联知识点聚合
  var transcriptByPoint = {};
  var transcriptEntries = Array.isArray(transcript.entries) ? transcript.entries : [];
  transcriptEntries.forEach(function (e) {
    if (e.linkedKnowledge) {
      (transcriptByPoint[e.linkedKnowledge] = transcriptByPoint[e.linkedKnowledge] || []).push(e);
    }
  });
  var transcriptMeta = transcriptEntries.filter(function (e) { return e.chapter === "meta"; });
  var transcriptHighlights = transcriptEntries.filter(function (e) { return e.type === "highlight"; });

  // ---------- 本地状态 ----------
  function blankRate() { return { total: 0, correct: 0 }; }
  var defaultQuizState = { records: {}, wrong: [], stats: { total: 0, correct: 0, byChapter: {}, byType: {} }, lastTime: "" };
  var defaultState = { favorites: [], mastered: [], todo: [], notes: {}, wrong: [], recent: [], theme: "light", quiz: JSON.parse(JSON.stringify(defaultQuizState)) };
  var state = loadState();

  // 动画定时器统一登记：视图重渲染前全部清除，避免旧实例残留、多实例并存
  var activeTimers = [];
  function clearActiveTimers() { activeTimers.forEach(function (t) { try { clearInterval(t); } catch (e) {} }); activeTimers = []; }
  function regTimer(t) { activeTimers.push(t); return t; }

  function normalizeQuiz(q) {
    if (!q || typeof q !== "object") q = {};
    q.records = q.records && typeof q.records === "object" ? q.records : {};
    q.wrong = Array.isArray(q.wrong) ? q.wrong : [];
    q.stats = q.stats && typeof q.stats === "object" ? q.stats : { total: 0, correct: 0 };
    q.stats.total = q.stats.total || 0;
    q.stats.correct = q.stats.correct || 0;
    q.stats.byChapter = q.stats.byChapter && typeof q.stats.byChapter === "object" ? q.stats.byChapter : {};
    q.stats.byType = q.stats.byType && typeof q.stats.byType === "object" ? q.stats.byType : {};
    q.lastTime = q.lastTime || "";
    return q;
  }
  function loadState() {    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var merged = Object.assign({}, defaultState, JSON.parse(raw));
        merged.quiz = normalizeQuiz(merged.quiz);
        return merged;
      }
    } catch (e) {}
    return Object.assign({}, defaultState);
  }
  function saveState() { localStorage.setItem(LS_KEY, JSON.stringify(state)); }

  // ---------- 工具 ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(id) { return document.getElementById(id); }

  // 公式卡片模板：有 latex 交本地 KaTeX 渲染，无 latex 退回纯文本兜底表达式
  function mathBlock(latex, expr, display) {
    if (latex) {
      return '<div class="math ' + (display ? "math-display" : "math-inline") + '" data-latex="' + esc(latex) + '">' + esc(expr || latex) + "</div>";
    }
    return '<div class="formula-plain">' + esc(expr || "") + "</div>";
  }
  // 统一公式渲染入口：动态生成内容（章节/搜索/助手/速查/弹窗）都须在 innerHTML 后调用
  function renderMath(scope) {
    var els = (scope || document).querySelectorAll(".math");
    Array.prototype.forEach.call(els, function (el) {
      if (el.dataset.mathDone === "1") return;
      var tex = el.getAttribute("data-latex") || "";
      if (window.katex && tex) {
        try {
          katex.render(tex, el, {
            displayMode: el.classList.contains("math-display"),
            throwOnError: false,
            output: "html",
            trust: false
          });
          el.dataset.mathDone = "1";
          return;
        } catch (e) { /* 落到纯文本兜底 */ }
      }
      el.dataset.mathDone = "1";
    });
  }
  function chapterName(id) { var c = chapters.find(function (x) { return x.id === id; }); return c ? "教材第" + c.textbookNo + "章 " + c.title : id; }
  // 纯文本标签：默认用教材章号；当大纲单元号与教材章号不一致时括注单元号，避免把教学单元误读为教材章节
  function chLabel(c) { var t = "教材第" + c.textbookNo + "章 " + c.title; if (c.no !== c.textbookNo) t += "（大纲单元" + c.no + "）"; return t; }
  function chapterOfF(f) { return chapterName(f.chapter); }

  function setTheme(t) {
    state.theme = t; document.documentElement.setAttribute("data-theme", t); saveState();
  }
  setTheme(state.theme);

  // ---------- 视图切换 ----------
  var currentView = "home";
  var viewTitles = {
    home: "首页总览", chapters: "章节知识库", formulas: "公式速查", algorithms: "算法专题",
    assistant: "答题助手", cheat: "考前速查", review: "复习管理", sources: "资料中心", glossary: "术语表",
    focus: "录音重点", search: "全局搜索", quiz: "练习题"
  };

  function syncHash() {
    try { history.replaceState(null, "", "#/" + currentView); } catch (e) {}
  }
  function pushHash() {
    try { history.pushState({ view: currentView }, "", "#/" + currentView); } catch (e) {}
  }

  function switchView(v) {
    currentView = v;
    document.querySelectorAll(".nav-item").forEach(function (b) { b.classList.toggle("active", b.dataset.view === v); });
    byId("breadcrumb").textContent = viewTitles[v];
    if (sidebar) { sidebar.classList.remove("open"); }
    if (mask) { mask.classList.remove("show"); }
    render();
  }

  function recordRecent(id) {
    state.recent = state.recent.filter(function (x) { return x !== id; });
    state.recent.unshift(id);
    if (state.recent.length > 12) state.recent.pop();
    saveState();
  }

  // ---------- 渲染分发 ----------
  function render() {
    clearActiveTimers();
    var v = byId("view");
    if (currentView === "home") renderHome(v);
    else if (currentView === "chapters") renderChapters(v);
    else if (currentView === "formulas") renderFormulas(v);
    else if (currentView === "algorithms") renderAlgorithms(v);
    else if (currentView === "assistant") renderAssistant(v);
    else if (currentView === "cheat") renderCheat(v);
    else if (currentView === "review") renderReview(v);
    else if (currentView === "sources") renderSources(v);
    else if (currentView === "glossary") renderGlossary(v);
    else if (currentView === "focus") renderFocus(v);
    else if (currentView === "quiz") renderQuiz(v);
    updateStatus();
  }

  function updateStatus() {
    var msg = "章节 " + chapters.length + " · 知识点 " + points.length + " · 公式 " + formulas.length +
      " · 算法 " + algorithms.length;
    if (transcript.status === "ready") msg += " · 录音重点已导入";
    byId("data-status").textContent = msg;
  }

  // ---------- 首页 ----------
  function renderHome(v) {
    var mastered = state.mastered.length;
    var todo = state.todo.length;
    var fav = state.favorites.length;
    var recentItems = state.recent.slice(0, 6).map(function (id) { return pointById[id]; }).filter(Boolean);
    var highFreq = ["c3-1-4", "c3-2-2", "c3-3-4", "c4-2-4", "c4-4-1", "c5-3-3", "c7-2-1", "c7-2-2"]
      .map(function (id) { return pointById[id]; }).filter(Boolean);

    var boards = attachments.homeBoards || [];
    var boardHtml = renderBoards(boards);
    var homeDiagram = (attachments.homeImages || [])[0];
    var diagramHtml = homeDiagram ? renderHero(homeDiagram) : "";

    var chCounts = chapters.map(function (c) {
      var n = points.filter(function (p) { return p.chapterId === c.id; }).length;
      return { ch: c, n: n };
    });
    var chapterGrid = '<div class="chapter-grid">' + chCounts.map(function (x) {
      var unitTag = x.ch.no !== x.ch.textbookNo ? '<span class="tag">大纲单元 ' + x.ch.no + "</span>" : "";
      return '<div class="chapter-card" data-chapter="' + x.ch.id + '">' +
        '<div class="ch-no">教材第 ' + x.ch.textbookNo + ' 章</div>' +
        '<div class="ch-name">' + esc(x.ch.title) + " " + unitTag + "</div>" +
        '<div class="ch-meta">' + x.n + " 个知识点</div></div>";
    }).join("") + "</div>";

    var keyFormulaIds = ["f-invert", "f-log", "f-power", "f-heq", "f-lap", "f-dft2", "f-conv", "f-wiener", "f-erode", "f-dilate"];
    var keyFormulas = formulas.filter(function (f) { return keyFormulaIds.indexOf(f.id) >= 0; });
    var formulaChips = keyFormulas.map(function (f) { return '<span class="chip" data-formula="' + esc(f.id) + '">' + esc(f.name) + "</span>"; }).join("");
    var algoChips = algorithms.map(function (a) { return '<span class="chip" data-algo="' + esc(a.id) + '">' + esc(a.name) + "</span>"; }).join("");

    v.innerHTML =
      boardHtml +
      '<div class="grid stat-grid" style="margin-top:16px">' +
      statCard("章节总数", chapters.length) + statCard("知识点总数", points.length) + statCard("公式总数", formulas.length) +
      statCard("算法专题", algorithms.length) + statCard("已掌握", mastered) + statCard("待复习", todo) +
      "</div>" +
      '<div class="card" style="margin-top:16px"><h3>课程知识体系速览</h3>' +
      '<div class="sub" style="margin:2px 0 10px">本站按课程教学大纲的 8 个教学单元组织，对应 Gonzalez《数字图像处理》第四版教材第 1–6、9、10 章；教材第 7 章（小波）、第 8 章（压缩编码）、第 11 章（特征提取）、第 12 章（神经网络）不在本课程大纲范围。下图为辅助分类速览，不是教材完整目录。</div>' +
      diagramHtml + chapterGrid + "</div>" +
      '<div class="grid cols-2" style="margin-top:16px">' +
      '<div class="card"><h3>最近查看</h3>' +
      (recentItems.length ? recentItems.map(pointMini).join("") : '<div class="empty">暂无记录，点击知识点后会出现在这里。</div>') +
      "</div>" +
      '<div class="card"><h3>高频知识点入口</h3>' +
      (highFreq.length ? highFreq.map(pointMini).join("") : '<div class="empty">暂无。</div>') + "</div>" +
      "</div>" +
      '<div class="grid cols-2" style="margin-top:16px">' +
      '<div class="card"><h3>核心公式入口</h3><div>' + formulaChips + "</div></div>" +
      '<div class="card"><h3>算法专题入口</h3><div>' + algoChips + "</div></div>" +
      "</div>" +
      '<div class="card" style="margin-top:16px"><h3>课程与考试说明</h3>' +
      '<div class="sub">' + esc(window.KB_META.name) + " · " + esc(window.KB_META.code) + "</div>" +
      '<div class="sub" style="margin-top:8px">' + esc(window.KB_META.scope) + "</div>" +
      '<div class="sub" style="margin-top:8px">期末考核占比：' +
      window.KB_META.exam.score.map(function (s) { return esc(s.type) + " " + esc(s.weight); }).join("；") + "</div>" +
      '<div class="note-warn" style="margin-top:10px">' + esc(window.KB_META.note) + "</div>" +
      transcriptMeta.map(transcriptBlock).join("") +
      "</div>";

    bindHomeLinks(v);
  }
  function renderHero(im) {
    var inner = renderImageInner(im);
    var zoom = im.src ? ' data-zoom="' + esc(im.src) + '"' : "";
    return '<figure class="hero-fig"' + zoom + '><div class="hero-wrap">' + inner + "</div>" +
      (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") + "</figure>";
  }
  // 首页：两张原始录音导图（并排展示，可点击进入放大/缩放/拖动查看）
  function renderBoards(list) {
    if (!list || !list.length) return "";
    var html = '<div class="hero-board-block"><div class="hero-board-head">' +
      '<h3>课程录音考点总览</h3><span class="sub">原始录音导图 · 保留原始文字、结构与层级，点击图片可放大、缩放并拖动查看</span></div>' +
      '<div class="board-grid">';
    html += list.map(function (im) {
      var src = esc(im.src);
      return '<figure class="board-fig" data-zoom="' + src + '">' +
        '<div class="board-tag">' + esc(im.tag || "原始录音导图") + "</div>" +
        '<div class="fig-img-wrap"><img src="' + src + '" alt="' + esc(im.caption) + '" /></div>' +
        (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") + "</figure>";
    }).join("");
    return html + "</div></div>";
  }
  function statCard(label, num) {
    return '<div class="card"><div class="stat-num">' + num + '</div><div class="stat-label">' + esc(label) + "</div></div>";
  }
  function pointMini(p) {
    return '<div class="sub" style="margin:6px 0;cursor:pointer" data-point="' + p.id + '">' +
      '<span class="tag">' + esc(p.chapterTitle) + "</span>" + esc(p.title) + "</div>";
  }
  function bindHomeLinks(root) {
    root.querySelectorAll("[data-chapter]").forEach(function (el) {
      el.onclick = function () { selectedChapter = el.dataset.chapter; switchView("chapters"); };
    });
    root.querySelectorAll("[data-formula]").forEach(function (el) {
      el.onclick = function () { switchView("formulas"); scrollToId(el.dataset.formula); };
    });
    root.querySelectorAll("[data-algo]").forEach(function (el) {
      el.onclick = function () { switchView("algorithms"); scrollToId(el.dataset.algo); };
    });
  }
  function scrollToId(id) {
    setTimeout(function () { var el = document.getElementById(CSS.escape(id)); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80);
  }

  // ---------- 章节知识库 ----------
  var selectedChapter = chapters[0].id;
  var onlyEmphasis = false;
  function hasHighlight(p) {
    var list = transcriptByPoint[p.id] || [];
    return list.some(function (e) { return e.type === "highlight"; });
  }
  function renderChapters(v) {
    var ch = chapters.find(function (x) { return x.id === selectedChapter; }) || chapters[0];
    var nav = '<div class="filter-row">' + chapters.map(function (c) {
      return '<button class="btn" data-ch="' + c.id + '">教材' + c.textbookNo + "章 · " + esc(c.title) + "</button>";
    }).join("") +
      '<label class="filter-check"><input type="checkbox" id="em-filter" ' + (onlyEmphasis ? "checked" : "") + "> 仅看老师强调</label></div>";

    var sections = ch.sections.map(function (sec) {
      var pts = sec.points;
      if (onlyEmphasis) pts = pts.filter(hasHighlight);
      var ptsHtml = pts.map(pointCard).join("");
      return '<div class="section-block"><h3>' + esc(sec.title) + ' <span class="tag level-' + esc(sec.level) + '">' + esc(sec.level) + "</span></h3>" + (ptsHtml || '<div class="empty">本节无老师强调条目。</div>') + "</div>";
    }).join("");

    v.innerHTML = nav +
      '<div class="card"><div class="chapter-head"><h2>教材第' + ch.textbookNo + "章 " + esc(ch.title) + (ch.textbookNo !== ch.no ? ' <span class="tag">大纲单元 ' + ch.no + "</span>" : "") + "</h2></div>" +
      '<div class="sub">教学目标：' + esc(ch.objective) + "</div>" + renderChapterImages(ch.id) + sections + "</div>";

    v.querySelectorAll("[data-ch]").forEach(function (b) {
      b.onclick = function () { selectedChapter = b.dataset.ch; switchView("chapters"); };
    });
    var em = byId("em-filter");
    if (em) em.onchange = function () { onlyEmphasis = em.checked; renderChapters(v); };
    renderMath(v);
    bindPointClicks(v);
    bindAnimations(v);
  }

  // 录音台账条目渲染：highlight=老师强调（醒目），explained=录音补充
  function transcriptBlock(e) {
    var isHl = e.type === "highlight";
    var tag = isHl ? "老师强调" : "录音补充";
    var cls = isHl ? "tr-emphasis" : "tr-note";
    var pending = e.status === "pending" ? '<span class="tag tr-pending">待核实</span>' : "";
    var src = e.source ? '<div class="source-line">录音：' + esc(e.source.file) + " " + esc(e.source.ts || "") + "</div>" : "";
    return '<div class="' + cls + '"><div class="tr-head"><span class="tr-tag">' + esc(tag) + "</span>" + pending +
      (e.knowledge ? ' <span class="tr-know">' + esc(e.knowledge) + "</span>" : "") + "</div>" +
      '<div class="tr-content">' + esc(e.content) + "</div>" + src + "</div>";
  }
  function renderTranscriptFor(p) {
    var list = transcriptByPoint[p.id];
    return list && list.length ? list.map(transcriptBlock).join("") : "";
  }
  function renderImageList(imgs) {
    if (!imgs || !imgs.length) return "";
    return '<div class="point-images">' + imgs.map(function (im) {
      var inner = renderImageInner(im);
      var src = im.src ? esc(im.src) : "";
      var zoom = im.type === "svg" ? "" : ' data-zoom="' + src + '"';
      return '<figure class="point-fig"' + zoom + '><div class="fig-img-wrap">' + inner + "</div>" +
        (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") +
        (im.src ? '<div class="fig-src">来源：' + esc(im.src) + "</div>" : "") + "</figure>";
    }).join("") + "</div>";
  }
  // 图片内容：普通图片用 <img>；type=svg 时内联矢量 SVG（矢量清晰、可随主题缩放）
  function renderImageInner(im) {
    if (im.type === "svg") {
      return im.svg || "";
    }
    return '<img src="' + esc(im.src) + '" alt="' + esc(im.caption) + '" />';
  }
  function renderPointImages(p) {
    return renderImageList((attachments.pointImages && attachments.pointImages[p.id]) || []);
  }
  // 分步动画（纯前端演示，数据为示意值；type: conv/levels/hist-eq/morph）
  function renderAnimation(p) {
    var a = attachments.pointAnimations && attachments.pointAnimations[p.id];
    if (!a) return "";
    var type = a.type || "conv";
    if (type === "morph-lab") return renderMorphLab(p, a);
    var R = a.matrix ? a.matrix.length : 0, C = a.matrix ? a.matrix[0].length : 0;
    var k = a.kernel ? a.kernel.length : 3;
    var positions = [];
    if (type === "conv" || type === "morph") {
      for (var r = 0; r <= R - k; r++) for (var c = 0; c <= C - k; c++) positions.push([r, c]);
    }
    var total = (type === "hist-eq" ? a.hist.length : type === "levels" ? a.steps.length : type === "dilate" ? a.dilateSteps.length : positions.length) - 1;
    var stage = renderAnimStage(a, type);
    var store = { type: type, positions: positions, matrix: a.matrix, hist: a.hist, levels: a.steps, stages: a.stages, dilateSteps: a.dilateSteps };
    return '<div class="anim" data-anim="' + p.id + '" data-type="' + type + '" data-state=\'' + esc(JSON.stringify(store)) + "'>" +
      '<div class="anim-head"><span class="anim-title">' + esc(a.title) + '</span><span class="anim-note">' + esc(a.note) + "</span></div>" +
      stage +
      '<div class="anim-controls"><button class="btn" data-anim-prev>上一步</button><button class="btn" data-anim-play>▶ 播放</button><button class="btn" data-anim-next>下一步</button><button class="btn" data-anim-reset>复位</button><span class="anim-step">步骤 0 / ' + total + "</span></div>" +
      '<div class="anim-caption">' + esc(a.caption) + "</div></div>";
  }
  // 各动画类型的舞台 HTML
  function renderAnimStage(a, type) {
    var R = a.matrix ? a.matrix.length : 0, C = a.matrix ? a.matrix[0].length : 0;
    if (type === "hist-eq") {
      var bars = a.hist[0].map(function (h, i) {
        return '<div class="anim-bar" data-i="' + i + '" style="height:' + (h * 12) + 'px"></div>';
      }).join("");
      return '<div class="anim-stage"><div class="anim-bars" data-cols="' + a.hist[0].length + '">' + bars + "</div>" +
        '<div class="anim-side"><div class="anim-stage-label" data-stage-label></div></div></div>';
    }
    var cells = "";
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var v = a.matrix[r][c];
      cells += '<div class="anim-cell" data-r="' + r + '" data-c="' + c + '">' + v + "</div>";
    }
    var grid = '<div class="anim-grid" data-rows="' + R + '" data-cols="' + C + '">' + cells + "</div>";
    if (type === "conv") {
      var kc = a.kernel.flat().map(function (v) { return '<div class="anim-kc">' + v + "</div>"; }).join("");
      return '<div class="anim-stage">' + grid +
        '<div class="anim-kernel"><div class="anim-kernel-title">3×3 核</div><div class="anim-kernel-grid">' + kc + "</div></div></div>";
    }
    if (type === "morph") {
      return '<div class="anim-stage">' + grid +
        '<div class="anim-kernel"><div class="anim-kernel-title">3×3 结构元素</div><div class="anim-kernel-grid">' +
        '<div class="anim-kc">1</div><div class="anim-kc">1</div><div class="anim-kc">1</div>' +
        '<div class="anim-kc">1</div><div class="anim-kc">1</div><div class="anim-kc">1</div>' +
        '<div class="anim-kc">1</div><div class="anim-kc">1</div><div class="anim-kc">1</div></div></div></div>';
    }
    if (type === "dilate") {
      return '<div class="anim-stage">' + grid +
        '<div class="anim-side"><div class="anim-stage-label" data-dilate-label></div></div></div>';
    }
    // levels：量化灰度阵列
    return '<div class="anim-stage">' + grid + '<div class="anim-side"><div class="anim-stage-label" data-level-label></div></div></div>';
  }
  function renderChapterImages(chId) {
    return renderImageList((attachments.chapterImages && attachments.chapterImages[chId]) || []);
  }
  function renderExamples(p) {
    var nos = (attachments.pointExamples && attachments.pointExamples[p.id]) || [];
    if (!nos.length) return "";
    var html = '<div class="point-examples">';
    nos.forEach(function (no) {
      var h = hwById[no]; if (!h) return;
      html += '<div class="ex-card"><div class="ex-title"><span class="tag">例题</span>' + esc(h.title) + "</div>" +
        '<div class="ex-text"><b>题目：</b>' + esc(h.text) + "</div>";
      if (h.approach) html += '<div class="ex-approach"><b>解题思路：</b>' + esc(h.approach) + "</div>";
      html += '<div class="ex-answer"><b>解答：</b>' + esc(h.answer) + "</div>";
      if (h.pitfall) html += '<div class="ex-pitfall"><b>易错点：</b>' + esc(h.pitfall) + "</div>";
      if (h.basis) html += '<div class="source-line">依据：' + esc(h.basis) + "</div>";
      html += '<div class="source-line">来源：' + esc(h.source.file) + " " + esc(h.source.loc || "") + "</div></div>";
    });
    return html + "</div>";
  }

  function renderCompare(c) {
    if (!c || !c.head || !c.rows) return "";
    var head = c.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
    var rows = c.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("");
    return '<div class="compare-wrap"><div class="block-label">' + esc(c.title || "对比") + "</div>" +
      '<table class="compare-table"><thead><tr>' + head + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  function pointCard(p) {
    var stateTag = "";
    if (state.mastered.indexOf(p.id) >= 0) stateTag = '<span class="tag" style="background:#dcfce7;color:#166534">已掌握</span>';
    else if (state.todo.indexOf(p.id) >= 0) stateTag = '<span class="tag" style="background:#fef3c7;color:#b45309">待复习</span>';
    if (state.favorites.indexOf(p.id) >= 0) stateTag += '<span class="tag" style="background:#ede9fe;color:#6d28d9">★ 收藏</span>';

    var def = p.definition ? '<div class="def"><b>核心概念：</b>' + esc(p.definition) + "</div>" : "";
    var principle = p.principle ? '<div class="principle"><div class="block-label">原理详解</div><p>' + esc(p.principle) + "</p></div>" : "";
    var bullets = p.bullets && p.bullets.length ? '<div class="point-bullets"><ul>' + p.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></div>" : "";
    var formulas = (p.formulas || []).map(function (f) {
      return '<div class="formula-line">' + mathBlock(f.latex, f.expr, false) + (f.meaning ? "<br><span class='sub'>" + esc(f.meaning) + "</span>" : "") + "</div>";
    }).join("");
    var compare = p.compare ? renderCompare(p.compare) : "";
    var examFocus = p.examFocus && p.examFocus.length ? '<div class="exam-focus"><div class="block-label">考试重点</div><ul>' + p.examFocus.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "";
    var pitfalls = p.pitfalls && p.pitfalls.length ? '<div class="pitfall"><div class="block-label">易错点</div><ul>' + p.pitfalls.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "";
    var summary = p.summary ? '<div class="summary"><div class="block-label">本节小结</div><p>' + esc(p.summary) + "</p></div>" : "";
    var relations = p.relations && p.relations.length ? "<div class='source-line'>相关：" + p.relations.map(function (r) { return '<span class="rel-chip" data-term="' + esc(r) + '">' + esc(r) + "</span>"; }).join("、") + "</div>" : "";
    var sources = p.sources && p.sources.length ? "<div class='source-line'>来源：" + p.sources.map(function (s) { return esc(s.type) + " · " + esc(s.file) + " " + esc(s.loc || ""); }).join("；") + "</div>" : "";
    var note = state.notes[p.id] ? "<div class='source-line'>笔记：" + esc(state.notes[p.id]) + "</div>" : "";

    return '<div class="point" data-point="' + p.id + '">' +
      '<div class="point-head"><div class="point-title">' + esc(p.title) + "</div><div>" +
      '<span class="tag level-' + esc(p.level) + '">' + esc(p.level) + "</span>" + stateTag + "</div></div>" +
      '<div class="point-body">' + def + principle + bullets + formulas + compare + examFocus + pitfalls + renderExamples(p) + renderTranscriptFor(p) + renderPointImages(p) + renderAnimation(p) + summary + "</div>" + relations + note + sources +
      '<div class="review-actions">' +
      reviewBtn("收藏", "favorites", p.id) + reviewBtn("标记掌握", "mastered", p.id) + reviewBtn("待复习", "todo", p.id) +
      '<button class="btn" data-note="' + p.id + '">记笔记</button>' +
      "</div></div>";
  }

  function reviewBtn(label, key, id) {
    var on = state[key].indexOf(id) >= 0;
    return '<button class="btn" data-review="' + key + ":" + id + '" style="' + (on ? "border-color:var(--accent);color:var(--accent)" : "") + '">' +
      (on ? "✓ " : "") + label + "</button>";
  }

  // ---------- 公式速查 ----------
  function renderFormulas(v) {
    v.innerHTML = '<div class="filter-row"><select id="f-filter"><option value="">全部章节</option>' +
      chapters.map(function (c) { return "<option value='" + c.id + "'>" + esc(chLabel(c)) + "</option>"; }).join("") +
      "</select><span class='sub'>共 " + formulas.length + " 条公式，按章节分组；点击章节标签可跳到对应章节。</span></div><div id='f-list'></div>";
    var list = byId("f-list");
    function draw() {
      var ch = byId("f-filter").value;
      var groups = chapters.filter(function (c) { return !ch || c.id === ch; }).map(function (c) {
        var items = formulas.filter(function (f) { return f.chapter === c.id; });
        return { c: c, items: items };
      }).filter(function (g) { return g.items.length; });
      list.innerHTML = groups.map(function (g) {
        var cards = g.items.map(function (f) {
          var syms = f.symbols && f.symbols.length ? "<div>" + f.symbols.map(function (s) {
            return '<div class="symbol-row"><b>' + esc(s.s) + "</b>：" + esc(s.m) + "</div>";
          }).join("") + "</div>" : "";
          var cond = f.condition ? '<div class="source-line">适用条件：' + esc(f.condition) + "</div>" : "";
          var src = f.source && f.source.length ? '<div class="source-line">来源：' + f.source.map(function (s) { return esc(s.type) + " " + esc(s.loc || ""); }).join("；") + "</div>" : "";
          return '<div class="card formula-card" id="' + esc(f.id) + '">' +
            '<h3>' + esc(f.name) + ' <span class="tag" data-fchapter="' + esc(f.chapter) + '" style="cursor:pointer">' + esc(chapterName(f.chapter)) + "</span></h3>" +
            '<div class="expr-wrap">' + mathBlock(f.latex, f.expr, true) + "</div>" + syms +
            '<div class="sub">' + esc(f.meaning) + "</div>" + cond + src + "</div>";
        }).join("");
        return '<div class="section-block"><h3>' + esc(chLabel(g.c)) + "</h3><div class='grid cols-2'>" + cards + "</div></div>";
      }).join("") || '<div class="empty">该章节暂无公式。</div>';
      list.querySelectorAll("[data-fchapter]").forEach(function (el) {
        el.onclick = function () { selectedChapter = el.dataset.fchapter; switchView("chapters"); };
      });
      renderMath(list);
    }
    byId("f-filter").onchange = draw;
    draw();
  }

  // ---------- 算法专题 ----------
  function renderAlgorithms(v) {
    v.innerHTML = '<div class="grid cols-2">' + algorithms.map(function (a) {
      var steps = a.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
      var fml = (a.formulas || []).map(function (f) {
        var latex = typeof f === "object" ? f.latex : "";
        var expr = typeof f === "object" ? f.expr : f;
        return '<div class="algo-formula">' + mathBlock(latex, expr, false) + "</div>";
      }).join("");
      var pros = a.pros ? "<div class='symbol-row algo-pros'><b>优点：</b>" + esc(a.pros) + "</div>" : "";
      var cons = a.cons ? "<div class='symbol-row algo-cons'><b>局限：</b>" + esc(a.cons) + "</div>" : "";
      var rel = a.related && a.related.length ? '<div class="source-line">相关：' + a.related.map(function (r) { return '<span class="rel-chip" data-term="' + esc(r) + '">' + esc(r) + "</span>"; }).join("、") + "</div>" : "";
      return '<div class="card algo-card" id="' + esc(a.id) + '">' +
        '<h3>' + esc(a.name) + ' <span class="tag">' + esc(chapterName(a.chapter)) + "</span></h3>" +
        '<div class="sub">' + esc(a.principle) + "</div>" +
        '<div class="algo-meta"><span class="tag">输入/输出：' + esc(a.io) + "</span><span class='tag'>题型：" + esc(a.examType) + "</span></div>" +
        fml +
        "<ol class='algo-step'>" + steps + "</ol>" + pros + cons +
        '<div class="symbol-row"><b>应用：</b>' + esc(a.app) + "</div>" + rel + "</div>";
    }).join("") + "</div>";
    bindPointClicks(v);
    renderMath(v);
  }

  // ---------- 答题助手 ----------
  function renderAssistant(v) {
    v.innerHTML =
      '<div class="card"><h3>输入题目，本地检索课程依据</h3>' +
      '<textarea class="assistant-input" id="assistant-input" placeholder="粘贴题目，例如：简述直方图均衡化的原理与步骤；写出维纳滤波传递函数；比较均值滤波与中值滤波。"></textarea>' +
      '<div class="review-actions" style="margin-top:10px"><button class="btn" id="assistant-run">检索相关依据</button>' +
      '<button class="btn" id="assistant-clear">清空</button></div>' +
      '<div class="note-warn">本助手仅做本地知识库检索与资料匹配，不连接实时 AI；答案以课件/教材为依据，依据不足时会明确说明，不编造。</div>' +
      "</div><div class='assistant-result' id='assistant-out'></div>";

    byId("assistant-run").onclick = function () { runAssistant(); };
    byId("assistant-clear").onclick = function () { byId("assistant-input").value = ""; byId("assistant-out").innerHTML = ""; };
    byId("assistant-input").addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) runAssistant(); });
  }

  function tokenize(q) {
    return q.toLowerCase().split(/[\s,，。、；;：:（）()\/\-—]+/).filter(function (t) { return t.length >= 2; });
  }
  function scoreMatch(q, text, title) {
    var tokens = tokenize(q);
    var low = (text || "").toLowerCase();
    var tLow = title ? title.toLowerCase() : "";
    var score = 0;
    tokens.forEach(function (t) {
      if (low.indexOf(t) >= 0) score += 1;
      if (tLow.indexOf(t) >= 0) score += 2;
    });
    var qPlain = q.toLowerCase().replace(/\s+/g, "");
    if (tLow.replace(/\s+/g, "").indexOf(qPlain) >= 0) score += 4;
    if (low.indexOf(qPlain) >= 0) score += 3;
    return score;
  }
  function runAssistant() {
    var q = byId("assistant-input").value.trim();
    var out = byId("assistant-out");
    if (!q) { out.innerHTML = '<div class="note-warn">请先输入题目内容。</div>'; return; }
    var tokens = tokenize(q);
    var scored = [];

    points.forEach(function (p) {
      var text = [p.title, p.definition, (p.bullets || []).join(" "), (p.pitfalls || []).join(" ")].join(" ");
      var score = scoreMatch(q, text, p.title);
      if (score > 0) scored.push({ kind: "知识点", score: score, item: p });
    });
    formulas.forEach(function (f) {
      var text = [f.name, f.expr, f.meaning, (f.symbols || []).map(function (s) { return s.m; }).join(" ")].join(" ");
      var score = scoreMatch(q, text, f.name);
      if (score > 0) scored.push({ kind: "公式", score: score, item: f });
    });
    algorithms.forEach(function (a) {
      var text = [a.name, a.principle, a.io, a.steps.join(" ")].join(" ");
      var score = scoreMatch(q, text, a.name);
      if (score > 0) scored.push({ kind: "算法", score: score, item: a });
    });
    homework.forEach(function (h) {
      var text = [h.title, h.text, h.knowledge.join(" ")].join(" ");
      var score = scoreMatch(q, text, h.title);
      if (score > 0) scored.push({ kind: "作业", score: score, item: h });
    });
    transcriptEntries.forEach(function (e) {
      var text = [e.knowledge, e.content].join(" ");
      var score = scoreMatch(q, text, e.knowledge);
      if (score > 0) scored.push({ kind: "录音重点", score: score, item: e });
    });

    scored.sort(function (a, b) { return b.score - a.score; });
    var top = scored.slice(0, 6);

    if (!top.length) {
      out.innerHTML = '<div class="note-warn">当前知识库中没有检索到与题目直接匹配的概念、公式或算法；请核对关键词，或在章节知识库 / 公式速查中按章节浏览。</div>';
      return;
    }

    var html = '<div class="answer-block"><h4>检索到的课程依据（按相关度排序）</h4><div class="sub">题目：' + esc(q) + "</div></div>";
    html += top.map(function (r) {
      if (r.kind === "知识点") {
        var p = r.item;
        return '<div class="answer-block"><h4><span class="tag">' + esc(p.chapterTitle) + "</span> " + esc(p.title) + "</h4>" +
          '<div class="sub">' + esc(p.definition) + "</div>" +
          (p.bullets ? "<ul>" + p.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
          (p.formulas ? p.formulas.map(function (f) { return '<div class="formula-line">' + mathBlock(f.latex, f.expr, false) + "</div>"; }).join("") : "") +
          '<div class="source-line">来源：' + p.sources.map(function (s) { return esc(s.type) + " " + esc(s.loc || ""); }).join("；") + "</div></div>";
      }
      if (r.kind === "公式") {
        var f = r.item;
        return '<div class="answer-block"><h4>公式：' + esc(f.name) + "</h4>" + mathBlock(f.latex, f.expr, true) +
          '<div class="sub">' + esc(f.meaning) + "</div>" +
          (f.symbols ? f.symbols.map(function (s) { return '<div class="symbol-row"><b>' + esc(s.s) + "</b>：" + esc(s.m) + "</div>"; }).join("") : "") + "</div>";
      }
      if (r.kind === "算法") {
        var a = r.item;
        return '<div class="answer-block"><h4>算法：' + esc(a.name) + "</h4><div class='sub'>" + esc(a.principle) + "</div>" +
          "<ol>" + a.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></div>";
      }
      if (r.kind === "录音重点") {
        var e = r.item;
        return '<div class="answer-block"><h4><span class="tag">录音重点</span> ' + esc(e.knowledge) + "</h4><div class='sub'>" + esc(e.content) + "</div>" +
          '<div class="source-line">录音：' + esc(e.source.file) + " " + esc(e.source.ts || "") + "</div></div>";
      }
      var h = r.item;
      return '<div class="answer-block"><h4>相关作业：' + esc(h.title) + "</h4><div class='sub'>" + esc(h.text) + "</div></div>";
    }).join("");

    var relatedHw = homework.filter(function (h) { return h.chapter && top.some(function (r) { return r.item.chapter === h.chapter; }); });
    if (relatedHw.length) html += '<div class="answer-block"><h4>相关作业题</h4>' + relatedHw.map(function (h) { return '<div class="sub">' + esc(h.title) + "：" + esc(h.text) + "</div>"; }).join("") + "</div>";
    out.innerHTML = html;
    renderMath(out);
  }

  // ---------- 考前速查 ----------
  function renderCheat(v) {
    var core = chapters.map(function (c) {
      var titles = c.sections.map(function (s) { return s.title; }).join("、");
      return "<li><b>" + esc(chLabel(c)) + "</b>：" + esc(titles) + "</li>";
    }).join("");

    var keyIds = ["f-invert", "f-log", "f-power", "f-heq", "f-lap", "f-grad", "f-dft2", "f-conv", "f-filt", "f-glpf", "f-wiener", "f-erode", "f-dilate", "f-open", "f-close", "f-tophat"];
    var fHtml = formulas.filter(function (f) { return keyIds.indexOf(f.id) >= 0; }).map(function (f) {
      return "<li><b>" + esc(f.name) + "</b>：" + mathBlock(f.latex, f.expr, false) + "</li>";
    }).join("");
    var algoHtml = algorithms.map(function (a) {
      return "<li><b>" + esc(a.name) + "</b>：" + esc(a.steps.join(" → ")) + "</li>";
    }).join("");
    var pitHtml = points.filter(function (p) { return p.pitfalls && p.pitfalls.length; }).map(function (p) {
      return "<li><b>" + esc(p.title) + "</b>：" + p.pitfalls.map(esc).join("；") + "</li>";
    }).join("");
    var hlHtml = transcriptHighlights.map(function (e) {
      return "<li><b>" + esc(e.knowledge) + "</b>：" + esc(e.content) + "</li>";
    }).join("");

    v.innerHTML =
      '<div class="cheat-grid">' +
      '<div class="card cheat-card"><h4>章节索引</h4><ul>' + core + "</ul></div>" +
      '<div class="card cheat-card"><h4>重要公式</h4><ul>' + fHtml + "</ul></div>" +
      '<div class="card cheat-card"><h4>算法步骤</h4><ul>' + algoHtml + "</ul></div>" +
      '<div class="card cheat-card"><h4>易错点</h4><ul>' + pitHtml + "</ul></div>" +
      '<div class="card cheat-card"><h4>老师强调（录音）</h4><ul>' + (hlHtml || '<li>暂无</li>') + "</ul></div>" +
      "</div>" +
      '<div class="note-warn" style="margin-top:16px">考前速查为紧凑索引；完整定义、推导与例题请回到章节知识库与公式速查查看。</div>';
    renderMath(v);
  }

  // ---------- 复习管理 ----------
  function renderReview(v) {
    var total = points.length;
    var mastered = state.mastered.length;
    var pct = total ? Math.round(mastered / total * 100) : 0;
    var byChapter = chapters.map(function (c) {
      var ps = points.filter(function (p) { return p.chapterId === c.id; });
      var m = ps.filter(function (p) { return state.mastered.indexOf(p.id) >= 0; }).length;
      return '<div class="symbol-row"><b>' + esc(chLabel(c)) + "</b>：" + m + "/" + ps.length + " 已掌握</div>";
    }).join("");

    v.innerHTML =
      '<div class="grid cols-3">' +
      statCard("已掌握", mastered) + statCard("收藏", state.favorites.length) + statCard("待复习", state.todo.length) +
      "</div>" +
      '<div class="card" style="margin-top:16px"><h3>整体进度</h3><div class="progress-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="symbol-row" style="margin-top:8px">' + pct + "%（" + mastered + "/" + total + "）</div>" + byChapter + "</div>" +
      '<div class="grid cols-2" style="margin-top:16px">' +
      reviewCard("★ 收藏", state.favorites) + reviewCard("待复习", state.todo) +
      "</div>" +
      '<div class="card" style="margin-top:16px"><h3>错题 / 待巩固记录</h3>' +
      (state.wrong.length ? state.wrong.map(function (w) { return '<div class="sub" style="margin:6px 0">· ' + esc(w) + '</div>'; }).join("") : '<div class="empty">暂无。可在知识点上点击“记笔记”，或在此追加错题。</div>') +
      '<div class="review-actions" style="margin-top:10px"><input type="text" id="wrong-input" placeholder="记录一道错题 / 薄弱点" style="padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--panel-2);color:var(--text);flex:1;min-width:200px"><button class="btn" id="wrong-add">添加</button></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>学习数据管理</h3><div class="sub">可先导出 JSON 备份；清空操作仅影响本机浏览器记录，不影响在线知识库与原始资料。</div>' +
      '<div class="review-actions" style="margin-top:10px"><button class="btn" id="reset-data">清空全部学习记录</button></div></div>';

    bindReview(v);
    byId("wrong-add").onclick = function () {
      var t = byId("wrong-input").value.trim();
      if (t) { state.wrong.push(t); saveState(); renderReview(v); }
    };
    byId("reset-data").onclick = function () {
      if (!confirm("将清空全部本机学习记录（收藏、掌握、待复习、笔记、错题、最近查看），此操作不可恢复。\n\n建议先点击右上角“导出复习数据”备份 JSON。是否继续？")) return;
      if (!confirm("再次确认：确定清空所有学习记录吗？")) return;
      try { localStorage.removeItem(LS_KEY); } catch (e) {}
      state = JSON.parse(JSON.stringify(defaultState));
      saveState();
 render();
      alert("学习记录已清空。");
    };
  }
  function reviewCard(title, ids) {
    var items = ids.map(function (id) { var p = pointById[id]; return p ? '<div class="sub" style="margin:6px 0;cursor:pointer" data-point="' + p.id + '">' + esc(p.title) + "</div>" : ""; }).join("");
    return '<div class="card"><h3>' + title + "（" + ids.length + "）</h3>" + (items || '<div class="empty">暂无。</div>') + "</div>";
  }
  function bindReview(v) {
    v.querySelectorAll("[data-point]").forEach(function (el) {
      el.onclick = function () { recordRecent(el.dataset.point); switchView("chapters"); selectedChapter = pointById[el.dataset.point].chapterId; render(); syncHash(); };
    });
  }

  // ---------- 资料中心 ----------
  function renderSources(v) {
    var rows = (window.KB_SOURCES || []).map(function (s) {
      var size = s.size ? (s.size / 1024).toFixed(0) + " KB" : "";
      return '<div class="source-row"><div><div class="point-title">' + esc(s.file) + '</div>' +
        '<div class="meta">类型：' + esc(s.type) + " · 状态：" + esc(s.status) + (s.reason ? " · " + esc(s.reason) : "") + "</div></div>" +
        '<div class="meta">' + size + "</div></div>";
    }).join("");
    var hwRows = homework.map(function (h) {
      var no = String(h.no);
      var pid = hwToPoint[no];
      var miss = h.type === "待补充" || !h.text;
      var body = miss
        ? '<div class="ex-text"><b>题目：</b>' + esc(h.text || "原题暂缺，待老师提供原始作业后补充，未编造题目。") + "</div>" +
          '<div class="ex-answer"><b>解答：</b>' + esc(h.answer || "暂无。") + "</div>"
        : '<div class="ex-text"><b>题目：</b>' + esc(h.text) + "</div>" +
          '<div class="ex-answer"><b>解答：</b>' + esc(h.answer) + "</div>";
      var loc = pid ? "已挂载到章节知识点：" + esc(pointById[pid] ? pointById[pid].title : pid) : "暂未挂载到章节，可通过搜索到达";
      return '<div class="ex-card" data-hw-point="' + esc(pid || "") + '"><div class="ex-title"><span class="tag">' + esc(h.type) + "</span> 作业 " + no + " · " + esc(h.title) + "</div>" +
        body + '<div class="source-line">来源：' + esc(h.source.file) + " " + esc(h.source.loc || "") + "；" + loc + "</div></div>";
    }).join("");
    var tb = '<div class="card" style="margin-top:16px"><h3>教材章节索引（Gonzalez 第四版）</h3>' +
      '<div class="sub">共 ' + textbook.length + " 个小节，点击可在章节知识库定位。</div>" +
      textbook.map(function (t) { return '<div class="source-row" data-tb-chapter="' + esc(t.chapter) + '" style="cursor:pointer"><div class="sub">[' + esc(chapterName(t.chapter)) + "] " + esc(t.title) + "</div><div class='meta'>p" + t.page + "</div></div>"; }).join("") + "</div>";
    v.innerHTML = '<div class="card"><h3>本地课程资料</h3><div class="sub">原始资料保留在课程资料目录，本站只建立索引与定位；未上传原件不纳入版本管理。</div>' + rows + "</div>" +
      '<div class="card" style="margin-top:16px"><h3>课堂作业清单（共 ' + homework.length + " 份）</h3><div class=\"sub\">计算题/编程实践题题干与解答见对应章节知识点卡片；原题暂缺者已明确标注，未编造。</div>" + hwRows + "</div>" + tb;
    v.querySelectorAll("[data-tb-chapter]").forEach(function (el) {
      el.onclick = function () { selectedChapter = el.dataset.tbChapter; switchView("chapters"); syncHash(); };
    });
    v.querySelectorAll("[data-hw-point]").forEach(function (el) {
      el.onclick = function () {
        var pid = el.dataset.hwPoint;
        if (pid && pointById[pid]) { recordRecent(pid); selectedChapter = pointById[pid].chapterId; switchView("chapters"); syncHash(); }
      };
    });
  }

  // ---------- 术语表 ----------
  function renderGlossary(v) {
    v.innerHTML = '<div class="grid cols-3">' + terms.map(function (g) {
      return '<div class="card" id="' + esc(g.id) + '"><h3>' + esc(g.term) + ' <span class="tag">' + esc(chapterName(g.chapter)) + "</span></h3><div class='sub'>" + esc(g.definition) + "</div></div>";
    }).join("") + "</div>";
  }

  // ---------- 录音重点视图 ----------
  function renderFocus(v) {
    var groups = {};
    transcriptEntries.forEach(function (e) {
      var key = e.chapter || "meta";
      (groups[key] = groups[key] || []).push(e);
    });
    var order = ["meta", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8"];
    var hlCount = transcriptHighlights.length;
    var exCount = transcriptEntries.length - hlCount;
    var html = '<div class="card"><h3>老师复习录音重点（共 ' + transcriptEntries.length + " 条：强调 " + hlCount + " 条、讲解 " + exCount + " 条）</h3>" +
      '<div class="sub">条目来自两份有效录音（140206、144607）；点击条目可定位到对应知识点。“老师强调”为老师明确点名重点，“录音补充”为课堂实际讲解；标“待核实”的转写内容需对照教材原件确认。</div></div>';
    order.forEach(function (key) {
      var list = groups[key]; if (!list || !list.length) return;
      var title = key === "meta" ? "考试规则与范围" : chapterName(key);
      html += '<div class="card" style="margin-top:16px"><h3>' + esc(title) + "</h3>";
      list.forEach(function (e) {
        var p = e.linkedKnowledge ? pointById[e.linkedKnowledge] : null;
        html += '<div class="tr-item" data-focus="' + esc(e.id) + '"' + (p ? ' data-point="' + esc(p.id) + '"' : "") + ">" + transcriptBlock(e) + "</div>";
      });
      html += "</div>";
    });
    v.innerHTML = html;
    v.querySelectorAll("[data-focus]").forEach(function (el) {
      el.onclick = function () {
        var pid = el.dataset.point;
        if (pid) { var p = pointById[pid]; if (p) { recordRecent(pid); selectedChapter = p.chapterId; switchView("chapters"); syncHash(); } }
      };
    });
  }

  // ---------- 练习题 ----------
  var quizFilter = "all";   // all / ch1..ch8 / wrong
  var quizType = "all";     // all / single / multi / judge / fill / calc
  var quizMode = "order";   // order / random
  var quizList = [];
  var quizIndex = 0;
  var quizSubmitted = false;
  var quizLastCorrect = false;
  var quizUserAnswer = null;

  var QUIZ_TYPE = { single: "单项选择", multi: "多项选择", judge: "判断题", fill: "填空题", calc: "计算题" };

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function normalizeQuizText(s) {
    return String(s == null ? "" : s).replace(/\s+/g, "").replace(/[（）]/g, "(").replace(/，/g, ",").toLowerCase();
  }
  function gradeQuiz(q, user) {
    if (q.type === "single") return user === q.answer;
    if (q.type === "multi") {
      if (!Array.isArray(user)) return false;
      var a = q.answer.slice().sort(function (x, y) { return x - y; });
      var b = user.slice().sort(function (x, y) { return x - y; });
      return a.length === b.length && a.every(function (x, i) { return x === b[i]; });
    }
    if (q.type === "judge") return user === q.answer;
    if (q.type === "fill") {
      var u = normalizeQuizText(user);
      return q.answer.some(function (a) { return normalizeQuizText(a) === u; });
    }
    if (q.type === "calc") {
      var num = parseFloat(String(user == null ? "" : user).replace(/[^\d.\-]/g, ""));
      if (isNaN(num)) return false;
      var tol = q.tol == null ? 0.01 : q.tol;
      return Math.abs(num - q.answer) <= tol;
    }
    return false;
  }
  function buildQuizList() {
    var pool = quizItems.slice();
    if (quizFilter === "wrong") pool = pool.filter(function (q) { return state.quiz.wrong.indexOf(q.id) >= 0; });
    else if (quizFilter !== "all") pool = pool.filter(function (q) { return q.chapter === quizFilter; });
    if (quizType !== "all") pool = pool.filter(function (q) { return q.type === quizType; });
    if (quizMode === "random") shuffle(pool);
    quizList = pool.map(function (q) { return q.id; });
    quizIndex = 0;
  }
  function currentQuiz() {
    var id = quizList[quizIndex];
    return quizItems.find(function (q) { return q.id === id; });
  }
  function recordQuiz(q, correct, userAns) {
    var rec = state.quiz.records[q.id] || { count: 0, correct: false, ans: "", lastTime: "" };
    rec.count = (rec.count || 0) + 1;
    rec.correct = correct;
    rec.ans = typeof userAns === "string" ? userAns : JSON.stringify(userAns);
    rec.lastTime = new Date().toLocaleString();
    state.quiz.records[q.id] = rec;
    var wi = state.quiz.wrong.indexOf(q.id);
    if (correct) { if (wi >= 0) state.quiz.wrong.splice(wi, 1); }
    else if (wi < 0) state.quiz.wrong.push(q.id);
    state.quiz.stats.total++;
    if (correct) state.quiz.stats.correct++;
    var bc = state.quiz.stats.byChapter[q.chapter] = state.quiz.stats.byChapter[q.chapter] || blankRate();
    bc.total++; if (correct) bc.correct++;
    var bt = state.quiz.stats.byType[q.type] = state.quiz.stats.byType[q.type] || blankRate();
    bt.total++; if (correct) bt.correct++;
    state.quiz.lastTime = new Date().toLocaleString();
    saveState();
  }
  function updateQuizStats() {
    var s = state.quiz;
    var acc = s.stats.total ? Math.round(s.stats.correct / s.stats.total * 100) : 0;
    function set(id, val) { var el = byId(id); if (el) el.textContent = val; }
    set("quiz-stat-done", s.stats.total);
    set("quiz-stat-acc", acc + "%");
    set("quiz-stat-wrong", s.wrong.length);
    var wrongOpt = document.querySelector('#quiz-filter option[value="wrong"]');
    if (wrongOpt) wrongOpt.textContent = "只看错题本（" + s.wrong.length + "）";
    chapters.forEach(function (c) {
      var el = document.querySelector('[data-rate-ch="' + c.id + '"]');
      if (el) el.textContent = rateText(chLabel(c), s.stats.byChapter[c.id]);
    });
    Object.keys(QUIZ_TYPE).forEach(function (t) {
      var el = document.querySelector('[data-rate-type="' + t + '"]');
      if (el) el.textContent = rateText(QUIZ_TYPE[t], s.stats.byType[t]);
    });
  }
  function quizAnswerText(q) {
    if (q.type === "single") return q.options[q.answer];
    if (q.type === "multi") return q.answer.map(function (i) { return q.options[i]; }).join("；");
    if (q.type === "judge") return q.answer ? "正确" : "错误";
    if (q.type === "fill") return q.answer.join(" / ");
    if (q.type === "calc") return String(q.answer) + (q.unit ? " " + q.unit : "");
    return "";
  }

  function rateText(label, r) {
    if (!r || !r.total) return label + "：未作答";
    var p = Math.round(r.correct / r.total * 100);
    return label + "：" + r.correct + "/" + r.total + "（" + p + "%）";
  }
  function renderQuiz(v) {
    if (!quizList.length) buildQuizList();
    var st = state.quiz;
    var acc = st.stats.total ? Math.round(st.stats.correct / st.stats.total * 100) : 0;
    var filterOpts = '<option value="all">全部章节</option>' + chapters.map(function (c) {
      return '<option value="' + c.id + '">' + esc(chLabel(c)) + "</option>";
    }).join("") + '<option value="wrong">只看错题本（' + st.wrong.length + "）</option>";
    var typeOpts = '<option value="all">全部题型</option>' + Object.keys(QUIZ_TYPE).map(function (t) {
      return '<option value="' + t + '">' + QUIZ_TYPE[t] + "</option>";
    }).join("");

    var chapterRates = chapters.map(function (c) {
      return '<span class="quiz-rate-chip" data-rate-ch="' + c.id + '">' + esc(rateText(chLabel(c), st.stats.byChapter[c.id])) + "</span>";
    }).join("");
    var typeRates = Object.keys(QUIZ_TYPE).map(function (t) {
      return '<span class="quiz-rate-chip" data-rate-type="' + t + '">' + esc(rateText(QUIZ_TYPE[t], st.stats.byType[t])) + "</span>";
    }).join("");

    v.innerHTML =
      '<div class="grid stat-grid">' +
      '<div class="card"><div class="stat-num" id="quiz-stat-total">' + quizItems.length + '</div><div class="stat-label">题库总数</div></div>' +
      '<div class="card"><div class="stat-num" id="quiz-stat-done">' + st.stats.total + '</div><div class="stat-label">累计作答</div></div>' +
      '<div class="card"><div class="stat-num" id="quiz-stat-acc">' + acc + '%</div><div class="stat-label">累计正确率</div></div>' +
      '<div class="card"><div class="stat-num" id="quiz-stat-wrong">' + st.wrong.length + '</div><div class="stat-label">错题数量</div></div>' +
      "</div>" +
      '<div class="card" style="margin-top:16px"><div class="quiz-controls">' +
      '<select id="quiz-filter">' + filterOpts + "</select>" +
      '<select id="quiz-type">' + typeOpts + "</select>" +
      '<select id="quiz-mode"><option value="order">顺序练习</option><option value="random">随机练习</option></select>' +
      '<button class="btn" id="quiz-restart">重新开始</button>' +
      '<span class="sub" id="quiz-progress"></span></div>' +
      '<div class="quiz-rates" style="margin-top:10px">' +
      '<div class="sub" style="margin-bottom:6px">各章正确率</div><div class="quiz-rate-row">' + chapterRates + "</div>" +
      '<div class="sub" style="margin:10px 0 6px">各题型正确率</div><div class="quiz-rate-row">' + typeRates + "</div></div>" +
      (st.lastTime ? '<div class="source-line">最近练习时间：' + esc(st.lastTime) + "</div>" : "") +
      '<div id="quiz-area" style="margin-top:14px"></div></div>';

    byId("quiz-filter").value = quizFilter;
    byId("quiz-type").value = quizType;
    byId("quiz-mode").value = quizMode;
    byId("quiz-filter").onchange = function () { quizFilter = this.value; buildQuizList(); drawQuizCard(); };
    byId("quiz-type").onchange = function () { quizType = this.value; buildQuizList(); drawQuizCard(); };
    byId("quiz-mode").onchange = function () { quizMode = this.value; buildQuizList(); drawQuizCard(); };
    byId("quiz-restart").onclick = function () { buildQuizList(); drawQuizCard(); };
    drawQuizCard();
  }

  function drawQuizCard() {
    var area = byId("quiz-area");
    var prog = byId("quiz-progress");
    if (!area) return;
    if (!quizList.length) {
      prog.textContent = "暂无题目";
      area.innerHTML = '<div class="empty">当前筛选下没有题目。' + (quizFilter === "wrong" ? "错题本为空，去其他章节练习后答错的题会自动收录到这里。" : "") + "</div>";
      return;
    }
    var q = currentQuiz();
    prog.textContent = "共 " + quizList.length + " 题 · 第 " + (quizIndex + 1) + " / " + quizList.length + " 题";
    quizSubmitted = false; quizLastCorrect = false; quizUserAnswer = null;

    var typeTag = '<span class="tag level-掌握">' + QUIZ_TYPE[q.type] + "</span>";
    var chTag = '<span class="tag">' + esc(chapterName(q.chapter)) + "</span>";
    var rec = state.quiz.records[q.id];
    var hisTag = rec ? '<span class="tag">已练 ' + rec.count + " 次" + (rec.correct ? " · 曾答对" : " · 曾答错") + "</span>" : "";

    var body = quizOptionBlock(q);
    area.innerHTML =
      '<div class="card quiz-card" data-qid="' + esc(q.id) + '">' +
      '<div class="point-head"><div class="point-title">' + esc(q.stem) + "</div><div>" + typeTag + chTag + hisTag + "</div></div>" +
      '<div class="quiz-body">' + body + "</div>" +
      '<div class="quiz-actions">' +
      '<button class="btn" id="quiz-submit">提交答案</button>' +
      '<button class="btn" id="quiz-retry" style="display:none">重新作答</button>' +
      '<span class="quiz-result" id="quiz-result"></span></div>' +
      '<div class="quiz-answer" id="quiz-answer" style="display:none"></div>' +
      '<div class="review-actions" style="margin-top:14px">' +
      '<button class="btn" id="quiz-prev">← 上一题</button>' +
      '<button class="btn" id="quiz-next">下一题 →</button>' +
      "</div></div>";

    bindQuizCard(q);
  }

  function quizOptionBlock(q) {
    if (q.type === "single") {
      return '<div class="quiz-options">' + q.options.map(function (op, i) {
        return '<label class="quiz-option"><input type="radio" name="quiz-opt" value="' + i + '"> <span>' + esc(op) + "</span></label>";
      }).join("") + "</div>";
    }
    if (q.type === "multi") {
      return '<div class="quiz-options">' + q.options.map(function (op, i) {
        return '<label class="quiz-option"><input type="checkbox" name="quiz-opt" value="' + i + '"> <span>' + esc(op) + "</span></label>";
      }).join("") + "</div>";
    }
    if (q.type === "judge") {
      return '<div class="quiz-options quiz-judge">' +
        '<label class="quiz-option"><input type="radio" name="quiz-opt" value="true"> <span>正确</span></label>' +
        '<label class="quiz-option"><input type="radio" name="quiz-opt" value="false"> <span>错误</span></label></div>';
    }
    if (q.type === "fill") {
      return '<div class="quiz-input-row"><input type="text" id="quiz-text" placeholder="请输入答案" autocomplete="off"></div>';
    }
    // calc
    return '<div class="quiz-input-row"><input type="text" id="quiz-text" placeholder="请输入计算结果（数值）" autocomplete="off">' +
      (q.unit ? '<span class="sub" style="align-self:center">' + esc(q.unit) + "</span>" : "") + "</div>";
  }

  function readQuizAnswer(q) {
    if (q.type === "single") {
      var r = document.querySelector('input[name="quiz-opt"]:checked');
      return r ? parseInt(r.value, 10) : null;
    }
    if (q.type === "multi") {
      return Array.prototype.map.call(document.querySelectorAll('input[name="quiz-opt"]:checked'), function (el) { return parseInt(el.value, 10); });
    }
    if (q.type === "judge") {
      var j = document.querySelector('input[name="quiz-opt"]:checked');
      return j ? j.value === "true" : null;
    }
    var t = byId("quiz-text");
    return t ? t.value.trim() : "";
  }

  function bindQuizCard(q) {
    var area = byId("quiz-area");
    var submitBtn = byId("quiz-submit");
    var retryBtn = byId("quiz-retry");

    function lockOptions(lock) {
      area.querySelectorAll('input[name="quiz-opt"]').forEach(function (el) { el.disabled = lock; });
      var t = byId("quiz-text"); if (t) t.disabled = lock;
    }

    submitBtn.onclick = function () {
      var user = readQuizAnswer(q);
      var empty = (q.type === "multi" ? !Array.isArray(user) || !user.length : user === null || user === "");
      if (empty) { byId("quiz-result").textContent = "请先选择或填写答案。"; return; }
      quizUserAnswer = user;
      quizLastCorrect = gradeQuiz(q, user);
      quizSubmitted = true;
      recordQuiz(q, quizLastCorrect, user);
      updateQuizStats();
      lockOptions(true);
      submitBtn.style.display = "none";
      retryBtn.style.display = "";
      var res = byId("quiz-result");
      res.className = "quiz-result " + (quizLastCorrect ? "quiz-ok" : "quiz-bad");
      res.textContent = quizLastCorrect ? "✓ 回答正确" : "✗ 回答错误";
      var ans = byId("quiz-answer");
      ans.style.display = "";
      ans.innerHTML = '<div class="ex-answer"><b>正确答案：</b>' + esc(quizAnswerText(q)) + "</div>" +
        '<div class="ex-approach"><b>解析：</b>' + esc(q.analysis) + "</div>" +
        '<div class="source-line">来源：' + esc(q.source || "自编练习题") + "</div>";
    };
    retryBtn.onclick = function () {
      quizSubmitted = false;
      area.querySelectorAll('input[name="quiz-opt"]').forEach(function (el) { el.checked = false; });
      var rt = byId("quiz-text"); if (rt) rt.value = "";
      lockOptions(false);
      submitBtn.style.display = "";
      retryBtn.style.display = "none";
      byId("quiz-result").textContent = "";
      byId("quiz-answer").style.display = "none";
      if (rt) rt.focus();
    };
    byId("quiz-prev").onclick = function () { if (quizIndex > 0) { quizIndex--; drawQuizCard(); } };
    byId("quiz-next").onclick = function () { if (quizIndex < quizList.length - 1) { quizIndex++; drawQuizCard(); } };
  }

  // ---------- 搜索 ----------
  function globalSearch(q) {
    var tokens = tokenize(q);
    if (!tokens.length) return [];
    var out = [];
    points.forEach(function (p) {
      var text = [p.title, p.definition, (p.bullets || []).join(" "), (p.pitfalls || []).join(" ")].join(" ");
      var score = scoreMatch(q, text, p.title);
      if (score) out.push({ kind: "知识点", score: score, id: p.id, title: p.title, snippet: p.definition, chapter: p.chapterTitle, loc: (p.sources || []).map(function (s) { return s.type + " " + (s.loc || ""); }).join("；") });
    });
    formulas.forEach(function (f) {
      var text = [f.name, f.expr, f.meaning].join(" ");
      var score = scoreMatch(q, text, f.name);
      if (score) out.push({ kind: "公式", score: score, id: f.id, title: f.name, snippet: f.expr, chapter: chapterName(f.chapter), loc: "教材/课件" });
    });
    algorithms.forEach(function (a) {
      var text = [a.name, a.principle].join(" ");
      var score = scoreMatch(q, text, a.name);
      if (score) out.push({ kind: "算法", score: score, id: a.id, title: a.name, snippet: a.principle, chapter: chapterName(a.chapter), loc: "" });
    });
    terms.forEach(function (g) {
      var text = [g.term, g.definition].join(" ");
      var score = scoreMatch(q, text, g.term);
      if (score) out.push({ kind: "术语", score: score, id: g.id, title: g.term, snippet: g.definition, chapter: chapterName(g.chapter), loc: "" });
    });
    homework.forEach(function (h) {
      var text = [h.title, h.text, h.knowledge.join(" ")].join(" ");
      var score = scoreMatch(q, text, h.title);
      if (score) out.push({ kind: "作业", score: score, id: "hw-" + h.no, title: h.title, snippet: h.text, chapter: h.chapter ? chapterName(h.chapter) : "—", loc: h.source.loc });
    });
    transcriptEntries.forEach(function (e) {
      var text = [e.knowledge, e.content, e.source && e.source.file].join(" ");
      var score = scoreMatch(q, text, e.knowledge);
      if (score) out.push({ kind: "录音重点", score: score, id: e.id, title: e.knowledge, snippet: e.content, chapter: e.chapter === "meta" ? "考试规则" : chapterName(e.chapter), loc: (e.source ? e.source.file + " " + (e.source.ts || "") : ""), point: e.linkedKnowledge });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  // 统一进入搜索结果视图：同步视图状态、面包屑与导航高亮
  function openSearch(q) {
    currentView = "search";
 byId("breadcrumb").textContent = viewTitles.search;
    document.querySelectorAll(".nav-item").forEach(function (x) { x.classList.remove("active"); });
    showSearch(q);
    syncHash();
  }

  function showSearch(q) {
    var results = globalSearch(q);
    var v = byId("view");
    v.innerHTML = '<div class="card"><h3>搜索：' + esc(q) + '（' + results.length + " 条）</h3>" +
      (results.length ? results.map(function (r) {
        return '<div class="result-item" data-result="' + esc(r.id) + '" data-kind="' + r.kind + '" data-point="' + esc(r.point || "") + '">' +
          '<div class="result-title"><span class="tag">' + r.kind + "</span>" + esc(r.title) + ' <span class="tag">' + esc(r.chapter) + "</span></div>" +
          '<div class="result-snippet">' + esc(r.snippet) + "</div>" +
          (r.loc ? '<div class="source-line">' + esc(r.loc) + "</div>" : "") + "</div>";
      }).join("") : '<div class="empty">未找到匹配内容。</div>') + "</div>";

    v.querySelectorAll("[data-result]").forEach(function (el) {
      el.onclick = function () {
        var id = el.dataset.result, kind = el.dataset.kind;
        var scrollTo = function (sel) { setTimeout(function () { var el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60); };
        if (kind === "知识点") { var p = pointById[id]; if (p) { recordRecent(id); selectedChapter = p.chapterId; switchView("chapters"); scrollTo('[data-point="' + id + '"]'); } }
        else if (kind === "录音重点") { var pt = el.dataset.point || (function () { var r = results.find(function (x) { return x.id === id; }); return r && r.point; })(); if (pt) { var pp = pointById[pt]; if (pp) { recordRecent(pt); selectedChapter = pp.chapterId; switchView("chapters"); scrollTo('[data-point="' + pt + '"]'); syncHash(); return; } } switchView("focus"); }
        else if (kind === "公式") { switchView("formulas"); scrollTo("#" + CSS.escape(id)); }
        else if (kind === "算法") { switchView("algorithms"); scrollTo("#" + CSS.escape(id)); }
        else if (kind === "术语") { switchView("glossary"); scrollTo("#" + CSS.escape(id)); }
        else if (kind === "作业") {
          var no = id.replace(/^hw-/, "");
          var pid = hwToPoint[no];
          if (pid && pointById[pid]) { recordRecent(pid); selectedChapter = pointById[pid].chapterId; switchView("chapters"); scrollTo('[data-point="' + pid + '"]'); }
          else { switchView("sources"); }
        }
        else switchView("review");
        syncHash();
      };
    });
  }

  // ---------- 事件绑定 ----------
  // ---------- 形态学交互实验台（morph-lab，真实运算驱动） ----------
  var ML_SE = {
    square: [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 0], [0, 1], [1, -1], [1, 0], [1, 1]],
    cross: [[-1, 0], [0, -1], [0, 0], [0, 1], [1, 0]]
  };
  var ML_OP_LABEL = {
    erode: "腐蚀：结构元完全落入前景则保留原点",
    dilate: "膨胀：反射后的结构元与前景相交即保留原点",
    open: "开运算：第一步腐蚀 → 第二步膨胀（去除小突出）",
    close: "闭运算：第一步膨胀 → 第二步腐蚀（弥合缺口孔洞）"
  };
  function mlErode(A, cells) {
    var R = A.length, C = A[0].length;
    var res = A.map(function (row) { return row.map(function () { return 0; }); });
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var ok = true;
      for (var k = 0; k < cells.length; k++) {
        var rr = r + cells[k][0], cc = c + cells[k][1];
        if (rr < 0 || rr >= R || cc < 0 || cc >= C || A[rr][cc] !== 1) { ok = false; break; }
      }
      res[r][c] = ok ? 1 : 0;
    }
    return res;
  }
  function mlDilate(A, cells) {
    var R = A.length, C = A[0].length;
    var res = A.map(function (row) { return row.map(function () { return 0; }); });
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      if (A[r][c] !== 1) continue;
      cells.forEach(function (o) {
        var rr = r + o[0], cc = c + o[1];
        if (rr >= 0 && rr < R && cc >= 0 && cc < C) res[rr][cc] = 1;
      });
    }
    return res;
  }
  function mlApply(A, cells, op) {
    if (op === "erode") return mlErode(A, cells);
    if (op === "dilate") return mlDilate(A, cells);
    if (op === "open") return mlDilate(mlErode(A, cells), cells);
    return mlErode(mlDilate(A, cells), cells);
  }
  function renderMorphLab(p, a) {
    var R = a.matrix.length, C = a.matrix[0].length;
    return '<div class="anim morph-lab" data-anim="' + p.id + '" data-type="morph-lab" data-matrix=\'' + esc(JSON.stringify(a.matrix)) + "'>" +
      '<div class="anim-head"><span class="anim-title">' + esc(a.title) + '</span><span class="anim-note">' + esc(a.note) + "</span></div>" +
      '<div class="ml-controls">' +
      '<select class="ml-op"><option value="erode">腐蚀</option><option value="dilate">膨胀</option><option value="open">开运算</option><option value="close">闭运算</option></select>' +
      '<select class="ml-se"><option value="square">方形 3×3</option><option value="cross">十字形</option></select>' +
      '<span class="ml-stage-label anim-stage-label"></span></div>' +
      '<div class="anim-stage ml-stage">' +
      '<div class="ml-panel"><div class="anim-stage-label">原图</div><div class="anim-grid ml-grid" data-cols="' + C + '"></div></div>' +
      '<div class="ml-panel"><div class="anim-stage-label">运算结果</div><div class="anim-grid ml-grid" data-cols="' + C + '"></div></div>' +
      "</div>" +
      '<div class="anim-controls"><button class="btn" data-ml-prev>上一步</button><button class="btn" data-ml-play>▶ 播放</button><button class="btn" data-ml-next>下一步</button><button class="btn" data-ml-reset>复位</button><span class="anim-step"></span></div>' +
      '<div class="ml-legend"><span><i style="background:var(--accent)"></i>共有前景</span><span><i style="background:var(--ok)"></i>新增像素</span><span><i style="background:var(--bad)"></i>去除像素</span></div>' +
      '<div class="anim-caption">' + esc(a.caption) + "</div></div>";
  }
  function bindMorphLab(anim) {
    var A = JSON.parse(anim.dataset.matrix);
    var R = A.length, C = A[0].length, N = R * C;
    var op = "erode", se = "square", idx = 0, timer = null;
    var opSel = anim.querySelector(".ml-op"), seSel = anim.querySelector(".ml-se");
    var grids = anim.querySelectorAll(".ml-grid");
    var origGrid = grids[0], resGrid = grids[1];
    var stepEl = anim.querySelector(".anim-step"), stageLab = anim.querySelector(".ml-stage-label");
    var playBtn = anim.querySelector("[data-ml-play]");

    function cell(r, c, v, cls) {
      var d = document.createElement("div");
      d.className = "anim-cell ml-cell " + (cls || "");
      d.dataset.r = r; d.dataset.c = c;
      d.textContent = v === 1 ? "1" : "";
      return d;
    }
    // 原图网格静态搭建
    origGrid.innerHTML = "";
    for (var r0 = 0; r0 < R; r0++) for (var c0 = 0; c0 < C; c0++) {
      origGrid.appendChild(cell(r0, c0, A[r0][c0], A[r0][c0] === 1 ? "ml-orig-on" : ""));
    }
    resGrid.innerHTML = "";
    for (var r1 = 0; r1 < R; r1++) for (var c1 = 0; c1 < C; c1++) resGrid.appendChild(cell(r1, c1, 0));

    function stop() {
      if (timer) {
        clearInterval(timer);
        var ti = activeTimers.indexOf(timer); if (ti >= 0) activeTimers.splice(ti, 1);
        timer = null; playBtn.textContent = "▶ 播放";
      }
    }
    // 结构元相对原点 (r,c) 落在图内的偏移格
    function seCovered(r, c) {
      var out = [];
      ML_SE[se].forEach(function (o) {
        var rr = r + o[0], cc = c + o[1];
        if (rr >= 0 && rr < R && cc >= 0 && cc < C) out.push([rr, cc]);
      });
      return out;
    }
    function explain(curK, res) {
      if (curK < 0) return ML_OP_LABEL[op];
      var r = Math.floor(curK / C), c = curK % C;
      var head = ML_OP_LABEL[op];
      if (op === "erode") {
        var off = ML_SE[se], inside = 0, hit = 0;
        off.forEach(function (o) {
          var rr = r + o[0], cc = c + o[1];
          if (rr >= 0 && rr < R && cc >= 0 && cc < C) { inside++; if (A[rr][cc] === 1) hit++; }
        });
        var keep = res[r][c] === 1;
        return head + "｜当前中心 (" + r + "," + c + ")：结构元覆盖 " + inside + " 格，其中前景 " + hit + " 格；" +
          (keep ? "覆盖范围内全部为前景 → 保留为 1" : "存在空位或背景 → 腐蚀去除为 0");
      }
      if (op === "dilate") {
        var av = A[r][c], rv = res[r][c];
        var why = rv === 1 && av === 1 ? "原为前景，保持前景" :
          rv === 1 && av === 0 ? "相邻前景经结构元外扩至此 → 新增前景" :
          "结构元覆盖范围内无前景 → 保持背景 0";
        return head + "｜当前中心 (" + r + "," + c + ")：" + why;
      }
      // 开 / 闭：链式传递中间结果
      return head + "｜当前中心 (" + r + "," + c + ")；结果由前一阶段输出作为本阶段输入链式计算，非两段独立视觉效果。最终为前景 " + (res[r][c] === 1 ? "1" : "0") + "。";
    }
    function paint() {
      var res = mlApply(A, ML_SE[se], op);
      var curK = idx - 1;
      var oc = origGrid.querySelectorAll(".ml-cell"), rc = resGrid.querySelectorAll(".ml-cell");
      // 原图网格：基础前景 + 当前扫描位 + 结构元覆盖区
  oc.forEach(function (el) {
        var r = +el.dataset.r, c = +el.dataset.c;
        el.className = "anim-cell ml-cell" + (A[r][c] === 1 ? " ml-orig-on" : "");
        el.textContent = A[r][c] === 1 ? "1" : "";
      });
      if (curK >= 0) {
        var cover = seCovered(Math.floor(curK / C), curK % C);
        cover.forEach(function (p) { oc[p[0] * C + p[1]].classList.add("ml-seon"); });
        oc[curK].classList.add("ml-current");
      }
      // 结果网格：按已判定中心上色，当前扫描位置高亮
      for (var k = 0; k < N; k++) {
        var r = Math.floor(k / C), c = k % C, el = rc[k];
        el.className = "anim-cell ml-cell";
        if (k >= idx) { el.classList.add("ml-pending"); el.textContent = ""; continue; }
        var av = A[r][c], rv = res[r][c];
        el.textContent = rv === 1 ? "1" : "";
        if (rv === 1 && av === 1) el.classList.add("ml-keep");
        else if (rv === 1 && av === 0) el.classList.add("ml-add");
        else if (rv === 0 && av === 1) el.classList.add("ml-remove");
        else el.classList.add("ml-pending");
        if (k === curK) el.classList.add("ml-current");
      }
      stepEl.textContent = "步骤 " + idx + " / " + N;
      stageLab.textContent = explain(curK, res);
    }
    opSel.onchange = function () { stop(); op = opSel.value; idx = 0; paint(); };
    seSel.onchange = function () { stop(); se = seSel.value; idx = 0; paint(); };
    anim.querySelector("[data-ml-prev]").onclick = function () { stop(); idx = Math.max(0, idx - 1); paint(); };
    anim.querySelector("[data-ml-next]").onclick = function () { stop(); idx = Math.min(N, idx + 1); paint(); };
    anim.querySelector("[data-ml-reset]").onclick = function () { stop(); idx = 0; paint(); };
    playBtn.onclick = function () {
      if (timer) { stop(); return; }
      if (idx >= N) idx = 0;
      playBtn.textContent = "⏸ 暂停";
      timer = regTimer(setInterval(function () {
        idx++;
        if (idx >= N) { paint(); stop(); return; }
        paint();
      }, 600));
    };
    paint();
  }

  function bindAnimations(root) {
    root.querySelectorAll(".anim").forEach(function (anim) {
      if (anim.dataset.type === "morph-lab") { bindMorphLab(anim); return; }
      var st = JSON.parse(anim.dataset.state);
      var total = (st.type === "hist-eq" ? st.hist.length : st.type === "levels" ? st.levels.length : st.type === "dilate" ? st.dilateSteps.length : st.positions.length) - 1;
      var stepEl = anim.querySelector(".anim-step");
      var playBtn = anim.querySelector("[data-anim-play]");
      var timer = null;
      var step = 0;
      function stop() {
        if (timer) {
          clearInterval(timer);
          var ti = activeTimers.indexOf(timer); if (ti >= 0) activeTimers.splice(ti, 1);
          timer = null; playBtn.textContent = "▶ 播放";
        }
      }
      function paintNeighbors(idx) {
        var grid = anim.querySelector(".anim-grid");
        if (!grid) return;
        grid.querySelectorAll(".anim-cell").forEach(function (cell) { cell.classList.remove("anim-hl"); });
        if (idx > 0 && idx <= st.positions.length) {
          var pos = st.positions[idx - 1], r0 = pos[0], c0 = pos[1], k = 3;
          grid.querySelectorAll(".anim-cell").forEach(function (cell) {
            var r = +cell.dataset.r, c = +cell.dataset.c;
            if (r >= r0 && r < r0 + k && c >= c0 && c < c0 + k) cell.classList.add("anim-hl");
          });
        }
      }
      function paintLevels(idx) {
        var levels = st.levels[idx];
        if (levels == null) return;
        anim.querySelectorAll(".anim-cell").forEach(function (cell) {
          var raw = st.matrix[+cell.dataset.r][+cell.dataset.c];
          var q = levels <= 1 ? 0 : Math.round(Math.round(raw / 255 * (levels - 1)) / (levels - 1) * 255);
          cell.style.background = "rgb(" + q + "," + q + "," + q + ")";
          cell.style.color = q > 128 ? "#1c2433" : "#fff";
          cell.textContent = q;
        });
        var lab = anim.querySelector("[data-level-label]");
        if (lab) lab.textContent = "当前灰度级：" + levels + " 级";
      }
      function paintHist(idx) {
        var h = st.hist[idx];
        if (!h) return;
        anim.querySelectorAll(".anim-bar").forEach(function (bar, i) {
          bar.style.height = (h[i] * 12) + "px";
        });
        var lab = anim.querySelector("[data-stage-label]");
        if (lab) lab.textContent = st.stages[idx];
      }
      function paintDilate(idx) {
        var step = st.dilateSteps[idx];
        if (!step) return;
        anim.querySelectorAll(".anim-cell").forEach(function (cell) {
          var r = +cell.dataset.r, c = +cell.dataset.c;
          var v = step[r][c];
          cell.textContent = v;
          if (v === 1) cell.classList.add("anim-hl"); else cell.classList.remove("anim-hl");
        });
        var lab = anim.querySelector("[data-dilate-label]");
        if (lab) lab.textContent = "步骤 " + idx + "：" + (idx === 0 ? "种子点" : idx === 1 ? "外扩一圈" : "加厚成块");
      }
      function paint(idx) {
        stepEl.textContent = "步骤 " + idx + " / " + total;
        if (st.type === "conv" || st.type === "morph") paintNeighbors(idx);
        else if (st.type === "levels") paintLevels(idx);
        else if (st.type === "hist-eq") paintHist(idx);
        else if (st.type === "dilate") paintDilate(idx);
      }
      anim.querySelector("[data-anim-next]").onclick = function () { stop(); step = Math.min(total, step + 1); paint(step); };
      anim.querySelector("[data-anim-prev]").onclick = function () { stop(); step = Math.max(0, step - 1); paint(step); };
      anim.querySelector("[data-anim-reset]").onclick = function () { stop(); step = 0; paint(0); };
      playBtn.onclick = function () {
        if (timer) { stop(); return; }
        if (step >= total) step = 0;
        playBtn.textContent = "⏸ 暂停";
        timer = regTimer(setInterval(function () {
          step++;
          if (step >= total) { paint(total); stop(); return; }
          paint(step);
        }, 850));
      };
      paint(0);
    });
  }
  function bindPointClicks(root) {
    root.querySelectorAll("[data-point]").forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.closest("[data-review]") || e.target.closest("[data-note]") || e.target.closest(".rel-chip") || e.target.closest(".anim-controls")) return;
        recordRecent(el.dataset.point);
        var p = pointById[el.dataset.point];
        if (p) { selectedChapter = p.chapterId; switchView("chapters"); syncHash(); }
      };
    });
    root.querySelectorAll("[data-review]").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var parts = b.dataset.review.split(":");
        var key = parts[0], id = parts[1];
        var idx = state[key].indexOf(id);
        if (idx >= 0) state[key].splice(idx, 1); else state[key].push(id);
        saveState(); render();
      };
    });
    root.querySelectorAll("[data-note]").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var id = b.dataset.note;
        var cur = state.notes[id] || "";
        var n = prompt("为该知识点添加笔记 / 错题记录：", cur);
        if (n !== null) { state.notes[id] = n.trim(); saveState(); render(); }
      };
    });
    root.querySelectorAll("[data-term]").forEach(function (c) {
      c.onclick = function () { byId("global-search").value = c.dataset.term; openSearch(c.dataset.term); };
    });
  }

  document.querySelectorAll(".nav-item").forEach(function (b) {
    b.onclick = function () { switchView(b.dataset.view); pushHash(); };
  });
  byId("theme-toggle").onclick = function () { setTheme(state.theme === "light" ? "dark" : "light"); };

  // 移动端侧边栏开关
  var sidebar = byId("sidebar"), mask = byId("drawer-mask");
  byId("menu-btn").onclick = function () { sidebar.classList.toggle("open"); mask.classList.toggle("show"); };
  mask.onclick = function () { sidebar.classList.remove("open"); mask.classList.remove("show"); };

  // 图片放大查看（lightbox）：支持放大 / 缩小 / 复位 / 拖动平移 / 滚轮缩放
  var lightbox = byId("lightbox"), lbImg = byId("lightbox-img"), lbCap = byId("lightbox-caption");
  var lbScale = 1, lbTx = 0, lbTy = 0;
  function lbApply() {
    lbImg.style.transform = "translate(" + lbTx + "px," + lbTy + "px) scale(" + lbScale + ")";
  }
  function lbReset() { lbScale = 1; lbTx = 0; lbTy = 0; lbApply(); }
  function openLightbox(src, cap) {
    lbImg.src = src; lbImg.alt = cap || ""; lbCap.textContent = cap || "";
    lbReset();
    lightbox.classList.add("show"); lightbox.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    lightbox.classList.remove("show"); lightbox.setAttribute("aria-hidden", "true"); lbImg.src = "";
  }
  function lbZoom(delta) {
    lbScale = Math.min(4, Math.max(0.5, lbScale + delta)); lbApply();
  }
  byId("lb-zoom-in").onclick = function () { lbZoom(0.2); };
  byId("lb-zoom-out").onclick = function () { lbZoom(-0.2); };
  byId("lb-reset").onclick = lbReset;
  lightbox.addEventListener("wheel", function (e) {
    if (lightbox.classList.contains("show")) { e.preventDefault(); lbZoom(e.deltaY < 0 ? 0.2 : -0.2); }
  }, { passive: false });
  // 拖动平移
  var dragging = false, dragX = 0, dragY = 0;
  lbImg.addEventListener("pointerdown", function (e) {
    dragging = true; dragX = e.clientX - lbTx; dragY = e.clientY - lbTy; lbImg.setPointerCapture(e.pointerId);
  });
  lbImg.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    lbTx = e.clientX - dragX; lbTy = e.clientY - dragY; lbApply();
  });
  ["pointerup", "pointercancel"].forEach(function (ev) { lbImg.addEventListener(ev, function () { dragging = false; }); });
  document.addEventListener("click", function (e) {
    var z = e.target.closest("[data-zoom]");
    if (z) { openLightbox(z.dataset.zoom, (z.querySelector("figcaption") || {}).textContent || z.alt || ""); }
  });
  byId("lightbox-close").onclick = closeLightbox;
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  byId("global-search").addEventListener("input", function (e) {
    var q = e.target.value.trim();
    if (q) { openSearch(q); }
  });

  // 导入 / 导出
  byId("export-data").onclick = function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "dip-review-backup.json";
    a.click();
  };
  byId("import-data").onclick = function () { byId("import-file").click(); };
  byId("import-file").onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try { state = Object.assign({}, defaultState, JSON.parse(reader.result)); state.quiz = normalizeQuiz(state.quiz); saveState(); render(); alert("复习数据已导入。"); }
      catch (err) { alert("导入失败：文件格式不正确。"); }
    };
    reader.readAsText(f);
  };

  // 浏览器前进 / 后退：按 hash 恢复视图
  window.addEventListener("popstate", function () {
    var v = (location.hash || "").replace(/^#\//, "");
 if (viewTitles[v]) switchView(v);
  });
  var initView = (location.hash || "").replace(/^#\//, "");
  if (viewTitles[initView]) switchView(initView);
  else render();
})();
