import zipfile, xml.etree.ElementTree as ET, re, json
from collections import Counter

xlsx_path = "public/TOCFL_Vocabulary.xlsx"
html_path = "PanQuest.html"

BREVE_TO_CARON = str.maketrans({
    'ă': 'ǎ', 'ĕ': 'ě', 'ĭ': 'ǐ', 'ŏ': 'ǒ', 'ŭ': 'ǔ',
    'Ă': 'Ǎ', 'Ĕ': 'Ě', 'Ĭ': 'Ǐ', 'Ŏ': 'Ǒ', 'Ŭ': 'Ǔ',
})

def norm_pinyin(py):
    return str(py or '').strip().translate(BREVE_TO_CARON)

def norm_level(raw):
    s = str(raw or '').strip()
    if 'Novice 1' in s: return 'Novice 1'
    if 'Novice 2' in s: return 'Novice 2'
    if 'A1' in s or 'Level 1' in s: return 'A1'
    if 'A2' in s or 'Level 2' in s: return 'A2'
    if 'B1' in s or 'Level 3' in s: return 'B1'
    if 'B2' in s or 'Level 4' in s: return 'B2'
    if 'C1' in s or 'Level 5' in s: return 'C1'
    return 'A1'

def clean_vocab_cell(raw):
    cleaned = re.sub(r'\r?\n', ' ', str(raw or '')).strip()
    if not cleaned:
        return '', '', []
    parts = [p.strip() for p in re.split(r'[/／]', cleaned) if p.strip()]
    variants = []
    for part in parts:
        pm = re.match(r'^([\u4e00-\u9fff]+)[(（]([\u4e00-\u9fff]+)[)）]([\u4e00-\u9fff]*)$', part)
        if pm:
            a = pm.group(1) + pm.group(3)
            b = pm.group(1) + pm.group(2) + pm.group(3)
            if a and a not in variants: variants.append(a)
            if b and b not in variants: variants.append(b)
        else:
            only = re.sub(r'[（(][^）)]*[)）]', '', part).strip()
            only = re.sub(r'[^\u4e00-\u9fff]', '', only)
            if only and only not in variants:
                variants.append(only)
    primary = variants[0] if variants else re.sub(r'[^\u4e00-\u9fff]', '', cleaned)
    display = '／'.join(variants) if len(variants) > 1 else primary
    return primary, display, variants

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
        ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si', ns):
            ss.append(''.join(t.text or '' for t in si.findall('.//s:t', ns)))
    s2 = read_sheet_rows(z, 2, ss)
    s3 = read_sheet_rows(z, 3, ss)

# Map dialogue-matched examples from Sheet 2
ex_map = {}
for r in s2[3:]:
    raw_w = (r.get('C') or '').strip()
    primary, _, _ = clean_vocab_cell(raw_w)
    ex_zh = (r.get('I') or '').strip()
    ex_en = (r.get('J') or '').strip()
    src = (r.get('H') or '').strip()
    if primary and ex_zh:
        ex_map[primary] = (ex_zh, ex_en, src)

# Read existing PanQuest.html to harvest existing English word meanings (glosses) ONLY for matching words
with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

gloss_map = {}
# 1. From existing DICTIONARY_ENTRIES objects: char: '...', ... coreMeanings: ['...']
for m in re.finditer(r"char:\s*'([^']+)'[\s\S]{0,600}?coreMeanings:\s*\[([^\]]+)\]", html):
    ch = m.group(1)
    ms = re.findall(r"'([^']+)'|\"([^\"]+)\"", m.group(2))
    meanings = [a or b for a, b in ms if (a or b)]
    if meanings and ch not in gloss_map:
        gloss_map[ch] = '; '.join(meanings[:2])

# 2. From TOCFL_EXPANDED_VOCAB_TUPLES: ['char', 'py', 'zhuyin', 'meaning', ...]
for m in re.finditer(r"\['([\u4e00-\u9fff]+)',\s*'[^']*',\s*'[^']*',\s*'([^']+)'", html):
    ch, en = m.group(1), m.group(2)
    if ch not in gloss_map:
        gloss_map[ch] = en

