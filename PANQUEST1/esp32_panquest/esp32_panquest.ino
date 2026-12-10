#include <SPI.h>
#include <SD.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <Preferences.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>
#include <XPT2046_Touchscreen.h>
#include <Fonts/FreeSans9pt7b.h>
#include <Fonts/FreeSansBold9pt7b.h>
#include <Fonts/FreeSerifBold9pt7b.h>
#include <Fonts/FreeSerifBold12pt7b.h>
#include "curriculum_data.h"
#include "chinese_fonts.h"
#include "chinese_fonts_hd.h"
#include "stroke_data.h"

// ================= WIRELESS SYNC CONFIG (WI-FI + BLE) =================
// Tip: You can leave these blank and configure Wi-Fi wirelessly from the
// PanQuest website using the "Tablet -> Pair PanQuest-Tablet (BLE)" button!
#define DEFAULT_WIFI_SSID   ""
#define DEFAULT_WIFI_PASS   ""
#define DEFAULT_SERVER_URL  "http://192.168.1.10:3000"

#define BLE_DEVICE_NAME     "PanQuest-Tablet"
#define BLE_SERVICE_UUID    "6e400001-b5a3-f393-e0a9-e50e24dcca9e"
#define BLE_RX_CHAR_UUID    "6e400002-b5a3-f393-e0a9-e50e24dcca9e"
#define BLE_TX_CHAR_UUID    "6e400003-b5a3-f393-e0a9-e50e24dcca9e"

Preferences prefs;
String wifiSsid   = DEFAULT_WIFI_SSID;
String wifiPass   = DEFAULT_WIFI_PASS;
String serverUrl  = DEFAULT_SERVER_URL;

BLEServer* pBleServer = nullptr;
BLECharacteristic* pBleTxChar = nullptr;
bool bleClientConnected = false;
bool lastBleConnected = false;
bool lastWifiConnected = false;
String bleRxAccum = "";
String pendingBleMessage = "";
bool hasPendingBleMessage = false;
bool syncDirty = false;
String lastMasteredChar = "";
unsigned long lastWifiPollMs = 0;
unsigned long lastWifiRetryMs = 0;

// Dynamic synced flashcard override (so ANY card from PanQuest.html displays in sync)
bool useSyncedCard = false;
String syncedCardHanzi = "";
String syncedCardPinyin = "";
String syncedCardEnglish = "";
String syncedCardStage = "Web Sync";

// ================= HARDWARE PIN DEFINITIONS =================
#define TFT_CS   15
#define TFT_DC    2
#define TFT_RST   4
#define TOUCH_CS  5  // Custom PCB routes T_CS to GPIO 5
#define SD_CS    13  // microSD Card CS pin (change if your PCB uses a different GPIO!)

// ================= SD CARD 8,000-WORD + SMOOTH FONT ENGINE =================
bool sdAvailable = false;
bool sdHasVocab = false;
bool sdHasFont32 = false;
bool sdHasFont48 = false;
uint32_t sdTotalWords = 0;
uint32_t sdFont32Count = 0;
uint32_t sdFont48Count = 0;
uint8_t sdGlyphBuf[1152]; // Max 48x48 @ 4bpp = 1152 bytes (reused, zero heap fragmentation)

struct LoadedWord {
  String stage;
  String hanzi;
  String pinyin;
  String english;
  String exampleEn;
};

int getTotalWordsCount() {
  return (sdHasVocab && sdTotalWords > 0) ? (int)sdTotalWords : TOTAL_WORDS;
}

Adafruit_ILI9341 tft = Adafruit_ILI9341(TFT_CS, TFT_DC, TFT_RST);
XPT2046_Touchscreen ts(TOUCH_CS);

// ================= DYNAMIC COLOR PALETTE (Matched to PanQuest.html Light & Dark) =================
bool isDarkTheme = false;

uint16_t COLOR_BG          = 0xFFDE;  // Warm Paper (#FAF9F6)
uint16_t COLOR_SUBTLE      = 0xF7BE;  // Soft Matcha Paper (#F2F5F1)
uint16_t COLOR_CARD        = 0xFFFF;  // Pure Card White (#FFFFFF)
uint16_t COLOR_GREEN       = 0x4BEB;  // Sage Green (#4F7D58)
uint16_t COLOR_TEAL        = 0x0BAF;  // Taiwan Jade / Teal (#0F766E)
uint16_t COLOR_BLUE        = 0xBB28;  // Warm Terracotta Flashcard (#B96446)
uint16_t COLOR_ORANGE      = 0xE3CB;  // Muted Terracotta Accent (#E07A5F)
uint16_t COLOR_PURPLE      = 0x1285;  // Deep Matcha Ink (#14532D)
uint16_t COLOR_RED         = 0xB186;  // Deep Terracotta Alert (#B93030)
uint16_t COLOR_INK         = 0x1946;  // Charcoal Ink (#1F2937)
uint16_t COLOR_TEXT_DARK   = 0x1946;  // Charcoal Ink (#1F2937)
uint16_t COLOR_TEXT_MUTED  = 0x6B90;  // Muted Slate (#6B7280)
uint16_t COLOR_BORDER      = 0xCED9;  // Soft Matcha Border (#C8D9CD)
uint16_t COLOR_GHOST       = 0xE75C;  // Faint Matcha-Paper Ghost Guide (#E4EBE5)
uint16_t COLOR_GRID        = 0xEEBA;  // Subtle Mi-Zi-Ge Calligraphy Grid (#EAD6D1)

void applyEspTheme(bool dark) {
  isDarkTheme = dark;
  if (dark) {
    COLOR_BG          = 0x0882;  // Dark Canvas (#0E1116)
    COLOR_SUBTLE      = 0x10C4;  // Dark Subtle (#161B22)
    COLOR_CARD        = 0x18E4;  // Dark Card (#161B22 / #1B222C)
    COLOR_GREEN       = 0x2B48;  // Dark Sage (#2F6B45)
    COLOR_TEAL        = 0x15D4;  // Dark Mode Teal (#14B8A6)
    COLOR_BLUE        = 0xA2A7;  // Dark Terracotta (#A9563A)
    COLOR_ORANGE      = 0xEA28;  // Warm Coral (#EF4444 / #E07A5F)
    COLOR_PURPLE      = 0x1B08;  // Deep Forest (#1D5F42)
    COLOR_RED         = 0xE228;  // Alert Coral
    COLOR_INK         = 0xF7BE;  // Light Ink (#F4F4F5)
    COLOR_TEXT_DARK   = 0xF7BE;  // Light Text (#F4F4F5)
    COLOR_TEXT_MUTED  = 0x9CF3;  // Muted Zinc (#A1A1AA)
    COLOR_BORDER      = 0x2967;  // Dark Border (#262D38)
    COLOR_GHOST       = 0x2125;  // Subtle Dark Ghost Guide
    COLOR_GRID        = 0x3146;  // Subtle Dark Grid
  } else {
    COLOR_BG          = 0xFFDE;
    COLOR_SUBTLE      = 0xF7BE;
    COLOR_CARD        = 0xFFFF;
    COLOR_GREEN       = 0x4BEB;
    COLOR_TEAL        = 0x0BAF;
    COLOR_BLUE        = 0xBB28;
    COLOR_ORANGE      = 0xE3CB;
    COLOR_PURPLE      = 0x1285;
    COLOR_RED         = 0xB186;
    COLOR_INK         = 0x1946;
    COLOR_TEXT_DARK   = 0x1946;
    COLOR_TEXT_MUTED  = 0x6B90;
    COLOR_BORDER      = 0xCED9;
    COLOR_GHOST       = 0xE75C;
    COLOR_GRID        = 0xEEBA;
  }
}

// Pre-calibrated Portrait Touch Constants for 2812C-SZ ILI9341 + XPT2046
#define TS_MINX 300
#define TS_MAXX 3800
#define TS_MINY 300
#define TS_MAXY 3800
#define TOUCH_SWAP_XY  true
#define TOUCH_INVERT_X true
#define TOUCH_INVERT_Y false

// ================= APP MODES & STATE =================
enum AppMode {
  MODE_MENU,
  MODE_FLASHCARD,
  MODE_WRITE,
  MODE_QUIZ,
  MODE_DIALOGUE,
  MODE_DICTIONARY
};

AppMode currentMode = MODE_MENU;

// Flashcard state
int currentWordIdx = 0;
bool isFlipped = false;
int xpPoints = 150;
int streakDays = 3;

// Dialogue Practice state (matched to PanQuest.html TOCFL dialogues)
struct DialogueLine {
  const char* speaker;
  const char* hanzi;
  const char* pinyin;
  const char* english;
};
struct DialogueLesson {
  const char* level;
  const char* title;
  uint8_t lineCount;
  DialogueLine lines[4];
};

const DialogueLesson DIALOGUE_LESSONS[] = {
  {
    "Novice 1", "Greetings & Names", 4,
    {
      {"A", "你好", "Ni hao!", "Hello! I am a new student."},
      {"B", "歡迎", "Huanying ni!", "Welcome! What is your surname?"},
      {"A", "臺灣", "Wo shi Taiwan ren.", "I am from Taiwan. And you?"},
      {"B", "朋友", "Hen gaoxing renshi ni!", "Very nice to meet you!"}
    }
  },
  {
    "Novice 1", "In the Classroom", 4,
    {
      {"A", "老師好", "Laoshi hao!", "Hello teacher, good morning!"},
      {"B", "大家", "Dajia hao!", "Hello everyone! Please sit."},
      {"A", "懂了嗎", "Dong le ma?", "Do you understand today's lesson?"},
      {"B", "謝謝", "Xiexie laoshi!", "Yes, thank you teacher!"}
    }
  },
  {
    "Novice 2", "Polite Phrases", 4,
    {
      {"A", "對不起", "Duibuqi!", "Sorry, I am a little late."},
      {"B", "沒關係", "Mei guanxi!", "It is okay, no problem at all."},
      {"A", "謝謝", "Xiexie ni!", "Thank you so much!"},
      {"B", "不客氣", "Bu keqi, zaijian!", "You are welcome, goodbye!"}
    }
  }
};
const int TOTAL_DIALOGUE_LESSONS = sizeof(DIALOGUE_LESSONS) / sizeof(DIALOGUE_LESSONS[0]);
int currentDialogueLesson = 0;
int currentDialogueLine = 0;
bool dialogueShowPinyin = true;
bool dialogueShowEnglish = true;

// Dictionary state (Scrollable Novice 1 -> B2 rectangular list + tap-to-inspect)
const char* DICT_LEVELS[] = {"All", "Novice 1", "Novice 2", "A1", "A2", "B1", "B2"};
const char* DICT_LEVEL_LABELS[] = {"All", "N1", "N2", "A1", "A2", "B1", "B2"};
const int TOTAL_DICT_LEVELS = 7;
int dictLevelFilter = 0;      // 0 = All, 1 = Novice 1 .. 6 = B2
int dictScrollOffset = 0;     // Top visible index in filtered list
bool dictDetailOpen = false;  // True when viewing a tapped word's full detail
int dictWordIdx = 0;          // Active global word index for detail view
int dictDragStartY = -1;
bool dictDragging = false;

// Practice Quiz state
int quizWordIdx = 0;
int quizOptWordIdx[4] = {0, 1, 2, 3};
int quizCorrectOpt = 0;
int quizSelectedOpt = -1;
bool quizChecked = false;
int quizScore = 0;

// Writing Practice state
int writeCharIdx = 0;
int currentStrokeIdx = 0;
bool charCompleted = false;
bool writeShowGuide = true;

// Writing Canvas geometry (176x176 centered Tian-Zi-Ge square)
const int BOX_X = 32;
const int BOX_Y = 74;
const int BOX_SIZE = 176;

// Active stroke & saved handwritten stroke buffers (preserves exact user strokes!)
#define MAX_SAVED_STROKES 8
#define MAX_STROKE_PTS    64

struct SavedStroke {
  uint8_t count;
  uint8_t px[MAX_STROKE_PTS]; // x offset inside BOX (0..BOX_SIZE)
  uint8_t py[MAX_STROKE_PTS]; // y offset inside BOX (0..BOX_SIZE)
};

SavedStroke userStrokes[MAX_SAVED_STROKES];
SavedStroke activeStroke;

bool isDrawingStroke = false;
int strokeStartX = 0, strokeStartY = 0;
int strokeLastX = 0, strokeLastY = 0;
int strokePointCount = 0;
unsigned long lastTouchMs = 0;

void clearSavedStrokes() {
  for (int i = 0; i < MAX_SAVED_STROKES; i++) {
    userStrokes[i].count = 0;
  }
  activeStroke.count = 0;
}

// Forward Declarations
void drawHeader();
void drawMainMenu();
void drawFlashcard();
void drawWriteScreen();
void drawWriteCanvas(bool showNextHint);
void drawWriteButtons();
void showWriteStatus(const char* msg, uint16_t color);
void setupQuizQuestion(int wordIdx);
void drawQuizScreen();
void drawDialogueScreen();
void drawDictionaryScreen();
void showIntroScreen();
void renderScreen();
void notifyBleJson(const String& json);
void notifyBleModeEvent();
void notifyBleFlashcardEvent();
void notifyBleStrokeEvent(const SavedStroke& st, bool ok, bool done);

// ================= TOUCH HELPER & ANTI-NOISE FILTER =================
// Accepts real finger presses (200..3900) while blocking 0 / stuck-high 4095 noise
#define TOUCH_Z_MIN 200
#define TOUCH_Z_MAX 3900

