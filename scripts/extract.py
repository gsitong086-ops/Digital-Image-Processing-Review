# -*- coding: utf-8 -*-
"""提取数字图像处理课程资料文本：PPTX / PDF / DOCX，输出到 data/raw/。
只做文本抽取，不做知识改写；保留页码/来源定位。
"""
import os, re, json, sys
import fitz  # pymupdf
from pptx import Presentation
import docx

BASE = r"D:\03_学习资料\实验报告\数字图像处理"
RAW = os.path.join(BASE, "DIP-Review", "data", "raw")
os.makedirs(RAW, exist_ok=True)

PPT_DIR = os.path.join(BASE, "图像处理课件-张旭辉老师")

# 课件文件 -> 站点章节编号
PPT_MAP = [
    ("Chapter_01_Introduction_2_中文.pptx", "ch1", "绪论"),
    ("Chapter_02_Digital_Image_Fundamentals_中文.pptx", "ch2", "数字图像基础"),
    ("Chapter_03a_Intensity_Transformations_(Point_Processing)_中文.pptx", "ch3", "灰度变换与空间滤波·灰度变换"),
    ("Chapter_03b_Intensity_Transformations_(Histogram_Processing)_中文.pptx", "ch3", "灰度变换与空间滤波·直方图处理"),
    ("Chapter_03c_Spatial_Filtering-2_中文.pptx", "ch3", "灰度变换与空间滤波·空间滤波"),
    ("Chapter_04a_Frequency_Filtering_(Fundamentals)v2_中文.pptx", "ch4", "频率域滤波·基础"),
    ("Chapter_04b_Frequency_Filtering_(Application)_中文.pptx", "ch4", "频率域滤波·应用"),
    ("Chapter_05a_Image_Restoration_(Noise_Removal)_中文.pptx", "ch5", "图像复原与重建·噪声去除"),
    ("Chapter_05b_Image_Restoration_(Linear_Restoration)_中文.pptx", "ch5", "图像复原与重建·线性复原"),
    ("Chapter_05c_Image_Restoration_(Reconstruction_from_Projections)_中文.pptx", "ch5", "图像复原与重建·投影重建"),
    ("Chapter_06-Colour_Image_Processing_中文.pptx", "ch6", "彩色图像处理"),
    ("Chapter_09_Mathematical_Morphologyv2_中文.pptx", "ch7", "形态学图像处理"),
]


def iter_pptx_text(path):
    prs = Presentation(path)
    pages = []
    for i, slide in enumerate(prs.slides, start=1):
        texts = []
        for shape in slide.shapes:
            if shape.has_text_frame:
                t = shape.text_frame.text.strip()
                if t:
                    texts.append(t)
            if shape.has_table:
                for row in shape.table.rows:
                    cells = [c.text.strip() for c in row.cells]
                    texts.append(" | ".join(cells))
        # 备注
        note = ""
        if slide.has_notes_slide:
            note = slide.notes_slide.notes_text_frame.text.strip()
        pages.append({"page": i, "text": "\n".join(texts), "note": note})
    return pages


def extract_pptx():
    index = []
    for fname, ch, title in PPT_MAP:
        p = os.path.join(PPT_DIR, fname)
        if not os.path.exists(p):
            print("MISSING:", fname)
            continue
        pages = iter_pptx_text(p)
        out = {"file": fname, "chapter": ch, "title": title, "slides": pages}
        safe = fname.split("_")[1].split("_")[0] if fname.startswith("Chapter") else fname
        out_name = f"ppt_{ch}_{re.sub(r'[^A-Za-z0-9]','', safe)}.json"
        with open(os.path.join(RAW, out_name), "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
        index.append({"file": out_name, "src": fname, "chapter": ch, "title": title, "slides": len(pages)})
        print("PPT ok:", fname, len(pages))
    with open(os.path.join(RAW, "_ppt_index.json"), "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=1)


def extract_pdf_text(path, out_name, max_pages=None):
    doc = fitz.open(path)
    pages = []
    n = min(max_pages, len(doc)) if max_pages else len(doc)
    for i in range(n):
        t = doc[i].get_text().strip()
        pages.append({"page": i + 1, "text": t})
    with open(os.path.join(RAW, out_name), "w", encoding="utf-8") as f:
        json.dump({"file": os.path.basename(path), "pages": pages}, f, ensure_ascii=False, indent=1)
    print("PDF ok:", os.path.basename(path), len(pages))
    return doc


def extract_docx(path):
    d = docx.Document(path)
    paras = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    tables = []
    for tb in d.tables:
        rows = []
        for row in tb.rows:
            rows.append(" | ".join(c.text.strip() for c in row.cells))
        tables.append(rows)
    return {"file": os.path.basename(path), "paragraphs": paras, "tables": tables}


if __name__ == "__main__":
    extract_pptx()
