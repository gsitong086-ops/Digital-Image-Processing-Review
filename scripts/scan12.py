# -*- coding: utf-8 -*-
import json, glob
for f in sorted(glob.glob(r'data\raw\ppt_ch1_*.json')) + sorted(glob.glob(r'data\raw\ppt_ch2_*.json')):
    d = json.load(open(f, encoding='utf-8'))
    print('=====', d['title'])
    for s in d['slides']:
        t = ' '.join(s['text'].split())
        if t:
            print('  p%d: %s' % (s['page'], t[:95]))
