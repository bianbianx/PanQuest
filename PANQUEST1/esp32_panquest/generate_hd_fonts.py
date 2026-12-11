#!/usr/bin/env python3
"""
PanQuest ESP32-S 4,000+ Word & HD TrueType Chinese Font Generator
Extracts all 4,000+ Traditional Chinese TOCFL words from PanQuest.html and renders
real TrueType glyphs (Noto Sans TC / Microsoft JhengHei / DFKai-SB, matching the website).

Outputs:
  1. chinese_fonts_hd.h            -> Built-in 32x32 4bpp Flash font for ESP32-S (auto-included!)
  2. sd_card_pack/vocab/tocfl8000.tsv & .idx -> All 4,000+ TOCFL words (Novice 1 -> B2)
  3. sd_card_pack/fonts/hanzi32.bin & hanzi48.bin -> Smooth 4bpp TrueType fonts for ALL 4,000+ words

Usage:
    pip install pillow
    python generate_hd_fonts.py
  (Copy sd_card_pack/vocab and sd_card_pack/fonts onto your ESP32 microSD card for all 4,000+ words!)
"""
import os
import re
import json
import struct
import sys
from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
PANQUEST_HTML = os.path.join(ROOT_DIR, "PanQuest.html")
OUT_HEADER = os.path.join(SCRIPT_DIR, "chinese_fonts_hd.h")
SD_OUT_DIR = os.path.join(SCRIPT_DIR, "sd_card_pack")

FONT_CANDIDATES = [
    os.path.join(SCRIPT_DIR, "NotoSansTC-Regular.ttf"),
    os.path.join(SCRIPT_DIR, "NotoSansTC-Medium.ttf"),
    os.path.join(SCRIPT_DIR, "NotoSerifTC-Regular.ttf"),
    r"C:\Windows\Fonts\msjh.ttc",     # Microsoft JhengHei (Taiwan Traditional Chinese sans)
    r"C:\Windows\Fonts\msjhbd.ttc",   # Microsoft JhengHei Bold
    r"C:\Windows\Fonts\kaiu.ttf",     # DFKai-SB (Taiwan BiauKai / 標楷體)
    r"C:\Windows\Fonts\mingliu.ttc",  # MingLiU Traditional Chinese
]

def find_font():
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return path
    raise FileNotFoundError(
        "No Traditional Chinese TrueType font found. Place NotoSansTC-Regular.ttf in this folder "
        "or ensure Windows Traditional Chinese font (msjh.ttc / kaiu.ttf) is installed."
    )

def collect_builtin_hanzi():
    chars = set()
    for fname in ("curriculum_data.h", "chinese_fonts.h", "stroke_data.h", "esp32_panquest.ino"):
        fpath = os.path.join(SCRIPT_DIR, fname)
        if not os.path.exists(fpath):
            continue
        with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
        for ch in re.findall(r"[\u4e00-\u9fff]", text):
            chars.add(ch)
    return chars

