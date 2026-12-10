/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BUNDLED_HANZI_STROKE_DATA, HanziWriterCharData } from '../data/hanziStrokeData';

export type { HanziWriterCharData };

export interface Point2D {
  x: number;
  y: number;
}

export type ExpectedStrokeCategory =
  | 'heng' // 橫: Left -> Right
  | 'shu' // 豎: Top -> Bottom
  | 'pie' // 撇: Top-Right -> Bottom-Left
  | 'na' // 捺: Top-Left -> Bottom-Right
  | 'dian' // 點: Short downward dot
  | 'ti' // 提: Bottom-Left -> Top-Right
  | 'turning' // 折 / 鉤 / 彎: Compound turning stroke
  | 'any';

export interface StrokeValidationResult {
  isValid: boolean;
  reason?: 'too-short' | 'off-guide' | 'wrong-direction';
  overlapRatio: number;
  accuracyPercent: number;
  expectedStrokeName: string;
  directionHint: string;
  feedbackMessage: string;
}

export interface StrokeDemoTrajectory {
  strokeNumber: number;
  label: string;
  category: ExpectedStrokeCategory;
  directionHint: string;
  ruleTip: string;
  points: Point2D[];
  startPoint: Point2D;
  endPoint: Point2D;
  svgPath?: string;
}

export function getHanziWriterData(char: string): HanziWriterCharData | null {
  return BUNDLED_HANZI_STROKE_DATA[char] || null;
}

export function registerHanziWriterData(char: string, data: HanziWriterCharData): void {
  if (char && data && Array.isArray(data.strokes) && Array.isArray(data.medians)) {
    BUNDLED_HANZI_STROKE_DATA[char] = data;
  }
}

export function convertMedianToCanvasPoints(
  median: number[][],
  canvasSize: number = 288
): Point2D[] {
  return median.map(([hx, hy]) => ({
    x: Math.round((hx * canvasSize) / 1024),
    y: Math.round(((900 - hy) * canvasSize) / 1024),
  }));
}

export interface HanziDrawingTutorialRule {
  step: number;
  titleEn: string;
  titleZh: string;
  ruleSummary: string;
  example: string;
}

export const HANZI_DRAWING_TUTORIAL_STEPS: HanziDrawingTutorialRule[] = [
  {
    step: 1,
    titleEn: 'Watch the Animated Brush Demo First',
    titleZh: '第一步：觀看毛筆筆順動畫示範',
    ruleSummary:
      'Watch how the animated brush moves from the numbered start circle (①, ②, ③...) along the dashed arrow path for each stroke.',
    example: 'In 「友」, Stroke 1 is 橫 (Left → Right) and Stroke 2 is 撇 (Top-Right → Bottom-Left).',
  },
  {
    step: 2,
    titleEn: 'Start at Circle ① & Follow the Arrow Direction',
    titleZh: '第二步：從數字圓點起筆，順著箭頭方向畫',
    ruleSummary:
      'Chinese characters follow strict stroke direction: Horizontal goes Left → Right (由左至右), Vertical goes Top → Bottom (由上至下). Never draw backwards!',
    example: 'Place your pen or mouse on the glowing numbered start dot and drag toward the arrowhead.',
  },
  {
    step: 3,
    titleEn: 'Stay Inside the Gray Character Guide',
    titleZh: '第三步：沿著米字格內的灰色字模描寫',
    ruleSummary:
      'Trace directly over the gray character outline. If a stroke goes outside the guide or in the wrong direction, it flashes red and resets that stroke so you can retry.',
    example: 'Complete all strokes in order to earn +25 XP and master the character!',
  },
];

/**
 * Classifies a traditional Chinese stroke label (e.g. "橫 (héng)", "橫撇 (héngpiě)", "豎鉤 (shùgōu)")
 * into a geometric category with a human-friendly direction hint.
 */
export function classifyStrokeLabel(strokeLabel: string): {
  category: ExpectedStrokeCategory;
  directionHint: string;
} {
  const clean = strokeLabel.trim();

  // Compound turning strokes (check before single-char prefixes like 橫 or 豎)
  if (/[折撇鉤彎提]{1}/.test(clean) && clean.replace(/\s*\(.*\)/, '').length >= 2) {
    if (clean.startsWith('橫撇')) {
      return {
        category: 'turning',
        directionHint: 'Left → Right, then sweep Down-Left (橫撇)',
      };
    }
    if (clean.startsWith('橫')) {
      return {
        category: 'turning',
        directionHint: 'Start Left → Right, then turn Downward (橫折/橫鉤)',
      };
    }
    if (clean.startsWith('豎')) {
      return {
        category: 'turning',
        directionHint: 'Start Top → Bottom, then turn/hook (豎折/豎鉤)',
      };
    }
    if (clean.startsWith('撇')) {
      return {
        category: 'turning',
        directionHint: 'Sweep Down-Left, then turn Right (撇點/撇折)',
      };
    }
    return {
      category: 'turning',
      directionHint: 'Follow the turning stroke from top/left downward',
    };
  }

  if (clean.startsWith('橫')) {
    return {
      category: 'heng',
      directionHint: 'Draw horizontally from Left → Right (由左至右)',
    };
  }
  if (clean.startsWith('豎') || clean.startsWith('竖')) {
    return {
      category: 'shu',
      directionHint: 'Draw vertically from Top → Bottom (由上至下)',
    };
  }
  if (clean.startsWith('撇')) {
    return {
      category: 'pie',
      directionHint: 'Sweep diagonally from Top-Right → Bottom-Left (由右上往左下)',
    };
  }
  if (clean.startsWith('捺')) {
    return {
      category: 'na',
      directionHint: 'Sweep diagonally from Top-Left → Bottom-Right (由左上往右下)',
    };
  }
  if (clean.startsWith('點')) {
    return {
      category: 'dian',
      directionHint: 'Press a short stroke downward (由上往下點)',
    };
  }
  if (clean.startsWith('提')) {
    return {
      category: 'ti',
      directionHint: 'Flick upward from Bottom-Left → Top-Right (由左下往右上提)',
    };
  }

  return {
    category: 'any',
    directionHint: 'Draw from Top-to-Bottom / Left-to-Right along the guide',
  };
}

