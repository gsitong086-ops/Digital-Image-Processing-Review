# -*- coding: utf-8 -*-
"""扫描本地课程资料，生成 js/sources.js（资料清单）与 js/textbook.js（教材章节索引）。"""
import os, json, glob, fitz

BASE = r"D:\03_学习资料\实验报告\数字图像处理"
JS = os.path.join(BASE, "DIP-Review", "js")
os.makedirs(JS, exist_ok=True)

# ---------- 资料清单 ----------
records = []

def add(typ, rel, status, reason=""):
    p = os.path.join(BASE, rel)
    if os.path.exists(p):
        size = os.path.getsize(p)
        records.append({"type": typ, "file": os.path.basename(rel), "rel": rel, "size": size, "status": status, "reason": reason})

# 大纲
add("课程大纲", "《数字图像处理》课程教学大纲.pdf", "已解析", "作为章节体系与考试范围依据")

# 课件
ppt_dir = os.path.join(BASE, "图像处理课件-张旭辉老师")
for fn in sorted(os.listdir(ppt_dir)):
    if fn.endswith("_中文.pptx"):
        add("PPT课件", os.path.join("图像处理课件-张旭辉老师", fn), "已提取逐页文本", "逐页文本已抽取到 data/raw/ppt_*.json")

# 作业
add("课堂作业", "数字图像处理作业1_24电子1班_郭思彤_202400601035.pdf", "已核对", "PDF 为空白答题纸，原题未以文本/图片形式提供，未编造答案")
add("课堂作业", os.path.join("作业2", "数字图像处理作业2_第6章_RGB彩色立方体_24电子1班_郭思彤_202400601035.pdf"), "已提取", "第6章 RGB 彩色立方体编程实践")

# 教材
for f in glob.glob(os.path.join(BASE, "*Gonzalez*.pdf")):
    records.append({"type": "电子教材", "file": os.path.basename(f), "rel": os.path.relpath(f, BASE),
                    "size": os.path.getsize(f), "status": "目录索引已建立", "reason": "Gonzalez《数字图像处理》第四版，共12章；大纲考核范围对应其第1–6、9、10章"})

# 实验资料
exp_map = {
    "数字图像处理——实验一": "实验1 灰度变换与空间滤波",
    "数字图像处理——实验二": "实验2 空间滤波",
    "数字图像处理——实验三": "实验3 频率域滤波",
    "数字图像处理——实验四-图像复原实验": "实验4 图像复原",
    "数字图像处理——实验五-形态学图像处理实验": "实验5 形态学图像处理",
}
for d, desc in exp_map.items():
    add("课内实验", d, "已纳入资料中心", desc)

with open(os.path.join(JS, "sources.js"), "w", encoding="utf-8") as f:
    f.write("// 资料清单（由 scripts/gen_sources.py 扫描本地目录生成）\n")
    f.write("window.KB_SOURCES = " + json.dumps(records, ensure_ascii=False, indent=1) + ";\n")

# ---------- 教材章节索引 ----------
pdf = glob.glob(os.path.join(BASE, "*Gonzalez*.pdf"))[0]
doc = fitz.open(pdf)
toc = doc.get_toc()
# 教材章 -> 站点章映射
book_to_site = {
    1: "ch1", 2: "ch2", 3: "ch3", 4: "ch4", 5: "ch5", 6: "ch6",
    9: "ch7", 10: "ch8",
}
# 解析顶层章号（标题形如 "第1章 绪论"）
import re
book_chapters = []
cur_book = None
for lvl, title, pg in toc:
    if lvl == 1:
        m = re.search(r"第(\d+)章", title)
        n = int(m.group(1)) if m else None
        cur_book = n
        if n in book_to_site:
            book_chapters.append({"book": n, "title": title, "site": book_to_site[n], "sections": []})
    elif cur_book in book_to_site and book_chapters and lvl == 2:
        book_chapters[-1]["sections"].append({"title": title, "page": pg})

textbook = []
for bc in book_chapters:
    for i, s in enumerate(bc["sections"]):
        textbook.append({
            "id": "tb-%d-%d" % (bc["book"], i),
            "chapter": bc["site"], "chapterTitle": bc["title"],
            "title": s["title"], "page": s["page"]
        })

with open(os.path.join(JS, "textbook.js"), "w", encoding="utf-8") as f:
    f.write("// 教材章节索引（Gonzalez《数字图像处理》第四版，页码来自 PDF 书签）\n")
    f.write("window.KB_TEXTBOOK = " + json.dumps(textbook, ensure_ascii=False, indent=1) + ";\n")

print("sources:", len(records), "textbook sections:", len(textbook))
