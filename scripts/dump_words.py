import openpyxl, json, re, sys
src = sys.argv[1]; out = sys.argv[2]
wb = openpyxl.load_workbook(src, read_only=True)
ws = wb.worksheets[0]
words = []
for i, r in enumerate(ws.iter_rows(values_only=True)):
    if i == 0 or r[0] is None: continue
    num, word, pos, level, tr = r[:5]
    raw = str(word).strip()
    m = re.match(r'^(.*?)\s*\((.*)\)\s*$', raw)
    sense = ''
    if m: raw, sense = m.group(1), m.group(2)
    clean = re.sub(r'\d+$', '', raw.strip())
    clean = re.sub(r'\s+noun\.,?$', '', clean)  # Excel'deki yazım hatası (ör. 'per cent noun.,')
    p = re.sub(r'\s*[ABC][12]\b', '', str(pos or '')).strip(' ,')
    words.append({"id": int(num), "w": clean, "sense": sense, "pos": p, "lv": level, "tr": str(tr or '').strip()})
json.dump(words, open(out, 'w'), ensure_ascii=False, indent=0)
print(len(words))
