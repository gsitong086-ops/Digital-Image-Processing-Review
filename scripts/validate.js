// 数据完整性校验：模拟浏览器全局，加载数据文件并统计/检查引用
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "js");
const window = {};
global.window = window;

const files = ["meta.js","sources.js","textbook.js","hw.js","ch1.js","ch2.js","ch3.js","ch4.js","ch5.js","ch6.js","ch7.js","ch8.js","formulas.js","glossary.js","algorithms.js","transcript.js","attachments.js"];
for (const f of files) {
  const code = fs.readFileSync(path.join(dir, f), "utf8");
  new Function(code)();
}

const chapters = [window.KB_CH1,window.KB_CH2,window.KB_CH3,window.KB_CH4,window.KB_CH5,window.KB_CH6,window.KB_CH7,window.KB_CH8];
let points = 0, missing = [];
const chIds = new Set(chapters.map(c => c.id));
chapters.forEach(c => {
  c.sections.forEach(s => s.points.forEach(p => {
    points++;
    if (!p.title || !p.definition) missing.push(p.id + " 缺标题/定义");
    if (!p.sources || !p.sources.length) missing.push(p.id + " 缺来源");
  }));
});
const formulas = window.KB_FORMULAS || [];
const terms = window.KB_GLOSSARY || [];
const algos = window.KB_ALGORITHMS || [];
const hw = (window.KB_HOMEWORK && window.KB_HOMEWORK.items) || [];
const tb = window.KB_TEXTBOOK || [];

// 公式章节合法性
formulas.forEach(f => { if (!chIds.has(f.chapter)) missing.push("公式 " + f.id + " 章节无效 " + f.chapter); });

// 公式 LaTeX 覆盖率与 KaTeX 离线解析校验（本地 vendor，不依赖外部 CDN）
const katex = require(path.join(__dirname, "..", "vendor", "katex", "katex.min.js"));
let latexTotal = 0, latexMissing = 0, latexBad = [];
function checkLatex(latex, where) {
  latexTotal++;
  if (!latex) { latexMissing++; missing.push(where + " 缺 latex"); return; }
  try { katex.renderToString(latex, { throwOnError: true, output: "html" }); }
  catch (e) { latexBad.push(where + " :: " + latex + " :: " + (e.message || e)); }
}
formulas.forEach(f => checkLatex(f.latex, "公式库 " + f.id));
chapters.forEach(c => c.sections.forEach(s => s.points.forEach(p => {
  (p.formulas || []).forEach(fl => checkLatex(fl.latex, p.id + " 知识点公式"));
})));
latexBad.forEach(b => missing.push("LaTeX 解析失败: " + b));

// 图片引用存在性校验：相对站点根目录，路径无中文/空格，文件真实存在
const att = window.KB_ATTACHMENTS || {};
const imgRefs = [];
(att.homeImages || []).forEach(i => imgRefs.push(i.src));
Object.values(att.chapterImages || {}).forEach(arr => arr.forEach(i => imgRefs.push(i.src)));
Object.values(att.pointImages || {}).forEach(arr => arr.forEach(i => imgRefs.push(i.src)));
imgRefs.forEach(src => {
  if (/[\u4e00-\u9fff ]/.test(src)) missing.push("图片路径含中文/空格: " + src);
  const p = path.join(__dirname, "..", src);
  if (!fs.existsSync(p)) missing.push("图片文件缺失: " + src);
});
algos.forEach(a => { if (!chIds.has(a.chapter)) missing.push("算法 " + a.id + " 章节无效 " + a.chapter); });
terms.forEach(t => { if (!chIds.has(t.chapter)) missing.push("术语 " + t.id + " 章节无效 " + t.chapter); });

// 作业章节合法性
hw.forEach(h => { if (h.chapter && !chIds.has(h.chapter)) missing.push("作业 " + h.no + " 章节无效 " + h.chapter); });

console.log("章节:", chapters.length);
console.log("知识点:", points);
console.log("公式:", formulas.length);
console.log("LaTeX 公式:", latexTotal, "（缺 latex:", latexMissing, "；解析失败:", latexBad.length, "）");
console.log("术语:", terms.length);
console.log("算法:", algos.length);
console.log("作业:", hw.length);
console.log("教材索引:", tb.length);
console.log("资料清单:", (window.KB_SOURCES||[]).length);
console.log("图片引用:", imgRefs.length, "（缺失:", missing.filter(m => m.startsWith("图片")).length, "）");
console.log("录音状态:", window.KB_TRANSCRIPT.status);
if (missing.length) { console.log("\n问题:"); missing.forEach(m => console.log(" - " + m)); process.exit(1); }
else console.log("\n校验通过，无缺失。");