/**
 * Handcrafted stroke coordinates (in 288x288 Mi-Zi-Ge space) for stage characters and radicals
 */
const PRESET_CHAR_STROKES: Record<string, Point2D[][]> = {
  友: [
    // 1. 橫 (héng)
    [{ x: 68, y: 106 }, { x: 144, y: 102 }, { x: 218, y: 98 }],
    // 2. 撇 (piě)
    [{ x: 136, y: 52 }, { x: 122, y: 126 }, { x: 88, y: 185 }, { x: 52, y: 232 }],
    // 3. 橫撇 (héngpiě)
    [{ x: 122, y: 142 }, { x: 188, y: 138 }, { x: 156, y: 192 }, { x: 96, y: 238 }],
    // 4. 捺 (nà)
    [{ x: 118, y: 166 }, { x: 166, y: 204 }, { x: 232, y: 240 }],
  ],
  你: [
    // 1. 撇 (left radical)
    [{ x: 96, y: 56 }, { x: 74, y: 108 }, { x: 46, y: 154 }],
    // 2. 豎 (left radical vertical)
    [{ x: 78, y: 106 }, { x: 78, y: 174 }, { x: 78, y: 238 }],
    // 3. 撇 (top right)
    [{ x: 148, y: 54 }, { x: 128, y: 96 }, { x: 108, y: 128 }],
    // 4. 橫鉤 (top cap)
    [{ x: 132, y: 92 }, { x: 218, y: 88 }, { x: 200, y: 116 }],
    // 5. 豎鉤 (center vertical hook)
    [{ x: 168, y: 106 }, { x: 168, y: 186 }, { x: 168, y: 234 }, { x: 148, y: 220 }],
    // 6. 撇 (left drop)
    [{ x: 136, y: 148 }, { x: 118, y: 182 }, { x: 102, y: 210 }],
    // 7. 點 (right drop)
    [{ x: 196, y: 150 }, { x: 216, y: 178 }, { x: 232, y: 206 }],
  ],
  好: [
    // 1. 撇點 (female radical)
    [{ x: 86, y: 58 }, { x: 64, y: 146 }, { x: 112, y: 192 }],
    // 2. 撇
    [{ x: 112, y: 98 }, { x: 92, y: 168 }, { x: 54, y: 226 }],
    // 3. 提 / 橫
    [{ x: 42, y: 132 }, { x: 84, y: 126 }, { x: 124, y: 120 }],
    // 4. 橫撇 (child radical)
    [{ x: 142, y: 74 }, { x: 216, y: 70 }, { x: 176, y: 116 }],
    // 5. 彎鉤
    [{ x: 176, y: 116 }, { x: 184, y: 180 }, { x: 176, y: 236 }, { x: 154, y: 220 }],
    // 6. 橫
    [{ x: 128, y: 148 }, { x: 184, y: 144 }, { x: 238, y: 140 }],
  ],
  我: [
    // 1. 撇 (top slant)
    [{ x: 112, y: 64 }, { x: 76, y: 94 }],
    // 2. 橫
    [{ x: 58, y: 122 }, { x: 146, y: 116 }],
    // 3. 豎鉤
    [{ x: 106, y: 106 }, { x: 106, y: 214 }, { x: 88, y: 196 }],
    // 4. 提
    [{ x: 64, y: 218 }, { x: 130, y: 172 }],
    // 5. 斜鉤
    [{ x: 148, y: 54 }, { x: 184, y: 136 }, { x: 224, y: 228 }, { x: 236, y: 212 }],
    // 6. 撇
    [{ x: 216, y: 116 }, { x: 174, y: 156 }],
    // 7. 點
    [{ x: 206, y: 72 }, { x: 228, y: 94 }],
  ],
  叫: [
    // 1. 豎 (mouth radical)
    [{ x: 62, y: 98 }, { x: 62, y: 188 }],
    // 2. 橫折
    [{ x: 62, y: 98 }, { x: 130, y: 98 }, { x: 130, y: 188 }],
    // 3. 橫
    [{ x: 62, y: 188 }, { x: 130, y: 188 }],
    // 4. 豎
    [{ x: 170, y: 60 }, { x: 170, y: 236 }],
    // 5. 豎折
    [{ x: 218, y: 88 }, { x: 218, y: 194 }, { x: 244, y: 194 }],
  ],
  姓: [
    // 1. 撇點
    [{ x: 74, y: 70 }, { x: 54, y: 150 }, { x: 104, y: 186 }],
    // 2. 撇
    [{ x: 104, y: 102 }, { x: 78, y: 170 }, { x: 46, y: 224 }],
    // 3. 提
    [{ x: 40, y: 136 }, { x: 112, y: 122 }],
    // 4. 撇
    [{ x: 164, y: 68 }, { x: 136, y: 108 }],
    // 5. 橫
    [{ x: 144, y: 106 }, { x: 234, y: 102 }],
    // 6. 豎
    [{ x: 186, y: 106 }, { x: 186, y: 232 }],
    // 7. 橫
    [{ x: 148, y: 168 }, { x: 228, y: 164 }],
    // 8. 橫
    [{ x: 132, y: 232 }, { x: 242, y: 228 }],
  ],
  他: [
    // 1. 撇
    [{ x: 96, y: 56 }, { x: 72, y: 112 }, { x: 44, y: 160 }],
    // 2. 豎
    [{ x: 76, y: 106 }, { x: 76, y: 238 }],
    // 3. 橫折鉤
    [{ x: 126, y: 104 }, { x: 218, y: 98 }, { x: 218, y: 172 }, { x: 202, y: 158 }],
    // 4. 豎
    [{ x: 154, y: 72 }, { x: 154, y: 224 }],
    // 5. 豎彎鉤
    [{ x: 188, y: 66 }, { x: 188, y: 216 }, { x: 236, y: 216 }],
  ],
  她: [
    // 1. 撇點
    [{ x: 74, y: 72 }, { x: 54, y: 152 }, { x: 102, y: 188 }],
    // 2. 撇
    [{ x: 102, y: 104 }, { x: 78, y: 172 }, { x: 46, y: 226 }],
    // 3. 提
    [{ x: 40, y: 136 }, { x: 112, y: 122 }],
    // 4. 橫折鉤
    [{ x: 138, y: 102 }, { x: 224, y: 98 }, { x: 224, y: 172 }, { x: 210, y: 160 }],
    // 5. 豎
    [{ x: 164, y: 72 }, { x: 164, y: 224 }],
    // 6. 豎彎鉤
    [{ x: 196, y: 68 }, { x: 196, y: 214 }, { x: 238, y: 214 }],
  ],
  新: [
    // 1. 點
    [{ x: 76, y: 64 }, { x: 86, y: 84 }],
    // 2. 橫
    [{ x: 50, y: 94 }, { x: 126, y: 90 }],
    // 3. 點
    [{ x: 62, y: 118 }, { x: 72, y: 138 }],
    // 4. 撇
    [{ x: 116, y: 112 }, { x: 104, y: 134 }],
    // 5. 橫
    [{ x: 46, y: 148 }, { x: 132, y: 144 }],
    // 6. 豎
    [{ x: 88, y: 148 }, { x: 88, y: 234 }],
    // 7. 撇
    [{ x: 76, y: 178 }, { x: 44, y: 226 }],
    // 8. 捺
    [{ x: 98, y: 180 }, { x: 128, y: 224 }],
    // 9. 撇
    [{ x: 188, y: 58 }, { x: 154, y: 98 }],
    // 10. 橫
    [{ x: 154, y: 98 }, { x: 236, y: 94 }],
    // 11. 撇
    [{ x: 178, y: 108 }, { x: 150, y: 162 }, { x: 138, y: 228 }],
    // 12. 豎
    [{ x: 216, y: 102 }, { x: 216, y: 236 }],
  ],
  生: [
    // 1. 撇
    [{ x: 108, y: 68 }, { x: 80, y: 108 }],
    // 2. 橫
    [{ x: 88, y: 106 }, { x: 206, y: 100 }],
    // 3. 豎
    [{ x: 144, y: 104 }, { x: 144, y: 230 }],
    // 4. 橫
    [{ x: 94, y: 166 }, { x: 196, y: 162 }],
    // 5. 橫
    [{ x: 62, y: 230 }, { x: 228, y: 226 }],
  ],
  文: [
    // 1. 點
    [{ x: 144, y: 58 }, { x: 144, y: 84 }],
    // 2. 橫
    [{ x: 60, y: 96 }, { x: 228, y: 92 }],
    // 3. 撇
    [{ x: 144, y: 96 }, { x: 104, y: 166 }, { x: 56, y: 230 }],
    // 4. 捺
    [{ x: 126, y: 128 }, { x: 182, y: 182 }, { x: 232, y: 230 }],
  ],
  日: [
    [{ x: 84, y: 72 }, { x: 84, y: 218 }],
    [{ x: 84, y: 72 }, { x: 204, y: 72 }, { x: 204, y: 218 }],
    [{ x: 84, y: 144 }, { x: 204, y: 144 }],
    [{ x: 84, y: 218 }, { x: 204, y: 218 }],
  ],
  本: [
    [{ x: 62, y: 108 }, { x: 226, y: 108 }],
    [{ x: 144, y: 56 }, { x: 144, y: 228 }],
    [{ x: 140, y: 112 }, { x: 92, y: 168 }, { x: 56, y: 216 }],
    [{ x: 148, y: 112 }, { x: 196, y: 168 }, { x: 232, y: 216 }],
    [{ x: 92, y: 198 }, { x: 196, y: 198 }],
  ],
  水: [
    [{ x: 144, y: 56 }, { x: 144, y: 236 }, { x: 124, y: 218 }],
    [{ x: 74, y: 124 }, { x: 116, y: 118 }, { x: 92, y: 156 }],
    [{ x: 92, y: 168 }, { x: 56, y: 224 }],
    [{ x: 162, y: 116 }, { x: 196, y: 168 }, { x: 234, y: 224 }],
  ],
  大: [
    [{ x: 60, y: 108 }, { x: 228, y: 108 }],
    [{ x: 144, y: 64 }, { x: 116, y: 152 }, { x: 56, y: 234 }],
    [{ x: 124, y: 122 }, { x: 180, y: 178 }, { x: 232, y: 234 }],
  ],
  人: [
    [{ x: 144, y: 60 }, { x: 108, y: 150 }, { x: 58, y: 232 }],
    [{ x: 124, y: 130 }, { x: 178, y: 180 }, { x: 230, y: 232 }],
  ],
  中: [
    [{ x: 74, y: 100 }, { x: 74, y: 186 }],
    [{ x: 74, y: 100 }, { x: 214, y: 100 }, { x: 214, y: 186 }],
    [{ x: 74, y: 186 }, { x: 214, y: 186 }],
    [{ x: 144, y: 54 }, { x: 144, y: 236 }],
  ],
  一: [
    [{ x: 56, y: 144 }, { x: 232, y: 144 }],
  ],
  二: [
    [{ x: 80, y: 104 }, { x: 208, y: 104 }],
    [{ x: 56, y: 188 }, { x: 232, y: 188 }],
  ],
  三: [
    [{ x: 80, y: 88 }, { x: 208, y: 88 }],
    [{ x: 96, y: 144 }, { x: 192, y: 144 }],
    [{ x: 56, y: 200 }, { x: 232, y: 200 }],
  ],
  十: [
    [{ x: 55, y: 144 }, { x: 233, y: 144 }],
    [{ x: 144, y: 56 }, { x: 144, y: 232 }],
  ],
  不: [
    [{ x: 58, y: 74 }, { x: 144, y: 70 }, { x: 230, y: 68 }],
    [{ x: 152, y: 72 }, { x: 112, y: 144 }, { x: 54, y: 212 }],
    [{ x: 144, y: 116 }, { x: 144, y: 178 }, { x: 144, y: 242 }],
    [{ x: 168, y: 134 }, { x: 204, y: 170 }, { x: 234, y: 206 }],
  ],
  橫: [
    [{ x: 54, y: 144 }, { x: 144, y: 142 }, { x: 234, y: 140 }],
  ],
  豎: [
    [{ x: 144, y: 52 }, { x: 144, y: 144 }, { x: 144, y: 236 }],
  ],
  撇: [
    [{ x: 196, y: 58 }, { x: 148, y: 144 }, { x: 76, y: 228 }],
  ],
  捺: [
    [{ x: 76, y: 64 }, { x: 148, y: 148 }, { x: 222, y: 228 }],
  ],
  點: [
    [{ x: 140, y: 110 }, { x: 156, y: 168 }],
  ],
  提: [
    [{ x: 88, y: 172 }, { x: 184, y: 116 }],
  ],
  老: [
    [{ x: 74, y: 84 }, { x: 214, y: 80 }],
    [{ x: 144, y: 52 }, { x: 144, y: 154 }],
    [{ x: 50, y: 144 }, { x: 238, y: 140 }],
    [{ x: 200, y: 92 }, { x: 130, y: 168 }, { x: 56, y: 236 }],
    [{ x: 116, y: 168 }, { x: 104, y: 226 }],
    [{ x: 156, y: 158 }, { x: 156, y: 218 }, { x: 224, y: 218 }, { x: 224, y: 198 }],
  ],
  師: [
    [{ x: 74, y: 64 }, { x: 56, y: 94 }],
    [{ x: 56, y: 96 }, { x: 116, y: 92 }],
    [{ x: 62, y: 106 }, { x: 62, y: 228 }],
    [{ x: 112, y: 96 }, { x: 112, y: 228 }],
    [{ x: 152, y: 72 }, { x: 228, y: 70 }],
    [{ x: 186, y: 72 }, { x: 186, y: 114 }],
    [{ x: 146, y: 116 }, { x: 232, y: 114 }],
    [{ x: 156, y: 120 }, { x: 156, y: 224 }],
    [{ x: 222, y: 120 }, { x: 222, y: 224 }],
    [{ x: 188, y: 116 }, { x: 188, y: 238 }],
  ],
  謝: [
    [{ x: 80, y: 54 }, { x: 88, y: 76 }],
    [{ x: 54, y: 88 }, { x: 116, y: 86 }],
    [{ x: 62, y: 112 }, { x: 108, y: 110 }],
    [{ x: 62, y: 136 }, { x: 108, y: 134 }],
    [{ x: 60, y: 162 }, { x: 60, y: 216 }],
    [{ x: 60, y: 162 }, { x: 108, y: 162 }, { x: 108, y: 216 }],
    [{ x: 60, y: 216 }, { x: 108, y: 216 }],
    [{ x: 148, y: 60 }, { x: 126, y: 94 }],
    [{ x: 124, y: 98 }, { x: 190, y: 94 }],
    [{ x: 142, y: 114 }, { x: 142, y: 198 }, { x: 172, y: 198 }],
    [{ x: 156, y: 134 }, { x: 188, y: 132 }],
    [{ x: 156, y: 164 }, { x: 188, y: 162 }],
    [{ x: 132, y: 228 }, { x: 192, y: 202 }],
    [{ x: 216, y: 64 }, { x: 216, y: 118 }],
    [{ x: 204, y: 118 }, { x: 238, y: 116 }],
    [{ x: 204, y: 144 }, { x: 236, y: 144 }],
    [{ x: 224, y: 122 }, { x: 224, y: 214 }, { x: 242, y: 236 }],
  ],
  客: [
    [{ x: 144, y: 52 }, { x: 144, y: 74 }],
    [{ x: 74, y: 82 }, { x: 60, y: 108 }],
    [{ x: 74, y: 82 }, { x: 216, y: 80 }, { x: 202, y: 108 }],
    [{ x: 140, y: 98 }, { x: 108, y: 136 }],
    [{ x: 108, y: 138 }, { x: 180, y: 134 }, { x: 128, y: 186 }],
    [{ x: 118, y: 152 }, { x: 186, y: 178 }],
    [{ x: 92, y: 192 }, { x: 92, y: 236 }],
    [{ x: 92, y: 192 }, { x: 196, y: 192 }, { x: 196, y: 236 }],
    [{ x: 92, y: 236 }, { x: 196, y: 236 }],
  ],
  氣: [
    [{ x: 108, y: 60 }, { x: 80, y: 88 }],
    [{ x: 76, y: 92 }, { x: 198, y: 90 }],
    [{ x: 80, y: 124 }, { x: 194, y: 122 }],
    [{ x: 68, y: 158 }, { x: 206, y: 154 }, { x: 206, y: 228 }, { x: 226, y: 216 }],
    [{ x: 108, y: 172 }, { x: 108, y: 194 }],
    [{ x: 180, y: 170 }, { x: 180, y: 194 }],
    [{ x: 144, y: 168 }, { x: 144, y: 236 }],
    [{ x: 144, y: 200 }, { x: 96, y: 234 }],
    [{ x: 144, y: 200 }, { x: 192, y: 234 }],
    [{ x: 136, y: 182 }, { x: 152, y: 182 }],
  ],
  對: [
    [{ x: 92, y: 62 }, { x: 70, y: 94 }],
    [{ x: 60, y: 98 }, { x: 124, y: 96 }],
    [{ x: 90, y: 100 }, { x: 90, y: 152 }],
    [{ x: 66, y: 132 }, { x: 120, y: 130 }],
    [{ x: 56, y: 176 }, { x: 126, y: 156 }],
    [{ x: 70, y: 162 }, { x: 70, y: 228 }],
    [{ x: 114, y: 158 }, { x: 114, y: 228 }],
    [{ x: 150, y: 64 }, { x: 150, y: 110 }],
    [{ x: 174, y: 62 }, { x: 174, y: 108 }],
    [{ x: 136, y: 114 }, { x: 232, y: 110 }],
    [{ x: 190, y: 114 }, { x: 190, y: 226 }, { x: 174, y: 212 }],
    [{ x: 156, y: 152 }, { x: 224, y: 182 }],
    [{ x: 216, y: 136 }, { x: 230, y: 158 }],
    [{ x: 156, y: 218 }, { x: 228, y: 214 }],
  ],
  起: [
    [{ x: 74, y: 74 }, { x: 136, y: 72 }],
    [{ x: 104, y: 52 }, { x: 104, y: 120 }],
    [{ x: 76, y: 118 }, { x: 134, y: 116 }],
    [{ x: 66, y: 148 }, { x: 140, y: 146 }],
    [{ x: 104, y: 148 }, { x: 104, y: 228 }],
    [{ x: 64, y: 184 }, { x: 80, y: 214 }],
    [{ x: 54, y: 226 }, { x: 154, y: 202 }, { x: 228, y: 228 }],
    [{ x: 170, y: 80 }, { x: 228, y: 78 }],
    [{ x: 198, y: 82 }, { x: 198, y: 156 }],
    [{ x: 174, y: 124 }, { x: 224, y: 122 }],
  ],
  沒: [
    [{ x: 74, y: 68 }, { x: 84, y: 92 }],
    [{ x: 62, y: 118 }, { x: 74, y: 142 }],
    [{ x: 54, y: 212 }, { x: 96, y: 168 }],
    [{ x: 140, y: 76 }, { x: 196, y: 74 }, { x: 182, y: 112 }],
    [{ x: 126, y: 116 }, { x: 144, y: 160 }, { x: 116, y: 220 }],
    [{ x: 146, y: 132 }, { x: 204, y: 130 }, { x: 164, y: 186 }, { x: 124, y: 232 }],
    [{ x: 154, y: 158 }, { x: 196, y: 198 }, { x: 236, y: 232 }],
  ],
  同: [
    [{ x: 68, y: 80 }, { x: 68, y: 232 }],
    [{ x: 68, y: 80 }, { x: 218, y: 80 }, { x: 218, y: 232 }, { x: 198, y: 216 }],
    [{ x: 144, y: 94 }, { x: 144, y: 130 }],
    [{ x: 106, y: 142 }, { x: 182, y: 140 }],
    [{ x: 114, y: 164 }, { x: 114, y: 214 }],
    [{ x: 114, y: 164 }, { x: 174, y: 164 }, { x: 174, y: 214 }],
  ],
  學: [
    [{ x: 80, y: 58 }, { x: 86, y: 80 }],
    [{ x: 120, y: 56 }, { x: 110, y: 80 }],
    [{ x: 170, y: 54 }, { x: 158, y: 78 }],
    [{ x: 68, y: 96 }, { x: 56, y: 120 }],
    [{ x: 68, y: 96 }, { x: 218, y: 92 }, { x: 206, y: 120 }],
    [{ x: 116, y: 110 }, { x: 96, y: 136 }],
    [{ x: 172, y: 108 }, { x: 188, y: 134 }],
    [{ x: 86, y: 138 }, { x: 202, y: 136 }],
    [{ x: 144, y: 140 }, { x: 144, y: 184 }],
    [{ x: 104, y: 164 }, { x: 184, y: 162 }],
    [{ x: 82, y: 188 }, { x: 206, y: 186 }],
    [{ x: 128, y: 196 }, { x: 112, y: 228 }],
    [{ x: 144, y: 188 }, { x: 144, y: 236 }, { x: 126, y: 220 }],
    [{ x: 166, y: 194 }, { x: 192, y: 228 }],
    [{ x: 138, y: 212 }, { x: 196, y: 210 }],
    [{ x: 92, y: 238 }, { x: 204, y: 236 }],
  ],
  名: [
    [{ x: 134, y: 60 }, { x: 102, y: 104 }],
    [{ x: 102, y: 106 }, { x: 178, y: 102 }, { x: 136, y: 162 }, { x: 74, y: 198 }],
    [{ x: 130, y: 128 }, { x: 150, y: 154 }],
    [{ x: 104, y: 178 }, { x: 104, y: 232 }],
    [{ x: 104, y: 178 }, { x: 194, y: 178 }, { x: 194, y: 232 }],
    [{ x: 104, y: 232 }, { x: 194, y: 232 }],
  ],
  字: [
    [{ x: 144, y: 52 }, { x: 144, y: 76 }],
    [{ x: 74, y: 86 }, { x: 62, y: 114 }],
    [{ x: 74, y: 86 }, { x: 216, y: 84 }, { x: 204, y: 114 }],
    [{ x: 120, y: 128 }, { x: 178, y: 124 }, { x: 142, y: 164 }],
    [{ x: 142, y: 164 }, { x: 148, y: 208 }, { x: 142, y: 238 }, { x: 124, y: 222 }],
    [{ x: 88, y: 186 }, { x: 206, y: 182 }],
  ],
  了: [
    [{ x: 84, y: 88 }, { x: 204, y: 84 }, { x: 148, y: 144 }],
    [{ x: 148, y: 144 }, { x: 156, y: 198 }, { x: 144, y: 238 }, { x: 122, y: 220 }],
  ],
  再: [
    [{ x: 64, y: 78 }, { x: 224, y: 74 }],
    [{ x: 110, y: 82 }, { x: 110, y: 232 }],
    [{ x: 84, y: 132 }, { x: 84, y: 232 }],
    [{ x: 84, y: 132 }, { x: 208, y: 130 }, { x: 208, y: 232 }],
    [{ x: 86, y: 180 }, { x: 206, y: 178 }],
    [{ x: 60, y: 232 }, { x: 228, y: 230 }],
  ],
  見: [
    [{ x: 92, y: 64 }, { x: 92, y: 172 }],
    [{ x: 92, y: 64 }, { x: 196, y: 64 }, { x: 196, y: 172 }],
    [{ x: 92, y: 100 }, { x: 196, y: 100 }],
    [{ x: 92, y: 136 }, { x: 196, y: 136 }],
    [{ x: 92, y: 172 }, { x: 196, y: 172 }],
    [{ x: 126, y: 174 }, { x: 98, y: 214 }, { x: 64, y: 238 }],
    [{ x: 162, y: 174 }, { x: 162, y: 218 }, { x: 216, y: 218 }, { x: 226, y: 198 }],
  ],
  國: [
    [{ x: 56, y: 58 }, { x: 56, y: 236 }],
    [{ x: 56, y: 58 }, { x: 232, y: 58 }, { x: 232, y: 236 }],
    [{ x: 94, y: 92 }, { x: 192, y: 90 }],
    [{ x: 144, y: 92 }, { x: 144, y: 162 }],
    [{ x: 96, y: 128 }, { x: 190, y: 126 }],
    [{ x: 92, y: 164 }, { x: 196, y: 162 }],
    [{ x: 110, y: 108 }, { x: 110, y: 182 }],
    [{ x: 178, y: 104 }, { x: 178, y: 182 }],
    [{ x: 156, y: 174 }, { x: 188, y: 198 }],
    [{ x: 192, y: 178 }, { x: 202, y: 194 }],
    [{ x: 56, y: 236 }, { x: 232, y: 236 }],
  ],
  愛: [
    [{ x: 144, y: 50 }, { x: 114, y: 74 }],
    [{ x: 88, y: 76 }, { x: 96, y: 96 }],
    [{ x: 140, y: 74 }, { x: 144, y: 94 }],
    [{ x: 194, y: 70 }, { x: 184, y: 92 }],
    [{ x: 80, y: 104 }, { x: 68, y: 124 }],
    [{ x: 80, y: 104 }, { x: 210, y: 100 }, { x: 198, y: 124 }],
    [{ x: 98, y: 128 }, { x: 86, y: 150 }],
    [{ x: 98, y: 130 }, { x: 188, y: 128 }, { x: 174, y: 152 }],
    [{ x: 116, y: 146 }, { x: 134, y: 164 }],
    [{ x: 172, y: 144 }, { x: 160, y: 164 }],
    [{ x: 110, y: 174 }, { x: 86, y: 206 }],
    [{ x: 86, y: 206 }, { x: 186, y: 202 }, { x: 148, y: 238 }],
    [{ x: 130, y: 208 }, { x: 176, y: 224 }, { x: 226, y: 236 }],
  ],
};

