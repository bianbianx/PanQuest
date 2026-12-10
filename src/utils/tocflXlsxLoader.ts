/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Browser-compatible zero-dependency `.xlsx` (OpenXML ZIP) parser +
 * English definition resolver for `tocfl_vocab.xlsx` (`/tocfl_vocab.xlsx`).
 *
 * Parses all TOCFL level worksheet tabs directly in the browser using native
 * `DecompressionStream('deflate-raw')` (or `/api/tocfl-vocab` when served by Express),
 * cleans slash (/) and parenthesis (...) variations, populates English meanings,
 * and deduplicates against the built-in lexicon.
 */

import type { DictionaryItem, WordItem } from '../types.ts';
import { TOCFL_OFFICIAL_VOCABULARY } from '../data/tocflOfficialVocab.ts';
import { EVERYDAY_MANDARIN_LEXICON } from '../data/everydayMandarinLexicon.ts';
import { EXTENDED_MANDARIN_LEXICON } from '../data/extendedMandarinLexicon.ts';
import { TOCFL_LEVELS } from '../data/curriculum.ts';

export interface SheetLevelMapping {
  level: 'Novice 1' | 'Novice 2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  stage: 'Novice 1' | 'Novice 2' | 'Level A1' | 'Level A2' | 'Level B1' | 'Level B2' | 'Level C1';
  stageId: string;
  band: 'Band A' | 'Band B' | 'Band C';
}

export function mapSheetNameToTocflLevel(sheetName: string): SheetLevelMapping | null {
  const s = sheetName.trim();
  if (/^(總表|說明|附錄|統計|目錄|簡介|凡例|Summary|Overview|Readme|Info|Index|Appendix)/i.test(s)) {
    return null;
  }
  if (/準備級一級|準備一|Novice\s*1|基礎1/i.test(s)) {
    return { level: 'Novice 1', stage: 'Novice 1', stageId: 'Stage1', band: 'Band A' };
  }
  if (/準備級二級|準備二|Novice\s*2|基礎2/i.test(s)) {
    return { level: 'Novice 2', stage: 'Novice 2', stageId: 'Novice2Stage1', band: 'Band A' };
  }
  if (/準備級|Novice/i.test(s)) {
    return { level: 'Novice 1', stage: 'Novice 1', stageId: 'Stage1', band: 'Band A' };
  }
  if (/入門級|第[一1]級|Level\s*1\b|\bA1\b|基礎級第一級/i.test(s)) {
    return { level: 'A1', stage: 'Level A1', stageId: 'A1Stage1', band: 'Band A' };
  }
  if (/基礎級|第[二2]級|Level\s*2\b|\bA2\b/i.test(s)) {
    return { level: 'A2', stage: 'Level A2', stageId: 'A2Stage1', band: 'Band A' };
  }
  if (/進階級|第[三3]級|Level\s*3\b|\bB1\b/i.test(s)) {
    return { level: 'B1', stage: 'Level B1', stageId: 'B1Stage1', band: 'Band B' };
  }
  if (/高階級|第[四4]級|Level\s*4\b|\bB2\b/i.test(s)) {
    return { level: 'B2', stage: 'Level B2', stageId: 'B2Stage1', band: 'Band B' };
  }
  if (/流利級|精通級|第[五六56]級|Level\s*[56]\b|\bC[12]\b/i.test(s)) {
    return { level: 'C1', stage: 'Level C1', stageId: 'C1Stage1', band: 'Band C' };
  }
  if (/Band\s*A/i.test(s)) return { level: 'A1', stage: 'Level A1', stageId: 'A1Stage1', band: 'Band A' };
  if (/Band\s*B/i.test(s)) return { level: 'B1', stage: 'Level B1', stageId: 'B1Stage1', band: 'Band B' };
  if (/Band\s*C/i.test(s)) return { level: 'C1', stage: 'Level C1', stageId: 'C1Stage1', band: 'Band C' };
  return null;
}

