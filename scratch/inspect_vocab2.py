import zipfile, xml.etree.ElementTree as ET, os, re

print("Files in public/:", [f for f in os.listdir("public") if "vocab" in f.lower()])

path = "public/TOCFL_Vocabulary_2.xlsx"
ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
      "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"}

with zipfile.ZipFile(path) as z:
    # Shared strings
    sst = []
    if "xl/sharedStrings.xml" in z.namelist():
        root = ET.fromstring(z.read("xl/sharedStrings.xml"))
        for si in root.findall("m:si", ns):
            sst.append("".join(t.text or "" for t in si.iter("{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t")))

    # Workbook sheets + rels
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
    rmap = {rel.attrib["Id"]: rel.attrib["Target"] for rel in rels}

    def col_idx(cell_ref):
        m = re.match(r"([A-Z]+)", cell_ref)
        n = 0
        for ch in m.group(1):
            n = n * 26 + (ord(ch) - 64)
        return n - 1

    for sh in wb.findall(".//m:sheet", ns):
        name = sh.attrib["name"]
        rid = sh.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
        target = rmap[rid].lstrip("/")
        if not target.startswith("xl/"):
            target = "xl/" + target
        sroot = ET.fromstring(z.read(target))
        rows = []
        for row in sroot.findall(".//m:sheetData/m:row", ns):
            vals = {}
            maxc = -1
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
                vals[ci] = val
                if ci > maxc:
                    maxc = ci
            if maxc >= 0:
                rows.append([vals.get(i, "") for i in range(maxc + 1)])
        print(f"\n=== Sheet: {name} ({len(rows)} rows) ===")
        for r in rows[:6]:
            print(" ", r)
        if len(rows) > 6:
            print("  ... last:", rows[-1])
