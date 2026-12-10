#!/usr/bin/env python3
"""
PanQuest ESP32-S HD Traditional Chinese Font Generator
Renders real TrueType Traditional Chinese glyphs (Noto Sans TC / Microsoft JhengHei / DFKai-SB,
matching PanQuest.html) at 32x32 4-bit anti-aliased resolution directly into chinese_fonts_hd.h
so the ESP32-S displays razor-sharp, non-pixelated Chinese characters straight from Flash (PROGMEM).

Usage (run once in this folder):
    pip install pillow
    python generate_hd_fonts.py
Then re-upload esp32_panquest.ino in Arduino IDE!
"""
import os
import re
import glob
from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_FILE = os.path.join(SCRIPT_DIR, "chinese_fonts_hd.h")
GLYPH_SIZE = 32  # 32x32 @ 4bpp = 512 bytes/char (~50KB total in ESP32 Flash!)

# Prefer the exact Traditional Chinese fonts used in PanQuest.html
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

def collect_hanzi_chars():
    chars = set()
    for fname in ("curriculum_data.h", "chinese_fonts.h", "stroke_data.h", "esp32_panquest.ino"):
        fpath = os.path.join(SCRIPT_DIR, fname)
        if not os.path.exists(fpath):
            continue
        with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
        for ch in re.findall(r"[\u4e00-\u9fff]", text):
            chars.add(ch)
    return sorted(chars, key=lambda c: ord(c))

def rasterize_4bpp(ch, font, size):
    # Supersample 2x for ultra-clean anti-aliased strokes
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
    packed = []
    for r in range(size):
        for c in range(0, size, 2):
            hi = min(15, (px[c, r] + 8) >> 4)
            lo = min(15, (px[c + 1, r] + 8) >> 4)
            packed.append((hi << 4) | lo)
    return packed

def main():
    font_path = find_font()
    print(f"[PanQuest HD Font] Using TrueType font: {font_path}")
    font = ImageFont.truetype(font_path, int(GLYPH_SIZE * 2 * 0.86))
    chars = collect_hanzi_chars()
    print(f"[PanQuest HD Font] Rasterizing {len(chars)} Traditional Chinese characters at {GLYPH_SIZE}x{GLYPH_SIZE} (4bpp)...")

    lines = [
        "#ifndef CHINESE_FONTS_HD_H",
        "#define CHINESE_FONTS_HD_H",
        "",
        "#include <Arduino.h>",
        "#include <pgmspace.h>",
        "",
        "#define HAS_HD_CHINESE_FONT 1",
        f"#define HD_GLYPH_SIZE {GLYPH_SIZE}",
        f"#define HD_GLYPH_BYTES {(GLYPH_SIZE * GLYPH_SIZE) // 2}",
        "",
        "struct GlyphHD32 {",
        "  uint32_t codepoint;",
        "  uint8_t data[HD_GLYPH_BYTES];",
        "};",
        "",
        "const GlyphHD32 HD_CHINESE_FONT[] PROGMEM = {",
    ]

    for ch in chars:
        cp = ord(ch)
        data = rasterize_4bpp(ch, font, GLYPH_SIZE)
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

    with open(OUT_FILE, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    kb = os.path.getsize(OUT_FILE) / 1024.0
    print(f"[PanQuest HD Font] Generated {OUT_FILE} ({len(chars)} glyphs, ~{len(chars)*512/1024:.1f} KB in ESP32 Flash).")
    print("Now re-upload esp32_panquest.ino in Arduino IDE!")

if __name__ == "__main__":
    main()