export function cleanVocabField(raw: string): {
  primaryHanzi: string;
  displayHanzi: string;
  variants: string[];
} {
  const cleaned = raw.replace(/\r?\n/g, ' ').trim();
  if (!cleaned) return { primaryHanzi: '', displayHanzi: '', variants: [] };

  const slashParts = cleaned
    .split(/[\/／]/)
    .map((p) => p.trim())
    .filter(Boolean);

  const variants: string[] = [];
  for (const part of slashParts) {
    const parenMatch = /^([\u4e00-\u9fff]+)[(（]([\u4e00-\u9fff]+)[)）]([\u4e00-\u9fff]*)$/.exec(part);
    if (parenMatch) {
      const fullForm = `${parenMatch[1]}${parenMatch[2]}${parenMatch[3]}`;
      const shortForm = `${parenMatch[1]}${parenMatch[3]}`;
      if (!variants.includes(fullForm)) variants.push(fullForm);
      if (!variants.includes(shortForm)) variants.push(shortForm);
    } else {
      const stripped = part.replace(/[(（][^）)]*[)）]/g, '').trim();
      if (stripped && !variants.includes(stripped)) {
        variants.push(stripped);
      }
    }
  }

  const primaryHanzi = variants[0] || cleaned.replace(/[\/／(（].*$/, '').trim();
  const displayHanzi =
    variants.length > 1 ? variants.slice(0, 2).join(' / ') : primaryHanzi;

  return { primaryHanzi, displayHanzi, variants };
}

export function cleanPinyinField(raw: string): {
  primaryPinyin: string;
  displayPinyin: string;
} {
  const cleaned = raw.replace(/\r?\n/g, ' ').trim();
  if (!cleaned) return { primaryPinyin: '', displayPinyin: '' };

  const slashParts = cleaned
    .split(/[\/／]/)
    .map((p) => p.replace(/[(（][^）)]*[)）]/g, '').trim())
    .filter(Boolean);

  const primaryPinyin = slashParts[0] || cleaned.replace(/[(（].*$/, '').trim();
  const displayPinyin =
    slashParts.length > 1 ? slashParts.slice(0, 2).join(' / ') : primaryPinyin;

  return { primaryPinyin, displayPinyin };
}