// Returns true ONLY for a real, stable physical touch (rejects PCB/hand floating-pin noise)
bool readValidTouch(TS_Point& out) {
  if (!ts.touched()) return false;

  TS_Point p1 = ts.getPoint();
  if (p1.z < TOUCH_Z_MIN || p1.z > TOUCH_Z_MAX) return false;
  if (p1.x <= 5 || p1.x >= 4090 || p1.y <= 5 || p1.y >= 4090) return false;

  delay(3);
  if (!ts.touched()) return false;

  TS_Point p2 = ts.getPoint();
  if (p2.z < TOUCH_Z_MIN || p2.z > TOUCH_Z_MAX) return false;
  if (p2.x <= 5 || p2.x >= 4090 || p2.y <= 5 || p2.y >= 4090) return false;

  // Reject wild random EMI spikes while allowing quick taps & writing strokes
  if (abs(p1.x - p2.x) > 350 || abs(p1.y - p2.y) > 350) return false;

  out.x = (p1.x + p2.x) / 2;
  out.y = (p1.y + p2.y) / 2;
  out.z = (p1.z + p2.z) / 2;
  return true;
}

// Converts raw XPT2046 point into pre-calibrated portrait (240x320) screen coordinates
void getTouchXY(const TS_Point& p, int& tx, int& ty) {
  int rawX = TOUCH_SWAP_XY ? p.y : p.x;
  int rawY = TOUCH_SWAP_XY ? p.x : p.y;

  tx = TOUCH_INVERT_X
         ? constrain(map(rawX, TS_MAXX, TS_MINX, 0, 240), 0, 239)
         : constrain(map(rawX, TS_MINX, TS_MAXX, 0, 240), 0, 239);

  ty = TOUCH_INVERT_Y
         ? constrain(map(rawY, TS_MAXY, TS_MINY, 0, 320), 0, 319)
         : constrain(map(rawY, TS_MINY, TS_MAXY, 0, 320), 0, 319);
}

// ================= CHINESE UTF-8 RENDERER =================
int getHanziCharCount(const char* str) {
  int count = 0;
  int i = 0;
  int len = strlen(str);
  while (i < len) {
    unsigned char c = (unsigned char)str[i];
    if (c >= 0xE0 && c <= 0xEF) {
      count++;
      i += 3;
    } else {
      i++;
    }
  }
  return count > 0 ? count : 1;
}

// Fast 4-bit alpha blend between bg and fg RGB565 colors (alpha = 0..15)
uint16_t blendRgb565(uint16_t bg, uint16_t fg, uint8_t alpha4) {
  if (alpha4 == 0) return bg;
  if (alpha4 >= 15) return fg;
  uint8_t inv = 15 - alpha4;
  uint8_t bgR = (bg >> 11) & 0x1F, bgG = (bg >> 5) & 0x3F, bgB = bg & 0x1F;
  uint8_t fgR = (fg >> 11) & 0x1F, fgG = (fg >> 5) & 0x3F, fgB = fg & 0x1F;
  uint8_t r = (fgR * alpha4 + bgR * inv) / 15;
  uint8_t g = (fgG * alpha4 + bgG * inv) / 15;
  uint8_t b = (fgB * alpha4 + bgB * inv) / 15;
  return ((uint16_t)r << 11) | ((uint16_t)g << 5) | b;
}

uint32_t utf8ToCodepoint(const char* s) {
  uint8_t b0 = (uint8_t)s[0], b1 = (uint8_t)s[1], b2 = (uint8_t)s[2];
  return ((uint32_t)(b0 & 0x0F) << 12) | ((uint32_t)(b1 & 0x3F) << 6) | (b2 & 0x3F);
}

bool drawSmoothHanziGlyphFromSD(int x, int y, uint32_t cp, uint16_t fgColor, uint16_t bgColor, int targetSize) {
  const char* path = nullptr;
  uint32_t count = 0;
  int fontSize = 0;

  if (targetSize >= 48 && sdHasFont48) {
    path = "/fonts/hanzi48.bin";
    count = sdFont48Count;
    fontSize = 48;
  } else if (sdHasFont32) {
    path = "/fonts/hanzi32.bin";
    count = sdFont32Count;
    fontSize = 32;
  } else if (sdHasFont48) {
    path = "/fonts/hanzi48.bin";
    count = sdFont48Count;
    fontSize = 48;
  } else {
    return false;
  }

  File f = SD.open(path, FILE_READ);
  if (!f) return false;

  // Binary search sorted uint32 codepoint index at byte offset 12
  int32_t lo = 0, hi = (int32_t)count - 1, found = -1;
  while (lo <= hi) {
    int32_t mid = lo + ((hi - lo) >> 1);
    f.seek(12 + (uint32_t)mid * 4);
    uint32_t midCp = 0;
    if (f.read((uint8_t*)&midCp, 4) != 4) break;
    if (midCp == cp) { found = mid; break; }
    if (midCp < cp) lo = mid + 1;
    else hi = mid - 1;
  }

  if (found < 0) {
    f.close();
    return false;
  }

  uint32_t glyphBytes = (uint32_t)(fontSize * fontSize) / 2;
  uint32_t dataOffset = 12 + count * 4 + (uint32_t)found * glyphBytes;
  f.seek(dataOffset);
  size_t got = f.read(sdGlyphBuf, glyphBytes);
  f.close();
  if (got != glyphBytes) return false;

  uint16_t rowBuf[48];
  for (int r = 0; r < fontSize; r++) {
    int base = (r * fontSize) >> 1;
    for (int col = 0; col < fontSize; col += 2) {
      uint8_t packed = sdGlyphBuf[base + (col >> 1)];
      rowBuf[col]     = blendRgb565(bgColor, fgColor, packed >> 4);
      rowBuf[col + 1] = blendRgb565(bgColor, fgColor, packed & 0x0F);
    }
    tft.drawRGBBitmap(x, y + r, rowBuf, fontSize, 1);
  }
  return true;
}

bool loadWordByIndex(int idx, LoadedWord& out) {
  int total = getTotalWordsCount();
  if (total <= 0) return false;
  idx = ((idx % total) + total) % total;

  if (sdHasVocab && idx < (int)sdTotalWords) {
    File fIdx = SD.open("/vocab/tocfl8000.idx", FILE_READ);
    if (fIdx) {
      fIdx.seek(4 + (uint32_t)idx * 4);
      uint32_t lineOff = 0;
      bool ok = (fIdx.read((uint8_t*)&lineOff, 4) == 4);
      fIdx.close();
      if (ok) {
        File fTsv = SD.open("/vocab/tocfl8000.tsv", FILE_READ);
        if (fTsv) {
          fTsv.seek(lineOff);
          String line = fTsv.readStringUntil('\n');
          fTsv.close();
          line.trim();
          int t1 = line.indexOf('\t');
          int t2 = (t1 >= 0) ? line.indexOf('\t', t1 + 1) : -1;
          int t3 = (t2 >= 0) ? line.indexOf('\t', t2 + 1) : -1;
          int t4 = (t3 >= 0) ? line.indexOf('\t', t3 + 1) : -1;
          if (t1 >= 0 && t2 >= 0 && t3 >= 0) {
            out.stage     = line.substring(0, t1);
            out.hanzi     = line.substring(t1 + 1, t2);
            out.pinyin    = line.substring(t2 + 1, t3);
            out.english   = (t4 >= 0) ? line.substring(t3 + 1, t4) : line.substring(t3 + 1);
            out.exampleEn = (t4 >= 0) ? line.substring(t4 + 1) : String("TOCFL 8000 (SD)");
            return true;
          }
        }
      }
    }
  }

  const Word& w = CURRICULUM_WORDS[idx % TOTAL_WORDS];
  out.stage     = w.stage;
  out.hanzi     = w.hanzi;
  out.pinyin    = w.pinyin;
  out.english   = w.english;
  out.exampleEn = w.exampleEn;
  return true;
}

void saveProgressToSD() {
  if (!sdAvailable) return;
  File f = SD.open("/progress.json", FILE_WRITE);
  if (!f) return;
  f.printf("{\"xp\":%d,\"streak\":%d,\"wordIdx\":%d,\"quizScore\":%d}\n",
           xpPoints, streakDays, currentWordIdx, quizScore);
  f.close();
}

void initSdCard() {
  pinMode(SD_CS, OUTPUT);
  digitalWrite(SD_CS, HIGH);
  if (!SD.begin(SD_CS)) {
    Serial.println("[SD] No microSD card detected (using built-in 72 words & fonts).");
    sdAvailable = false;
    return;
  }
  sdAvailable = true;
  Serial.println("[SD] microSD card mounted!");

  // Check 8,000-word vocabulary index
  if (SD.exists("/vocab/tocfl8000.idx") && SD.exists("/vocab/tocfl8000.tsv")) {
    File f = SD.open("/vocab/tocfl8000.idx", FILE_READ);
    if (f && f.read((uint8_t*)&sdTotalWords, 4) == 4 && sdTotalWords > 0) {
      sdHasVocab = true;
      Serial.printf("[SD] Loaded TOCFL vocabulary pack: %u words\n", sdTotalWords);
    }
    if (f) f.close();
  }

  // Check smooth 32x32 anti-aliased font
  if (SD.exists("/fonts/hanzi32.bin")) {
    File f = SD.open("/fonts/hanzi32.bin", FILE_READ);
    char magic[4];
    uint16_t sz = 0, bpp = 0;
    if (f && f.read((uint8_t*)magic, 4) == 4 && memcmp(magic, "PQF4", 4) == 0 &&
        f.read((uint8_t*)&sz, 2) == 2 && f.read((uint8_t*)&bpp, 2) == 2 &&
        f.read((uint8_t*)&sdFont32Count, 4) == 4 && sz == 32 && bpp == 4) {
      sdHasFont32 = true;
      Serial.printf("[SD] Smooth 32x32 font ready (%u glyphs)\n", sdFont32Count);
    }
    if (f) f.close();
  }

  // Check smooth 48x48 anti-aliased font
  if (SD.exists("/fonts/hanzi48.bin")) {
    File f = SD.open("/fonts/hanzi48.bin", FILE_READ);
    char magic[4];
    uint16_t sz = 0, bpp = 0;
    if (f && f.read((uint8_t*)magic, 4) == 4 && memcmp(magic, "PQF4", 4) == 0 &&
        f.read((uint8_t*)&sz, 2) == 2 && f.read((uint8_t*)&bpp, 2) == 2 &&
        f.read((uint8_t*)&sdFont48Count, 4) == 4 && sz == 48 && bpp == 4) {
      sdHasFont48 = true;
      Serial.printf("[SD] Smooth 48x48 font ready (%u glyphs)\n", sdFont48Count);
    }
    if (f) f.close();
  }
}

// ================= SMOOTH PROPORTIONAL TYPOGRAPHY, HD HANZI & VECTOR ICONS =================
void drawSmoothText(int x, int y, const char* text, uint16_t color, const GFXfont* font = &FreeSans9pt7b) {
  tft.setFont(font);
  tft.setTextSize(1);
  tft.setTextColor(color);
  tft.setCursor(x, y);
  tft.print(text);
  tft.setFont(NULL);
}

void drawCenteredSmoothText(int cx, int baselineY, const char* text, uint16_t color, const GFXfont* font = &FreeSans9pt7b) {
  tft.setFont(font);
  tft.setTextSize(1);
  int16_t x1, y1;
  uint16_t w, h;
  tft.getTextBounds(text, 0, baselineY, &x1, &y1, &w, &h);
  tft.setTextColor(color);
  tft.setCursor(cx - (int)(w / 2) - x1, baselineY);
  tft.print(text);
  tft.setFont(NULL);
}

// Crisp compact text (5x7 @ 1x = razor-sharp small subtitles, badges, and dictionary rows)
void drawSmallText(int x, int y, const char* text, uint16_t color) {
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(color);
  tft.setCursor(x, y);
  tft.print(text);
}

void drawCenteredSmallText(int cx, int y, const char* text, uint16_t color) {
  tft.setFont(NULL);
  tft.setTextSize(1);
  int w = strlen(text) * 6;
  tft.setTextColor(color);
  tft.setCursor(cx - (w / 2), y);
  tft.print(text);
}

// Crisp vector Wi-Fi symbol (3 arcs + center dot)
void drawWifiIcon(int cx, int cy, uint16_t color) {
  // Bottom dot
  tft.fillCircle(cx, cy + 5, 1, color);
  // 3 concentric upward arcs using symmetric pixel offsets
  const int radii[3] = {4, 7, 10};
  for (int ri = 0; ri < 3; ri++) {
    int r = radii[ri];
    for (int deg = -48; deg <= 48; deg += 4) {
      float rad = deg * 0.0174533f;
      int px = cx + (int)roundf(sinf(rad) * r);
      int py = (cy + 5) - (int)roundf(cosf(rad) * r);
      tft.drawPixel(px, py, color);
      if (ri > 0) tft.drawPixel(px, py - 1, color);
    }
  }
}

// Crisp vector Bluetooth rune symbol
void drawBluetoothIcon(int cx, int cy, uint16_t color) {
  // Vertical spine
  tft.drawFastVLine(cx, cy - 6, 13, color);
  // Upper triangle
  tft.drawLine(cx, cy - 6, cx + 4, cy - 3, color);
  tft.drawLine(cx + 4, cy - 3, cx, cy, color);
  // Lower triangle
  tft.drawLine(cx, cy, cx + 4, cy + 3, color);
  tft.drawLine(cx + 4, cy + 3, cx, cy + 6, color);
  // Left diagonal tails
  tft.drawLine(cx - 4, cy - 3, cx, cy, color);
  tft.drawLine(cx - 4, cy + 3, cx, cy, color);
}

