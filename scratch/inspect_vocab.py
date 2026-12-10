import glob, zipfile, xml.etree.ElementTree as ET, re

matches = glob.glob("public/*Vocab*") + glob.glob("public/*vocab*")
print("Vocab files in public:", matches)

target = [m for m in matches if 'TOCFL_Vocabulary' in m]
assert target, f"TOCFL_Vocabulary.xlsx not found in {matches}"
path = target[0]

with zipfile.ZipFile(path, 'r') as z:
    ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        root = ET.fromstring(z.read('xl/sharedStrings.xml'))
        ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
        for si in root.findall('s:si', ns):
            ss.append(''.join(t.text or '' for t in si.findall('.//s:t', ns)))
    wb = ET.fromstring(z.read('xl/workbook.xml'))
    ns = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    sheets = wb.findall('.//s:sheet', ns)
    print("Sheets:", [(sh.attrib.get('name'), sh.attrib.get('sheetId')) for sh in sheets])
    for idx, sh in enumerate(sheets, 1):
        sname = sh.attrib.get('name')
        sp = f'xl/worksheets/sheet{idx}.xml'
        if sp not in z.namelist():
            continue
        sroot = ET.fromstring(z.read(sp))
        rows = []
        for row in sroot.findall('.//s:sheetData/s:row', ns):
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
        print(f"\n=== Sheet {idx}: {sname} (rows: {len(rows)}) ===")
        for r in rows[:6]:
            print(" ", {k: (v[:70] + '...' if len(v) > 70 else v) for k, v in r.items()})
        if len(rows) > 6:
            print("  ... last row:", {k: (v[:70] + '...' if len(v) > 70 else v) for k, v in rows[-1].items()})