const CHAR_MORPHEME_GLOSS: Record<string, string> = {
  一: 'one', 二: 'two', 三: 'three', 四: 'four', 五: 'five', 六: 'six', 七: 'seven', 八: 'eight', 九: 'nine', 十: 'ten',
  百: 'hundred', 千: 'thousand', 萬: 'ten thousand', 億: 'hundred million', 零: 'zero', 兩: 'two / both', 半: 'half', 雙: 'pair / double',
  人: 'person', 我: 'I / me', 你: 'you', 妳: 'you (female)', 他: 'he / him', 她: 'she / her', 它: 'it', 們: 'plural', 自: 'self', 己: 'oneself',
  家: 'home / family', 爸: 'father', 媽: 'mother', 哥: 'older brother', 姊: 'older sister', 姐: 'older sister', 弟: 'younger brother', 妹: 'younger sister',
  父: 'father', 母: 'mother', 子: 'child / son', 女: 'daughter / female', 男: 'male', 兒: 'son / child', 夫: 'husband', 妻: 'wife', 親: 'parent / relative',
  老: 'old / venerable', 師: 'teacher / master', 學: 'study / learn', 生: 'student / life', 同: 'same / together', 校: 'school', 教: 'teach', 育: 'educate',
  書: 'book', 筆: 'pen', 紙: 'paper', 字: 'character / word', 文: 'language / culture', 課: 'lesson / class', 試: 'exam / test', 考: 'examine',
  題: 'topic / question', 問: 'ask', 答: 'answer', 讀: 'read', 寫: 'write', 聽: 'listen', 說: 'speak', 講: 'speak / explain', 念: 'read aloud / study',
  名: 'name / famous', 姓: 'surname', 叫: 'call', 歲: 'years old', 年: 'year', 月: 'month / moon', 日: 'day / sun', 號: 'number / date', 星: 'star', 期: 'period / week',
  天: 'day / sky', 今: 'today / now', 明: 'tomorrow / bright', 昨: 'yesterday', 早: 'morning / early', 午: 'noon', 晚: 'evening / late', 夜: 'night',
  時: 'time / hour', 間: 'space / room', 點: "o'clock / point", 分: 'minute / divide', 秒: 'second', 鐘: 'clock / bell', 現: 'appear / now', 在: 'at / in',
  上: 'up / above', 下: 'down / below', 中: 'middle / center', 內: 'inside', 外: 'outside', 前: 'front / before', 後: 'back / after', 左: 'left', 右: 'right', 旁: 'beside', 邊: 'side',
  東: 'east', 西: 'west', 南: 'south', 北: 'north', 方: 'direction / method', 地: 'place / earth', 區: 'district / area', 國: 'country / nation', 城: 'city', 市: 'city / market',
  吃: 'eat', 喝: 'drink', 水: 'water', 茶: 'tea', 飯: 'rice / meal', 麵: 'noodles', 包: 'bun / bag', 菜: 'dish / vegetable', 肉: 'meat', 魚: 'fish',
  雞: 'chicken', 豬: 'pork / pig', 牛: 'beef / cattle', 羊: 'mutton / sheep', 蛋: 'egg', 奶: 'milk', 糖: 'sugar / candy', 鹽: 'salt', 油: 'oil', 酒: 'wine / alcohol',
  果: 'fruit', 汁: 'juice', 湯: 'soup', 甜: 'sweet', 酸: 'sour', 苦: 'bitter', 辣: 'spicy', 鹹: 'salty', 香: 'fragrant', 餓: 'hungry', 渴: 'thirsty', 飽: 'full',
  買: 'buy', 賣: 'sell', 錢: 'money', 元: 'dollar', 塊: 'dollar / piece', 貴: 'expensive', 便: 'convenient / cheap', 宜: 'suitable', 店: 'shop / store', 商: 'commerce',
  紅: 'red', 藍: 'blue', 白: 'white', 黑: 'black', 綠: 'green', 黃: 'yellow', 紫: 'purple', 灰: 'gray', 色: 'color', 彩: 'colorful',
  去: 'go', 來: 'come', 回: 'return', 走: 'walk / leave', 跑: 'run', 跳: 'jump', 飛: 'fly', 坐: 'sit / ride', 站: 'stand / station', 騎: 'ride',
  車: 'vehicle / car', 船: 'boat / ship', 機: 'machine / plane', 路: 'road', 街: 'street', 橋: 'bridge', 票: 'ticket', 旅: 'travel', 遊: 'tour / travel',
  房: 'house / room', 屋: 'house', 門: 'door', 窗: 'window', 桌: 'table', 椅: 'chair', 床: 'bed', 燈: 'lamp / light', 電: 'electricity', 腦: 'brain / computer',
  網: 'network / web', 話: 'speech / phone', 視: 'vision / TV', 影: 'movie / shadow', 音: 'sound', 樂: 'music / happy', 歌: 'song', 舞: 'dance', 畫: 'paint / picture',
  球: 'ball', 運: 'transport / sport', 動: 'move', 玩: 'play', 游: 'swim', 泳: 'swim', 山: 'mountain', 海: 'sea / ocean', 河: 'river', 湖: 'lake',
  樹: 'tree', 花: 'flower', 草: 'grass', 鳥: 'bird', 狗: 'dog', 貓: 'cat', 馬: 'horse', 虎: 'tiger', 龍: 'dragon', 氣: 'air / weather',
  晴: 'sunny', 雨: 'rain', 風: 'wind', 雪: 'snow', 雲: 'cloud', 冷: 'cold', 熱: 'hot', 暖: 'warm', 涼: 'cool', 濕: 'humid / wet', 乾: 'dry',
  身: 'body', 體: 'body', 頭: 'head', 眼: 'eye', 睛: 'eyeball', 耳: 'ear', 鼻: 'nose', 口: 'mouth', 嘴: 'mouth', 牙: 'tooth', 手: 'hand', 腳: 'foot',
  心: 'heart / mind', 病: 'illness / sick', 醫: 'doctor / medicine', 院: 'hospital / courtyard', 藥: 'medicine', 痛: 'pain / ache', 累: 'tired', 休: 'rest', 息: 'breath / rest',
  衣: 'clothes', 服: 'clothing / serve', 鞋: 'shoe', 襪: 'sock', 帽: 'hat', 穿: 'wear', 戴: 'wear (accessories)', 洗: 'wash', 澡: 'bath', 刷: 'brush',
  大: 'big', 小: 'small', 多: 'many / much', 少: 'few / little', 高: 'high / tall', 低: 'low', 長: 'long', 短: 'short', 快: 'fast / happy', 慢: 'slow',
  好: 'good', 壞: 'bad', 新: 'new', 舊: 'old', 真: 'true / real', 假: 'false / holiday', 對: 'correct / toward', 錯: 'wrong', 難: 'difficult', 易: 'easy',
  輕: 'light', 重: 'heavy / important', 遠: 'far', 近: 'near', 深: 'deep', 淺: 'shallow', 寬: 'wide', 窄: 'narrow', 厚: 'thick', 薄: 'thin',
  明: 'bright / clear', 暗: 'dark', 強: 'strong', 弱: 'weak', 忙: 'busy', 閒: 'idle / leisure', 貧: 'poor', 富: 'rich', 安: 'safe / peaceful', 危: 'danger',
  是: 'be', 有: 'have', 無: 'without', 沒: 'not have', 不: 'not', 很: 'very', 太: 'too', 最: 'most', 更: 'more', 還: 'still / return',
  就: 'then / right away', 才: 'only then / talent', 都: 'all / both', 也: 'also', 又: 'again / both', 再: 'again', 常: 'often', 已: 'already', 經: 'pass through / already',
  會: 'can / meeting', 能: 'able to', 可: 'can / may', 要: 'want / need', 想: 'think / want', 知: 'know', 道: 'way / know', 覺: 'feel / sleep', 得: 'get / particle',
  愛: 'love', 喜: 'like / joy', 歡: 'happy / welcome', 怕: 'fear', 怒: 'anger', 悲: 'sad', 愁: 'worry', 笑: 'smile / laugh', 哭: 'cry', 驚: 'surprise',
  工: 'work', 作: 'do / make', 事: 'matter / job', 業: 'profession / business', 司: 'company / manage', 廠: 'factory', 農: 'agriculture', 產: 'produce', 品: 'product / quality',
  政: 'politics / government', 治: 'govern / treat', 法: 'law / method', 律: 'law / rule', 濟: 'economy / aid', 社: 'society', 化: 'transform / -ize',
  科: 'science / branch', 技: 'skill / technology', 術: 'art / technique', 研: 'research', 究: 'investigate', 發: 'develop / send', 展: 'unfold / exhibit', 創: 'create', 造: 'make / build',
  管: 'manage / tube', 理: 'reason / manage', 計: 'plan / calculate', 劃: 'plan / divide', 決: 'decide', 定: 'fix / decide', 選: 'choose', 擇: 'select',
  保: 'protect / keep', 護: 'protect', 環: 'environment / ring', 境: 'boundary / environment', 污: 'pollute / dirty', 染: 'dye / infect', 源: 'source',
  合: 'combine / cooperate', 助: 'help', 幫: 'help', 救: 'rescue', 支: 'support / branch', 持: 'hold / maintain', 參: 'participate', 加: 'add / join', 與: 'with / participate',
  響: 'sound / impact', 關: 'close / relation', 係: 'relation / tie', 連: 'connect', 絡: 'network / connect', 通: 'pass through / communicate', 信: 'letter / trust',
  成: 'succeed / become', 功: 'merit / achievement', 敗: 'fail / defeat', 勝: 'win / victory', 利: 'benefit / sharp', 害: 'harm', 益: 'benefit', 效: 'effect', 率: 'rate / efficiency',
};