# 3. From CCCC_2022_VOCAB_TUPLES & CCCC_SINGLE_CHAR_MEANINGS: ['char', 'py', 'meaning', ...]
for m in re.finditer(r"\['([\u4e00-\u9fff]+)',\s*'[^']*',\s*'([^']+)'", html):
    ch, en = m.group(1), m.group(2)
    if ch not in gloss_map and not re.search(r'[ㄅ-ㄩ]', en):
        gloss_map[ch] = en

print("Harvested existing English glosses:", len(gloss_map))

# Parse all 4,741 rows from Sheet 3 (deduping by primary char while preserving exact order)
entries = []
seen_chars = set()
level_counts = Counter()
for r in s3[3:]:
    book = (r.get('A') or '').strip()
    lvl = norm_level(r.get('B') or '')
    domain = (r.get('D') or '').strip()
    raw_w = (r.get('E') or '').strip()
    py = norm_pinyin(r.get('F') or '')
    pos = (r.get('G') or '').strip()
    matched_lessons = (r.get('I') or '').strip()
    if matched_lessons == '—':
        matched_lessons = ''

    primary, display, variants = clean_vocab_cell(raw_w)
    if not primary:
        continue
    dedup_key = (primary, py, lvl)
    if dedup_key in seen_chars:
        continue
    seen_chars.add(dedup_key)
    level_counts[lvl] += 1

    # Lookup example from Sheet 2
    ex_zh, ex_en, ex_src = ex_map.get(primary, ('', '', ''))
    # Lookup English gloss if available
    en_gloss = gloss_map.get(primary, '')
    if not en_gloss and variants:
        for v in variants:
            if v in gloss_map:
                en_gloss = gloss_map[v]
                break

    # Compact tuple: [char, displayChar(or '' if same), pinyin, level, pos, domain, book, enGloss, exZh, exEn, matchedLessons]
    entries.append([
        primary,
        '' if display == primary else display,
        py,
        lvl,
        pos,
        domain,
        book,
        en_gloss,
        ex_zh,
        ex_en,
        matched_lessons
    ])

print(f"Prepared {len(entries)} unique TOCFL_Vocabulary.xlsx entries.")
print("Level counts:", dict(level_counts))
matched_ex_count = sum(1 for e in entries if e[8])
gloss_count = sum(1 for e in entries if e[7])
print(f"Entries with dialogue examples: {matched_ex_count}, with harvested English gloss: {gloss_count}")

# Build compact JS replacement for Section 2 (DICTIONARY_ENTRIES) and Section 3 (keep BUNDLED_STROKES, replace TRACE_PRESETS + integrateCcccVocabDataset)
# Find exact boundaries in PanQuest.html:
# Section 2 starts at: const DICTIONARY_ENTRIES = [
# Section 3 starts at: // 3. BUNDLED STROKE ORDER DATA
s_dict_start = html.find("    const DICTIONARY_ENTRIES = [")
s_strokes_start = html.find("    // =========================================================================\n    // 3. BUNDLED AUTHENTIC KAITI STROKE VECTORS")
assert s_dict_start != -1, "Could not find DICTIONARY_ENTRIES start"
assert s_strokes_start != -1, "Could not find BUNDLED STROKE ORDER DATA start"

# Replace DICTIONARY_ENTRIES array with empty array + TOCFL_VOCAB_MASTER_DATA
master_json = json.dumps(entries, ensure_ascii=False, separators=(',', ':'))
new_dict_section = (
    "    // Hydrated directly from public/TOCFL_Vocabulary.xlsx (Books 1–5 Master Vocabulary)\n"
    "    const DICTIONARY_ENTRIES = [];\n"
    f"    const TOCFL_VOCAB_MASTER_DATA = {master_json};\n\n"
)

html = html[:s_dict_start] + new_dict_section + html[s_strokes_start:]

# Now replace TRACE_PRESETS array with empty array (keep BUNDLED_STROKES intact!)
s_trace_start = html.find("    const TRACE_PRESETS = [")
s_trace_end = html.find("\n    ];\n", s_trace_start)
assert s_trace_start != -1 and s_trace_end != -1, "Could not find TRACE_PRESETS boundaries"
html = html[:s_trace_start] + "    const TRACE_PRESETS = [];" + html[s_trace_end + len("\n    ];"):]