/**
 * Infers an accurate Traditional Chinese stroke name and Pinyin (e.g. "橫折鉤 (héngzhégōu)")
 * directly from a stroke's centerline median trajectory in 288x288 canvas space.
 */
export function inferStrokeLabelFromMedian(pts: Point2D[]): string {
  if (!pts || pts.length < 2) return '橫 (héng)';
  const len = computeStrokePathLength(pts);
  const p0 = interpolatePointOnPolyline(pts, 0.1);
  const pMid = interpolatePointOnPolyline(pts, 0.45);
  const p82 = interpolatePointOnPolyline(pts, 0.82);
  const pEnd = pts[pts.length - 1];

  const totalDx = pEnd.x - p0.x;
  const totalDy = pEnd.y - p0.y;
  const dx1 = pMid.x - p0.x;
  const dy1 = pMid.y - p0.y;
  const dx2 = pEnd.x - pMid.x;
  const dy2 = pEnd.y - pMid.y;
  const hookDx = pEnd.x - p82.x;
  const hookDy = pEnd.y - p82.y;

  // 1. Compound turning strokes
  if (dx1 > 12 && Math.abs(dy1) < dx1 * 0.65 && dy2 > 14) {
    if (dx2 < -18 && hookDx >= -8) return '橫撇 (héngpiě)';
    if (hookDx < -10 && dy2 > 22) return '橫折鉤 (héngzhégōu)';
    if (dy2 < 22 && dx2 < -4) return '橫鉤 (hénggōu)';
    return '橫折 (héngzhé)';
  }
  if (dx1 < -8 && dy1 > 10 && dx2 > 10) {
    return dy2 > 8 ? '撇點 (piědiǎn)' : '撇折 (piězhé)';
  }
  if (dy1 > 14 && Math.abs(dx1) < dy1 * 0.55 && dx2 > 14 && Math.abs(dy2) < dx2 * 0.8) {
    return hookDy < -4 ? '豎彎鉤 (shùwāngōu)' : '豎折 (shùzhé)';
  }
  if (totalDy > 35 && Math.abs(p82.x - p0.x) < totalDy * 0.35 && hookDx < -6 && len > 45) {
    return '豎鉤 (shùgōu)';
  }

  // 2. Single strokes
  if (totalDx > 10 && totalDy < -8 && Math.abs(totalDy) > totalDx * 0.28) {
    return '提 (tí)';
  }
  if (totalDy > 14 && Math.abs(totalDx) <= totalDy * 0.32) {
    return '豎 (shù)';
  }
  if (totalDx > 10 && Math.abs(totalDy) <= totalDx * 0.42) {
    return '橫 (héng)';
  }
  if (totalDx < -6 && totalDy > 6) {
    return '撇 (piě)';
  }
  if (totalDx > 4 && totalDy > 6) {
    return len < 52 ? '點 (diǎn)' : '捺 (nà)';
  }
  if (len < 38 && totalDy >= -2) {
    return '點 (diǎn)';
  }
  if (Math.abs(totalDy) > Math.abs(totalDx)) {
    return '豎 (shù)';
  }
  return '橫 (héng)';
}