#if HAS_HD_CHINESE_FONT
// Renders true 32x32 4-bit anti-aliased TrueType Hanzi from PROGMEM (matches PanQuest.html font!)
void drawHdGlyph32Scaled(int x, int y, const uint8_t* progData, uint16_t fgColor, uint16_t bgColor, int targetSize) {
  int sz = min(targetSize, 160);
  uint16_t rowBuf[160];
  if (sz == HD_GLYPH_SIZE) {
    for (int r = 0; r < HD_GLYPH_SIZE; r++) {
      int base = (r * HD_GLYPH_SIZE) >> 1;
      for (int c = 0; c < HD_GLYPH_SIZE; c += 2) {
        uint8_t packed = pgm_read_byte(&progData[base + (c >> 1)]);
        rowBuf[c]     = blendRgb565(bgColor, fgColor, packed >> 4);
        rowBuf[c + 1] = blendRgb565(bgColor, fgColor, packed & 0x0F);
      }
      tft.drawRGBBitmap(x, y + r, rowBuf, HD_GLYPH_SIZE, 1);
    }
    return;
  }
  float inv = (float)HD_GLYPH_SIZE / (float)sz;
  for (int oy = 0; oy < sz; oy++) {
    int sy = min(HD_GLYPH_SIZE - 1, (int)(oy * inv));
    int base = (sy * HD_GLYPH_SIZE) >> 1;
    for (int ox = 0; ox < sz; ox++) {
      int sx = min(HD_GLYPH_SIZE - 1, (int)(ox * inv));
      uint8_t packed = pgm_read_byte(&progData[base + (sx >> 1)]);
      uint8_t a4 = (sx & 1) ? (packed & 0x0F) : (packed >> 4);
      rowBuf[ox] = blendRgb565(bgColor, fgColor, a4);
    }
    tft.drawRGBBitmap(x, y + oy, rowBuf, sz, 1);
  }
}
#endif

// Draws Traditional Chinese text at exact pixel size (uses HD TrueType Flash font -> SD font -> crisp 16x16 fallback)
void drawChineseTextPx(int x, int y, const char* str, uint16_t color, int targetPx, uint16_t bgColor = 0xFFFF) {
  int curX = x;
  int curY = y;
  int i = 0;
  int len = strlen(str);
  int gap = (targetPx >= 40) ? 6 : (targetPx >= 24 ? 4 : 2);

  while (i < len) {
    unsigned char c = (unsigned char)str[i];
    if (c >= 0xE0 && c <= 0xEF && (i + 2 < len)) {
      char utfChar[4] = { str[i], str[i+1], str[i+2], '\0' };
      uint32_t cp = utf8ToCodepoint(utfChar);
      bool drew = false;

      // 1. Prefer smooth 4-bit anti-aliased SD TrueType font (if microSD pack is mounted)
      if ((targetPx >= 40 && sdHasFont48) || (targetPx <= 36 && sdHasFont32)) {
        drew = drawSmoothHanziGlyphFromSD(curX, curY, cp, color, bgColor, targetPx);
      }

      // 2. Otherwise use baked-in HD 32x32 TrueType Flash font (generate_hd_fonts.py -> chinese_fonts_hd.h)
      #if HAS_HD_CHINESE_FONT
      if (!drew) {
        const uint8_t* hd = findHdGlyph32(cp);
        if (hd) {
          drawHdGlyph32Scaled(curX, curY, hd, color, bgColor, targetPx);
          drew = true;
        }
      }
      #endif

      // 3. Crisp 16x16 bitmap fallback (sharp edges, zero blur!)
      if (!drew) {
        const uint16_t* glyph = findCustomGlyph(utfChar);
        if (glyph) {
          if (targetPx <= 16) {
            for (int r = 0; r < 16; r++) {
              uint16_t row = glyph[r];
              for (int col = 0; col < 16; col++) {
                if (row & (0x8000 >> col)) tft.drawPixel(curX + col, curY + r, color);
              }
            }
          } else {
            int sz = min(targetPx, 160);
            uint16_t rowBuf[160];
            for (int oy = 0; oy < sz; oy++) {
              int r = (oy * 16) / sz;
              uint16_t row = glyph[r];
              for (int ox = 0; ox < sz; ox++) {
                int col = (ox * 16) / sz;
                rowBuf[ox] = (row & (0x8000 >> col)) ? color : bgColor;
              }
              tft.drawRGBBitmap(curX, curY + oy, rowBuf, sz, 1);
            }
          }
        } else {
          tft.drawRoundRect(curX, curY, targetPx, targetPx, 3, color);
        }
      }

      curX += targetPx + gap;
      i += 3;
    } else {
      i++;
    }
  }
}

void drawChineseText(int x, int y, const char* str, uint16_t color, int scale = 2, uint16_t bgColor = 0xFFFF) {
  drawChineseTextPx(x, y, str, color, 16 * scale, bgColor);
}

// Draws a thick line for smooth calligraphy strokes
void drawThickLine(int x0, int y0, int x1, int y1, int radius, uint16_t color) {
  int dx = abs(x1 - x0);
  int dy = abs(y1 - y0);
  int steps = max(dx, dy);
  if (steps == 0) {
    tft.fillCircle(x0, y0, radius, color);
    return;
  }
  for (int s = 0; s <= steps; s += 2) {
    int px = x0 + (x1 - x0) * s / steps;
    int py = y0 + (y1 - y0) * s / steps;
    tft.fillCircle(px, py, radius, color);
  }
}

// ================= ANIMATED INTRO SCREEN =================
void showIntroScreen() {
  tft.fillScreen(COLOR_BG);

  int cx = 120;
  int cy = 124;

  // Panda Mascot
  tft.fillCircle(cx, cy - 10, 36, ILI9341_WHITE);
  tft.drawCircle(cx, cy - 10, 36, COLOR_TEXT_DARK);
  tft.fillCircle(cx - 28, cy - 42, 14, 0x1946);
  tft.fillCircle(cx + 28, cy - 42, 14, 0x1946);
  tft.fillCircle(cx - 14, cy - 14, 9, 0x1946);
  tft.fillCircle(cx + 14, cy - 14, 9, 0x1946);
  tft.fillCircle(cx - 13, cy - 15, 3, ILI9341_WHITE);
  tft.fillCircle(cx + 13, cy - 15, 3, ILI9341_WHITE);
  tft.fillTriangle(cx - 4, cy - 2, cx + 4, cy - 2, cx, cy + 3, 0x1946);
  tft.drawFastHLine(cx - 6, cy + 8, 12, 0x1946);

  // Smooth Serif Brand Title: "PanQuest" (matched to website Fraunces lockup)
  drawCenteredSmoothText(cx, cy + 62, "PanQuest", COLOR_GREEN, &FreeSerifBold12pt7b);
  drawCenteredSmoothText(cx, cy + 84, "Chinese Studio", COLOR_TEXT_MUTED, &FreeSans9pt7b);

  for (int dot = 0; dot < 3; dot++) {
    tft.fillCircle(cx - 16 + (dot * 16), cy + 106, 3, COLOR_GREEN);
    delay(260);
  }
  delay(260);
}

// ================= CLEAN EDITORIAL HEADER (SMALLER FONT + WIFI & BLUETOOTH ICONS) =================
void drawHeader() {
  tft.fillRect(0, 0, 240, 38, COLOR_BG);
  tft.drawFastHLine(0, 38, 240, COLOR_BORDER);

  // Clean smaller Serif Brand Lockup on Left ("PanQuest")
  drawSmoothText(10, 25, "PanQuest", COLOR_GREEN, &FreeSerifBold9pt7b);

  // Theme Toggle Pill (x = 136..166, y = 7..31) — switches Light / Night Mode
  tft.fillRoundRect(136, 7, 30, 24, 7, COLOR_CARD);
  tft.drawRoundRect(136, 7, 30, 24, 7, COLOR_BORDER);
  if (isDarkTheme) {
    tft.fillCircle(151, 19, 4, COLOR_ORANGE);
    tft.drawPixel(151, 12, COLOR_ORANGE);
    tft.drawPixel(151, 26, COLOR_ORANGE);
    tft.drawPixel(144, 19, COLOR_ORANGE);
    tft.drawPixel(158, 19, COLOR_ORANGE);
  } else {
    tft.fillCircle(151, 19, 5, COLOR_TEXT_DARK);
    tft.fillCircle(154, 17, 4, COLOR_CARD);
  }

  // Top-Right Navigation Button or Vector Wi-Fi & Bluetooth Icons (x = 172..232, y = 7..31)
  if (currentMode != MODE_MENU) {
    tft.fillRoundRect(172, 7, 60, 24, 7, COLOR_CARD);
    tft.drawRoundRect(172, 7, 60, 24, 7, COLOR_BORDER);
    drawCenteredSmallText(202, 16, "MENU", COLOR_TEXT_DARK);
  } else {
    // Wi-Fi Symbol Pill (x = 172..200)
    bool wifiOn = (WiFi.status() == WL_CONNECTED);
    tft.fillRoundRect(172, 7, 28, 24, 7, wifiOn ? COLOR_GREEN : COLOR_CARD);
    if (!wifiOn) tft.drawRoundRect(172, 7, 28, 24, 7, COLOR_BORDER);
    drawWifiIcon(186, 19, wifiOn ? ILI9341_WHITE : COLOR_TEXT_MUTED);

    // Bluetooth Symbol Pill (x = 204..232)
    tft.fillRoundRect(204, 7, 28, 24, 7, bleClientConnected ? COLOR_TEAL : COLOR_CARD);
    if (!bleClientConnected) tft.drawRoundRect(204, 7, 28, 24, 7, COLOR_BORDER);
    drawBluetoothIcon(218, 19, bleClientConnected ? ILI9341_WHITE : COLOR_TEXT_MUTED);
  }
}

// ================= HOME MENU (CLEAN 5-MODE GRID — NO EXTRA TITLE BANNER) =================
void drawMainMenu() {
  tft.fillRect(0, 39, 240, 281, COLOR_BG);

  // Row 1 Left: Flashcards (x=12..116, y=50..130) — Terracotta
  tft.fillRoundRect(12, 50, 104, 80, 12, COLOR_BLUE);
  drawCenteredSmoothText(64, 86, "Cards", ILI9341_WHITE, &FreeSansBold9pt7b);
  drawCenteredSmallText(64, 102, "TOCFL Deck", ILI9341_WHITE);

  // Row 1 Right: Write Hanzi (x=124..228, y=50..130) — Sage Green
  tft.fillRoundRect(124, 50, 104, 80, 12, COLOR_GREEN);
  drawCenteredSmoothText(176, 86, "Tracing", ILI9341_WHITE, &FreeSansBold9pt7b);
  drawCenteredSmallText(176, 102, "Stroke Pad", ILI9341_WHITE);

  // Row 2 Left: Dialogues (x=12..116, y=140..220) — Taiwan Jade / Teal
  tft.fillRoundRect(12, 140, 104, 80, 12, COLOR_TEAL);
  drawCenteredSmoothText(64, 176, "Dialogue", ILI9341_WHITE, &FreeSansBold9pt7b);
  drawCenteredSmallText(64, 192, "Lessons", ILI9341_WHITE);

  // Row 2 Right: Dictionary (x=124..228, y=140..220) — Deep Matcha
  tft.fillRoundRect(124, 140, 104, 80, 12, COLOR_PURPLE);
  drawCenteredSmoothText(176, 176, "Dictionary", ILI9341_WHITE, &FreeSans9pt7b);
  drawCenteredSmallText(176, 192, "Novice - B2", ILI9341_WHITE);

  // Row 3 Full-Width: Practice Quiz (x=12..228, y=232..306)
  tft.fillRoundRect(12, 232, 216, 74, 12, COLOR_CARD);
  tft.drawRoundRect(12, 232, 216, 74, 12, COLOR_GREEN);
  drawCenteredSmoothText(120, 266, "Practice Quiz", COLOR_GREEN, &FreeSansBold9pt7b);
  drawCenteredSmallText(120, 282, "Test your vocabulary", COLOR_TEXT_MUTED);
}

// ================= CLEAN KINDLE FLASHCARD (SMOOTH FONTS & ANTI-ALIASED HANZI) =================
void drawFlashcard() {
  LoadedWord lw;
  loadWordByIndex(currentWordIdx, lw);
  const char* dispStage  = useSyncedCard ? syncedCardStage.c_str()   : lw.stage.c_str();
  const char* dispHanzi  = useSyncedCard ? syncedCardHanzi.c_str()   : lw.hanzi.c_str();
  const char* dispPinyin = useSyncedCard ? syncedCardPinyin.c_str()  : lw.pinyin.c_str();
  const char* dispEng    = useSyncedCard ? syncedCardEnglish.c_str() : lw.english.c_str();

  int cardW = 216;
  int cardH = 204;
  int cx = 120;
  int cardX = cx - (cardW / 2);
  int cardY = 48;

  // Clear content area below header
  tft.fillRect(0, 39, 240, 281, COLOR_BG);
  tft.fillRoundRect(cardX, cardY, cardW, cardH, 12, COLOR_CARD);
  tft.drawRoundRect(cardX, cardY, cardW, cardH, 12, COLOR_BORDER);

  // Stage Badge (clean smaller text)
  tft.fillRoundRect(cardX + 10, cardY + 10, 64, 18, 5, COLOR_GREEN);
  drawCenteredSmallText(cardX + 42, cardY + 15, dispStage, ILI9341_WHITE);

  // Word Counter
  char cntBuf[20];
  snprintf(cntBuf, sizeof(cntBuf), "%d/%d", currentWordIdx + 1, getTotalWordsCount());
  drawSmallText(cardX + cardW - 44, cardY + 15, cntBuf, COLOR_TEXT_MUTED);

  if (!isFlipped) {
    // FRONT CARD: CRISP LARGE CHINESE
    int chars = getHanziCharCount(dispHanzi);
    int pxSize = (chars > 2) ? 32 : 48;
    int gap = (pxSize >= 40) ? 6 : 4;
    int totalPx = (chars * pxSize) + ((chars - 1) * gap);
    int startX = cx - (totalPx / 2);
    int startY = cardY + (pxSize >= 40 ? 68 : 78);

    drawChineseTextPx(startX, startY, dispHanzi, COLOR_TEXT_DARK, pxSize, COLOR_CARD);
    drawCenteredSmallText(cx, cardY + 182, "Tap card to flip", COLOR_TEXT_MUTED);
  } else {
    // BACK CARD: CHINESE + PINYIN + MEANING
    int chars = getHanziCharCount(dispHanzi);
    int totalPx = (chars * 32) + ((chars - 1) * 4);
    int startX = cx - (totalPx / 2);
    drawChineseTextPx(startX, cardY + 38, dispHanzi, COLOR_TEXT_DARK, 32, COLOR_CARD);

    tft.drawFastHLine(cardX + 20, cardY + 80, cardW - 40, COLOR_BORDER);

    drawCenteredSmoothText(cx, cardY + 108, dispPinyin, COLOR_TEAL, &FreeSansBold9pt7b);

    char engShort[32];
    strncpy(engShort, dispEng, 30);
    engShort[30] = '\0';
    drawCenteredSmallText(cx, cardY + 130, engShort, COLOR_TEXT_DARK);
    drawCenteredSmallText(cx, cardY + 178, "Synced with PanQuest", COLOR_TEXT_MUTED);
  }

  // BOTTOM BUTTONS (Prev / Flip / Next)
  tft.fillRoundRect(12, 266, 56, 40, 9, COLOR_CARD);
  tft.drawRoundRect(12, 266, 56, 40, 9, COLOR_BORDER);
  drawCenteredSmallText(40, 282, "< PREV", COLOR_TEXT_DARK);

  tft.fillRoundRect(76, 266, 88, 40, 9, COLOR_GREEN);
  drawCenteredSmallText(120, 282, isFlipped ? "FRONT" : "FLIP", ILI9341_WHITE);

  tft.fillRoundRect(172, 266, 56, 40, 9, COLOR_CARD);
  tft.drawRoundRect(172, 266, 56, 40, 9, COLOR_BORDER);
  drawCenteredSmallText(200, 282, "NEXT >", COLOR_TEXT_DARK);
}

