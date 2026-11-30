"""Kelime verisini uygulama için hazırlar.

Girdi:  data/words_base.json  (dump_words.py ile Excel'den üretilir)
        data/examples/*.tsv    (satır: id|konu|İngilizce örnek|Türkçe çeviri)
Çıktı:  src/data/words.json
"""
import glob, json, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = json.load(open(os.path.join(root, 'data', 'words_base.json')))
ex = {}
for f in sorted(glob.glob(os.path.join(root, 'data', 'examples', '*.tsv'))):
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        parts = line.split('|')
        if len(parts) != 4:
            sys.exit(f'{f}:{n}: 4 alan bekleniyordu: {line}')
        ex[int(parts[0])] = parts[1:]

out = []
for w in base:
    t, en, tr = ex.get(w['id'], ('other', '', ''))
    out.append({'id': w['id'], 'w': w['w'], 's': w['sense'], 'p': w['pos'], 'l': w['lv'],
                'tr': w['tr'], 't': t, 'ex': en, 'exTr': tr})
json.dump(out, open(os.path.join(root, 'src', 'data', 'words.json'), 'w', encoding='utf-8'),
          ensure_ascii=False, separators=(',', ':'))
missing = sum(1 for o in out if not o['ex'])
print(f'{len(out)} kelime, {len(out) - missing} örnek cümleli, {missing} eksik')