/**
 * Ensures the stroke label list for a character always matches the exact number of strokes
 * in hanzi-writer-data (so characters like 師=10, 謝=17, 學=16, 鬱=29 never stop early!).
 */
export function getResolvedStrokeList(
  char: string,
  rawStrokes: string[],
  canvasSize: number = 288
): string[] {
  const hwData = getHanziWriterData(char);
  if (hwData && hwData.medians.length > 0) {
    if (rawStrokes.length === hwData.medians.length) {
      return rawStrokes;
    }
    return hwData.medians.map((m) =>
      inferStrokeLabelFromMedian(convertMedianToCanvasPoints(m, canvasSize))
    );
  }
  const preset = PRESET_CHAR_STROKES[char];
  if (preset && preset.length > 0 && rawStrokes.length !== preset.length) {
    return preset.map((pts) => inferStrokeLabelFromMedian(pts));
  }
  return rawStrokes.length > 0
    ? rawStrokes
    : ['橫 (héng)', '豎 (shù)', '撇 (piě)', '捺 (nà)'];
}

/**
 * Generates step-by-stroke demonstration paths for any character so the learner can watch
 * an animated tutorial of how to draw the character before or during practice.
 */
export function getCharacterStrokePaths(
  char: string,
  strokeLabels: string[],
  canvasSize: number = 288
): StrokeDemoTrajectory[] {
  const hwData = getHanziWriterData(char);
  const labels = getResolvedStrokeList(char, strokeLabels, canvasSize);
  const preset = PRESET_CHAR_STROKES[char];
  const scale = canvasSize / 288;

  return labels.map((label, idx) => {
    const { category, directionHint } = classifyStrokeLabel(label);

    let scaledPoints: Point2D[];
    let svgPath: string | undefined;

    if (hwData && hwData.medians[idx]) {
      scaledPoints = convertMedianToCanvasPoints(hwData.medians[idx], canvasSize);
      svgPath = hwData.strokes[idx];
    } else if (preset && preset[idx]) {
      scaledPoints = preset[idx].map((pt) => ({
        x: Math.round(pt.x * scale),
        y: Math.round(pt.y * scale),
      }));
    } else {
      // Intelligently distribute strokes within the 288x288 character area
      const total = labels.length;
      const progress = total > 1 ? idx / (total - 1) : 0.5;
      const midY = 72 + progress * 138;
      const leftX = 64;
      const rightX = 224;
      const centerX = 144;

      let rawPoints: Point2D[];
      switch (category) {
        case 'heng':
          rawPoints = [
            { x: leftX, y: midY },
            { x: centerX, y: midY },
            { x: rightX, y: midY },
          ];
          break;
        case 'shu':
          const colX = centerX + ((idx % 3) - 1) * 36;
          rawPoints = [
            { x: colX, y: Math.max(54, midY - 50) },
            { x: colX, y: Math.min(236, midY + 50) },
          ];
          break;
        case 'pie':
          rawPoints = [
            { x: centerX + 40, y: Math.max(54, midY - 40) },
            { x: centerX - 10, y: midY + 10 },
            { x: leftX + 10, y: Math.min(236, midY + 55) },
          ];
          break;
        case 'na':
          rawPoints = [
            { x: centerX - 35, y: Math.max(56, midY - 35) },
            { x: centerX + 15, y: midY + 15 },
            { x: rightX - 10, y: Math.min(236, midY + 55) },
          ];
          break;
        case 'dian':
          rawPoints = [
            { x: centerX + (idx % 2 === 0 ? -30 : 30), y: midY - 14 },
            { x: centerX + (idx % 2 === 0 ? -18 : 42), y: midY + 18 },
          ];
          break;
        case 'ti':
          rawPoints = [
            { x: leftX + 16, y: midY + 20 },
            { x: centerX + 10, y: midY - 20 },
          ];
          break;
        case 'turning':
        default:
          rawPoints = [
            { x: leftX + 12, y: Math.max(60, midY - 20) },
            { x: rightX - 18, y: Math.max(60, midY - 20) },
            { x: rightX - 18, y: Math.min(230, midY + 45) },
          ];
          break;
      }
      scaledPoints = rawPoints.map((pt) => ({
        x: Math.round(pt.x * scale),
        y: Math.round(pt.y * scale),
      }));
    }

    const ruleTip =
      category === 'heng'
        ? 'Rule: Horizontal strokes always go Left → Right (先左後右).'
        : category === 'shu'
        ? 'Rule: Vertical strokes always go Top → Bottom (先上後下).'
        : category === 'pie'
        ? 'Rule: Left-falling sweeps start at Top-Right and sweep to Bottom-Left (由右上往左下).'
        : category === 'na'
        ? 'Rule: Right-falling sweeps start at Top-Left and press to Bottom-Right (由左上往右下).'
        : `Rule: Start at circle #${idx + 1} and follow the yellow arrow path without lifting your brush.`;

    return {
      strokeNumber: idx + 1,
      label,
      category,
      directionHint,
      ruleTip,
      points: scaledPoints,
      startPoint: scaledPoints[0],
      endPoint: scaledPoints[scaledPoints.length - 1],
      svgPath,
    };
  });
}