def extract_4000_vocab_from_html():
    """Extracts the embedded 4,741-word TOCFL vocabulary from PanQuest.html."""
    if not os.path.exists(PANQUEST_HTML):
        print(f"[Warn] {PANQUEST_HTML} not found — skipping 4,000-word SD pack.")
        return []
    with open(PANQUEST_HTML, "r", encoding="utf-8", errors="ignore") as f:
        html = f.read()

    words = []
    seen = set()
    # Match embedded TOCFL compact entries or dictionary objects containing hanzi/pinyin/meaning/level
    for m in re.finditer(
        r'"(?:hanzi|char)"\s*:\s*"([^"]+)"[^{}]{0,260}?"pinyin"\s*:\s*"([^"]*)"[^{}]{0,260}?"(?:meaning|en)"\s*:\s*"([^"]*)"',
        html
    ):
        hz, py, en = m.group(1).strip(), m.group(2).strip(), m.group(3).strip()
        if not hz or not re.search(r"[\u4e00-\u9fff]", hz):
            continue
        hz_clean = re.split(r"[／/\s(（]", hz)[0].strip()
        if not hz_clean or hz_clean in seen:
            continue
        seen.add(hz_clean)
        # Try to find nearby level tag
        ctx = html[max(0, m.start() - 120):min(len(html), m.end() + 140)]
        lm = re.search(r'"(?:level|stage)"\s*:\s*"(Novice 1|Novice 2|A1|A2|B1|B2|C1)"', ctx)
        lvl = lm.group(1) if lm else "Novice 1"
        words.append((lvl, hz_clean, py, en, f"TOCFL {lvl}"))

    # Also match compact array rows like ["你好","nǐ hǎo","hello","Novice 1"]
    for m in re.finditer(
        r'\[\s*"([\u4e00-\u9fff][^"]{0,12})"\s*,\s*"([^"]{1,40})"\s*,\s*"([^"]{1,80})"\s*(?:,\s*"(Novice 1|Novice 2|A1|A2|B1|B2)")?',
        html
    ):
        hz, py, en, lvl = m.group(1).strip(), m.group(2).strip(), m.group(3).strip(), m.group(4) or "Novice 1"
        hz_clean = re.split(r"[／/\s(（]", hz)[0].strip()
        if hz_clean and hz_clean not in seen:
            seen.add(hz_clean)
            words.append((lvl, hz_clean, py, en, f"TOCFL {lvl}"))

    return words

def rasterize_4bpp(ch, font, size):
    ss = size * 2
    img = Image.new("L", (ss, ss), 0)
    draw = ImageDraw.Draw(img)
    bbox = draw.textbbox((0, 0), ch, font=font)
    w = bbox[2] - bbox[0]
    h = bbox[3] - bbox[1]
    x = (ss - w) // 2 - bbox[0]
    y = (ss - h) // 2 - bbox[1]
    draw.text((x, y), ch, fill=255, font=font)
    img = img.resize((size, size), Image.Resampling.LANCZOS)
    px = img.load()
    packed = bytearray()
    for r in range(size):
        for c in range(0, size, 2):
            hi = min(15, (px[c, r] + 8) >> 4)
            lo = min(15, (px[c + 1, r] + 8) >> 4)
            packed.append((hi << 4) | lo)
    return bytes(packed)

def write_sd_font_bin(path, chars, font_path, size):
    font = ImageFont.truetype(font_path, int(size * 2 * 0.86))
    sorted_chars = sorted(chars, key=lambda c: ord(c))
    count = len(sorted_chars)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        # Header: "PQF4" (4B) + size (uint16) + bpp=4 (uint16) + count (uint32)
        f.write(b"PQF4")
        f.write(struct.pack("<HHI", size, 4, count))
        for ch in sorted_chars:
            f.write(struct.pack("<I", ord(ch)))
        for ch in sorted_chars:
            f.write(rasterize_4bpp(ch, font, size))
    print(f"[SD Font] Wrote {path} ({count} glyphs @ {size}x{size}, {os.path.getsize(path)/1024:.1f} KB)")

def write_sd_vocab_pack(words):
    if not words:
        return
    vocab_dir = os.path.join(SD_OUT_DIR, "vocab")
    os.makedirs(vocab_dir, exist_ok=True)
    tsv_path = os.path.join(vocab_dir, "tocfl8000.tsv")
    idx_path = os.path.join(vocab_dir, "tocfl8000.idx")
    offsets = []
    with open(tsv_path, "wb") as f:
        for lvl, hz, py, en, ex in words:
            offsets.append(f.tell())
            line = f"{lvl}\t{hz}\t{py}\t{en}\t{ex}\n".replace("\r", " ")
            f.write(line.encode("utf-8"))
    with open(idx_path, "wb") as f:
        f.write(struct.pack("<I", len(offsets)))
        for off in offsets:
            f.write(struct.pack("<I", off))
    print(f"[SD Vocab] Wrote {len(offsets)} TOCFL words to {tsv_path} & {idx_path}")

