# -*- coding: utf-8 -*-
import json, glob, os
files = sorted(glob.glob(r'data\raw\ppt_ch4_04b.json')) + sorted(glob.glob(r'data\raw\ppt_ch5_*.json')) + sorted(glob.glob(r'data\raw\ppt_ch6_*.json')) + sorted(glob.glob(r'data\raw\ppt_ch7_*.json'))
for f in files:
    d = json.load(open(f, encoding='utf-8'))
    print('=====', d['title'])
    for s in d['slides']:
        t = ' '.join(s['text'].split())
        if t:
            print('  p%d: %s' % (s['page'], t[:95]))