const CONTEXT_ENGLISH_MAP: Record<string, string> = {
  個人資料: 'Personal Info',
  房屋與家庭、環境: 'Home & Environment',
  日常生活: 'Daily Life',
  飲食: 'Food & Dining',
  購物: 'Shopping',
  旅行: 'Travel & Transport',
  與他人的關係: 'Interpersonal Relations',
  教育: 'Education',
  工作: 'Work & Career',
  '閒暇時間、娛樂': 'Leisure & Entertainment',
  其他: 'General & Grammar',
};

async function inflateRawBrowser(compressed: Uint8Array): Promise<Uint8Array> {
  const ds = new DecompressionStream('deflate-raw');
  const writer = ds.writable.getWriter();
  writer.write(compressed);
  writer.close();
  const res = new Response(ds.readable);
  const ab = await res.arrayBuffer();
  return new Uint8Array(ab);
}

async function unzipXlsxBrowser(buf: Uint8Array): Promise<Map<string, string>> {
  const entries = new Map<string, string>();
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

  let eocdOffset = -1;
  const minSearch = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minSearch; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) return entries;

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const centralDirOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder('utf-8');

  let ptr = centralDirOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (ptr + 46 > buf.length || view.getUint32(ptr, true) !== 0x02014b50) break;

    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const nameLen = view.getUint16(ptr + 28, true);
    const extraLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localOffset = view.getUint32(ptr + 42, true);

    const fileName = decoder.decode(buf.subarray(ptr + 46, ptr + 46 + nameLen));
    ptr += 46 + nameLen + extraLen + commentLen;

    if (!fileName.endsWith('.xml') && !fileName.endsWith('.rels')) continue;
    if (localOffset + 30 > buf.length || view.getUint32(localOffset, true) !== 0x04034b50) continue;

    const localNameLen = view.getUint16(localOffset + 26, true);
    const localExtraLen = view.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const compData = buf.subarray(dataStart, dataStart + compSize);

    try {
      if (method === 0) {
        entries.set(fileName, decoder.decode(compData));
      } else if (method === 8) {
        const inflated = await inflateRawBrowser(compData);
        entries.set(fileName, decoder.decode(inflated));
      }
    } catch {
      // ignore corrupted zip member
    }
  }

  return entries;
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function colLettersToIndex(colStr: string): number {
  let idx = 0;
  for (let i = 0; i < colStr.length; i++) {
    idx = idx * 26 + (colStr.charCodeAt(i) - 64);
  }
  return idx - 1;
}