def write_flash_header(chars, font_path):
    size = 32
    font = ImageFont.truetype(font_path, int(size * 2 * 0.86))
    sorted_chars = sorted(chars, key=lambda c: ord(c))
    lines = [
        "#ifndef CHINESE_FONTS_HD_H",
        "#define CHINESE_FONTS_HD_H",
        "",
        "#include <Arduino.h>",
        "#include <pgmspace.h>",
        "",
        "#define HAS_HD_CHINESE_FONT 1",
        f"#define HD_GLYPH_SIZE {size}",
        f"#define HD_GLYPH_BYTES {(size * size) // 2}",
        "",
        "struct GlyphHD32 {",
        "  uint32_t codepoint;",
        "  uint8_t data[HD_GLYPH_BYTES];",
        "};",
        "",
        "const GlyphHD32 HD_CHINESE_FONT[] PROGMEM = {",
    ]
    for ch in sorted_chars:
        cp = ord(ch)
        data = rasterize_4bpp(ch, font, size)
        hex_str = ",".join(f"0x{b:02X}" for b in data)
        lines.append(f"  {{ 0x{cp:04X}UL, {{ {hex_str} }} }}, // {ch}")
    lines.extend([
        "};",
        "",
        "const int TOTAL_HD_GLYPHS = sizeof(HD_CHINESE_FONT) / sizeof(HD_CHINESE_FONT[0]);",
        "",
        "inline const uint8_t* findHdGlyph32(uint32_t cp) {",
        "  int lo = 0, hi = TOTAL_HD_GLYPHS - 1;",
        "  while (lo <= hi) {",
        "    int mid = (lo + hi) >> 1;",
        "    uint32_t midCp = pgm_read_dword(&HD_CHINESE_FONT[mid].codepoint);",
        "    if (midCp == cp) return HD_CHINESE_FONT[mid].data;",
        "    if (midCp < cp) lo = mid + 1;",
        "    else hi = mid - 1;",
        "  }",
        "  return nullptr;",
        "}",
        "",
        "#endif",
        "",
    ])
    with open(OUT_HEADER, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(f"[Flash Font] Wrote {OUT_HEADER} ({len(sorted_chars)} glyphs, ~{len(sorted_chars)*512/1024:.1f} KB in Flash)")

def main():
    font_path = find_font()
    print(f"[PanQuest HD Font] Using TrueType font: {font_path}")

    builtin_chars = collect_builtin_hanzi()
    words_4000 = extract_4000_vocab_from_html()
    all_chars = set(builtin_chars)
    for _, hz, _, _, _ in words_4000:
        for ch in re.findall(r"[\u4e00-\u9fff]", hz):
            all_chars.add(ch)

    # 1. Always generate built-in Flash header (or all chars if --all4000 is passed for Huge APP partition)
    flash_chars = all_chars if "--all4000" in sys.argv else builtin_chars
    write_flash_header(flash_chars, font_path)

    # 2. Generate full 4,000+ word microSD pack + 32px & 48px HD fonts
    if words_4000:
        write_sd_vocab_pack(words_4000)
        write_sd_font_bin(os.path.join(SD_OUT_DIR, "fonts", "hanzi32.bin"), all_chars, font_path, 32)
        write_sd_font_bin(os.path.join(SD_OUT_DIR, "fonts", "hanzi48.bin"), all_chars, font_path, 48)
        print("\nDone! Copy sd_card_pack/vocab and sd_card_pack/fonts to your ESP32 microSD card,")
        print("and re-upload esp32_panquest.ino in Arduino IDE!")
    else:
        print("\nDone! Re-upload esp32_panquest.ino in Arduino IDE!")

if __name__ == "__main__":
    main()
