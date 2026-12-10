#ifndef STROKE_DATA_H
#define STROKE_DATA_H

#include <Arduino.h>

struct StrokeVector {
  uint8_t x1, y1; // Normalized start point (0..100 inside writing box)
  uint8_t mx, my; // Optional bend/corner point (0,0 = straight stroke)
  uint8_t x2, y2; // Normalized end point (0..100 inside writing box)
};

struct CharStrokes {
  const char* utf8;       // UTF-8 Chinese character
  const char* pinyin;     // Pinyin pronunciation
  const char* meaning;    // English meaning
  uint8_t totalStrokes;   // Number of strokes (up to 8)
  StrokeVector strokes[8];
};

// Ordered stroke database for guided Hanzi writing practice
const CharStrokes STROKE_DATABASE[] = {
  // 1. 大 (da - big) - 3 strokes
  {
    "大", "da", "Big / Large", 3,
    {
      {15, 34,  0,  0, 85, 34},  // 1. 横
      {50, 12,  0,  0, 18, 88},  // 2. 撇
      {50, 42,  0,  0, 85, 88}   // 3. 捺
    }
  },
  // 2. 不 (bu - no/not) - 4 strokes
  {
    "不", "bu", "No / Not", 4,
    {
      {15, 16,  0,  0, 85, 16},  // 1. 横
      {52, 18,  0,  0, 16, 68},  // 2. 撇
      {46, 36,  0,  0, 46, 90},  // 3. 竖
      {56, 42,  0,  0, 84, 72}   // 4. 点
    }
  },
  // 3. 了 (le - completed) - 2 strokes
  {
    "了", "le", "Completed", 2,
    {
      {22, 16, 78, 16, 52, 40},  // 1. 横撇 (right, then down-left)
      {52, 42, 52, 90, 38, 84}   // 2. 竖钩 (down, then left hook)
    }
  },
  // 4. 日 (ri - sun/day) - 4 strokes
  {
    "日", "ri", "Sun / Day", 4,
    {
      {24, 15,  0,  0, 24, 88},  // 1. 竖 (left side)
      {24, 15, 76, 15, 76, 88},  // 2. 横折 (top, then down right side)
      {26, 50,  0,  0, 74, 50},  // 3. 横 (middle)
      {26, 86,  0,  0, 74, 86}   // 4. 横 (bottom)
    }
  },
  // 5. 本 (ben - root/book) - 5 strokes
  {
    "本", "ben", "Origin / Book", 5,
    {
      {16, 26,  0,  0, 84, 26},  // 1. 横
      {50, 10,  0,  0, 50, 90},  // 2. 竖
      {48, 28,  0,  0, 16, 72},  // 3. 撇
      {52, 28,  0,  0, 84, 72},  // 4. 捺
      {30, 68,  0,  0, 70, 68}   // 5. 横 (lower bar)
    }
  },
  // 6. 友 (you - friend) - 4 strokes
  {
    "友", "you", "Friend", 4,
    {
      {16, 26,  0,  0, 84, 26},  // 1. 横
      {44, 12,  0,  0, 16, 84},  // 2. 撇
      {38, 44, 74, 44, 34, 86},  // 3. 横撇 (right, then down-left)
      {40, 54,  0,  0, 86, 88}   // 4. 捺
    }
  },
  // 7. 可 (ke - can/may) - 5 strokes
  {
    "可", "ke", "Can / May", 5,
    {
      {14, 16,  0,  0, 88, 16},  // 1. 横
      {20, 34,  0,  0, 20, 66},  // 2. 竖 (left of 口)
      {22, 34, 54, 34, 54, 62},  // 3. 横折 (top then right of 口)
      {22, 62,  0,  0, 54, 62},  // 4. 横 (bottom of 口)
      {78, 18, 78, 90, 64, 84}   // 5. 竖钩 (right vertical + hook)
    }
  },
  // 8. 同 (tong - same) - 6 strokes
  {
    "同", "tong", "Same / Together", 6,
    {
      {16, 14,  0,  0, 16, 90},  // 1. 竖 (left frame)
      {18, 14, 84, 14, 84, 90},  // 2. 横折钩 (top & right frame)
      {28, 32,  0,  0, 72, 32},  // 3. 横 (inner line)
      {32, 48,  0,  0, 32, 74},  // 4. 竖 (left of inner 口)
      {34, 48, 68, 48, 68, 74},  // 5. 横折 (top & right of 口)
      {34, 74,  0,  0, 68, 74}   // 6. 横 (bottom of 口)
    }
  },
  // 9. 叫 (jiao - to be called) - 5 strokes
  {
    "叫", "jiao", "To be called", 5,
    {
      {16, 22,  0,  0, 16, 66},  // 1. 竖
      {18, 22, 42, 22, 42, 64},  // 2. 横折
      {18, 64,  0,  0, 42, 64},  // 3. 横
      {54, 22, 54, 68, 78, 60},  // 4. 竖提 (down then up-right)
      {82, 12,  0,  0, 82, 90}   // 5. 竖
    }
  },
  // 10. 你 (ni - you) - 7 strokes
  {
    "你", "ni", "You", 7,
    {
      {30, 12,  0,  0, 12, 42},  // 1. 撇
      {22, 34,  0,  0, 22, 90},  // 2. 竖
      {56, 12,  0,  0, 42, 36},  // 3. 撇
      {50, 22, 88, 22, 78, 34},  // 4. 横钩
      {64, 34, 64, 90, 52, 84},  // 5. 竖钩
      {46, 48,  0,  0, 36, 76},  // 6. 撇
      {78, 48,  0,  0, 90, 76}   // 7. 点
    }
  },
  // 11. 好 (hao - good) - 6 strokes
  {
    "好", "hao", "Good", 6,
    {
      {28, 12, 18, 52, 42, 76},  // 1. 撇点
      {42, 34,  0,  0, 16, 86},  // 2. 撇
      {12, 46,  0,  0, 46, 42},  // 3. 横
      {56, 16, 84, 16, 68, 36},  // 4. 横撇
      {68, 38, 68, 90, 56, 84},  // 5. 竖钩
      {48, 48,  0,  0, 92, 48}   // 6. 横
    }
  },
  // 12. 一 (yi - one) - 1 stroke
  {
    "一", "yi", "One", 1,
    {
      {12, 50,  0,  0, 88, 50}
    }
  },
  // 13. 二 (er - two) - 2 strokes
  {
    "二", "er", "Two", 2,
    {
      {22, 28,  0,  0, 78, 28},
      {12, 74,  0,  0, 88, 74}
    }
  },
  // 14. 三 (san - three) - 3 strokes
  {
    "三", "san", "Three", 3,
    {
      {20, 20,  0,  0, 80, 20},
      {26, 50,  0,  0, 74, 50},
      {12, 82,  0,  0, 88, 82}
    }
  },
  // 15. 十 (shi - ten) - 2 strokes
  {
    "十", "shi", "Ten", 2,
    {
      {12, 44,  0,  0, 88, 44},
      {50, 10,  0,  0, 50, 90}
    }
  },
  // 16. 人 (ren - person) - 2 strokes
  {
    "人", "ren", "Person", 2,
    {
      {50, 12,  0,  0, 16, 88},
      {48, 42,  0,  0, 86, 88}
    }
  },
  // 17. 口 (kou - mouth) - 3 strokes
  {
    "口", "kou", "Mouth", 3,
    {
      {22, 22,  0,  0, 22, 80},
      {24, 22, 78, 22, 78, 80},
      {24, 78,  0,  0, 76, 78}
    }
  },
  // 18. 山 (shan - mountain) - 3 strokes
  {
    "山", "shan", "Mountain", 3,
    {
      {50, 12,  0,  0, 50, 84},
      {18, 38, 18, 84, 82, 84},
      {82, 38,  0,  0, 82, 88}
    }
  },
  // 19. 水 (shui - water) - 4 strokes
  {
    "水", "shui", "Water", 4,
    {
      {50, 10, 50, 90, 36, 82},
      {14, 40, 40, 40, 14, 82},
      {78, 26,  0,  0, 54, 46},
      {52, 46,  0,  0, 88, 86}
    }
  },
  // 20. 火 (huo - fire) - 4 strokes
  {
    "火", "huo", "Fire", 4,
    {
      {22, 34,  0,  0, 16, 52},
      {78, 30,  0,  0, 62, 46},
      {50, 12,  0,  0, 16, 88},
      {50, 48,  0,  0, 86, 88}
    }
  },
  // 21. 木 (mu - wood / tree) - 4 strokes
  {
    "木", "mu", "Wood / Tree", 4,
    {
      {14, 32,  0,  0, 86, 32},
      {50, 10,  0,  0, 50, 90},
      {48, 34,  0,  0, 14, 82},
      {52, 34,  0,  0, 86, 82}
    }
  },
  // 22. 上 (shang - up) - 3 strokes
  {
    "上", "shang", "Up / On top", 3,
    {
      {44, 12,  0,  0, 44, 80},
      {46, 40,  0,  0, 80, 40},
      {12, 82,  0,  0, 88, 82}
    }
  },
  // 23. 下 (xia - down) - 3 strokes
  {
    "下", "xia", "Down / Under", 3,
    {
      {12, 16,  0,  0, 88, 16},
      {44, 18,  0,  0, 44, 90},
      {50, 38,  0,  0, 76, 56}
    }
  },
  // 24. 中 (zhong - middle) - 4 strokes
  {
    "中", "zhong", "Middle", 4,
    {
      {18, 28,  0,  0, 18, 62},
      {20, 28, 82, 28, 82, 62},
      {20, 60,  0,  0, 80, 60},
      {50, 10,  0,  0, 50, 92}
    }
  },
  // 25. 小 (xiao - small) - 3 strokes
  {
    "小", "xiao", "Small", 3,
    {
      {50, 10, 50, 90, 36, 82},
      {28, 38,  0,  0, 14, 72},
      {72, 38,  0,  0, 88, 72}
    }
  }
};

const int TOTAL_STROKE_CHARS = sizeof(STROKE_DATABASE) / sizeof(STROKE_DATABASE[0]);

// Finds index in STROKE_DATABASE matching the first UTF-8 char of a word (or 0 if not found)
inline int findStrokeCharIndex(const char* utf8) {
  for (int i = 0; i < TOTAL_STROKE_CHARS; i++) {
    if (strncmp(STROKE_DATABASE[i].utf8, utf8, 3) == 0) {
      return i;
    }
  }
  return 0;
}

#endif
