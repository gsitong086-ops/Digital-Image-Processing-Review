# -*- coding: utf-8 -*-
"""提取 5 份正式实验报告 docx 正文到 data/raw/lab_*.txt"""
import os, docx

BASE = r"D:\03_学习资料\实验报告\数字图像处理"
RAW = os.path.join(BASE, "DIP-Review", "data", "raw")

LABS = [
    ("lab1", os.path.join(BASE, "数字图像处理——实验一", "数字图像处理实验报告_实验1 灰度变换与空间滤波.docx")),
    ("lab2", os.path.join(BASE, "数字图像处理——实验二", "数字图像处理实验报告_实验2 空间滤波.docx")),
    ("lab3", os.path.join(BASE, "数字图像处理——实验三", "数字图像处理——实验三", "实验报告_实验3 频率域滤波.docx")),
    ("lab4", os.path.join(BASE, "数字图像处理——实验四-图像复原实验", "实验报告_实验4 图像复原实验.docx")),
    ("lab5", os.path.join(BASE, "数字图像处理——实验五-形态学图像处理实验", "实验报告_实验5形态学图像处理实验_终版.docx")),
]

for tag, path in LABS:
    if not os.path.exists(path):
        print("MISSING", tag, path); continue
    d = docx.Document(path)
    lines = []
    for p in d.paragraphs:
        t = p.text.strip()
        if t: lines.append(t)
    for ti, tb in enumerate(d.tables):
        lines.append("【表格%d】" % ti)
        for row in tb.rows:
            lines.append(" | ".join(c.text.strip() for c in row.cells))
    out = os.path.join(RAW, tag + ".txt")
    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(tag, "段落", len(d.paragraphs), "表格", len(d.tables), "行数", len(lines))