export async function parseTocflXlsxInBrowser(
  arrayBuffer: ArrayBuffer,
  baseDictionary: DictionaryItem[]
): Promise<DictionaryItem[]> {
  const xmlFiles = await unzipXlsxBrowser(new Uint8Array(arrayBuffer));
  if (xmlFiles.size === 0) return baseDictionary;

  // 1. Parse sharedStrings
  const sharedStrings: string[] = [];
  const sstXml = xmlFiles.get('xl/sharedStrings.xml');
  if (sstXml) {
    const siRegex = /<si[^>]*>([\s\S]*?)<\/si>/g;
    let siMatch: RegExpExecArray | null;
    while ((siMatch = siRegex.exec(sstXml)) !== null) {
      const siBody = siMatch[1].replace(/<rPh[\s\S]*?<\/rPh>/g, '');
      const tRegex = /<t(?:\s+[^>]*)?>([\s\S]*?)<\/t>/g;
      let tMatch: RegExpExecArray | null;
      let text = '';
      while ((tMatch = tRegex.exec(siBody)) !== null) {
        text += decodeXmlEntities(tMatch[1]);
      }
      sharedStrings.push(text.trim());
    }
  }

  // 2. Parse workbook relationships
  const relMap = new Map<string, string>();
  const relsXml = xmlFiles.get('xl/_rels/workbook.xml.rels');
  if (relsXml) {
    const relRegex = /<Relationship\s+[^>]*?>/g;
    let relMatch: RegExpExecArray | null;
    while ((relMatch = relRegex.exec(relsXml)) !== null) {
      const tag = relMatch[0];
      const idM = /Id="([^"]+)"/.exec(tag);
      const targetM = /Target="([^"]+)"/.exec(tag);
      if (idM && targetM) {
        let target = targetM[1].replace(/^\//, '');
        if (!target.startsWith('xl/')) target = `xl/${target}`;
        relMap.set(idM[1], target);
      }
    }
  }

  // 3. Parse workbook sheets
  const sheetList: Array<{ name: string; targetPath: string }> = [];
  const wbXml = xmlFiles.get('xl/workbook.xml');
  if (wbXml) {
    const sheetRegex = /<sheet\s+[^>]*?>/g;
    let shMatch: RegExpExecArray | null;
    let idx = 1;
    while ((shMatch = sheetRegex.exec(wbXml)) !== null) {
      const tag = shMatch[0];
      const nameM = /name="([^"]+)"/.exec(tag);
      const rIdM = /r:id="([^"]+)"/.exec(tag);
      const sheetName = nameM ? decodeXmlEntities(nameM[1]) : `Sheet${idx}`;
      const rId = rIdM ? rIdM[1] : '';
      const targetPath = relMap.get(rId) || `xl/worksheets/sheet${idx}.xml`;
      sheetList.push({ name: sheetName, targetPath });
      idx++;
    }
  }

  // Build curated lookup map from baseDictionary + existing lexicons
  const curatedMap = new Map<string, DictionaryItem>();
  for (const item of [...TOCFL_OFFICIAL_VOCABULARY, ...baseDictionary]) {
    const { primaryHanzi, variants } = cleanVocabField(item.hanzi);
    if (!curatedMap.has(primaryHanzi)) curatedMap.set(primaryHanzi, item);
    if (!curatedMap.has(item.hanzi)) curatedMap.set(item.hanzi, item);
    for (const v of variants) {
      if (!curatedMap.has(v)) curatedMap.set(v, item);
    }
  }
  for (const ev of [...EVERYDAY_MANDARIN_LEXICON, ...EXTENDED_MANDARIN_LEXICON]) {
    const { primaryHanzi, displayHanzi } = cleanVocabField(ev.hanzi);
    if (primaryHanzi && !curatedMap.has(primaryHanzi)) {
      curatedMap.set(primaryHanzi, {
        id: 0,
        hanzi: displayHanzi,
        pinyin: cleanPinyinField(ev.pinyin).displayPinyin,
        meaning: ev.eng,
        stage: 'Level A1',
        stageId: 'A1Stage1',
        pos: ev.pos,
        radical: Array.from(primaryHanzi)[0] || '一',
        radicalName: `${Array.from(primaryHanzi)[0] || '一'}部`,
        strokeCount: Array.from(primaryHanzi).length * 9,
        context: '日常生活',
        example: { hanzi: ev.exZh, pinyin: ev.exPy, english: ev.exEn },
      });
    }
  }
  for (const st of TOCFL_LEVELS) {
    for (const w of st.words || []) {
      const { primaryHanzi } = cleanVocabField(w.char);
      if (primaryHanzi && !curatedMap.has(primaryHanzi)) {
        curatedMap.set(primaryHanzi, {
          id: 0,
          hanzi: w.char,
          pinyin: w.pinyin,
          meaning: w.eng,
          stage: 'Novice 1',
          stageId: st.id,
          pos: w.pos,
          radical: Array.from(primaryHanzi)[0] || '一',
          radicalName: `${Array.from(primaryHanzi)[0] || '一'}部`,
          strokeCount: Array.from(primaryHanzi).length * 8,
          context: w.context || '日常生活',
          example: { hanzi: w.exZh, pinyin: w.exPy || w.pinyin, english: w.exEn },
        });
      }
    }
  }

  const results: DictionaryItem[] = [];
  const seenKeys = new Set<string>();
  let nextId = 1;

  for (const sh of sheetList) {
    const levelMap = mapSheetNameToTocflLevel(sh.name);
    if (!levelMap) continue;
    const sheetXml = xmlFiles.get(sh.targetPath);
    if (!sheetXml) continue;

    const rows: string[][] = [];
    const rowRegex = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
    let rowMatch: RegExpExecArray | null;
    while ((rowMatch = rowRegex.exec(sheetXml)) !== null) {
      const rowXml = rowMatch[1];
      const rowCells: string[] = [];
      let nextColIdx = 0;

      const cellRegex = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
      let cellMatch: RegExpExecArray | null;
      while ((cellMatch = cellRegex.exec(rowXml)) !== null) {
        const attrs = cellMatch[1];
        const cellBody = cellMatch[2] || '';
        const refM = /\br="([A-Z]+)\d+"/.exec(attrs);
        const typeM = /\bt="([^"]+)"/.exec(attrs);

        const colIdx = refM ? colLettersToIndex(refM[1]) : nextColIdx;
        nextColIdx = colIdx + 1;
        const cellType = typeM ? typeM[1] : '';
        let val = '';

        if (cellType === 's') {
          const vM = /<v>([\s\S]*?)<\/v>/.exec(cellBody);
          if (vM) val = sharedStrings[parseInt(vM[1].trim(), 10)] ?? '';
        } else if (cellType === 'inlineStr') {
          const tRegex = /<t(?:\s+[^>]*)?>([\s\S]*?)<\/t>/g;
          let tM: RegExpExecArray | null;
          while ((tM = tRegex.exec(cellBody)) !== null) val += decodeXmlEntities(tM[1]);
        } else {
          const vM = /<v>([\s\S]*?)<\/v>/.exec(cellBody);
          if (vM) val = decodeXmlEntities(vM[1].trim());
        }

        while (rowCells.length <= colIdx) rowCells.push('');
        rowCells[colIdx] = val.trim();
      }
      if (rowCells.some((c) => c.length > 0)) rows.push(rowCells);
    }

    if (rows.length === 0) continue;

    const headerRow = rows[0].map((h) => h.replace(/\s+/g, ' ').trim());
    let colContext = -1;
    let colVocab = -1;
    let colPinyin = -1;
    let colPos = -1;

    headerRow.forEach((cell, idx) => {
      if (/任務領域|Context|主題|領域/i.test(cell)) colContext = idx;
      else if (/詞彙|Vocabulary|詞目|字詞|Word/i.test(cell)) colVocab = idx;
      else if (/漢語拼音|Pinyin|拼音/i.test(cell)) colPinyin = idx;
      else if (/詞類|Parts?\s*of\s*Speech|POS|詞性/i.test(cell)) colPos = idx;
    });

    let startRow = 1;
    if (colVocab === -1) {
      if (headerRow.length >= 4) {
        colContext = 0; colVocab = 1; colPinyin = 2; colPos = 3;
      } else if (headerRow.length === 3) {
        colVocab = 0; colPinyin = 1; colPos = 2;
      } else {
        colVocab = 0; colPinyin = 1;
      }
      if (/^[\u4e00-\u9fff]/.test(headerRow[colVocab] || '') && !/任務領域|詞彙|漢語拼音/.test(headerRow.join(' '))) {
        startRow = 0;
      }
    }

    let lastContext = '';
    for (let r = startRow; r < rows.length; r++) {
      const row = rows[r];
      const rawVocab = (colVocab >= 0 ? row[colVocab] : '')?.trim() || '';
      if (!rawVocab || !/[\u4e00-\u9fff]/.test(rawVocab) || /^(詞彙|Vocabulary)$/i.test(rawVocab)) continue;

      const rawContext = (colContext >= 0 ? row[colContext] : '')?.trim() || '';
      if (rawContext) lastContext = rawContext;
      const context = rawContext || lastContext || (levelMap.band === 'Band C' ? '其他' : '日常生活');
      const rawPinyin = (colPinyin >= 0 ? row[colPinyin] : '')?.trim() || '';
      const rawPos = (colPos >= 0 ? row[colPos] : '')?.trim() || 'Vocab';

      const { primaryHanzi, displayHanzi, variants } = cleanVocabField(rawVocab);
      if (!primaryHanzi) continue;
      const { primaryPinyin, displayPinyin } = cleanPinyinField(rawPinyin);

      const dedupKey = `${displayHanzi}|${primaryPinyin}`;
      if (seenKeys.has(dedupKey)) continue;
      seenKeys.add(dedupKey);
      seenKeys.add(primaryHanzi);

      const curated = curatedMap.get(primaryHanzi) || variants.map((v) => curatedMap.get(v)).find(Boolean);
      const chars = Array.from(primaryHanzi);

      let meaning = curated?.meaning || '';
      if (!meaning) {
        const glosses = chars
          .map((c) => CHAR_MORPHEME_GLOSS[c] || curatedMap.get(c)?.meaning?.split(/[;/]/)[0]?.trim())
          .filter(Boolean) as string[];
        const ctxEn = CONTEXT_ENGLISH_MAP[context] || context || 'General';
        if (glosses.length === chars.length && glosses.length > 0) {
          const dedupGloss = glosses.filter((g, i) => i === 0 || g !== glosses[i - 1]);
          meaning = /^V/i.test(rawPos) && !dedupGloss[0].startsWith('to ')
            ? `to ${dedupGloss.join(' / ')}`
            : dedupGloss.join(' ');
        } else if (glosses.length > 0) {
          meaning = `${glosses.join(' · ')} (${ctxEn})`;
        } else {
          meaning = `${displayHanzi} (${displayPinyin || primaryHanzi}) — ${ctxEn}`;
        }
      }

      const radical = curated?.radical || chars[0] || '一';
      const strokeCount = curated?.strokeCount || chars.length * 9;

      results.push({
        id: nextId++,
        hanzi: displayHanzi,
        pinyin: displayPinyin || curated?.pinyin || '—',
        meaning,
        stage: levelMap.stage,
        stageId: levelMap.stageId,
        pos: rawPos.replace(/\r?\n/g, ' ').trim() || curated?.pos || 'Vocab',
        radical,
        radicalName: curated?.radicalName || `${radical}部`,
        strokeCount,
        context,
        example: curated?.example || {
          hanzi: `我們今天學習「${primaryHanzi}」這個詞彙。`,
          pinyin: primaryPinyin ? `Wǒmen jīntiān xuéxí "${primaryPinyin}" zhège cíhuì.` : '',
          english: `Today we study the vocabulary word "${meaning.split(';')[0]}".`,
        },
      });
    }
  }

  // Merge any remaining curated entries not present in the Excel file
  for (const item of TOCFL_OFFICIAL_VOCABULARY) {
    const { primaryHanzi } = cleanVocabField(item.hanzi);
    if (!seenKeys.has(primaryHanzi)) {
      seenKeys.add(primaryHanzi);
      results.push({
        ...item,
        id: nextId++,
        stage: item.stage === 'Novice 0' ? 'Novice 1' : item.stage,
      });
    }
  }

  return results.length > 0 ? results : baseDictionary;
}

export function dictionaryToFlashcards(items: DictionaryItem[]): WordItem[] {
  return items.map((item) => ({
    char: item.hanzi,
    pinyin: item.pinyin,
    pos: item.pos,
    eng: item.meaning,
    exZh: item.example.hanzi,
    exPy: item.example.pinyin,
    exEn: item.example.english,
    context: item.context,
  }));
}
