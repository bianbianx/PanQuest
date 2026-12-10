import zipfile, xml.etree.ElementTree as ET, re, json

xlsx_path = "public/TOCFL_Vocabulary_2.xlsx"
html_path = "PanQuest.html"
ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

# Normalize breve marks sometimes used in Excel pinyin to proper Pinyin caron (3rd tone)
BREVE_TO_CARON = str.maketrans({
    "ă": "ǎ", "ĕ": "ě", "ĭ": "ǐ", "ŏ": "ǒ", "ŭ": "ǔ",
    "Ă": "Ǎ", "Ĕ": "Ě", "Ĭ": "Ǐ", "Ŏ": "Ǒ", "Ŭ": "Ǔ",
})

def norm_level(raw):
    s = (raw or "").strip()
    if "Novice 1" in s: return "Novice 1"
    if "Novice 2" in s: return "Novice 2"
    if "A1" in s: return "A1"
    if "A2" in s: return "A2"
    if "B1" in s: return "B1"
    if "B2" in s: return "B2"
    if "C1" in s: return "C1"
    return s

def read_vocab2(path):
    with zipfile.ZipFile(path) as z:
        sst = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("m:si", ns):
                sst.append("".join(t.text or "" for t in si.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t")))
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rmap = {rel.attrib["Id"]: rel.attrib["Target"] for rel in rels}

        def col_idx(ref):
            n = 0
            for ch in re.match(r"([A-Z]+)", ref).group(1):
                n = n * 26 + (ord(ch) - 64)
            return n - 1

        for sh in wb.findall(".//m:sheet", ns):
            if "All Vocab" in sh.attrib["name"]:
                rid = sh.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
                target = rmap[rid].lstrip("/")
                if not target.startswith("xl/"):
                    target = "xl/" + target
                sroot = ET.fromstring(z.read(target))
                out = []
                for row in sroot.findall(".//m:sheetData/m:row", ns):
                    vals = {}
                    for c in row.findall("m:c", ns):
                        ci = col_idx(c.attrib["r"])
                        t = c.attrib.get("t", "")
                        v = c.find("m:v", ns)
                        if t == "s" and v is not None:
                            val = sst[int(v.text)]
                        elif t == "inlineStr":
                            val = "".join(x.text or "" for x in c.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"))
                        elif v is not None:
                            val = v.text or ""
                        else:
                            val = ""
                        vals[ci] = val.strip()
                    if vals:
                        out.append([vals.get(i, "") for i in range(11)])
                return out
    raise RuntimeError("All Vocab sheet not found")

rows = read_vocab2(xlsx_path)[3:]  # skip title, subtitle, header
master = []
for r in rows:
    book, raw_lvl, raw_band, domain, zh_raw, py_raw, pos, eng, ex_src, ex_zh, ex_en = r
    if not zh_raw:
        continue
    # Primary headword (before any slash variant) + full displayChar if variants exist
    parts = [p.strip() for p in re.split(r"[／/]", zh_raw) if p.strip()]
    char = parts[0] if parts else zh_raw
    display_raw = zh_raw.replace("/", "／") if len(parts) > 1 else ""
    py = py_raw.translate(BREVE_TO_CARON)
    lvl = norm_level(raw_lvl)
    matched = "" if ex_src in ("", "—", "-") else ex_src
    # Tuple: [char, displayRaw, pinyin, level, pos, domain, book, rawGloss, exZh, exEn, matchedLessons]
    master.append([char, display_raw, py, lvl, pos, domain, book, eng, ex_zh, ex_en, matched])

print(f"Parsed {len(master)} entries from {xlsx_path}")
print("First 3:", master[:3])
print("Last 2:", master[-2:])

with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

new_line = "    const TOCFL_VOCAB_MASTER_DATA = " + json.dumps(master, ensure_ascii=False, separators=(",", ":")) + ";"
pattern = r"    const TOCFL_VOCAB_MASTER_DATA = \[.*?\];"
new_html, count = re.subn(pattern, lambda m: new_line, html, count=1, flags=re.S)
assert count == 1, f"Expected 1 replacement, got {count}"

with open(html_path, "w", encoding="utf-8") as f:
    f.write(new_html)
print("Successfully replaced TOCFL_VOCAB_MASTER_DATA in PanQuest.html")
