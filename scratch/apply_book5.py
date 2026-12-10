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
            'levelRaw': (r.get('C') or '').strip(),
            'zhTitle': (r.get('D') or '').strip(),
            'enTitle': (r.get('E') or '').strip(),
        }

lessons_order = []
lessons_map = {}
for r in dialogue_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'^Lesson\s+(\d+)$', a)
    if not m:
        continue
    lnum = int(m.group(1))
    if lnum not in lessons_map:
        lessons_order.append(lnum)
        lessons_map[lnum] = {
            'lnum': lnum,
            'levelRaw': (r.get('B') or '').strip(),
            'zhTitle': (r.get('C') or '').strip(),
            'turns': []
        }
    lessons_map[lnum]['turns'].append({
        'speaker': (r.get('E') or '').strip(),
        'zh': (r.get('F') or '').strip(),
        'py': (r.get('G') or '').strip(),
        'en': (r.get('H') or '').strip(),
    })

quiz_map = {}
for r in quiz_rows:
    a = (r.get('A') or '').strip()
    m = re.match(r'^Lesson\s+(\d+)$', a)
    if not m:
        continue
    lnum = int(m.group(1))
    q_text = (r.get('D') or '').strip()
    opts_raw = (r.get('E') or '').strip()
    ans_letter = (r.get('F') or '').strip().upper()
    parts = re.split(r'\s*\([A-D]\)\s*', opts_raw)
    options = [p.strip() for p in parts if p.strip()]
    ans_idx = {'A': 0, 'B': 1, 'C': 2, 'D': 3}.get(ans_letter[:1], 0)
    if q_text and len(options) >= 2:
        quiz_map.setdefault(lnum, []).append({
            'q': q_text,
            'options': options,
            'answer': ans_idx
        })

print(f"Parsed {len(lessons_order)} Book 5 B2 lessons from Excel:")

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Delete existing Novice 1 & Novice 2 lessons (from start of TOCFL_COURSES array up to Book 2 A2 comment)
arr_start = "    const TOCFL_COURSES = [\n"
b2_marker = "      // =====================================================================\n      // ORIGINAL TOCFL A2 PRACTICE DIALOGUES (BOOK 2 THEMES · LESSONS 01–16)"
s_idx = html.find(arr_start)
e_idx = html.find(b2_marker)
assert s_idx != -1, "Could not find TOCFL_COURSES start"
assert e_idx != -1, "Could not find Book 2 A2 marker"
html = html[:s_idx + len(arr_start)] + html[e_idx:]

# 2. Renumber existing units cleanly: B2_L01..16 -> 01..16, B3_L01..16 -> 17..32, B4_L01..16 -> 33..48
for i in range(1, 17):
    old_u = f'"{5 + i:02d}"'
    new_u = f'"{i:02d}"'
    pat = f'id: "B2_L{i:02d}",\n        band: \'Band A\',\n        level: \'A2\',\n        unitNum: {old_u},'
    rep = f'id: "B2_L{i:02d}",\n        band: \'Band A\',\n        level: \'A2\',\n        unitNum: {new_u},'
    assert pat in html, f"Could not find unitNum pattern for B2_L{i:02d}"
    html = html.replace(pat, rep, 1)

for i in range(1, 17):
    old_u = f'"{21 + i:02d}"'
    new_u = f'"{16 + i:02d}"'
    pat = f'id: "B3_L{i:02d}",\n        band: \'Band B\',\n        level: \'B1\',\n        unitNum: {old_u},'
    rep = f'id: "B3_L{i:02d}",\n        band: \'Band B\',\n        level: \'B1\',\n        unitNum: {new_u},'
    assert pat in html, f"Could not find unitNum pattern for B3_L{i:02d}"
    html = html.replace(pat, rep, 1)