// ================= HANZI WRITING PRACTICE MODE =================
void showWriteStatus(const char* msg, uint16_t color) {
  tft.fillRect(0, 252, 240, 18, COLOR_BG);
  drawCenteredSmallText(120, 257, msg, color);
}

void drawWriteCanvas(bool showNextHint) {
  const CharStrokes& cs = STROKE_DATABASE[writeCharIdx];

  // Clear Tian-Zi-Ge writing box
  tft.fillRect(BOX_X, BOX_Y, BOX_SIZE, BOX_SIZE, COLOR_CARD);
  tft.drawRect(BOX_X, BOX_Y, BOX_SIZE, BOX_SIZE, COLOR_BORDER);

  // Draw dashed Tian-Zi-Ge guidelines (center cross + diagonals)
  int midX = BOX_X + BOX_SIZE / 2;
  int midY = BOX_Y + BOX_SIZE / 2;
  for (int i = 4; i < BOX_SIZE - 4; i += 8) {
    tft.drawFastHLine(BOX_X + i, midY, 4, COLOR_GRID);
    tft.drawFastVLine(midX, BOX_Y + i, 4, COLOR_GRID);
    tft.drawPixel(BOX_X + i, BOX_Y + i, COLOR_GRID);
    tft.drawPixel(BOX_X + BOX_SIZE - 1 - i, BOX_Y + i, COLOR_GRID);
  }

  // Smooth anti-aliased 144x144 ghost guide (only when Guide mode is ON)
  if (writeShowGuide || showNextHint) {
    int ghostScale = 9;
    int ghostOffset = (BOX_SIZE - (16 * ghostScale)) / 2;
    drawChineseText(BOX_X + ghostOffset, BOX_Y + ghostOffset, cs.utf8, COLOR_GHOST, ghostScale, COLOR_CARD);
  }

  // Re-draw all previously completed strokes using the user's ACTUAL handwritten paths!
  for (int i = 0; i < currentStrokeIdx && i < MAX_SAVED_STROKES; i++) {
    const SavedStroke& st = userStrokes[i];
    if (st.count == 1) {
      tft.fillCircle(BOX_X + st.px[0], BOX_Y + st.py[0], 3, COLOR_INK);
    } else if (st.count > 1) {
      for (int k = 1; k < st.count; k++) {
        drawThickLine(BOX_X + st.px[k - 1], BOX_Y + st.py[k - 1],
                      BOX_X + st.px[k],     BOX_Y + st.py[k], 3, COLOR_INK);
      }
    }
  }

  // Draw subtle guide for the next expected stroke
  if (!charCompleted && currentStrokeIdx < cs.totalStrokes && (writeShowGuide || showNextHint)) {
    const StrokeVector& sv = cs.strokes[currentStrokeIdx];
    int sx = BOX_X + (sv.x1 * BOX_SIZE) / 100;
    int sy = BOX_Y + (sv.y1 * BOX_SIZE) / 100;
    int ex = BOX_X + (sv.x2 * BOX_SIZE) / 100;
    int ey = BOX_Y + (sv.y2 * BOX_SIZE) / 100;

    if (showNextHint) {
      if (sv.mx != 0 || sv.my != 0) {
        int mx = BOX_X + (sv.mx * BOX_SIZE) / 100;
        int my = BOX_Y + (sv.my * BOX_SIZE) / 100;
        tft.drawLine(sx, sy, mx, my, COLOR_TEAL);
        tft.drawLine(mx, my, ex, ey, COLOR_TEAL);
      } else {
        tft.drawLine(sx, sy, ex, ey, COLOR_TEAL);
      }
      tft.drawCircle(ex, ey, 4, COLOR_TEAL);
    }
    tft.fillCircle(sx, sy, 5, COLOR_ORANGE);
    tft.drawCircle(sx, sy, 6, COLOR_CARD);
  }
}

void drawWriteButtons() {
  // Left: Clear
  tft.fillRoundRect(12, 274, 66, 36, 9, COLOR_CARD);
  tft.drawRoundRect(12, 274, 66, 36, 9, COLOR_BORDER);
  drawCenteredSmallText(45, 289, "CLEAR", COLOR_TEXT_DARK);

  // Center: Hint / Peek
  tft.fillRoundRect(86, 274, 68, 36, 9, COLOR_TEAL);
  drawCenteredSmallText(120, 289, writeShowGuide ? "HINT" : "PEEK", ILI9341_WHITE);

  // Right: Next >
  uint16_t nextBg = charCompleted ? COLOR_GREEN : COLOR_CARD;
  uint16_t nextFg = charCompleted ? ILI9341_WHITE : COLOR_TEXT_MUTED;
  tft.fillRoundRect(162, 274, 66, 36, 9, nextBg);
  if (!charCompleted) tft.drawRoundRect(162, 274, 66, 36, 9, COLOR_BORDER);
  drawCenteredSmallText(195, 289, "NEXT >", nextFg);
}

void drawWriteScreen() {
  const CharStrokes& cs = STROKE_DATABASE[writeCharIdx];

  // Clear content area below header
  tft.fillRect(0, 39, 240, 281, COLOR_BG);

  // Sample Chinese Character tile (top-left)
  tft.fillRoundRect(12, 43, 28, 26, 6, COLOR_CARD);
  tft.drawRoundRect(12, 43, 28, 26, 6, COLOR_BORDER);
  drawChineseTextPx(18, 48, cs.utf8, COLOR_TEXT_DARK, 16, COLOR_CARD);

  // Pinyin + Stroke count (smaller crisp text)
  char infoBuf[28];
  snprintf(infoBuf, sizeof(infoBuf), "%s (%d/%d)", cs.pinyin,
           min(currentStrokeIdx + (charCompleted ? 0 : 1), (int)cs.totalStrokes),
           cs.totalStrokes);
  drawSmoothText(46, 58, infoBuf, COLOR_TEXT_DARK, &FreeSans9pt7b);
  drawSmallText(46, 63, cs.meaning, COLOR_TEXT_MUTED);

  // With Guide / Memory Toggle Pill (top-right of info bar: x=172..228, y=44..68)
  tft.fillRoundRect(172, 44, 56, 24, 7, writeShowGuide ? COLOR_GREEN : COLOR_CARD);
  if (!writeShowGuide) tft.drawRoundRect(172, 44, 56, 24, 7, COLOR_BORDER);
  drawCenteredSmallText(200, 53, writeShowGuide ? "GUIDE" : "MEMORY", writeShowGuide ? ILI9341_WHITE : COLOR_TEXT_MUTED);

  drawWriteCanvas(false);

  if (charCompleted) {
    showWriteStatus("Completed! Tap NEXT >", COLOR_GREEN);
  } else {
    showWriteStatus(writeShowGuide ? "Trace from the orange dot" : "Write from memory", COLOR_TEXT_MUTED);
  }

  drawWriteButtons();
}

// Validates the user's drawn stroke against the expected stroke vector
bool validateDrawnStroke(int sx, int sy, int ex, int ey) {
  const CharStrokes& cs = STROKE_DATABASE[writeCharIdx];
  if (currentStrokeIdx >= cs.totalStrokes) return false;

  // Convert pixel coordinates to 0..100 normalized box coordinates
  int nsx = ((sx - BOX_X) * 100) / BOX_SIZE;
  int nsy = ((sy - BOX_Y) * 100) / BOX_SIZE;
  int nex = ((ex - BOX_X) * 100) / BOX_SIZE;
  int ney = ((ey - BOX_Y) * 100) / BOX_SIZE;

  const StrokeVector& exp = cs.strokes[currentStrokeIdx];

  // Calculate start & end distances in normalized 0..100 space
  int startDist = abs(nsx - exp.x1) + abs(nsy - exp.y1);
  int endDist   = abs(nex - exp.x2) + abs(ney - exp.y2);

  // Check stroke direction matches (dot product > 0)
  int expDx = (int)exp.x2 - (int)exp.x1;
  int expDy = (int)exp.y2 - (int)exp.y1;
  int usrDx = nex - nsx;
  int usrDy = ney - nsy;
  int dot   = (expDx * usrDx) + (expDy * usrDy);

  // Forgiving thresholds for resistive touchscreens while rejecting wrong strokes/reverse order
  bool startOk = (startDist <= 38);
  bool endOk   = (endDist <= 45);
  bool dirOk   = (dot > 80); // Must move generally in the right stroke direction

  return startOk && endOk && dirOk;
}

void finishActiveStroke() {
  isDrawingStroke = false;
  if (strokePointCount < 2 || charCompleted) return;

  const CharStrokes& cs = STROKE_DATABASE[writeCharIdx];

  if (validateDrawnStroke(strokeStartX, strokeStartY, strokeLastX, strokeLastY)) {
    // CORRECT STROKE: save the user's exact handwritten stroke and advance!
    SavedStroke completedSt = activeStroke;
    if (currentStrokeIdx < MAX_SAVED_STROKES) {
      userStrokes[currentStrokeIdx] = activeStroke;
    }
    activeStroke.count = 0;
    currentStrokeIdx++;
    if (currentStrokeIdx >= cs.totalStrokes) {
      charCompleted = true;
      xpPoints += 5;
      lastMasteredChar = String(cs.utf8);
      syncDirty = true;
      drawHeader();
      drawWriteScreen();
      showWriteStatus("Perfect! Tap Next >", COLOR_GREEN);
      notifyBleStrokeEvent(completedSt, true, true);
    } else {
      drawWriteScreen();
      showWriteStatus("Correct! Next stroke", COLOR_GREEN);
      notifyBleStrokeEvent(completedSt, true, false);
    }
  } else {
    // WRONG STROKE: discard only the recent wrong stroke & keep earlier written strokes!
    activeStroke.count = 0;
    showWriteStatus("Wrong stroke! Try again", COLOR_RED);
    delay(350);
    drawWriteCanvas(true); // Replays previous correct handwritten strokes & shows blue hint
    showWriteStatus("Try again from orange dot", COLOR_ORANGE);
  }
}

// ================= PRACTICE QUIZ MODE =================
void setupQuizQuestion(int wordIdx) {
  int total = getTotalWordsCount();
  quizWordIdx = wordIdx % total;
  quizSelectedOpt = -1;
  quizChecked = false;

  // Pick random slot (0..3) for the correct answer
  quizCorrectOpt = (wordIdx * 7 + (int)(millis() & 0x03)) % 4;
  quizOptWordIdx[quizCorrectOpt] = quizWordIdx;

  // Fill the other 3 slots with distinct distractor words
  int step = 3;
  int cand = (quizWordIdx + step) % total;
  for (int i = 0; i < 4; i++) {
    if (i == quizCorrectOpt) continue;
    while (true) {
      bool used = (cand == quizWordIdx);
      for (int j = 0; j < i; j++) {
        if (j != quizCorrectOpt && quizOptWordIdx[j] == cand) used = true;
      }
      if (!used) break;
      cand = (cand + 1) % total;
    }
    quizOptWordIdx[i] = cand;
    cand = (cand + 5) % total;
  }
}

