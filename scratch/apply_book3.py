import zipfile, xml.etree.ElementTree as ET, re, json

xlsx_path = "public/TOCFL_B1_Original_Practice_Dialogues_Book3.xlsx"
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
    dialogue_rows = read_sheet_rows(z, 2, ss)
    quick_rows = read_sheet_rows(z, 3, ss)

quick_meta = {}
for r in quick_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'Book 3 Lesson (\d+):', a)
    if m:
        num = int(m.group(1))
        lid = f'B3-L{num:02d}'
        quick_meta[lid] = {
            'title': a,
            'zhTitle': (r.get('B') or '').strip(),
            'ref': (r.get('D') or '').strip(),
        }

lessons_order = []
lessons_map = {}
for r in dialogue_rows:
    lid = (r.get('A') or '').strip()
    if not re.match(r'^B3-L\d+$', lid):
        continue
    if lid not in lessons_map:
        lessons_order.append(lid)
        lessons_map[lid] = {
            'lid': lid,
            'theme': (r.get('C') or '').strip(),
            'enTitle': (r.get('D') or '').strip(),
            'zhTitleShort': (r.get('E') or '').strip(),
            'turns': []
        }
    lessons_map[lid]['turns'].append({
        'speaker': (r.get('G') or '').strip(),
        'zh': (r.get('H') or '').strip(),
        'py': (r.get('I') or '').strip(),
        'en': (r.get('J') or '').strip(),
    })

print(f"Parsed {len(lessons_order)} Book 3 B1 lessons from Excel:")

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Remove existing A1 lessons (B1_L06 through B1_L09)
a1_start = "      {\n        id: 'B1_L06',"
a2_marker = "      // =====================================================================\n      // ORIGINAL TOCFL A2 PRACTICE DIALOGUES (BOOK 2 THEMES · LESSONS 01–16)"
s_idx = html.find(a1_start)
e_idx = html.find(a2_marker)
assert s_idx != -1, "Could not find B1_L06 start"
assert e_idx != -1, "Could not find Book 2 A2 marker"
html = html[:s_idx] + html[e_idx:]

# 2. Renumber B2_L01..B2_L16 unitNums from 10..25 to 06..21 cleanly
for i in range(1, 17):
    old_u = f'"{9 + i:02d}"'
    new_u = f'"{5 + i:02d}"'
    pat = f'id: "B2_L{i:02d}",\n        band: \'Band A\',\n        level: \'A2\',\n        unitNum: {old_u},'
    rep = f'id: "B2_L{i:02d}",\n        band: \'Band A\',\n        level: \'A2\',\n        unitNum: {new_u},'
    assert pat in html, f"Could not find unitNum pattern for B2_L{i:02d}"
    html = html.replace(pat, rep, 1)

# 3. Extract dictionary words to auto-select matching vocab
dict_words = set(re.findall(r"char:\s*'([^']+)'", html))
max_wlen = min(max((len(w) for w in dict_words), default=4), 6)

def extract_vocab(text):
    found = []
    seen = set()
    i = 0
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
    if len(found) < 6:
        for ch in text:
            if ch in dict_words and ch not in seen and len(found) < 8:
                seen.add(ch)
                found.append(ch)
    return found

def js_str(s):
    return json.dumps(s, ensure_ascii=False)

cls_cycle = ['sp-a', 'sp-b', 'sp-c', 'sp-d']
js_blocks = []
js_blocks.append("      // =====================================================================")
js_blocks.append("      // ORIGINAL TOCFL B1 PRACTICE DIALOGUES (BOOK 3 THEMES · LESSONS 01–16)")
js_blocks.append("      // Source: public/TOCFL_B1_Original_Practice_Dialogues_Book3.xlsx")
js_blocks.append("      // =====================================================================")

for idx, lid in enumerate(lessons_order):
    item = lessons_map[lid]
    qm = quick_meta.get(lid, {})
    num_match = re.search(r'(\d+)$', lid)
    lnum = int(num_match.group(1)) if num_match else (idx + 1)
    unit_num = f"{22 + idx:02d}"
    js_id = lid.replace('-', '_')
    title = qm.get('title') or f"Book 3 Lesson {lnum:02d}: {item['enTitle']}"
    zh_title = qm.get('zhTitle') or f"第{lnum}課 {item['zhTitleShort']}"
    ref = qm.get('ref') or f"Original TOCFL B1 Practice · Theme: {item['theme']}"

    speaker_cls = {}
    dialogue_lines = []
    for t in item['turns']:
        sp = t['speaker']
        if sp not in speaker_cls:
            speaker_cls[sp] = cls_cycle[len(speaker_cls) % len(cls_cycle)]
        avatar = sp[-1] if sp else '話'
        dialogue_lines.append(
            f"          {{ speaker: {js_str(sp)}, avatar: {js_str(avatar)}, cls: {js_str(speaker_cls[sp])}, zh: {js_str(t['zh'])}, py: {js_str(t['py'])}, en: {js_str(t['en'])} }},"
        )

    combined_zh = ''.join(t['zh'] for t in item['turns'])
    combined_py = ' '.join(t['py'] for t in item['turns'])
    combined_en = ' '.join(t['en'] for t in item['turns'])
    vocab = extract_vocab(combined_zh)
    vocab_js = ', '.join(js_str(v) for v in vocab)

    print(f"  Unit {unit_num} ({js_id}): {zh_title} | {len(item['turns'])} turns | {len(vocab)} vocab")

    block = "\n".join([
        "      {",
        f"        id: {js_str(js_id)},",
        "        band: 'Band B',",
        "        level: 'B1',",
        f"        unitNum: {js_str(unit_num)},",
        f"        title: {js_str(title)},",
        f"        zhTitle: {js_str(zh_title)},",
        f"        ref: {js_str(ref)},",
        "        dialogue: [",
        *dialogue_lines,
        "        ],",
        "        reading: {",
        f"          title: {js_str(zh_title + ' (' + item['enTitle'] + ')')},",
        f"          text: {js_str(combined_zh)},",
        f"          pinyin: {js_str(combined_py)},",
        f"          eng: {js_str(combined_en)},",
        "        },",
        f"        vocab: [{vocab_js}],",
        "        quiz: [],",
        "      },",
    ])
    js_blocks.append(block)

insert_body = "\n".join(js_blocks) + "\n"
end_marker = "    ];\n\n    // =========================================================================\n    // 2. RICH DICTIONARY & FLASHCARD DATASET"
end_idx = html.find(end_marker)
assert end_idx != -1, "Could not find TOCFL_COURSES end marker"

html = html[:end_idx] + insert_body + html[end_idx:]
with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Successfully updated PanQuest.html!")