for i in range(1, 17):
    old_u = f'"{37 + i:02d}"'
    new_u = f'"{32 + i:02d}"'
    # B4 uses double-quoted band and level
    pat = re.compile(rf'(id: "B4_L{i:02d}",\n        band: "Band B",\n        level: "B[12]",\n        unitNum: ){re.escape(old_u)},')
    new_html, n = pat.subn(rf'\g<1>{new_u},', html, count=1)
    assert n == 1, f"Could not find unitNum pattern for B4_L{i:02d}"
    html = new_html

# 3. Extract dictionary words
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
js_blocks.append("      // ORIGINAL TOCFL HIGH B2 PRACTICE DIALOGUES (BOOK 5 THEMES · LESSONS 01–16)")
js_blocks.append("      // Source: public/TOCFL_B2_Book5_Dialogue.xlsx")
js_blocks.append("      // =====================================================================")

for idx, lnum in enumerate(lessons_order):
    item = lessons_map[lnum]
    ov = overview_meta.get(lnum, {})
    level = 'B2'
    band = 'Band B'
    unit_num = f"{49 + idx:02d}"
    js_id = f"B5_L{lnum:02d}"
    en_title = ov.get('enTitle') or f"Lesson {lnum:02d}"
    zh_short = ov.get('zhTitle') or item['zhTitle']
    title = f"Book 5 Lesson {lnum:02d}: {en_title}"
    zh_title = f"第{lnum}課 {zh_short}"
    theme = ov.get('theme') or ''
    ref = f"Original TOCFL High B2 Practice · Book 5" + (f" · {theme}" if theme else "")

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

    quizzes = quiz_map.get(lnum, [])
    quiz_lines = []
    for q in quizzes:
        opts_js = ', '.join(js_str(o) for o in q['options'])
        quiz_lines.append(
            f"          {{ q: {js_str(q['q'])}, options: [{opts_js}], answer: {q['answer']} }},"
        )

    print(f"  Unit {unit_num} ({js_id}, {level}): {zh_title} | {len(item['turns'])} turns | {len(quizzes)} quiz | {len(vocab)} vocab")

    block_lines = [
        "      {",
        f"        id: {js_str(js_id)},",
        f"        band: {js_str(band)},",
        f"        level: {js_str(level)},",
        f"        unitNum: {js_str(unit_num)},",
        f"        title: {js_str(title)},",
        f"        zhTitle: {js_str(zh_title)},",
        f"        ref: {js_str(ref)},",
        "        dialogue: [",
        *dialogue_lines,
        "        ],",
        "        reading: {",
        f"          title: {js_str(zh_title + ' (' + en_title + ')')},",
        f"          text: {js_str(combined_zh)},",
        f"          pinyin: {js_str(combined_py)},",
        f"          eng: {js_str(combined_en)},",
        "        },",
        f"        vocab: [{vocab_js}],",
    ]
    if quiz_lines:
        block_lines.append("        quiz: [")
        block_lines.extend(quiz_lines)
        block_lines.append("        ],")
    else:
        block_lines.append("        quiz: [],")
    block_lines.append("      },")
    js_blocks.append("\n".join(block_lines))

insert_body = "\n".join(js_blocks) + "\n"
end_marker = "    ];\n\n    // =========================================================================\n    // 2. RICH DICTIONARY & FLASHCARD DATASET"
end_idx = html.find(end_marker)
assert end_idx != -1, "Could not find TOCFL_COURSES end marker"
assert 'id: "B5_L01"' not in html, "B5_L01 already exists in PanQuest.html"

html = html[:end_idx] + insert_body + html[end_idx:]

# Update default 'Intro' lesson references to 'B2_L01'
html = html.replace("currentLessonId: 'Intro'", "currentLessonId: 'B2_L01'")
html = html.replace("readingLessonId: 'Intro'", "readingLessonId: 'B2_L01'")
html = html.replace("STATE.progress.currentLessonId || 'Intro'", "STATE.progress.currentLessonId || 'B2_L01'")

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Successfully updated PanQuest.html with Book 5 dialogues and removed Novice 1 & 2!")