/**
 * Computes distance from point p to segment a-b.
 */
function distToSegment(p: Point2D, a: Point2D, b: Point2D): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

/**
 * Computes minimum distance from point p to a polyline.
 */
export function distToPolyline(p: Point2D, polyline: Point2D[]): number {
  if (polyline.length === 0) return Infinity;
  if (polyline.length === 1) return Math.hypot(p.x - polyline[0].x, p.y - polyline[0].y);
  let minD = Infinity;
  for (let i = 1; i < polyline.length; i++) {
    const d = distToSegment(p, polyline[i - 1], polyline[i]);
    if (d < minD) minD = d;
  }
  return minD;
}

/**
 * Computes the overlap ratio (0..1) of a user's drawn stroke against the specific
 * current target stroke's median trajectory (in 288x288 space).
 */
export function computeTargetStrokeOverlapRatio(
  drawnPoints: Point2D[],
  targetPoints: Point2D[],
  corridorRadius: number = 42
): number {
  if (drawnPoints.length === 0 || targetPoints.length === 0) return 1;

  // Densify drawn points every 5px
  const sampled: Point2D[] = [];
  for (let i = 0; i < drawnPoints.length; i++) {
    sampled.push(drawnPoints[i]);
    if (i > 0) {
      const prev = drawnPoints[i - 1];
      const curr = drawnPoints[i];
      const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
      const steps = Math.floor(dist / 5);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        sampled.push({
          x: prev.x + (curr.x - prev.x) * t,
          y: prev.y + (curr.y - prev.y) * t,
        });
      }
    }
  }

  let hits = 0;
  for (const pt of sampled) {
    const d = distToPolyline(pt, targetPoints);
    if (d <= corridorRadius) {
      hits++;
    }
  }

  return sampled.length > 0 ? hits / sampled.length : 0;
}