void drawQuizScreen() {
  LoadedWord w;
  loadWordByIndex(quizWordIdx, w);
  tft.fillRect(0, 41, 240, 279, COLOR_BG);

  // Top Quiz Prompt Card (y = 46..118)
  tft.fillRoundRect(12, 46, 216, 72, 12, COLOR_CARD);
  tft.drawRoundRect(12, 46, 216, 72, 12, COLOR_BORDER);

  char qBuf[20], sBuf[20];
  snprintf(qBuf, sizeof(qBuf), "Q %d/%d", quizWordIdx + 1, getTotalWordsCount());
  snprintf(sBuf, sizeof(sBuf), "Score: %d", quizScore);
  drawSmoothText(20, 64, qBuf, COLOR_ORANGE, &FreeSans9pt7b);
  drawSmoothText(146, 64, sBuf, COLOR_GREEN, &FreeSansBold9pt7b);

  // Centered smooth Chinese character(s)
  int chars = getHanziCharCount(w.hanzi.c_str());
  int totalPx = (chars * 32) + ((chars - 1) * 6);
  int startX = 120 - (totalPx / 2);
  drawChineseText(startX, 70, w.hanzi.c_str(), COLOR_TEXT_DARK, 2, COLOR_CARD);

  if (quizChecked) {
    char fbBuf[36];
    snprintf(fbBuf, sizeof(fbBuf), "%s %s", quizSelectedOpt == quizCorrectOpt ? "Correct!" : "Ans:", w.pinyin.c_str());
    drawCenteredSmoothText(120, 114, fbBuf, quizSelectedOpt == quizCorrectOpt ? COLOR_GREEN : COLOR_RED, &FreeSans9pt7b);
  }

  // 4 Multiple-Choice Option Buttons
  int yCoords[4] = {126, 162, 198, 234};
  for (int i = 0; i < 4; i++) {
    uint16_t btnBg = COLOR_CARD;
    uint16_t txtCol = COLOR_TEXT_DARK;

    if (quizChecked) {
      if (i == quizCorrectOpt) {
        btnBg = COLOR_GREEN;
        txtCol = ILI9341_WHITE;
      } else if (i == quizSelectedOpt && quizSelectedOpt != quizCorrectOpt) {
        btnBg = COLOR_RED;
        txtCol = ILI9341_WHITE;
      }
    } else if (i == quizSelectedOpt) {
      btnBg = COLOR_TEAL;
      txtCol = ILI9341_WHITE;
    }

    tft.fillRoundRect(12, yCoords[i], 216, 30, 8, btnBg);
    tft.drawRoundRect(12, yCoords[i], 216, 30, 8, COLOR_BORDER);

    LoadedWord optW;
    loadWordByIndex(quizOptWordIdx[i], optW);
    char label[24];
    strncpy(label, optW.english.c_str(), 22);
    label[22] = '\0';
    drawSmoothText(22, yCoords[i] + 21, label, txtCol, &FreeSans9pt7b);
  }

  // Bottom Action Button (y = 274..312)
  uint16_t actBg = COLOR_CARD;
  uint16_t actFg = COLOR_TEXT_MUTED;
  const char* actLabel = "Select an answer";

  if (quizChecked) {
    actBg = COLOR_TEAL;
    actFg = ILI9341_WHITE;
    actLabel = "Next Question >";
  } else if (quizSelectedOpt >= 0) {
    actBg = COLOR_GREEN;
    actFg = ILI9341_WHITE;
    actLabel = "Check Answer";
  }

  tft.fillRoundRect(12, 274, 216, 38, 10, actBg);
  if (!quizChecked && quizSelectedOpt < 0) tft.drawRoundRect(12, 274, 216, 38, 10, COLOR_BORDER);
  drawCenteredSmoothText(120, 299, actLabel, actFg, &FreeSansBold9pt7b);
}

// ================= INTERACTIVE DIALOGUES MODE (MATCHED TO PANQUEST.HTML) =================
void drawDialogueScreen() {
  const DialogueLesson& les = DIALOGUE_LESSONS[currentDialogueLesson % TOTAL_DIALOGUE_LESSONS];
  const DialogueLine& ln = les.lines[currentDialogueLine % les.lineCount];

  tft.fillRect(0, 41, 240, 279, COLOR_BG);

  // Lesson header pill + lesson switcher
  tft.fillRoundRect(12, 46, 216, 36, 10, COLOR_CARD);
  tft.drawRoundRect(12, 46, 216, 36, 10, COLOR_BORDER);
  char hdrBuf[28];
  snprintf(hdrBuf, sizeof(hdrBuf), "L%d: %s", currentDialogueLesson + 1, les.title);
  drawCenteredSmoothText(120, 69, hdrBuf, COLOR_TEAL, &FreeSansBold9pt7b);

  // Active Dialogue Line Card (highlighted in teal border like website!)
  tft.fillRoundRect(12, 90, 216, 134, 14, COLOR_CARD);
  tft.drawRoundRect(12, 90, 216, 134, 14, COLOR_TEAL);

  // Speaker badge + line counter
  char spkBuf[16];
  snprintf(spkBuf, sizeof(spkBuf), "Speaker %s", ln.speaker);
  tft.fillRoundRect(22, 98, 86, 20, 6, COLOR_TEAL);
  drawCenteredSmoothText(65, 113, spkBuf, ILI9341_WHITE, &FreeSans9pt7b);

  char lnBuf[12];
  snprintf(lnBuf, sizeof(lnBuf), "%d/%d", currentDialogueLine + 1, les.lineCount);
  drawSmoothText(186, 113, lnBuf, COLOR_TEXT_MUTED, &FreeSans9pt7b);

  // Smooth anti-aliased Chinese phrase
  int chars = getHanziCharCount(ln.hanzi);
  int totalPx = (chars * 32) + ((chars - 1) * 6);
  int startX = 120 - (totalPx / 2);
  drawChineseText(startX, 126, ln.hanzi, COLOR_TEXT_DARK, 2, COLOR_CARD);

  if (dialogueShowPinyin) {
    drawCenteredSmoothText(120, 182, ln.pinyin, COLOR_TEAL, &FreeSansBold9pt7b);
  }
  if (dialogueShowEnglish) {
    char enShort[28];
    strncpy(enShort, ln.english, 26);
    enShort[26] = '\0';
    drawCenteredSmoothText(120, 208, enShort, COLOR_TEXT_MUTED, &FreeSans9pt7b);
  }

  // Toggle pills row (y = 232..260): Pinyin / English / Next Lesson
  tft.fillRoundRect(12, 232, 68, 28, 8, dialogueShowPinyin ? COLOR_TEAL : COLOR_CARD);
  if (!dialogueShowPinyin) tft.drawRoundRect(12, 232, 68, 28, 8, COLOR_BORDER);
  drawCenteredSmoothText(46, 251, "Pinyin", dialogueShowPinyin ? ILI9341_WHITE : COLOR_TEXT_MUTED, &FreeSans9pt7b);

  tft.fillRoundRect(86, 232, 68, 28, 8, dialogueShowEnglish ? COLOR_TEAL : COLOR_CARD);
  if (!dialogueShowEnglish) tft.drawRoundRect(86, 232, 68, 28, 8, COLOR_BORDER);
  drawCenteredSmoothText(120, 251, "Eng", dialogueShowEnglish ? ILI9341_WHITE : COLOR_TEXT_MUTED, &FreeSans9pt7b);

  tft.fillRoundRect(160, 232, 68, 28, 8, COLOR_CARD);
  tft.drawRoundRect(160, 232, 68, 28, 8, COLOR_BORDER);
  drawCenteredSmoothText(194, 251, "Unit >", COLOR_TEXT_DARK, &FreeSans9pt7b);

  // Bottom Line Navigation (y = 268..310)
  tft.fillRoundRect(12, 268, 102, 42, 10, COLOR_CARD);
  tft.drawRoundRect(12, 268, 102, 42, 10, COLOR_BORDER);
  drawCenteredSmoothText(63, 295, "< Prev", COLOR_TEXT_DARK, &FreeSansBold9pt7b);

  tft.fillRoundRect(126, 268, 102, 42, 10, COLOR_GREEN);
  drawCenteredSmoothText(177, 295, "Next >", ILI9341_WHITE, &FreeSansBold9pt7b);
}

// ================= SCROLLABLE DICTIONARY (NOVICE 1 -> B2 RECTANGULAR LIST) =================
bool wordMatchesDictLevel(const LoadedWord& lw, int filterIdx) {
  if (filterIdx <= 0 || filterIdx >= TOTAL_DICT_LEVELS) return true;
  String st = lw.stage;
  st.toUpperCase();
  if (filterIdx == 1) return st.indexOf("NOVICE 1") >= 0 || st == "N1" || st == "INTRO" || st == "STAGE 1";
  if (filterIdx == 2) return st.indexOf("NOVICE 2") >= 0 || st == "N2" || st == "STAGE 2";
  if (filterIdx == 3) return st.indexOf("A1") >= 0 || st == "STAGE 3";
  if (filterIdx == 4) return st.indexOf("A2") >= 0;
  if (filterIdx == 5) return st.indexOf("B1") >= 0;
  if (filterIdx == 6) return st.indexOf("B2") >= 0;
  return true;
}

const char* shortLevelBadge(const String& stage) {
  String s = stage;
  s.toUpperCase();
  if (s.indexOf("NOVICE 1") >= 0 || s == "N1") return "N1";
  if (s.indexOf("NOVICE 2") >= 0 || s == "N2") return "N2";
  if (s.indexOf("A1") >= 0) return "A1";
  if (s.indexOf("A2") >= 0) return "A2";
  if (s.indexOf("B1") >= 0) return "B1";
  if (s.indexOf("B2") >= 0) return "B2";
  return "N1";
}

// Collects global word indices matching current level filter (fast in-memory scan of built-in curriculum)
int getDictFilteredIndices(int* outBuf, int maxOut) {
  int count = 0;
  int total = TOTAL_WORDS;
  for (int i = 0; i < total && count < maxOut; i++) {
    LoadedWord lw;
    lw.stage = CURRICULUM_WORDS[i].stage;
    if (wordMatchesDictLevel(lw, dictLevelFilter)) {
      outBuf[count++] = i;
    }
  }
  return count;
}

void drawDictionaryDetailScreen() {
  LoadedWord lw;
  loadWordByIndex(dictWordIdx, lw);

  tft.fillRect(0, 39, 240, 281, COLOR_BG);

  // Detail card
  tft.fillRoundRect(12, 46, 216, 214, 12, COLOR_CARD);
  tft.drawRoundRect(12, 46, 216, 214, 12, COLOR_BORDER);

  // Level badge
  tft.fillRoundRect(22, 56, 62, 18, 5, COLOR_PURPLE);
  drawCenteredSmallText(53, 61, lw.stage.c_str(), ILI9341_WHITE);

  // Large Hanzi (32px / 48px)
  int chars = getHanziCharCount(lw.hanzi.c_str());
  int pxSize = (chars > 2) ? 32 : 44;
  int gap = (pxSize >= 40) ? 6 : 4;
  int totalPx = (chars * pxSize) + ((chars - 1) * gap);
  drawChineseTextPx(120 - (totalPx / 2), 84, lw.hanzi.c_str(), COLOR_TEXT_DARK, pxSize, COLOR_CARD);

  tft.drawFastHLine(24, 138, 192, COLOR_BORDER);

  drawCenteredSmoothText(120, 162, lw.pinyin.c_str(), COLOR_TEAL, &FreeSansBold9pt7b);

  char meanBuf[34];
  strncpy(meanBuf, lw.english.c_str(), 32);
  meanBuf[32] = '\0';
  drawCenteredSmallText(120, 180, meanBuf, COLOR_TEXT_DARK);

  char exBuf[34];
  strncpy(exBuf, lw.exampleEn.c_str(), 32);
  exBuf[32] = '\0';
  drawCenteredSmallText(120, 204, exBuf, COLOR_TEXT_MUTED);

  // Bottom controls: < List | Trace
  tft.fillRoundRect(12, 270, 102, 38, 9, COLOR_CARD);
  tft.drawRoundRect(12, 270, 102, 38, 9, COLOR_BORDER);
  drawCenteredSmallText(63, 285, "< BACK TO LIST", COLOR_TEXT_DARK);

  tft.fillRoundRect(126, 270, 102, 38, 9, COLOR_GREEN);
  drawCenteredSmallText(177, 285, "TRACE HANZI", ILI9341_WHITE);
}