# Now replace integrateCcccVocabDataset() to hydrate DICTIONARY_ENTRIES and TRACE_PRESETS strictly from TOCFL_VOCAB_MASTER_DATA
s_int_start = html.find("    function integrateCcccVocabDataset() {")
s_int_end = html.find("    // Initialize full built-in TOCFL & Single-Character Datasets immediately\n    integrateCcccVocabDataset();")
assert s_int_start != -1 and s_int_end != -1, "Could not find integrateCcccVocabDataset boundaries"

new_integrate = """    function integrateCcccVocabDataset() {
      // Build single-character stroke/radical/morpheme lookup from CCCC_SINGLE_CHAR_MEANINGS
      const charMetaLookup = new Map();
      CCCC_SINGLE_CHAR_MEANINGS.forEach(c => {
        if (c[0]) {
          charMetaLookup.set(c[0], {
            py: c[1] || '',
            en: c[2] ? c[2].split(';')[0].trim() : '',
            strokes: c[4] || 9,
            radical: c[5] || c[0]
          });
        }
      });

      const posLabelMap = {
        'N': 'Noun', 'V': 'Verb', 'Vs': 'Stative Verb', 'Vi': 'Intransitive Verb',
        'Vp': 'Process Verb', 'Adv': 'Adverb', 'Conj': 'Conjunction', 'Prep': 'Preposition',
        'M': 'Measure Word', 'Det': 'Determiner', 'Ptc': 'Particle', 'Aux': 'Auxiliary Verb',
        'Intj': 'Interjection', 'Idiom': 'Idiom'
      };

      const existingTraceChars = new Set();
      const dictByChar = new Map();

      // Hydrate DICTIONARY_ENTRIES and TRACE_PRESETS strictly from public/TOCFL_Vocabulary.xlsx
      for (const row of TOCFL_VOCAB_MASTER_DATA) {
        const [char, displayRaw, pinyin, level, pos, domain, book, rawGloss, exZh, exEn, matchedLessons] = row;
        const displayChar = displayRaw || char;
        const variants = displayRaw ? displayRaw.split('／').filter(Boolean) : [char];
        const primaryPy = (pinyin || '').split('/')[0].trim();
        const zhuyin = pinyinToZhuyin(primaryPy);
        const band = levelToBand(level);

        // Compute radical and stroke count from first character metadata
        const firstMeta = charMetaLookup.get(char[0]);
        const radical = (firstMeta && firstMeta.radical) || char[0];
        let totalStrokes = 0;
        let knownAll = true;
        for (const ch of char) {
          const m = charMetaLookup.get(ch);
          if (m && m.strokes) totalStrokes += Number(m.strokes);
          else { knownAll = false; totalStrokes += 9; }
        }
        const strokes = String(knownAll ? totalStrokes : (firstMeta ? firstMeta.strokes * char.length : char.length * 9));

        // Build accurate meaning: harvested gloss > character morphemes > POS + Domain label
        let meaning = rawGloss;
        if (!meaning) {
          const parts = [];
          for (const ch of char) {
            const m = charMetaLookup.get(ch);
            if (m && m.en) parts.push(m.en);
          }
          const posNice = posLabelMap[(pos || '').split('/')[0].trim()] || pos || 'Vocabulary';
          if (parts.length === char.length && parts.length > 0) {
            meaning = parts.join(' + ') + (domain ? ` (${posNice} · ${domain})` : ` (${posNice})`);
          } else {
            meaning = `${posNice}${domain ? ' · ' + domain : ''}${book ? ' · ' + book : ''}`;
          }
        }

        const shortMeaning = meaning.split(';')[0].trim();
        const themeLabel = [book, domain].filter(Boolean).join(' · ') || level;

        const examples = exZh
          ? [{ zh: exZh, py: '', en: exEn || '' }]
          : [{ zh: `「${displayChar}」（${pinyin || '—'}）— ${themeLabel}`, py: pinyin || '', en: shortMeaning }];

        const entry = {
          char,
          displayChar,
          variants,
          pinyin: pinyin || '—',
          zhuyin,
          level,
          band,
          pos: pos || 'Vocab',
          theme: themeLabel,
          book: book || '',
          matchedLessons: matchedLessons || '',
          radical,
          strokes,
          vocabWords: variants.length > 1
            ? variants.map(v => ({ zh: v, py: pinyin || '—', en: shortMeaning }))
            : [{ zh: char, py: pinyin || '—', en: shortMeaning }],
          coreMeanings: meaning.split(';').map(s => s.trim()).filter(Boolean),
          examples,
          commonPairings: matchedLessons
            ? [{ zh: displayChar, py: pinyin || '—', en: 'Appears in: ' + matchedLessons }]
            : [{ zh: displayChar, py: pinyin || '—', en: shortMeaning }]
        };

        DICTIONARY_ENTRIES.push(entry);
        dictByChar.set(char, entry);

        // Populate TRACE_PRESETS (Writing Practice) with every unique CJK character from TOCFL_Vocabulary.xlsx
        for (const ch of char) {
          if (/[\\u4e00-\\u9fff]/.test(ch) && !existingTraceChars.has(ch)) {
            const cm = charMetaLookup.get(ch);
            const chPy = char.length === 1 ? primaryPy : ((cm && cm.py) || primaryPy.split(/\\s+/)[0] || '—');
            TRACE_PRESETS.push({
              ch,
              py: chPy || '—',
              zhuyin: pinyinToZhuyin(chPy || ''),
              en: (cm && cm.en) || shortMeaning,
              lvl: level,
              strokes: (cm && cm.strokes) || 9,
              radical: (cm && cm.radical) || ch
            });
            existingTraceChars.add(ch);
          }
        }
      }
    }

"""