/**
 * Interpolates a 2D point along a polyline given normalized progress t in [0, 1].
 */
export function interpolatePointOnPolyline(points: Point2D[], t: number): Point2D {
  if (points.length === 0) return { x: 144, y: 144 };
  if (points.length === 1 || t <= 0) return points[0];
  if (t >= 1) return points[points.length - 1];

  const totalLen = computeStrokePathLength(points);
  if (totalLen <= 0) return points[0];

  const targetDist = t * totalLen;
  let accumulated = 0;

  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    if (accumulated + segLen >= targetDist && segLen > 0) {
      const localT = (targetDist - accumulated) / segLen;
      return {
        x: p0.x + (p1.x - p0.x) * localT,
        y: p0.y + (p1.y - p0.y) * localT,
      };
    }
    accumulated += segLen;
  }

  return points[points.length - 1];
}

/**
 * Computes total path length of a drawn polyline.
 */
export function computeStrokePathLength(points: Point2D[]): number {
  if (points.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
}

/**
 * Validates whether a drawn stroke's geometric trajectory matches the expected stroke category.
 */
export function checkStrokeDirection(
  points: Point2D[],
  category: ExpectedStrokeCategory
): boolean {
  if (points.length < 2) return false;
  const start = points[0];
  const end = points[points.length - 1];
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  // Also check initial segment (first 35% of points) for compound turning strokes
  const midIndex = Math.max(1, Math.floor(points.length * 0.4));
  const mid = points[midIndex];
  const initDx = mid.x - start.x;
  const initDy = mid.y - start.y;

  switch (category) {
    case 'heng':
      // Must move Left -> Right (dx > 6) and not predominantly vertical
      return dx > 6 && Math.abs(dy) <= Math.abs(dx) * 1.6;

    case 'shu':
      // Must move Top -> Bottom (dy > 6) and not predominantly horizontal
      return dy > 6 && Math.abs(dx) <= Math.abs(dy) * 1.6;

    case 'pie':
      // Must move Downward (dy > 4) and Leftward (dx < 14, or mid/end sweeps left)
      return dy > 4 && (dx < 14 || end.x - mid.x < 4);

    case 'na':
      // Must move Downward (dy > 4) and Rightward (dx > 4)
      return dx > 4 && dy > 4;

    case 'dian':
      // Must move generally downward (dy >= -4) and not backwards up-left
      return dy >= -4 && !(dx < -18 && dy < 0);

    case 'ti':
      // Must move Rightward (dx > 4) and Upward (dy < 10)
      return dx > 4 && dy < 10;

    case 'turning':
      // Compound strokes start either Left->Right (initDx > 4) or Top->Bottom (initDy > 4)
      // and end lower than or right of where they started (never drawn bottom-to-top backwards)
      return (initDx > 4 || initDy > 4) && !(dx < -30 && dy < -25);

    case 'any':
    default:
      // Reject obvious backwards bottom-right to top-left scribbles
      return !(dx < -30 && dy < -30);
  }
}

/**
 * Evaluates a user's drawn stroke against:
 * 1. Minimum length
 * 2. Guide overlap ratio (0..1) from the target stroke corridor or offscreen character template mask
 * 3. Expected stroke direction for the current stroke index
 */
export function evaluateDrawnStroke(params: {
  points: Point2D[];
  overlapRatio: number;
  expectedStrokeLabel: string;
  strokeIndex: number;
  totalStrokes: number;
  char: string;
  strictGuide: boolean;
}): StrokeValidationResult {
  const {
    points,
    overlapRatio,
    expectedStrokeLabel,
    strokeIndex,
    char,
    strictGuide,
  } = params;

  const { category, directionHint } = classifyStrokeLabel(expectedStrokeLabel);
  const pathLength = computeStrokePathLength(points);
  const minLen = category === 'dian' ? 6 : 12;

  if (points.length < 2 || pathLength < minLen) {
    return {
      isValid: false,
      reason: 'too-short',
      overlapRatio,
      accuracyPercent: Math.round(overlapRatio * 100),
      expectedStrokeName: expectedStrokeLabel,
      directionHint,
      feedbackMessage: `Stroke #${strokeIndex + 1} (${expectedStrokeLabel}) is too short. ${directionHint}.`,
    };
  }

  // Required overlap threshold: forgiving 30% in Guided mode, 14% in Freehand mode
  const minOverlap = strictGuide ? 0.30 : 0.14;
  const accuracyPercent = Math.round(overlapRatio * 100);

  if (overlapRatio < minOverlap) {
    return {
      isValid: false,
      reason: 'off-guide',
      overlapRatio,
      accuracyPercent,
      expectedStrokeName: expectedStrokeLabel,
      directionHint,
      feedbackMessage: `Off-guide (${accuracyPercent}% on target stroke)! Start at Circle #${strokeIndex + 1} and trace along the highlighted stroke for 「${char}」 Stroke #${strokeIndex + 1}: ${expectedStrokeLabel}.`,
    };
  }

  const directionOk = checkStrokeDirection(points, category);
  if (!directionOk) {
    return {
      isValid: false,
      reason: 'wrong-direction',
      overlapRatio,
      accuracyPercent,
      expectedStrokeName: expectedStrokeLabel,
      directionHint,
      feedbackMessage: `Wrong stroke direction for Stroke #${strokeIndex + 1} (${expectedStrokeLabel})! ${directionHint}.`,
    };
  }

  return {
    isValid: true,
    overlapRatio,
    accuracyPercent,
    expectedStrokeName: expectedStrokeLabel,
    directionHint,
    feedbackMessage: `✓ Stroke #${strokeIndex + 1} (${expectedStrokeLabel}) correct! (${accuracyPercent}% guide accuracy)`,
  };
}
