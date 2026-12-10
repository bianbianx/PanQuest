import re, json

html_path = "PanQuest.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

LEVEL_RE = re.compile(r'^(Novice\s*\d*|A1|A2|B1|B2|C1|Band\s*[ABC])$', re.I)

# 1. Clean any bogus level strings stored in column 7 (enGloss) of TOCFL_VOCAB_MASTER_DATA
m = re.search(r'(const TOCFL_VOCAB_MASTER_DATA = )(\[[\s\S]*?\]);', html)
assert m, "Could not find TOCFL_VOCAB_MASTER_DATA"
rows = json.loads(m.group(2))
cleaned_count = 0
for r in rows:
    if len(r) > 7 and isinstance(r[7], str) and LEVEL_RE.match(r[7].strip()):
        r[7] = ''
        cleaned_count += 1
print(f"Cleaned {cleaned_count} bogus level-name glosses from TOCFL_VOCAB_MASTER_DATA.")
new_json = json.dumps(rows, ensure_ascii=False, separators=(',', ':'))
html = html[:m.start(2)] + new_json + html[m.end(2):]

# 2. Update integrateCcccVocabDataset() to pull real glosses accurately from the tuple arrays and never emit level names as meanings
old_block = """      // Build single-character stroke/radical/morpheme lookup from CCCC_SINGLE_CHAR_MEANINGS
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
      });"""

new_block = """      // Build clean English gloss lookup from built-in tuple tables (exact column indices)
      const isLevelLabel = (s) => /^(Novice\\s*\\d*|A1|A2|B1|B2|C1|Band\\s*[ABC])$/i.test(String(s || '').trim());
      const glossLookup = new Map();
      TOCFL_EXPANDED_VOCAB_TUPLES.forEach(t => {
        if (t[0] && t[3] && !isLevelLabel(t[3]) && !glossLookup.has(t[0])) glossLookup.set(t[0], t[3]);
      });
      CCCC_2022_VOCAB_TUPLES.forEach(t => {
        if (t[0] && t[2] && !isLevelLabel(t[2]) && !glossLookup.has(t[0])) glossLookup.set(t[0], t[2]);
      });
      const charMetaLookup = new Map();
      CCCC_SINGLE_CHAR_MEANINGS.forEach(c => {
        if (c[0]) {
          const enClean = (c[2] && !isLevelLabel(c[2])) ? c[2] : '';
          if (enClean && !glossLookup.has(c[0])) glossLookup.set(c[0], enClean);
          charMetaLookup.set(c[0], {
            py: c[1] || '',
            en: enClean ? enClean.split(';')[0].trim() : '',
            strokes: c[4] || 9,
            radical: c[5] || c[0]
          });
        }
      });"""

assert old_block in html, "Could not find charMetaLookup block"
html = html.replace(old_block, new_block, 1)

old_meaning_block = """        // Build accurate meaning: harvested gloss > character morphemes > POS + Domain label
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
        }"""

new_meaning_block = """        // Build accurate meaning: harvested gloss > exact tuple lookup > character morphemes (never level labels)
        let meaning = (rawGloss && !isLevelLabel(rawGloss)) ? rawGloss : '';
        if (!meaning) {
          meaning = glossLookup.get(char) || variants.map(v => glossLookup.get(v)).find(Boolean) || '';
        }
        if (!meaning) {
          const parts = [];
          for (const ch of char) {
            const m = charMetaLookup.get(ch);
            if (m && m.en) parts.push(m.en);
          }
          if (parts.length === char.length && parts.length > 0) {
            meaning = parts.join(' · ');
          }
        }"""

assert old_meaning_block in html, "Could not find meaning block"
html = html.replace(old_meaning_block, new_meaning_block, 1)

# 3. Only render .fc-meaning on flashcard back when non-empty
old_fc_meaning = '<div class="fc-meaning">${escapeHtml((card.coreMeanings && card.coreMeanings[0]) || \'\')}</div>'
new_fc_meaning = "${(card.coreMeanings && card.coreMeanings[0]) ? `<div class=\"fc-meaning\">${escapeHtml(card.coreMeanings[0])}</div>` : ''}"
assert old_fc_meaning in html, "Could not find fc-meaning line"
html = html.replace(old_fc_meaning, new_fc_meaning, 1)

# 4. Only render .dict-row-en in Dictionary matches when non-empty
old_dict_row = '<div class="dict-row-en">${escapeHtml(item.coreMeanings[0])}</div>'
new_dict_row = "${(item.coreMeanings && item.coreMeanings[0]) ? `<div class=\"dict-row-en\">${escapeHtml(item.coreMeanings[0])}</div>` : ''}"
assert old_dict_row in html, "Could not find dict-row-en line"
html = html.replace(old_dict_row, new_dict_row, 1)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(html)
print("Successfully cleaned level labels from Flashcards & Dictionary!")