html = html[:s_int_start] + new_integrate + html[s_int_end:]

# Update autoLoadLocalTocflXlsx so it no longer loads old tocfl_vocab.xlsx or /api/tocfl-vocab
s_auto_start = html.find("    async function autoLoadLocalTocflXlsx() {")
s_auto_end = html.find("    // =========================================================================\n    // 4. STATE, PERSISTENCE & AUDIO ENGINE")
assert s_auto_start != -1 and s_auto_end != -1, "Could not find autoLoadLocalTocflXlsx boundaries"

new_auto = """    async function autoLoadLocalTocflXlsx() {
      // Built-in TOCFL_Vocabulary.xlsx dataset (4,741 Book 1–5 entries) is already embedded and hydrated.
      return;
    }

"""
html = html[:s_auto_start] + new_auto + html[s_auto_end:]

# Update button labels from tocfl_vocab.xlsx to TOCFL_Vocabulary.xlsx
html = html.replace("Import tocfl_vocab.xlsx", "Import TOCFL_Vocabulary.xlsx")
html = html.replace("tocfl_vocab.xlsx or CCCC_Vocabulary_2022.xls", "TOCFL_Vocabulary.xlsx")
html = html.replace("sourceName = 'tocfl_vocab.xlsx'", "sourceName = 'TOCFL_Vocabulary.xlsx'")

# Remove empty C1 level chip from Flashcards, Tracing, and Dictionary (TOCFL_Vocabulary.xlsx covers Novice 1 – B2)
html = html.replace(
    "['All', 'Novice 1', 'Novice 2', 'A1', 'A2', 'B1', 'B2', 'C1']",
    "['All', 'Novice 1', 'Novice 2', 'A1', 'A2', 'B1', 'B2']"
)
html = html.replace(
    "All built-in TOCFL (Novice 1 – C1) Chinese characters with Pinyin, Zhuyin &amp; meanings.",
    "All built-in TOCFL Books 1–5 (Novice 1 – B2) Chinese characters with Pinyin, Zhuyin &amp; meanings."
)

# Set default dictSelectedChar to first entry if '你好' isn't present
if not any(e[0] == '你好' for e in entries) and entries:
    html = html.replace("dictSelectedChar: '你好'", f"dictSelectedChar: '{entries[0][0]}'")

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Successfully replaced vocabulary dataset in PanQuest.html with TOCFL_Vocabulary.xlsx!")