void drawDictionaryScreen() {
  if (dictDetailOpen) {
    drawDictionaryDetailScreen();
    return;
  }

  tft.fillRect(0, 39, 240, 281, COLOR_BG);

  // 1. Level Filter Bar (Novice 1 -> B2): y = 43..65
  // 7 compact chips across 224px (x = 8..232, each 30px wide + 2px gap)
  for (int i = 0; i < TOTAL_DICT_LEVELS; i++) {
    int bx = 8 + i * 32;
    bool active = (i == dictLevelFilter);
    tft.fillRoundRect(bx, 44, 30, 20, 5, active ? COLOR_TEAL : COLOR_CARD);
    if (!active) tft.drawRoundRect(bx, 44, 30, 20, 5, COLOR_BORDER);
    drawCenteredSmallText(bx + 15, 50, DICT_LEVEL_LABELS[i], active ? ILI9341_WHITE : COLOR_TEXT_MUTED);
  }

  // 2. Filtered word list (5 compact stacked rectangles: y = 70..270)
  int filtered[80];
  int totalMatches = getDictFilteredIndices(filtered, 80);
  const int VISIBLE_ROWS = 5;
  int maxScroll = max(0, totalMatches - VISIBLE_ROWS);
  if (dictScrollOffset > maxScroll) dictScrollOffset = maxScroll;
  if (dictScrollOffset < 0) dictScrollOffset = 0;

  for (int r = 0; r < VISIBLE_ROWS; r++) {
    int listIdx = dictScrollOffset + r;
    if (listIdx >= totalMatches) break;

    int globalIdx = filtered[listIdx];
    LoadedWord lw;
    loadWordByIndex(globalIdx, lw);

    int ry = 70 + r * 40;
    // Compact rectangular word row
    tft.fillRoundRect(8, ry, 224, 36, 8, COLOR_CARD);
    tft.drawRoundRect(8, ry, 224, 36, 8, COLOR_BORDER);

    // Left: Crisp 20px Chinese word (1..3 chars fit cleanly)
    int chars = getHanziCharCount(lw.hanzi.c_str());
    int hPx = (chars >= 3) ? 16 : 20;
    drawChineseTextPx(14, ry + (36 - hPx) / 2, lw.hanzi.c_str(), COLOR_TEXT_DARK, hPx, COLOR_CARD);

    // Middle: Pinyin (top, teal) + English meaning (bottom, small crisp text)
    int textX = (chars >= 3) ? 72 : (chars == 2 ? 62 : 42);
    char pyBuf[18];
    strncpy(pyBuf, lw.pinyin.c_str(), 16);
    pyBuf[16] = '\0';
    drawSmallText(textX, ry + 7, pyBuf, COLOR_TEAL);

    char enBuf[22];
    strncpy(enBuf, lw.english.c_str(), 20);
    enBuf[20] = '\0';
    drawSmallText(textX, ry + 20, enBuf, COLOR_TEXT_MUTED);

    // Right: Compact TOCFL Level Badge
    tft.fillRoundRect(202, ry + 10, 24, 16, 4, COLOR_SUBTLE);
    tft.drawRoundRect(202, ry + 10, 24, 16, 4, COLOR_BORDER);
    drawCenteredSmallText(214, ry + 14, shortLevelBadge(lw.stage), COLOR_TEXT_DARK);
  }

  // 3. Bottom Scroll Bar (y = 276..310): Up | Range | Down
  bool canUp = (dictScrollOffset > 0);
  bool canDown = (dictScrollOffset < maxScroll);

  tft.fillRoundRect(8, 276, 68, 34, 8, canUp ? COLOR_CARD : COLOR_SUBTLE);
  tft.drawRoundRect(8, 276, 68, 34, 8, COLOR_BORDER);
  drawCenteredSmallText(42, 289, "^ UP", canUp ? COLOR_TEXT_DARK : COLOR_TEXT_MUTED);

  char rngBuf[22];
  int shownEnd = min(totalMatches, dictScrollOffset + VISIBLE_ROWS);
  snprintf(rngBuf, sizeof(rngBuf), "%d-%d / %d", totalMatches > 0 ? dictScrollOffset + 1 : 0, shownEnd, totalMatches);
  drawCenteredSmallText(120, 289, rngBuf, COLOR_TEXT_MUTED);

  tft.fillRoundRect(164, 276, 68, 34, 8, canDown ? COLOR_GREEN : COLOR_SUBTLE);
  if (!canDown) tft.drawRoundRect(164, 276, 68, 34, 8, COLOR_BORDER);
  drawCenteredSmallText(198, 289, "v DOWN", canDown ? ILI9341_WHITE : COLOR_TEXT_MUTED);
}

void renderScreen() {
  drawHeader();
  if (currentMode == MODE_MENU) {
    drawMainMenu();
  } else if (currentMode == MODE_FLASHCARD) {
    drawFlashcard();
  } else if (currentMode == MODE_WRITE) {
    drawWriteScreen();
  } else if (currentMode == MODE_QUIZ) {
    drawQuizScreen();
  } else if (currentMode == MODE_DIALOGUE) {
    drawDialogueScreen();
  } else if (currentMode == MODE_DICTIONARY) {
    drawDictionaryScreen();
  }
}

// ================= WI-FI + BLUETOOTH (BLE) DUAL SYNC ENGINE =================
const char* getModeName() {
  if (currentMode == MODE_FLASHCARD)  return "FLASHCARD";
  if (currentMode == MODE_WRITE)      return "WRITE";
  if (currentMode == MODE_QUIZ)       return "QUIZ";
  if (currentMode == MODE_DIALOGUE)   return "DIALOGUE";
  if (currentMode == MODE_DICTIONARY) return "DICTIONARY";
  return "MENU";
}

// Lightweight JSON integer extractor (zero external library dependencies)
int jsonGetInt(const String& json, const char* key, int fallback) {
  String needle = String("\"") + key + "\":";
  int idx = json.indexOf(needle);
  if (idx < 0) return fallback;
  idx += needle.length();
  while (idx < (int)json.length() && (json[idx] == ' ' || json[idx] == '\t')) idx++;
  int end = idx;
  if (end < (int)json.length() && json[end] == '-') end++;
  while (end < (int)json.length() && isDigit(json[end])) end++;
  if (end <= idx) return fallback;
  return json.substring(idx, end).toInt();
}

// Lightweight JSON string extractor
String jsonGetString(const String& json, const char* key, const String& fallback = "") {
  String needle = String("\"") + key + "\":\"";
  int idx = json.indexOf(needle);
  if (idx < 0) return fallback;
  idx += needle.length();
  int end = json.indexOf('"', idx);
  if (end < 0) return fallback;
  return json.substring(idx, end);
}

void saveStateToNvs() {
  prefs.begin("panquest", false);
  prefs.putInt("xp", xpPoints);
  prefs.putInt("streak", streakDays);
  prefs.putBool("dark", isDarkTheme);
  prefs.putString("ssid", wifiSsid);
  prefs.putString("pass", wifiPass);
  prefs.putString("host", serverUrl);
  prefs.end();
  saveProgressToSD();
}

void loadStateFromNvs() {
  prefs.begin("panquest", true);
  xpPoints   = prefs.getInt("xp", xpPoints);
  streakDays = prefs.getInt("streak", streakDays);
  bool savedDark = prefs.getBool("dark", false);
  String savedSsid = prefs.getString("ssid", DEFAULT_WIFI_SSID);
  String savedPass = prefs.getString("pass", DEFAULT_WIFI_PASS);
  String savedHost = prefs.getString("host", DEFAULT_SERVER_URL);
  prefs.end();

  applyEspTheme(savedDark);
  if (savedSsid.length() > 0) wifiSsid = savedSsid;
  if (savedPass.length() > 0) wifiPass = savedPass;
  if (savedHost.length() > 0) serverUrl = savedHost;
}

String buildTelemetryJson() {
  String json = "{";
  json += "\"source\":\"esp32\"";
  json += ",\"xp\":" + String(xpPoints);
  json += ",\"streak\":" + String(streakDays);
  json += ",\"currentWordIdx\":" + String(currentWordIdx);
  json += ",\"writeCharIdx\":" + String(writeCharIdx);
  json += ",\"quizScore\":" + String(quizScore);
  json += ",\"mode\":\"" + String(getModeName()) + "\"";
  json += ",\"wifi\":" + String(WiFi.status() == WL_CONNECTED ? 1 : 0);
  if (WiFi.status() == WL_CONNECTED) {
    json += ",\"ip\":\"" + WiFi.localIP().toString() + "\"";
  }
  if (lastMasteredChar.length() > 0) {
    json += ",\"char\":\"" + lastMasteredChar + "\"";
  }
  json += "}";
  return json;
}

void notifyBleStatus() {
  if (!bleClientConnected || pBleTxChar == nullptr) return;
  String payload = buildTelemetryJson();
  pBleTxChar->setValue(payload.c_str());
  pBleTxChar->notify();
}

void notifyBleJson(const String& json) {
  if (!bleClientConnected || pBleTxChar == nullptr) return;
  pBleTxChar->setValue(json.c_str());
  pBleTxChar->notify();
}

void notifyBleModeEvent() {
  if (!bleClientConnected) return;
  String json = "{\"ev\":\"mode\",\"mode\":\"";
  json += getModeName();
  json += "\"";
  if (currentMode == MODE_WRITE) {
    json += ",\"char\":\"";
    json += STROKE_DATABASE[writeCharIdx].utf8;
    json += "\"";
  } else if (currentMode == MODE_FLASHCARD) {
    json += ",\"char\":\"";
    json += (useSyncedCard ? syncedCardHanzi : String(CURRICULUM_WORDS[currentWordIdx].hanzi));
    json += "\",\"flipped\":";
    json += (isFlipped ? "1" : "0");
  }
  json += "}";
  notifyBleJson(json);
}

void notifyBleFlashcardEvent() {
  if (!bleClientConnected) return;
  String json = "{\"ev\":\"fc\",\"char\":\"";
  json += (useSyncedCard ? syncedCardHanzi : String(CURRICULUM_WORDS[currentWordIdx].hanzi));
  json += "\",\"flipped\":";
  json += (isFlipped ? "1" : "0");
  json += ",\"xp\":";
  json += String(xpPoints);
  json += "}";
  notifyBleJson(json);
}

void notifyBleStrokeEvent(const SavedStroke& st, bool ok, bool done) {
  if (!bleClientConnected || st.count == 0) return;
  // Downsample to at most 10 points (0..100 normalized) so it fits cleanly in 1 BLE notification
  String json = "{\"ev\":\"stroke\",\"char\":\"";
  json += STROKE_DATABASE[writeCharIdx].utf8;
  json += "\",\"ok\":";
  json += (ok ? "1" : "0");
  json += ",\"done\":";
  json += (done ? "1" : "0");
  json += ",\"xp\":";
  json += String(xpPoints);
  json += ",\"pts\":[";
  int maxPts = 10;
  int step = max(1, (int)st.count / maxPts);
  bool first = true;
  for (int i = 0; i < st.count; i += step) {
    int nx = constrain((st.px[i] * 100) / BOX_SIZE, 0, 100);
    int ny = constrain((st.py[i] * 100) / BOX_SIZE, 0, 100);
    if (!first) json += ",";
    json += String(nx) + "," + String(ny);
    first = false;
  }
  // Always include last point
  if ((st.count - 1) % step != 0) {
    int nx = constrain((st.px[st.count - 1] * 100) / BOX_SIZE, 0, 100);
    int ny = constrain((st.py[st.count - 1] * 100) / BOX_SIZE, 0, 100);
    if (!first) json += ",";
    json += String(nx) + "," + String(ny);
  }
  json += "]}";
  notifyBleJson(json);
}

int findCurriculumWordByHanzi(const String& hanzi) {
  for (int i = 0; i < TOTAL_WORDS; i++) {
    if (hanzi.equals(CURRICULUM_WORDS[i].hanzi)) return i;
  }
  return -1;
}

void drawRemoteStrokeFromWeb(const String& csv) {
  if (currentMode != MODE_WRITE) {
    currentMode = MODE_WRITE;
    renderScreen();
  }
  SavedStroke remoteSt;
  remoteSt.count = 0;
  int pos = 0;
  int len = csv.length();
  while (pos < len && remoteSt.count < MAX_STROKE_PTS) {
    int c1 = csv.indexOf(',', pos);
    if (c1 < 0) break;
    int c2 = csv.indexOf(',', c1 + 1);
    int nx = csv.substring(pos, c1).toInt();
    int ny = (c2 < 0) ? csv.substring(c1 + 1).toInt() : csv.substring(c1 + 1, c2).toInt();
    remoteSt.px[remoteSt.count] = (uint8_t)constrain((nx * BOX_SIZE) / 100, 0, BOX_SIZE);
    remoteSt.py[remoteSt.count] = (uint8_t)constrain((ny * BOX_SIZE) / 100, 0, BOX_SIZE);
    remoteSt.count++;
    if (c2 < 0) break;
    pos = c2 + 1;
  }
  if (remoteSt.count == 0) return;

  // Draw the mirrored stroke immediately on the ILI9341 Tian-Zi-Ge canvas
  if (remoteSt.count == 1) {
    tft.fillCircle(BOX_X + remoteSt.px[0], BOX_Y + remoteSt.py[0], 3, COLOR_INK);
  } else {
    for (int k = 1; k < remoteSt.count; k++) {
      drawThickLine(BOX_X + remoteSt.px[k - 1], BOX_Y + remoteSt.py[k - 1],
                    BOX_X + remoteSt.px[k],     BOX_Y + remoteSt.py[k], 3, COLOR_INK);
    }
  }
  if (currentStrokeIdx < MAX_SAVED_STROKES) {
    userStrokes[currentStrokeIdx] = remoteSt;
    currentStrokeIdx++;
  }
  showWriteStatus("Synced stroke from Web!", COLOR_GREEN);
}

void drawSdDownloadProgress(const char* label, int stepIdx, int totalSteps, int pct) {
  tft.fillRect(0, 39, 240, 281, COLOR_BG);
  tft.fillRoundRect(16, 90, 208, 120, 12, COLOR_CARD);
  tft.drawRoundRect(16, 90, 208, 120, 12, COLOR_BORDER);

  tft.setCursor(36, 108);
  tft.setTextColor(COLOR_PURPLE);
  tft.setTextSize(1);
  tft.print("Wireless microSD Update");

  tft.setCursor(36, 130);
  tft.setTextColor(COLOR_TEXT_DARK);
  tft.print("File ");
  tft.print(stepIdx);
  tft.print("/");
  tft.print(totalSteps);
  tft.print(": ");
  tft.print(label);

  // Progress bar
  tft.drawRoundRect(30, 156, 180, 16, 6, COLOR_BORDER);
  int fillW = constrain((pct * 176) / 100, 0, 176);
  if (fillW > 0) {
    tft.fillRoundRect(32, 158, fillW, 12, 4, COLOR_GREEN);
  }

  tft.setCursor(98, 182);
  tft.setTextColor(COLOR_TEXT_MUTED);
  tft.print(pct);
  tft.print("%");
}

