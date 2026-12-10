import zipfile, xml.etree.ElementTree as ET, re, json
from collections import Counter

path = "public/TOCFL_Vocabulary_2.xlsx"
ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

def read_sheet2(path):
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
                if not target.startswith("xl/"): target = "xl/" + target
                sroot = ET.fromstring(z.read(target))
                rows = []
                for row in sroot.findall(".//m:sheetData/m:row", ns):
                    vals = {}
                    maxc = -1
                    for c in row.findall("m:c", ns):
                        ci = col_idx(c.attrib["r"])
                        t = c.attrib.get("t", "")
                        v = c.find("m:v", ns)
                        if t == "s" and v is not None: val = sst[int(v.text)]
                        elif t == "inlineStr": val = "".join(x.text or "" for x in c.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"))
                        elif v is not None: val = v.text or ""
                        else: val = ""
                        vals[ci] = val.strip()
                        if ci > maxc: maxc = ci
                    if maxc >= 0:
                        rows.append([vals.get(i, "") for i in range(11)])
                return rows

rows = read_sheet2(path)[3:]
print("Data rows:", len(rows))
print("Levels:", Counter(r[1] for r in rows))
print("Bands:", Counter(r[2] for r in rows))
print("Empty zh:", sum(1 for r in rows if not r[4]))
print("Empty py:", sum(1 for r in rows if not r[5]))
print("Empty eng:", sum(1 for r in rows if not r[7]))
print("With exZh:", sum(1 for r in rows if r[9]))
print("Sample with /:", [r[4:8] for r in rows if '/' in r[4] or '／' in r[4]][:5])
