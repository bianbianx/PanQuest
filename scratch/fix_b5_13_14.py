import zipfile, xml.etree.ElementTree as ET, re, json

xlsx_path = "public/TOCFL_B2_Book5_Dialogue.xlsx"
html_path = "PanQuest.html"

def read_sheet_rows(z, sheet_idx, ss):
    ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    root = ET.fromstring(z.read(f'xl/worksheets/sheet{sheet_idx}.xml'))
    rows = []
    for row in root.findall('.//s:sheetData/s:row', ns):
        rvals = {}
        for c in row.findall('s:c', ns):
            ref = c.attrib.get('r', '')
            col = re.sub(r'[0-9]+', '', ref)
            t = c.attrib.get('t')
            v_el = c.find('s:v', ns)
            is_el = c.find('s:is', ns)
            val = ''
            if t == 's' and v_el is not None and v_el.text is not None:
                val = ss[int(v_el.text)]
            elif t == 'inlineStr' and is_el is not None:
                val = ''.join(x.text or '' for x in is_el.findall('.//s:t', ns))
            elif v_el is not None and v_el.text is not None:
                val = v_el.text
            rvals[col] = val
        if any(v.strip() for v in rvals.values()):
            rows.append(rvals)
    return rows

with zipfile.ZipFile(xlsx_path, 'r') as z:
    ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        root = ET.fromstring(z.read('xl/sharedStrings.xml'))
        ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
        for si in root.findall('s:si', ns):
            ss.append(''.join(t.text or '' for t in si.findall('.//s:t', ns)))
    overview_rows = read_sheet_rows(z, 1, ss)
    dialogue_rows = read_sheet_rows(z, 2, ss)
    quiz_rows = read_sheet_rows(z, 3, ss)

overview_meta = {}
for r in overview_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'^Lesson\s+(\d+)$', a)
    if m:
        lnum = int(m.group(1))
        overview_meta[lnum] = {
            'theme': (r.get('B') or '').strip(),
            'zhTitle': (r.get('D') or '').strip(),
            'enTitle': (r.get('E') or '').strip(),
        }

lessons_map = {}
for r in dialogue_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'^Lesson\s+(\d+)$', a)
    if not m: continue
    lnum = int(m.group(1))
    lessons_map.setdefault(lnum, {'zhTitle': (r.get('C') or '').strip(), 'turns': []})['turns'].append({
        'speaker': (r.get('E') or '').strip(),
        'zh': (r.get('F') or '').strip(),
        'py': (r.get('G') or '').strip(),
        'en': (r.get('H') or '').strip(),
    })

quiz_map = {}
for r in quiz_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'^Lesson\s+(\d+)$', a)
    if not m: continue
    lnum = int(m.group(1))
    q_text = (r.get('D') or '').strip()
    opts_raw = (r.get('E') or '').strip()
    ans_letter = (r.get('F') or '').strip().upper()
    parts = re.split(r'\s*\([A-D]\)\s*', opts_raw)
    options = [p.strip() for p in parts if p.strip()]
    ans_idx = {'A': 0, 'B': 1, 'C': 2, 'D': 3}.get(ans_letter[:1], 0)
    if q_text and len(options) >= 2:
        quiz_map.setdefault(lnum, []).append({'q': q_text, 'options': options, 'answer': ans_idx})

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

dict_words = set(re.findall(r"char:\s*'([^']+)'", html))
max_wlen = min(max((len(w) for w in dict_words), default=4), 6)

def extract_vocab(text):
    found, seen, i = [], set(), 0
    while i < len(text) and len(found) < 10:
        matched = None
        for ln in range(min(max_wlen, len(text) - i), 0, -1):
            sub = text[i:i+ln]
            if sub in dict_words and len(sub) >= 2:
                matched = sub
                break
        if matched:
            if matched not in seen:
                seen.add(matched)
                found.append(matched)
            i += len(matched)
        else:
            i += 1
    return found

def js_str(s):
    return json.dumps(s, ensure_ascii=False)

cls_cycle = ['sp-a', 'sp-b', 'sp-c', 'sp-d']
blocks = []
for lnum, unit_num in [(13, "77"), (14, "78")]:
    item = lessons_map[lnum]
    ov = overview_meta[lnum]
    en_title = ov['enTitle']
    zh_short = ov['zhTitle']
    title = f"Book 5 Lesson {lnum:02d}: {en_title}"
    zh_title = f"第{lnum}課 {zh_short}"
    ref = f"Original TOCFL High B2 Practice · Book 5 · {ov['theme']}"
    speaker_cls, dlines = {}, []
    for t in item['turns']:
        sp = t['speaker']
        if sp not in speaker_cls:
            speaker_cls[sp] = cls_cycle[len(speaker_cls) % len(cls_cycle)]
        dlines.append(
            f"          {{ speaker: {js_str(sp)}, avatar: {js_str(sp[-1])}, cls: {js_str(speaker_cls[sp])}, zh: {js_str(t['zh'])}, py: {js_str(t['py'])}, en: {js_str(t['en'])} }},"
        )
    czh = ''.join(t['zh'] for t in item['turns'])
    cpy = ' '.join(t['py'] for t in item['turns'])
    cen = ' '.join(t['en'] for t in item['turns'])
    vocab_js = ', '.join(js_str(v) for v in extract_vocab(czh))
    qlines = [f"          {{ q: {js_str(q['q'])}, options: [{', '.join(js_str(o) for o in q['options'])}], answer: {q['answer']} }}," for q in quiz_map.get(lnum, [])]
    blocks.append("\n".join([
        "      {",
        f'        id: "B5_L{lnum:02d}",',
        '        band: "Band B",',
        '        level: "B2",',
        f'        unitNum: "{unit_num}",',
        f"        title: {js_str(title)},",
        f"        zhTitle: {js_str(zh_title)},",
        f"        ref: {js_str(ref)},",
        "        dialogue: [",
        *dlines,
        "        ],",
        "        reading: {",
        f"          title: {js_str(zh_title + ' (' + en_title + ')')},",
        f"          text: {js_str(czh)},",
        f"          pinyin: {js_str(cpy)},",
        f"          eng: {js_str(cen)},",
        "        },",
        f"        vocab: [{vocab_js}],",
        "        quiz: [",
        *qlines,
        "        ],",
        "      },",
    ]))

start_marker = '      {\n        id: "B5_L13",'
end_marker = '      {\n        id: "B5_L15",'
s_idx = html.find(start_marker)
e_idx = html.find(end_marker)
assert s_idx != -1 and e_idx != -1, f"Markers not found: {s_idx}, {e_idx}"

html = html[:s_idx] + "\n".join(blocks) + "\n" + html[e_idx:]
with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Fixed B5_L13 and B5_L14 cleanly!")