bool downloadUrlToSd(const char* remoteName, const char* sdPath, int stepIdx, int totalSteps) {
  if (!sdAvailable || WiFi.status() != WL_CONNECTED) return false;
  HTTPClient http;
  http.setTimeout(15000);
  String url = serverUrl + "/api/sd-pack/file/" + String(remoteName);
  Serial.print("[SD DL] ");
  Serial.println(url);

  if (!http.begin(url)) return false;
  int code = http.GET();
  if (code != 200) {
    Serial.printf("[SD DL] HTTP error %d for %s\n", code, remoteName);
    http.end();
    return false;
  }

  int totalLen = http.getSize();
  File outFile = SD.open(sdPath, FILE_WRITE);
  if (!outFile) {
    Serial.printf("[SD DL] Could not open %s for writing\n", sdPath);
    http.end();
    return false;
  }

  WiFiClient* stream = http.getStreamPtr();
  uint8_t buf[1024];
  int written = 0;
  int lastPct = -1;
  unsigned long lastDataMs = millis();

  drawSdDownloadProgress(remoteName, stepIdx, totalSteps, 0);

  while (http.connected() && (totalLen < 0 || written < totalLen)) {
    size_t avail = stream->available();
    if (avail) {
      int toRead = (avail > sizeof(buf)) ? sizeof(buf) : (int)avail;
      int n = stream->readBytes(buf, toRead);
      if (n > 0) {
        outFile.write(buf, n);
        written += n;
        lastDataMs = millis();
        if (totalLen > 0) {
          int pct = (written * 100) / totalLen;
          if (pct - lastPct >= 10 || pct == 100) {
            lastPct = pct;
            drawSdDownloadProgress(remoteName, stepIdx, totalSteps, pct);
          }
        }
      }
    } else {
      if (millis() - lastDataMs > 8000) break;
      delay(2);
    }
  }

  outFile.close();
  http.end();
  Serial.printf("[SD DL] Saved %s (%d bytes)\n", sdPath, written);
  return written > 0;
}

void syncAllSdPackOverWifi() {
  if (!sdAvailable) {
    initSdCard();
  }
  if (!sdAvailable || WiFi.status() != WL_CONNECTED) {
    Serial.println("[SD DL] Need both microSD card mounted and Wi-Fi connected!");
    return;
  }

  SD.mkdir("/vocab");
  SD.mkdir("/fonts");

  bool ok1 = downloadUrlToSd("tocfl8000.tsv", "/vocab/tocfl8000.tsv", 1, 4);
  bool ok2 = downloadUrlToSd("tocfl8000.idx", "/vocab/tocfl8000.idx", 2, 4);
  bool ok3 = downloadUrlToSd("hanzi32.bin",   "/fonts/hanzi32.bin",   3, 4);
  bool ok4 = downloadUrlToSd("hanzi48.bin",   "/fonts/hanzi48.bin",   4, 4);

  if (ok1 && ok2 && ok3 && ok4) {
    initSdCard();
    Serial.println("[SD DL] All 4 files downloaded! 8,000 words + smooth fonts active!");
  }
  currentMode = MODE_MENU;
  renderScreen();
}

void applyRemoteCommand(const String& rawCmd) {
  String cmd = rawCmd;
  cmd.trim();
  if (cmd.startsWith("CMD:")) cmd = cmd.substring(4);
  if (cmd.length() == 0) return;

  Serial.print("[SYNC] Executing remote command: ");
  Serial.println(cmd);

  if (cmd == "MODE:WRITE") {
    currentMode = MODE_WRITE;
    writeCharIdx = findStrokeCharIndex(CURRICULUM_WORDS[currentWordIdx].hanzi);
    currentStrokeIdx = 0;
    charCompleted = false;
    clearSavedStrokes();
    renderScreen();
  } else if (cmd == "MODE:FLASHCARD") {
    currentMode = MODE_FLASHCARD;
    isFlipped = false;
    renderScreen();
  } else if (cmd == "MODE:QUIZ") {
    currentMode = MODE_QUIZ;
    quizScore = 0;
    setupQuizQuestion(currentWordIdx);
    renderScreen();
  } else if (cmd == "MODE:DIALOGUE") {
    currentMode = MODE_DIALOGUE;
    renderScreen();
  } else if (cmd == "MODE:DICTIONARY") {
    currentMode = MODE_DICTIONARY;
    renderScreen();
  } else if (cmd == "THEME:DARK") {
    applyEspTheme(true);
    saveStateToNvs();
    renderScreen();
  } else if (cmd == "THEME:LIGHT") {
    applyEspTheme(false);
    saveStateToNvs();
    renderScreen();
  } else if (cmd == "SD_SYNC") {
    syncAllSdPackOverWifi();
  } else if (cmd == "MODE:MENU") {
    currentMode = MODE_MENU;
    renderScreen();
  } else if (cmd.startsWith("WORD:")) {
    int idx = cmd.substring(5).toInt();
    if (idx >= 0 && idx < TOTAL_WORDS) {
      useSyncedCard = false;
      currentWordIdx = idx;
      isFlipped = false;
      renderScreen();
    }
  } else if (cmd.startsWith("WRITE_CHAR:")) {
    String ch = cmd.substring(11);
    ch.trim();
    currentMode = MODE_WRITE;
    if (ch.length() > 0) {
      writeCharIdx = findStrokeCharIndex(ch.c_str());
    }
    currentStrokeIdx = 0;
    charCompleted = false;
    clearSavedStrokes();
    renderScreen();
  } else if (cmd == "WRITE_CLEAR") {
    if (currentMode == MODE_WRITE) {
      currentStrokeIdx = 0;
      charCompleted = false;
      clearSavedStrokes();
      drawWriteScreen();
    }
  } else if (cmd == "WRITE_UNDO") {
    if (currentMode == MODE_WRITE && currentStrokeIdx > 0) {
      currentStrokeIdx--;
      userStrokes[currentStrokeIdx].count = 0;
      charCompleted = false;
      drawWriteScreen();
    }
  } else if (cmd.startsWith("FLIP:")) {
    bool f = (cmd.substring(5).toInt() == 1);
    if (currentMode == MODE_FLASHCARD && isFlipped != f) {
      isFlipped = f;
      drawFlashcard();
    }
  } else if (cmd.startsWith("CARD:")) {
    String json = cmd.substring(5);
    String h = jsonGetString(json, "h", "");
    String p = jsonGetString(json, "p", "");
    String e = jsonGetString(json, "e", "");
    int f = jsonGetInt(json, "f", 0);
    currentMode = MODE_FLASHCARD;
    isFlipped = (f == 1);
    int matchIdx = findCurriculumWordByHanzi(h);
    if (matchIdx >= 0) {
      useSyncedCard = false;
      currentWordIdx = matchIdx;
    } else if (h.length() > 0) {
      useSyncedCard = true;
      syncedCardHanzi = h;
      syncedCardPinyin = p;
      syncedCardEnglish = e;
    }
    renderScreen();
  } else if (cmd.startsWith("STROKE:")) {
    drawRemoteStrokeFromWeb(cmd.substring(7));
  }
  notifyBleStatus();
}

void connectWifiNonBlocking() {
  if (wifiSsid.length() == 0) return;
  Serial.print("[WIFI] Connecting to ");
  Serial.println(wifiSsid);
  WiFi.mode(WIFI_STA);
  WiFi.begin(wifiSsid.c_str(), wifiPass.c_str());
  lastWifiRetryMs = millis();
}

void processIncomingBleMessage(const String& msg) {
  Serial.print("[BLE RX] ");
  Serial.println(msg);

  if (msg.startsWith("SYNC:")) {
    String json = msg.substring(5);
    int newXp = jsonGetInt(json, "xp", xpPoints);
    int newStreak = jsonGetInt(json, "streak", streakDays);
    bool changed = false;
    if (newXp > xpPoints) { xpPoints = newXp; changed = true; }
    if (newStreak > streakDays) { streakDays = newStreak; changed = true; }
    if (changed) {
      saveStateToNvs();
      drawHeader();
    }
    notifyBleStatus();
  } else if (msg.startsWith("WIFI:")) {
    String json = msg.substring(5);
    String newSsid = jsonGetString(json, "ssid", "");
    String newPass = jsonGetString(json, "pass", "");
    String newHost = jsonGetString(json, "host", serverUrl);
    if (newSsid.length() > 0) {
      wifiSsid = newSsid;
      wifiPass = newPass;
      if (newHost.length() > 0) serverUrl = newHost;
      saveStateToNvs();
      WiFi.disconnect();
      connectWifiNonBlocking();
      notifyBleStatus();
    }
  } else if (msg.startsWith("CARD:")) {
    String json = msg.substring(5);
    String h = jsonGetString(json, "h", "");
    String p = jsonGetString(json, "p", "");
    String e = jsonGetString(json, "e", "");
    int f = jsonGetInt(json, "f", 0);
    currentMode = MODE_FLASHCARD;
    isFlipped = (f == 1);
    int matchIdx = findCurriculumWordByHanzi(h);
    if (matchIdx >= 0) {
      useSyncedCard = false;
      currentWordIdx = matchIdx;
    } else if (h.length() > 0) {
      useSyncedCard = true;
      syncedCardHanzi = h;
      syncedCardPinyin = p;
      syncedCardEnglish = e;
    }
    renderScreen();
  } else if (msg.startsWith("WRITE_CHAR:") || msg.startsWith("STROKE:") || msg.startsWith("FLIP:")) {
    applyRemoteCommand(msg);
  } else if (msg.startsWith("CMD:")) {
    applyRemoteCommand(msg);
  } else if (msg == "PING") {
    notifyBleStatus();
  }
}

class PanQuestBleServerCallbacks : public BLEServerCallbacks {
  void onConnect(BLEServer* pServer) override {
    bleClientConnected = true;
    Serial.println("[BLE] Website connected!");
  }
  void onDisconnect(BLEServer* pServer) override {
    bleClientConnected = false;
    Serial.println("[BLE] Website disconnected, restarting advertising...");
    BLEDevice::startAdvertising();
  }
};

class PanQuestBleRxCallbacks : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* pCharacteristic) override {
    String chunk = String(pCharacteristic->getValue().c_str());
    if (chunk.length() == 0) return;
    bleRxAccum += chunk;
    int nl = bleRxAccum.indexOf('\n');
    if (nl >= 0) {
      pendingBleMessage = bleRxAccum.substring(0, nl);
      bleRxAccum = bleRxAccum.substring(nl + 1);
      hasPendingBleMessage = true;
    } else if (bleRxAccum.length() > 400) {
      bleRxAccum = "";
    }
  }
};

void initWirelessSync() {
  loadStateFromNvs();

  // 1. Start Bluetooth Low Energy (BLE) server for Web Bluetooth pairing
  BLEDevice::init(BLE_DEVICE_NAME);
  pBleServer = BLEDevice::createServer();
  pBleServer->setCallbacks(new PanQuestBleServerCallbacks());

  BLEService* pService = pBleServer->createService(BLE_SERVICE_UUID);
  pBleTxChar = pService->createCharacteristic(
    BLE_TX_CHAR_UUID,
    BLECharacteristic::PROPERTY_READ | BLECharacteristic::PROPERTY_NOTIFY
  );
  pBleTxChar->addDescriptor(new BLE2902());

  BLECharacteristic* pRxChar = pService->createCharacteristic(
    BLE_RX_CHAR_UUID,
    BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  pRxChar->setCallbacks(new PanQuestBleRxCallbacks());

  pService->start();
  BLEAdvertising* pAdv = BLEDevice::getAdvertising();
  pAdv->addServiceUUID(BLE_SERVICE_UUID);
  pAdv->setScanResponse(true);
  BLEDevice::startAdvertising();
  Serial.println("[BLE] Advertising as PanQuest-Tablet");

  // 2. Start Wi-Fi connection (non-blocking) if SSID is configured
  connectWifiNonBlocking();
}

void syncOverWifi(bool isPush) {
  if (WiFi.status() != WL_CONNECTED || serverUrl.length() < 10) return;

  HTTPClient http;
  http.setTimeout(1500);
  int httpCode = -1;
  String response = "";

  if (isPush) {
    String url = serverUrl + "/api/device/sync";
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    httpCode = http.POST(buildTelemetryJson());
  } else {
    String url = serverUrl + "/api/device/sync?source=esp32&ip=" + WiFi.localIP().toString();
    http.begin(url);
    httpCode = http.GET();
  }

  if (httpCode == 200) {
    response = http.getString();
    int serverXp = jsonGetInt(response, "xp", xpPoints);
    int serverStreak = jsonGetInt(response, "streak", streakDays);
    String remoteCmd = jsonGetString(response, "command", "");

    bool updated = false;
    if (serverXp > xpPoints) { xpPoints = serverXp; updated = true; }
    if (serverStreak > streakDays) { streakDays = serverStreak; updated = true; }
    if (updated) {
      saveStateToNvs();
      drawHeader();
    }
    if (remoteCmd.length() > 0) {
      applyRemoteCommand(remoteCmd);
    }
    if (isPush) {
      syncDirty = false;
      lastMasteredChar = "";
    }
  }
  http.end();
}

void serviceWirelessSync() {
  // Don't interrupt active finger strokes on the writing canvas
  if (isDrawingStroke) return;

  // 1. Handle incoming BLE commands on the main loop (safe for SPI TFT)
  if (hasPendingBleMessage) {
    hasPendingBleMessage = false;
    String msg = pendingBleMessage;
    pendingBleMessage = "";
    processIncomingBleMessage(msg);
  }

  // 2. Update top-right W / B status pills when connection state changes
  bool wifiNow = (WiFi.status() == WL_CONNECTED);
  if (wifiNow != lastWifiConnected || bleClientConnected != lastBleConnected) {
    lastWifiConnected = wifiNow;
    lastBleConnected = bleClientConnected;
    if (currentMode == MODE_MENU) drawHeader();
    if (bleClientConnected) notifyBleStatus();
  }

  // 3. Push local XP/quiz/stroke progress immediately over BLE & Wi-Fi
  if (syncDirty) {
    saveStateToNvs();
    notifyBleStatus();
    if (wifiNow) {
      syncOverWifi(true);
    } else {
      syncDirty = false;
    }
  }

  // 4. Periodic Wi-Fi sync poll (every 5 seconds) & gentle reconnect (every 30s)
  unsigned long now = millis();
  if (wifiNow && (now - lastWifiPollMs >= 5000)) {
    lastWifiPollMs = now;
    syncOverWifi(false);
  } else if (!wifiNow && wifiSsid.length() > 0 && (now - lastWifiRetryMs >= 30000)) {
    connectWifiNonBlocking();
  }
}

// ================= SETUP & LOOP =================
void setup() {
  Serial.begin(115200);

  // Prevent floating SPI / CS pins from acting like antennas on the PCB
  pinMode(TFT_CS, OUTPUT);
  digitalWrite(TFT_CS, HIGH);
  pinMode(TOUCH_CS, OUTPUT);
  digitalWrite(TOUCH_CS, HIGH);
  pinMode(SD_CS, OUTPUT);
  digitalWrite(SD_CS, HIGH);
  pinMode(19, INPUT_PULLUP); // VSPI MISO (T_DO) pull-up reduces phantom noise

  tft.begin();
  tft.setRotation(0); // Portrait Orientation (240x320)
  ts.begin();

  initSdCard();
  initWirelessSync();
  showIntroScreen();
  renderScreen();
}

void loop() {
  serviceWirelessSync();

  TS_Point p;
  bool touching = readValidTouch(p);

  if (touching) {
    int tx, ty;
    getTouchXY(p, tx, ty);
    Serial.printf("VALID TOUCH raw(%d,%d,z=%d) -> (%d,%d)\n", p.x, p.y, p.z, tx, ty);
    lastTouchMs = millis();

    // 0. HEADER THEME TOGGLE BUTTON (x=132..170, y=0..40)
    if (!isDrawingStroke && ty <= 40 && tx >= 132 && tx < 172) {
      applyEspTheme(!isDarkTheme);
      saveStateToNvs();
      renderScreen();
      delay(260);
      return;
    }

    // 1. TOP-RIGHT "MENU" BUTTON (returns to Home Menu from any mode)
    if (!isDrawingStroke && currentMode != MODE_MENU && ty <= 40 && tx >= 172) {
      currentMode = MODE_MENU;
      renderScreen();
      notifyBleModeEvent();
      delay(280);
      return;
    }

    // 2. HOME MENU INTERACTIONS (All 5 PanQuest Studio Features — no top banner)
    if (currentMode == MODE_MENU) {
      // Row 1 (y = 50..130): Flashcards (Left) | Tracing (Right)
      if (ty >= 48 && ty <= 132) {
        if (tx >= 10 && tx <= 118) {
          currentMode = MODE_FLASHCARD;
          isFlipped = false;
          renderScreen();
          notifyBleModeEvent();
          delay(280);
        } else if (tx >= 122 && tx <= 230) {
          currentMode = MODE_WRITE;
          writeCharIdx = findStrokeCharIndex(CURRICULUM_WORDS[currentWordIdx].hanzi);
          currentStrokeIdx = 0;
          charCompleted = false;
          clearSavedStrokes();
          renderScreen();
          notifyBleModeEvent();
          delay(280);
        }
      }
      // Row 2 (y = 140..220): Dialogues (Left) | Dictionary (Right)
      else if (ty >= 138 && ty <= 222) {
        if (tx >= 10 && tx <= 118) {
          currentMode = MODE_DIALOGUE;
          renderScreen();
          notifyBleModeEvent();
          delay(280);
        } else if (tx >= 122 && tx <= 230) {
          currentMode = MODE_DICTIONARY;
          dictDetailOpen = false;
          renderScreen();
          notifyBleModeEvent();
          delay(280);
        }
      }
      // Row 3 (y = 232..306): Practice Quiz (Full-Width)
      else if (ty >= 230 && ty <= 310 && tx >= 10 && tx <= 230) {
        currentMode = MODE_QUIZ;
        quizScore = 0;
        setupQuizQuestion(0);
        renderScreen();
        notifyBleModeEvent();
        delay(280);
      }
      return;
    }

    // 3. FLASHCARD MODE INTERACTIONS
    if (currentMode == MODE_FLASHCARD) {
      if (ty >= 260) {
        // Bottom-Left: Prev (<) ONLY
        if (tx <= 70) {
          useSyncedCard = false;
          int totalW = getTotalWordsCount();
          if (currentWordIdx > 0) currentWordIdx--;
          else currentWordIdx = totalW - 1;
          isFlipped = false;
          drawFlashcard();
          notifyBleFlashcardEvent();
          delay(250);
        }
        // Bottom-Right: Next (>) ONLY
        else if (tx >= 170) {
          useSyncedCard = false;
          int totalW = getTotalWordsCount();
          if (currentWordIdx < totalW - 1) currentWordIdx++;
          else currentWordIdx = 0;
          isFlipped = false;
          xpPoints += 2;
          syncDirty = true;
          drawHeader();
          drawFlashcard();
          notifyBleFlashcardEvent();
          delay(250);
        }
        // Bottom-Center: FLIP ONLY
        else {
          isFlipped = !isFlipped;
          drawFlashcard();
          notifyBleFlashcardEvent();
          delay(250);
        }
      } else if (ty >= 56 && ty <= 244) {
        // Tap inside card to flip
        isFlipped = !isFlipped;
        drawFlashcard();
        notifyBleFlashcardEvent();
        delay(250);
      }
    }

    // 3. WRITE MODE INTERACTIONS
    else if (currentMode == MODE_WRITE) {
      // With Guide / Memory mode toggle pill (top-right info bar: x=164..230, y=42..72)
      if (!isDrawingStroke && ty >= 42 && ty <= 72 && tx >= 164) {
        writeShowGuide = !writeShowGuide;
        drawWriteScreen();
        delay(250);
        return;
      }

      // Inside Tian-Zi-Ge drawing box
      bool inBox = (tx >= BOX_X + 2 && tx <= BOX_X + BOX_SIZE - 2 &&
                    ty >= BOX_Y + 2 && ty <= BOX_Y + BOX_SIZE - 2);

      if (inBox && !charCompleted) {
        if (!isDrawingStroke) {
          isDrawingStroke = true;
          strokeStartX = tx;
          strokeStartY = ty;
          strokeLastX = tx;
          strokeLastY = ty;
          strokePointCount = 1;
          activeStroke.count = 1;
          activeStroke.px[0] = (uint8_t)constrain(tx - BOX_X, 0, BOX_SIZE);
          activeStroke.py[0] = (uint8_t)constrain(ty - BOX_Y, 0, BOX_SIZE);
          tft.fillCircle(tx, ty, 3, COLOR_INK);
        } else {
          if (abs(tx - strokeLastX) > 3 || abs(ty - strokeLastY) > 3) {
            drawThickLine(strokeLastX, strokeLastY, tx, ty, 3, COLOR_INK);
            strokeLastX = tx;
            strokeLastY = ty;
            strokePointCount++;
            if (activeStroke.count < MAX_STROKE_PTS) {
              activeStroke.px[activeStroke.count] = (uint8_t)constrain(tx - BOX_X, 0, BOX_SIZE);
              activeStroke.py[activeStroke.count] = (uint8_t)constrain(ty - BOX_Y, 0, BOX_SIZE);
              activeStroke.count++;
            }
          }
        }
      }
      // Bottom Buttons in Write Mode
      else if (!isDrawingStroke && ty >= 266) {
        // CLEAR button
        if (tx <= 80) {
          currentStrokeIdx = 0;
          charCompleted = false;
          clearSavedStrokes();
          drawWriteScreen();
          notifyBleJson("{\"ev\":\"write_clear\"}");
          delay(250);
        }
        // HINT button
        else if (tx > 80 && tx < 158) {
          drawWriteCanvas(true);
          showWriteStatus("Follow the blue guide line", COLOR_BLUE);
          delay(250);
        }
        // NEXT > button (only proceeds when character strokes are completed!)
        else if (tx >= 158) {
          if (charCompleted) {
            writeCharIdx = (writeCharIdx + 1) % TOTAL_STROKE_CHARS;
            currentStrokeIdx = 0;
            charCompleted = false;
            clearSavedStrokes();
            drawWriteScreen();
            String msg = "{\"ev\":\"write_char\",\"char\":\"";
            msg += STROKE_DATABASE[writeCharIdx].utf8;
            msg += "\"}";
            notifyBleJson(msg);
          } else {
            showWriteStatus("Finish all strokes first!", COLOR_ORANGE);
          }
          delay(250);
        }
      }
    }

    // 4. PRACTICE QUIZ MODE INTERACTIONS
    else if (currentMode == MODE_QUIZ) {
      // Check tap on 4 multiple-choice options
      int yCoords[4] = {124, 160, 196, 232};
      if (!quizChecked) {
        for (int i = 0; i < 4; i++) {
          if (ty >= yCoords[i] && ty <= yCoords[i] + 32) {
            quizSelectedOpt = i;
            drawQuizScreen();
            delay(220);
            return;
          }
        }
      }
      // Bottom Action Button: CHECK ANSWER / NEXT QUESTION >
      if (ty >= 270) {
        if (!quizChecked && quizSelectedOpt >= 0) {
          quizChecked = true;
          if (quizSelectedOpt == quizCorrectOpt) {
            quizScore++;
            xpPoints += 10;
            syncDirty = true;
            drawHeader();
          }
          drawQuizScreen();
          delay(250);
        } else if (quizChecked) {
          setupQuizQuestion(quizWordIdx + 1);
          drawQuizScreen();
          delay(250);
        }
      }
    }

    // 5. DIALOGUE MODE INTERACTIONS
    else if (currentMode == MODE_DIALOGUE) {
      const DialogueLesson& les = DIALOGUE_LESSONS[currentDialogueLesson % TOTAL_DIALOGUE_LESSONS];
      // Toggle pills row (y = 230..262): Pinyin | Eng | Unit >
      if (ty >= 230 && ty <= 262) {
        if (tx <= 82) {
          dialogueShowPinyin = !dialogueShowPinyin;
          drawDialogueScreen();
          delay(220);
        } else if (tx <= 156) {
          dialogueShowEnglish = !dialogueShowEnglish;
          drawDialogueScreen();
          delay(220);
        } else {
          currentDialogueLesson = (currentDialogueLesson + 1) % TOTAL_DIALOGUE_LESSONS;
          currentDialogueLine = 0;
          drawDialogueScreen();
          delay(250);
        }
      }
      // Bottom Line Navigation (y = 266..312): < Prev | Next >
      else if (ty >= 266) {
        if (tx < 120) {
          currentDialogueLine = (currentDialogueLine - 1 + les.lineCount) % les.lineCount;
        } else {
          currentDialogueLine = (currentDialogueLine + 1) % les.lineCount;
        }
        drawDialogueScreen();
        delay(240);
      }
    }

    // 6. DICTIONARY MODE INTERACTIONS (Level Filters + Scrollable List + Tap Detail)
    else if (currentMode == MODE_DICTIONARY) {
      if (dictDetailOpen) {
        if (ty >= 266) {
          if (tx < 120) {
            dictDetailOpen = false;
            drawDictionaryScreen();
            delay(230);
          } else {
            // "TRACE HANZI" -> jump directly into Write Hanzi for this word!
            LoadedWord lw;
            loadWordByIndex(dictWordIdx, lw);
            dictDetailOpen = false;
            currentMode = MODE_WRITE;
            writeCharIdx = findStrokeCharIndex(lw.hanzi.c_str());
            currentStrokeIdx = 0;
            charCompleted = false;
            clearSavedStrokes();
            renderScreen();
            notifyBleModeEvent();
            delay(260);
          }
        }
        return;
      }

      // Level filter bar (y = 42..66): All | N1 | N2 | A1 | A2 | B1 | B2
      if (ty >= 42 && ty <= 66) {
        int picked = (tx - 8) / 32;
        if (picked >= 0 && picked < TOTAL_DICT_LEVELS) {
          dictLevelFilter = picked;
          dictScrollOffset = 0;
          drawDictionaryScreen();
          delay(220);
        }
        return;
      }

      int filtered[80];
      int totalMatches = getDictFilteredIndices(filtered, 80);
      int maxScroll = max(0, totalMatches - 5);

      // Scrollable word list area (y = 70..270): supports both tap-to-open and vertical swipe
      if (ty >= 70 && ty <= 270) {
        if (dictDragStartY < 0) {
          dictDragStartY = ty;
          dictDragging = false;
        } else {
          int dy = ty - dictDragStartY;
          if (abs(dy) >= 24) {
            dictDragging = true;
            if (dy < 0 && dictScrollOffset < maxScroll) {
              dictScrollOffset++;
              dictDragStartY = ty;
              drawDictionaryScreen();
            } else if (dy > 0 && dictScrollOffset > 0) {
              dictScrollOffset--;
              dictDragStartY = ty;
              drawDictionaryScreen();
            }
          }
        }
        return;
      }

      // Bottom scroll bar (y = 274..314): ^ UP | v DOWN
      if (ty >= 274) {
        if (tx <= 84 && dictScrollOffset > 0) {
          dictScrollOffset = max(0, dictScrollOffset - 5);
          drawDictionaryScreen();
          delay(210);
        } else if (tx >= 156 && dictScrollOffset < maxScroll) {
          dictScrollOffset = min(maxScroll, dictScrollOffset + 5);
          drawDictionaryScreen();
          delay(210);
        }
      }
    }
  } else {
    // Finger lifted in Dictionary list -> if it was a short tap (not a drag), open that word's detail!
    if (currentMode == MODE_DICTIONARY && !dictDetailOpen && dictDragStartY >= 70 && dictDragStartY <= 270) {
      if (!dictDragging) {
        int row = (dictDragStartY - 70) / 40;
        int filtered[80];
        int totalMatches = getDictFilteredIndices(filtered, 80);
        int listIdx = dictScrollOffset + row;
        if (row >= 0 && row < 5 && listIdx < totalMatches) {
          dictWordIdx = filtered[listIdx];
          dictDetailOpen = true;
          drawDictionaryScreen();
        }
      }
      dictDragStartY = -1;
      dictDragging = false;
    }

    // Finger lifted after drawing a stroke (short 140ms debounce for resistive touch)
    if (isDrawingStroke && (millis() - lastTouchMs > 140)) {
      finishActiveStroke();
    }
  }

  delay(12);
}
