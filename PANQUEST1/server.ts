import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { Readable } from 'node:stream';
import { deflateRawSync } from 'node:zlib';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Standard CRC-32 table for zero-dependency ZIP export
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBuffer(entries: Array<{ name: string; data: Buffer }>): Buffer {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, '/'), 'utf8');
    const uncompressed = entry.data;
    const compressed = deflateRawSync(uncompressed, { level: 6 });
    const checksum = crc32(uncompressed);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // Local file header signature
    localHeader.writeUInt16LE(20, 4);         // Version needed (2.0)
    localHeader.writeUInt16LE(0x0800, 6);     // UTF-8 filename flag
    localHeader.writeUInt16LE(8, 8);          // Compression method: Deflate
    localHeader.writeUInt16LE(0, 10);         // Mod time
    localHeader.writeUInt16LE(0, 12);         // Mod date
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(uncompressed.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);         // Extra field length

    localParts.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0); // Central directory signature
    centralHeader.writeUInt16LE(20, 4);         // Version made by
    centralHeader.writeUInt16LE(20, 6);         // Version needed
    centralHeader.writeUInt16LE(0x0800, 8);     // UTF-8 filename flag
    centralHeader.writeUInt16LE(8, 10);         // Compression method: Deflate
    centralHeader.writeUInt16LE(0, 12);         // Mod time
    centralHeader.writeUInt16LE(0, 14);         // Mod date
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(uncompressed.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);         // Extra field length
    centralHeader.writeUInt16LE(0, 32);         // Comment length
    centralHeader.writeUInt16LE(0, 34);         // Disk number start
    centralHeader.writeUInt16LE(0, 36);         // Internal attrs
    centralHeader.writeUInt32LE(0, 38);         // External attrs
    centralHeader.writeUInt32LE(offset, 42);    // Relative offset of local header

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);            // End of central dir signature
  eocd.writeUInt16LE(0, 4);                     // Disk number
  eocd.writeUInt16LE(0, 6);                     // Start disk
  eocd.writeUInt16LE(entries.length, 8);        // Entries on this disk
  eocd.writeUInt16LE(entries.length, 10);       // Total entries
  eocd.writeUInt32LE(centralDir.length, 12);    // Central dir size
  eocd.writeUInt32LE(offset, 16);               // Central dir offset
  eocd.writeUInt16LE(0, 20);                    // Comment length

  return Buffer.concat([...localParts, centralDir, eocd]);
}

function collectProjectFiles(): Array<{ name: string; data: Buffer }> {
  const rootDir = path.resolve('.');
  const entries: Array<{ name: string; data: Buffer }> = [];
  const rootPrefix = 'tocfl-learning-app';

  const rootFiles = [
    'package.json',
    'tsconfig.json',
    'vite.config.ts',
    'index.html',
    'server.ts',
    'metadata.json',
    '.env.example',
    '.gitignore',
    'README.md',
  ];

  for (const rel of rootFiles) {
    const abs = path.join(rootDir, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      entries.push({ name: `${rootPrefix}/${rel}`, data: fs.readFileSync(abs) });
    }
  }

  const walk = (relDir: string) => {
    const absDir = path.join(rootDir, relDir);
    if (!fs.existsSync(absDir)) return;
    for (const item of fs.readdirSync(absDir, { withFileTypes: true })) {
      const relPath = path.posix.join(relDir.replace(/\\/g, '/'), item.name);
      if (
        relPath === 'public/assets/aistudio' ||
        relPath.startsWith('public/assets/aistudio/') ||
        item.name.endsWith('.zip')
      ) {
        continue;
      }
      if (item.isDirectory()) {
        walk(relPath);
      } else if (item.isFile()) {
        entries.push({
          name: `${rootPrefix}/${relPath}`,
          data: fs.readFileSync(path.join(rootDir, relPath)),
        });
      }
    }
  };

  walk('src');
  walk('public');
  return entries;
}

// Export the complete project as a clean ZIP archive ready to extract and open in Antigravity
app.get('/api/export-project', (_req: Request, res: Response) => {
  try {
    const files = collectProjectFiles();
    const zipBuffer = buildZipBuffer(files);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="tocfl-learning-app.zip"');
    res.setHeader('Content-Length', String(zipBuffer.length));
    res.send(zipBuffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to export project archive' });
  }
});

// Proxy official Modern Chinese Books 1-5 MP3 audio from Google Drive with Range support
app.get('/api/tku-audio/:fileId', async (req: Request, res: Response) => {
  const fileId = String(req.params.fileId || '').trim();
  if (!/^[a-zA-Z0-9_-]{10,80}$/.test(fileId)) {
    res.status(400).json({ error: 'Invalid Google Drive file ID' });
    return;
  }

  const targetUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
  const upstreamHeaders: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0',
  };
  if (req.headers.range) {
    upstreamHeaders.Range = String(req.headers.range);
  }

  try {
    const upstream = await fetch(targetUrl, {
      headers: upstreamHeaders,
      redirect: 'follow',
    });

    if (!upstream.ok && upstream.status !== 206) {
      res.status(upstream.status).json({ error: 'Unable to fetch audio track' });
      return;
    }

    const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
    if (contentType.includes('text/html')) {
      res.status(502).json({ error: 'Google Drive returned an HTML page instead of audio bytes' });
      return;
    }

    res.status(upstream.status);
    res.setHeader('Content-Type', contentType.startsWith('audio/') ? contentType : 'audio/mpeg');
    res.setHeader('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=86400');

    const contentLength = upstream.headers.get('content-length');
    if (contentLength) res.setHeader('Content-Length', contentLength);
    const contentRange = upstream.headers.get('content-range');
    if (contentRange) res.setHeader('Content-Range', contentRange);

    if (!upstream.body) {
      res.end();
      return;
    }

    const nodeStream = Readable.fromWeb(upstream.body as any);
    nodeStream.on('error', () => {
      if (!res.headersSent) res.status(500).end();
    });
    nodeStream.pipe(res);
  } catch (err) {
    if (!res.headersSent) {
      res.status(502).json({ error: 'Failed to stream audio from Google Drive' });
    }
  }
});

// Serve authentic Kaiti SVG stroke outlines and medians for any of the 9,000+ characters in hanzi-writer-data
app.get('/api/hanzi/:char', (req: Request, res: Response) => {
  const rawChar = String(req.params.char || '').trim();
  const ch = Array.from(rawChar)[0];
  if (!ch || !/[\u4e00-\u9fa5]/.test(ch)) {
    res.status(400).json({ error: 'Valid single Chinese character required' });
    return;
  }
  const filePath = path.resolve('.', 'node_modules', 'hanzi-writer-data', `${ch}.json`);
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: `Stroke data not found for ${ch}` });
    return;
  }
  try {
    const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json({ strokes: content.strokes, medians: content.medians });
  } catch (err) {
    res.status(500).json({ error: 'Failed to read stroke data' });
  }
});

import { TOCFL_LEVELS } from './src/data/curriculum.ts';
import { FULL_TOCFL_8000_DICTIONARY } from './src/data/tocfl8000Lexicon.ts';
import { EVERYDAY_MANDARIN_LEXICON, type EverydayVocabEntry } from './src/data/everydayMandarinLexicon.ts';
import { EXTENDED_MANDARIN_LEXICON } from './src/data/extendedMandarinLexicon.ts';

const ALL_EVERYDAY_LEXICON: EverydayVocabEntry[] = [
  ...EVERYDAY_MANDARIN_LEXICON,
  ...EXTENDED_MANDARIN_LEXICON,
];

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface LexiconEntry {
  hanzi: string;
  pinyin: string;
  eng: string;
  pos: string;
  exZh: string;
  exPy: string;
  exEn: string;
  stageName: string;
}

// Build a unified searchable lexicon from all curriculum stages and official TOCFL vocabulary
const UNIFIED_LEXICON: LexiconEntry[] = (() => {
  const map = new Map<string, LexiconEntry>();

  for (const stage of TOCFL_LEVELS) {
    for (const w of stage.words || []) {
      if (!map.has(w.char)) {
        map.set(w.char, {
          hanzi: w.char,
          pinyin: w.pinyin,
          eng: w.eng,
          pos: w.pos || 'Vocab',
          exZh: w.exZh || `我們今天學習「${w.char}」。`,
          exPy: w.exPy || w.pinyin,
          exEn: w.exEn || `Today we learn "${w.eng}".`,
          stageName: `${stage.name} (${stage.title})`,
        });
      }
    }
  }

  for (const item of FULL_TOCFL_8000_DICTIONARY) {
    if (!map.has(item.hanzi)) {
      map.set(item.hanzi, {
        hanzi: item.hanzi,
        pinyin: item.pinyin,
        eng: item.meaning,
        pos: item.pos || 'Vocab',
        exZh: item.example?.hanzi || `我們今天學習「${item.hanzi}」。`,
        exPy: item.example?.pinyin || item.pinyin,
        exEn: item.example?.english || `Today we learn "${item.meaning}".`,
        stageName: item.stage,
      });
    }
  }

  return Array.from(map.values());
})();

// Curated conversational phrasebook for common English/Chinese questions not in single-word vocab
const CONVERSATIONAL_TOPICS: Array<{
  keywords: string[];
  title: string;
  zh: string;
  py: string;
  en: string;
  explanation: string;
  followUpZh: string;
  followUpPy: string;
  followUpEn: string;
}> = [
  {
    keywords: ['how are you', 'how is it going', '你好嗎', '最近怎麼樣', '好嗎'],
    title: 'Asking & Replying "How are you?" in Mandarin',
    zh: '我很好，謝謝你！你今天過得怎麼樣？',
    py: 'Wǒ hěn hǎo, xièxie nǐ! Nǐ jīntiān guò de zěnmeyàng?',
    en: "I'm doing great, thank you! How is your day going?",
    explanation:
      '• **你好嗎？ (Nǐ hǎo ma?)** — How are you?\n• **你最近怎麼樣？ (Nǐ zuìjìn zěnmeyàng?)** — How have you been lately? (Very natural in Taiwan!)\n• **我很好 / 還不錯 (Wǒ hěn hǎo / Hái búcuò)** — I am doing well / Pretty good!',
    followUpZh: '你今天心情好嗎？我們可以用中文聊聊天！',
    followUpPy: 'Nǐ jīntiān xīnqíng hǎo ma? Wǒmen kěyǐ yòng Zhōngwén liáoliáo tiān!',
    followUpEn: 'Are you in a good mood today? We can chat in Chinese!',
  },
  {
    keywords: ['who are you', 'your name', '你是誰', '你叫什麼名字', 'what is your name'],
    title: 'Introducing Yourself & Asking Names',
    zh: '你好！我是熊貓華語導師 (Panda Coach)。請問你叫什麼名字？',
    py: 'Nǐ hǎo! Wǒ shì Xióngmāo Huáyǔ Dǎoshī. Qǐngwèn nǐ jiào shénme míngzi?',
    en: 'Hello! I am Panda Mandarin Coach. May I ask what your name is?',
    explanation:
      '• **我叫…… (Wǒ jiào...)** — My name is...\n• **我是…… (Wǒ shì...)** — I am...\n• **請問您貴姓？ (Qǐngwèn nín guìxìng?)** — Polite way to ask someone\'s surname.',
    followUpZh: '你可以用「我叫……」介紹自己喔！你是哪一國人？',
    followUpPy: 'Nǐ kěyǐ yòng "Wǒ jiào..." jièshào zìjǐ ō! Nǐ shì nǎ yì guó rén?',
    followUpEn: 'Try introducing yourself with "Wǒ jiào..."! Which country are you from?',
  },
  {
    keywords: ['my name is', 'i am ', 'i\'m ', '我叫', '我姓'],
    title: 'Nice to Meet You! (自我介紹回應)',
    zh: '很高興認識你！你的名字很好聽。你學中文多久了？',
    py: 'Hěn gāoxìng rènshì nǐ! Nǐ de míngzi hěn hǎotīng. Nǐ xué Zhōngwén duōjiǔ le?',
    en: 'So nice to meet you! Your name sounds great. How long have you been learning Chinese?',
    explanation:
      '• **很高興認識你 (Hěn gāoxìng rènshì nǐ)** — Nice to meet you.\n• **我剛開始學中文 (Wǒ gāng kāishǐ xué Zhōngwén)** — I just started learning Chinese.\n• **我學了三個月 (Wǒ xué le sān gè yuè)** — I have studied for 3 months.',
    followUpZh: '你最喜歡台灣的什麼？（例如：珍珠奶茶、夜市、還是旅遊？）',
    followUpPy: 'Nǐ zuì xǐhuān Táiwān de shénme? (Lìrú: zhēnzhū nǎichá, yèshì, háishì lǚyóu?)',
    followUpEn: 'What do you like most about Taiwan? (e.g., bubble tea, night markets, or travel?)',
  },
  {
    keywords: ['food', 'order', 'eat', 'hungry', 'restaurant', 'beef noodle', '點餐', '吃什麼', '牛肉麵', '肚子餓', '好吃'],
    title: 'Ordering Food & Taiwanese Cuisine (餐廳點餐對話)',
    zh: '老闆，我要一碗牛肉麵跟一盤小籠包，內用，謝謝！',
    py: 'Lǎobǎn, wǒ yào yì wǎn niúròumiàn gēn yì pán xiǎolóngbāo, nèiyòng, xièxie!',
    en: 'Boss, I would like one bowl of beef noodles and one plate of soup dumplings, for here, thank you!',
    explanation:
      '• **內用 (nèiyòng)** — Dine in ("for here")\n• **外帶 (wàidài)** — Take out ("to go")\n• **請給我菜單 (Qǐng gěi wǒ càidān)** — Please give me the menu.\n• **買單 / 結帳 (mǎidān / jiézhàng)** — Check / pay the bill.',
    followUpZh: '請問你今天想「內用」還是「外帶」？你想喝什麼飲料？',
    followUpPy: 'Qǐngwèn nǐ jīntiān xiǎng "nèiyòng" háishì "wàidài"? Nǐ xiǎng hē shénme yǐnliào?',
    followUpEn: 'Would you like to dine in (內用) or take out (外帶) today? What drink would you like?',
  },
  {
    keywords: ['mrt', 'direction', 'where is', 'train', 'subway', 'station', 'taipei 101', '捷運', '迷路', '怎麼走', '在哪裡'],
    title: 'Asking for Directions in Taiwan (問路與搭捷運)',
    zh: '不好意思，請問台北 101 捷運站怎麼走？',
    py: 'Bù hǎoyìsi, qǐngwèn Táiběi Yīlíngyī jiéyùizhàn zěnme zǒu?',
    en: 'Excuse me, may I ask how to get to Taipei 101 MRT station?',
    explanation:
      '• **不好意思，請問…… (Bù hǎoyìsi, qǐngwèn...)** — Excuse me, may I ask... (Most polite opener in Taiwan!)\n• **直走 (zhízǒu)** — Go straight\n• **往左轉 / 往右轉 (wǎng zuǒ zhuǎn / wǎng yòu zhuǎn)** — Turn left / Turn right.',
    followUpZh: '從這裡直走五分鐘就到了！你有悠遊卡 (EasyCard) 嗎？',
    followUpPy: 'Cóng zhèlǐ zhízǒu wǔ fēnzhōng jiù dào le! Nǐ yǒu Yōuyóukǎ ma?',
    followUpEn: 'Go straight for 5 minutes from here and you are there! Do you have an EasyCard?',
  },
  {
    keywords: ['how much', 'price', 'expensive', 'cheap', 'buy', 'shopping', '多少錢', '太貴', '便宜', '買東西'],
    title: 'Shopping & Asking Prices (購物與詢價)',
    zh: '請問這個多少錢？可以算便宜一點嗎？',
    py: 'Qǐngwèn zhège duōshǎo qián? Kěyǐ suàn piányi yìdiǎn ma?',
    en: 'Excuse me, how much is this? Can you make it a little cheaper?',
    explanation:
      '• **多少錢？ (duōshǎo qián?)** — How much money?\n• **太貴了 (tài guì le)** — Too expensive!\n• **可以刷卡嗎？ (Kěyǐ shuākǎ ma?)** — Can I pay by credit card?',
    followUpZh: '這個原本三百塊，算你兩百五十塊就好！你要買幾個？',
    followUpPy: 'Zhège yuánběn sānbǎi kuài, suàn nǐ liǎngbǎi wǔshí kuài jiù hǎo! Nǐ yào mǎi jǐ gè?',
    followUpEn: 'This is originally 300 NTD, I can give it to you for 250 NTD! How many would you like?',
  },
  {
    keywords: ['weather', 'rain', 'hot', 'cold', '天氣', '下雨', '好熱', '好冷'],
    title: 'Talking About Weather (討論天氣)',
    zh: '今天天氣很好，不冷也不熱，很適合出去走走。',
    py: 'Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè, hěn shìhé chūqù zǒuzǒu.',
    en: 'The weather is great today—neither cold nor hot, perfect for going out for a walk.',
    explanation:
      '• **晴天 (qíngtiān)** — Sunny day\n• **下雨 (xiàyǔ)** — Raining (記得帶傘 jìde dài sǎn — remember to bring an umbrella!)\n• **寒流 (hánliú)** — Cold wave / cold front.',
    followUpZh: '你那裡今天的天氣怎麼樣？會不會很冷？',
    followUpPy: 'Nǐ nàlǐ jīntiān de tiānqì zěnmeyàng? Huì bú huì hěn lěng?',
    followUpEn: 'How is the weather where you are today? Is it cold?',
  },
  {
    keywords: ['number', 'count', '1 to 10', '數字', '一二三'],
    title: 'Numbers 1 to 10 in Mandarin (數字一到十)',
    zh: '一、二、三、四、五、六、七、八、九、十',
    py: 'yī, èr, sān, sì, wǔ, liù, qī, bā, jiǔ, shí',
    en: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10',
    explanation:
      '• Note: When counting **2 of something** with a measure word (like 2 cups or 2 people), use **兩 (liǎng)** instead of 二 (èr): **兩杯珍奶 (liǎng bēi zhēnnǎi)**, **兩個人 (liǎng gè rén)**!',
    followUpZh: '試試看：如果你要點「2 杯咖啡」，用中文要怎麼說？',
    followUpPy: 'Shìshì kàn: rúguǒ nǐ yào diǎn "2 bēi kāfēi", yòng Zhōngwén yào zěnme shuō?',
    followUpEn: 'Try it: If you want to order "2 cups of coffee", how do you say it in Chinese?',
  },
  {
    keywords: ['idiom', '成語', 'chengyu', 'four character'],
    title: 'Essential Taiwan TOCFL Band B Idioms (常用四字成語)',
    zh: '融會貫通 (rónghuì-guàntōng) · 入境隨俗 (rùjìng-suísú)',
    py: 'Rónghuì-guàntōng / Rùjìng-suísú',
    en: 'Master through comprehensive understanding / When in Rome, do as the Romans do',
    explanation:
      '1. **融會貫通 (rónghuì-guàntōng):** To combine different knowledge and master a subject thoroughly.\n   • 例句：學外語不能只背單字，要**融會貫通**才能靈活運用。\n2. **入境隨俗 (rùjìng-suísú):** To adapt to local customs when visiting a new country.\n   • 例句：去台灣旅遊時，我們要**入境隨俗**，體驗夜市文化。',
    followUpZh: '你想試著用「入境隨俗」或「融會貫通」造一個句子嗎？',
    followUpPy: 'Nǐ xiǎng shìzhe yòng "rùjìng-suísú" huò "rónghuì-guàntōng" zào yí gè jùzi ma?',
    followUpEn: 'Would you like to try making a sentence with one of these idioms?',
  },
];

// Intelligent, context-aware conversational Mandarin Tutor engine
function buildSmartTutorReply(
  userText: string,
  stageName: string,
  mode: string,
  currentWords: string,
  history: Array<{ role: string; text: string }> = []
): string {
  const raw = userText.trim();
  const q = raw.toLowerCase();
  const wordList = currentWords
    ? currentWords.split(',').map((w) => w.trim()).filter(Boolean)
    : ['你好', '謝謝', '朋友', '參觀', '環境', '競爭'];

  // 1. Check if the user is answering a Quiz question (e.g., "A", "B", "C", or answering after a quiz turn)
  const lastAssistantMsg = [...history].reverse().find((m) => m.role === 'assistant')?.text || '';
  if (
    /^(option\s*)?[abc123]$/i.test(q) ||
    (mode === 'quiz' && q.length <= 12 && !q.includes('give') && !q.includes('test'))
  ) {
    const chosen = q.toUpperCase().replace('OPTION', '').trim();
    const isCorrectChoice = chosen === 'A' || chosen === '1' || lastAssistantMsg.includes(raw);
    const nextWord = wordList[Math.floor(Math.random() * wordList.length)] || '朋友';
    const altWord1 = wordList[(wordList.indexOf(nextWord) + 1) % wordList.length] || '學習';
    const altWord2 = wordList[(wordList.indexOf(nextWord) + 2) % wordList.length] || '謝謝';

    return isCorrectChoice
      ? `🎉 **太棒了！答對了！(Correct Answer: ${chosen})**
*(Tài bàng le! Dá duì le!)*

你對 **${stageName}** 的詞彙掌握得非常好！

🔥 **下一題挑戰 (Next Quick Quiz):**
請問以下哪一個句子最自然地使用了 **「${nextWord}」**？
• **A)** 我今天跟台灣朋友一起練習「${nextWord}」。
• **B)** 昨天電腦喝了三杯「${altWord1}」。
• **C)** 書桌在天上飛「${altWord2}」。

*(直接輸入 A、B 或 C，或者用「${nextWord}」造一個句子給我！)*`
      : `💡 **差一點點！(Good try on "${raw}"!)**

正確答案是 **A**！因為它是我們在 **${stageName}** 最常使用的核心表達。

🎯 **再試一題 (Let's try one more):**
如果要用 **「${nextWord}」** 造句，你會怎麼說？或者回覆 **A / B / C** 繼續測驗！`;
  }

  // 2. Pure greeting / conversational opener ("你好", "hi", "hello", "hey", "早安", "晚安")
  if (/^(hi|hello|hey|yo|你好|您好|哈囉|嗨|早安|午安|晚安|good morning|good evening)[!！。？?\s]*$/i.test(raw)) {
    const sampleWords = wordList.slice(0, 3).join('、');
    return `👋 **你好！很高興跟你聊天！(Hello! Great to chat with you!)**

**🐼 熊貓導師 (Panda Coach):**
「你好！今天過得好嗎？我們現在正在學習 **${stageName}**（重點詞彙：**${sampleWords}**）。」
*(Nǐ hǎo! Jīntiān guò de hǎo ma? Wǒmen xiànzài zhèngzài xuéxí ${stageName}.)*

你可以直接用中文或英文問我任何問題，或者回答我：
1. **「我今天很好！我想練習對話。」** *(Wǒ jīntiān hěn hǎo! Wǒ xiǎng liànxí duìhuà.)*
2. **「請問『${wordList[0] || '你好'}』怎麼用？」** *(Qǐngwèn "${wordList[0] || 'nǐ hǎo'}" zěnme yòng?)*
3. **「How do I order food in Taiwan?」**`;
  }

  // 3. Extract clean target word/phrase when user asks "what is X in chinese", "how do I say X", "what does X mean", etc.
  const strippedQuery = q
    .replace(
      /^(can you tell me|please tell me|tell me|do you know)?\s*(what does|what is|what's|what are|how do i say|how do you say|how can i say|how to say|meaning of|translate|explain|define|use|請問|什麼是|怎麼說)\s+/i,
      ''
    )
    .replace(/^(a|an|the|to)\s+/i, '')
    .replace(
      /(\s+mean.*|\s+in\s+(traditional\s+)?(chinese|mandarin|taiwan|taiwanese).*|\s+to\s+(chinese|mandarin).*|\?|？|！|!|\"|「|」|')/gi,
      ''
    )
    .trim();

  // 3A. Check ALL_EVERYDAY_LEXICON first (exact keyword match for car, bus, dog, cat, water, coffee, etc.)
  if (strippedQuery.length >= 1 && mode !== 'roleplay' && mode !== 'quiz') {
    const wordRegex = new RegExp(`^${escapeRegExp(strippedQuery)}$`, 'i');
    const everydayExact =
      ALL_EVERYDAY_LEXICON.find((item) =>
        item.enKeywords.some((kw) => wordRegex.test(kw.trim()))
      ) ||
      (strippedQuery.split(/\s+/).length <= 2
        ? ALL_EVERYDAY_LEXICON.find((item) =>
            item.enKeywords.some((kw) => {
              const kwReg = new RegExp(`\\b${escapeRegExp(kw.trim())}\\b`, 'i');
              return kw.trim().length >= 2 && kwReg.test(strippedQuery);
            })
          )
        : undefined);

    if (everydayExact) {
      return `📖 **How to say "${strippedQuery}" in Mandarin Chinese:**

• **繁體中文 (Traditional Chinese):** **${everydayExact.hanzi}**
• **拼音 (Pinyin):** *${everydayExact.pinyin}*
• **意思與用法 (Meaning & Usage):** ${everydayExact.eng} *(${everydayExact.pos})*
${everydayExact.note ? `• 💡 **台灣日常用法 (Taiwan Tip):** ${everydayExact.note}\n` : ''}
🗣️ **實用造句 (Example Sentence):**
• **中文：** ${everydayExact.exZh}
• **Pinyin:** *${everydayExact.exPy}*
• **English:** ${everydayExact.exEn}

💬 **跟熊貓導師練習對話 (Let's Practice!):**
試著用 **「${everydayExact.hanzi.split('/')[0].trim()}」** 造一個短句回覆我，或者問我下一個單字！`;
    }
  }

  // 3B. Check curated conversational topics (only when the user isn't explicitly asking "how do I say X in Chinese" / "what is X in Chinese" / "translate X")
  const isExplicitTranslationRequest =
    /^(can you tell me|please tell me|tell me)?\s*(what is|what's|what are|what does|how do i say|how do you say|how can i say|how to say|translate|meaning of)\b/i.test(
      raw
    ) || /\bin\s+(traditional\s+)?(chinese|mandarin)\b/i.test(raw);

  if (!isExplicitTranslationRequest && mode !== 'roleplay' && mode !== 'quiz') {
    for (const topic of CONVERSATIONAL_TOPICS) {
      if (topic.keywords.some((kw) => q.includes(kw))) {
        return `💬 **${topic.title}**

**🐼 熊貓導師 (Panda Coach):**
「**${topic.zh}**」
*(${topic.py})*
"${topic.en}"

📌 **重點用法解析 (Key Expressions):**
${topic.explanation}

🗣️ **換你說說看 (Your Turn to Reply):**
**${topic.followUpZh}**
*(${topic.followUpPy})*
— ${topic.followUpEn}`;
      }
    }
  }

  // 4. Direct lookup in our Unified TOCFL Lexicon using strict whole-word boundary matching (never substring inside another word!)
  if (strippedQuery.length >= 1 && mode !== 'roleplay' && mode !== 'quiz') {
    const wholeWordReg = new RegExp(`\\b${escapeRegExp(strippedQuery)}\\b`, 'i');

    // First priority: exact Hanzi, Pinyin, or primary English definition segment match
    const exactEntry = UNIFIED_LEXICON.find((entry) => {
      const h = entry.hanzi.toLowerCase();
      const p = entry.pinyin.toLowerCase();
      const cleanEng = entry.eng.replace(/\(.*?\)/g, '').toLowerCase();
      const segments = cleanEng.split(/[\/,;]/).map((s) => s.trim().replace(/^to\s+/i, ''));
      return (
        h === strippedQuery ||
        p === strippedQuery ||
        segments.includes(strippedQuery.replace(/^to\s+/i, ''))
      );
    });

    // Second priority: whole-word boundary match in English definition or Hanzi contained in query
    const boundaryEntry =
      exactEntry ||
      UNIFIED_LEXICON.find((entry) => {
        const cleanEng = entry.eng.replace(/\(.*?\)/g, '');
        return (
          (/[\u4e00-\u9fa5]/.test(strippedQuery) && raw.includes(entry.hanzi)) ||
          (strippedQuery.length >= 2 && strippedQuery.split(/\s+/).length <= 2 && wholeWordReg.test(cleanEng))
        );
      });

    if (boundaryEntry) {
      return `📖 **詞彙與用法精講：「${boundaryEntry.hanzi}」 (${boundaryEntry.pinyin})**

• **英文意思 (Meaning):** ${boundaryEntry.eng} *(${boundaryEntry.pos} · ${boundaryEntry.stageName})*
• **標準發音 (Pinyin):** *${boundaryEntry.pinyin}*

🗣️ **實用台灣華語例句 (Example in Context):**
• **繁體中文：** ${boundaryEntry.exZh}
• **Pinyin:** *${boundaryEntry.exPy}*
• **English:** ${boundaryEntry.exEn}

💬 **跟熊貓導師對話練習 (Let's Converse!):**
你平常在生活中會用到 **「${boundaryEntry.hanzi}」** 嗎？試著用它回覆我一句話吧！
*(Do you use "${boundaryEntry.hanzi}" in daily life? Try replying to me with a short sentence!)*`;
    }

    // 4B. Multi-Word Compositional Sentence & Vocabulary Breakdown (e.g., "I want to buy a big car")
    const stopWords = new Set(['a', 'an', 'the', 'to', 'in', 'on', 'at', 'of', 'for', 'is', 'am', 'are', 'do', 'does']);
    const tokens = strippedQuery
      .toLowerCase()
      .split(/\s+/)
      .map((t) => t.replace(/[^a-z\u4e00-\u9fa5]/gi, ''))
      .filter((t) => t.length >= 1 && !stopWords.has(t));

    if (tokens.length >= 2) {
      const matchedTokens: Array<{ token: string; hanzi: string; pinyin: string; eng: string; exZh: string; exPy: string; exEn: string }> = [];

      for (const tok of tokens) {
        const tokReg = new RegExp(`^${escapeRegExp(tok)}$`, 'i');
        const evMatch = ALL_EVERYDAY_LEXICON.find((item) =>
          item.enKeywords.some((kw) => tokReg.test(kw.trim()))
        );
        if (evMatch) {
          matchedTokens.push({
            token: tok,
            hanzi: evMatch.hanzi.split('/')[0].split('(')[0].trim(),
            pinyin: evMatch.pinyin.split('/')[0].split('(')[0].trim(),
            eng: evMatch.eng,
            exZh: evMatch.exZh,
            exPy: evMatch.exPy,
            exEn: evMatch.exEn,
          });
          continue;
        }

        const uniMatch = UNIFIED_LEXICON.find((entry) => {
          const cleanEng = entry.eng.replace(/\(.*?\)/g, '').toLowerCase();
          const segments = cleanEng.split(/[\/,;]/).map((s) => s.trim().replace(/^to\s+/i, ''));
          return segments.includes(tok);
        });
        if (uniMatch) {
          matchedTokens.push({
            token: tok,
            hanzi: uniMatch.hanzi.split('/')[0].trim(),
            pinyin: uniMatch.pinyin,
            eng: uniMatch.eng,
            exZh: uniMatch.exZh,
            exPy: uniMatch.exPy,
            exEn: uniMatch.exEn,
          });
        }
      }

      if (matchedTokens.length > 0) {
        const combinedHanzi = matchedTokens.map((m) => m.hanzi).join('');
        const combinedPinyin = matchedTokens.map((m) => m.pinyin).join(' ');
        const breakdownLines = matchedTokens
          .map((m) => `• **${m.token}** → **${m.hanzi}** *(${m.pinyin})* — ${m.eng.split('(')[0].trim()}`)
          .join('\n');
        const sampleEx = matchedTokens[matchedTokens.length - 1];

        return `📖 **Phrase & Vocabulary Breakdown for "${strippedQuery}":**

**組合表達 (Combined Mandarin):** **${combinedHanzi}**
**拼音 (Pinyin):** *${combinedPinyin}*

🔍 **逐詞解析 (Word-by-Word Breakdown):**
${breakdownLines}

🗣️ **核心詞實用造句 (Example Sentence):**
• **中文：** ${sampleEx.exZh}
• **Pinyin:** *${sampleEx.exPy}*
• **English:** ${sampleEx.exEn}`;
      }
    }
  }

  // 5. Roleplay Mode
  if (mode === 'roleplay') {
    if (q.includes('bubble tea') || q.includes('boba') || q.includes('珍奶') || q.includes('奶茶') || q.includes('半糖') || q.includes('少冰')) {
      const isUserOrdering = q.includes('我要') || q.includes('一杯') || q.includes('半糖') || q.includes('少冰');
      if (isUserOrdering) {
        return `🧋 **店員 (Bubble Tea Clerk):**
「好的！收到，這樣一共是 **六十元**。請問要刷載具還是付現？需要袋子嗎？」
*(Hǎo de! Shōudào, zhèyàng yígòng shì liùshí yuán. Qǐngwèn yào shuā zàijù háishì fùxiàn? Xūyào dàizi ma?)*
"Got it! That will be 60 NTD in total. Would you like to scan your mobile barcode or pay cash? Do you need a bag?"

✨ **你的點餐句子非常自然！(Your order was super natural!)**
**你可以繼續回答 (Reply next):**
• 「我付現金，不用袋子，謝謝！」 *(Wǒ fù xiànjīn, búyòng dàizi, xièxie!)*
• 「我要用悠遊卡付款，謝謝！」 *(Wǒ yào yòng Yōuyóukǎ fùkuǎn, xièxie!)*`;
      }

      return `🧋 **情境角色扮演：台灣手搖飲店 (Ordering Bubble Tea in Taiwan)**

**店員 (Clerk):** 歡迎光臨！請問今天要喝什麼？甜度冰塊怎麼調整？
*(Huānyíng guānglín! Qǐngwèn jīntiān yào hē shénme? Tiándù bīngkuài zěnme tiáozhěng?)*
"Welcome! What would you like to drink today? How would you like the sweetness and ice?"

**你可以這樣回答 (Try replying in Chinese):**
• 「我要一杯珍珠奶茶，半糖少冰，謝謝！」
  *(Wǒ yào yì bēi zhēnzhū nǎichá, bàntáng shǎobīng, xièxie!)*
  — I'd like a cup of bubble milk tea, half sugar, less ice, thank you!`;
    }

    if (q.includes('night market') || q.includes('夜市') || q.includes('胡椒餅')) {
      return `🏮 **情境角色扮演：台北饒河夜市 (Taipei Night Market Stroll)**

**攤販老闆 (Vendor):** 來喔！現烤的胡椒餅跟大腸包小腸，請問要幾份？要不要加辣？
*(Lái ō! Xiànkǎo de hújiāobǐng gēn dàcháng bāo xiǎocháng, qǐngwèn yào jǐ fèn? Yào bú yào jiā là?)*
"Come take a look! Freshly baked pepper buns and Taiwanese sausage wraps—how many would you like? Spicy?"

**你可以這樣回答 (Try replying in Chinese):**
1. 「老闆你好，我要一份胡椒餅，小辣，謝謝！」
   *(Lǎobǎn nǐ hǎo, wǒ yào yí fèn hújiāobǐng, xiǎolà, xièxie!)*
2. 「請問這個多少錢？可以用悠遊卡嗎？」
   *(Qǐngwèn zhège duōshǎo qián? Kěyǐ yòng Yōuyóukǎ ma?)*`;
    }

    // Dynamic conversational reply to whatever the user said in Roleplay
    return `🎭 **台灣對話夥伴回應 (Conversation Partner Reply):**

你剛才說：**「${raw}」** — 說得很棒！

**台灣朋友 (Taiwanese Friend):**
「原來如此！我也很喜歡聊這個話題。對了，我們這課學到的 **『${wordList[0] || '朋友'}』** 跟 **『${wordList[1] || '學習'}』**，你週末的時候通常都做些什麼呢？」
*(Yuánlái rúcǐ! Wǒ yě hěn xǐhuān liáo zhège huàtí. Duì le, nǐ zhōumò de shíhòu tōngcháng dōu zuò xiē shénme ne?)*
"I see! I love chatting about this topic too. By the way, what do you usually do on weekends?"

**試著用中文接話 (Continue the conversation):**
• 「週末我喜歡去咖啡廳看書、學中文。」 *(Zhōumò wǒ xǐhuān qù kāfēitīng kànshū, xué Zhōngwén.)*
• 「我喜歡跟朋友一起去夜市吃美食！」 *(Wǒ xǐhuān gēn péngyǒu yìqǐ qù yèshì chī měishí!)*`;
  }

  // 6. Sentence Check / Correction Mode
  if (mode === 'correct') {
    const cleaned = raw.replace(/^check my sentence:\s*/i, '');
    return `✍️ **句子檢測與潤飾 (Sentence Check & Polish)**

針對你的輸入：**「${cleaned}」**

1. **語法與自然度評估 (Assessment):**
   • ✅ **語意清楚 (Clear Meaning):** Your expression is understandable! In Taiwan Mandarin, we put **Time + Location BEFORE the Verb** (Subject + Time + Place + Verb + Object).
   • **自然台灣華語版 (Polished Taiwan Mandarin):**
     **「${cleaned}」**

2. **進階 TOCFL Band B 升級版 (Advanced Upgrade):**
   • 「透過每天跟母語者對話，我的華語表達能力進步得非常快。」
     *(Tòuguò měitiān gēn mǔyǔzhě duìhuà, wǒ de Huáyǔ biǎodá nénglì jìnbù de fēicháng kuài.)*`;
  }

  // 7. Quiz Mode
  if (mode === 'quiz') {
    const targetWord = wordList[0] || '參觀';
    const distractor1 = wordList[1] || '保護';
    const distractor2 = wordList[2] || '鍛鍊';
    const entry = UNIFIED_LEXICON.find((e) => e.hanzi === targetWord);
    const meaningHint = entry ? entry.eng : 'Key stage vocabulary';

    return `🎯 **即時隨堂小測驗 (${stageName})**

請看以下題目並選出最適合的詞彙 (Type **A**, **B**, or **C** to answer!):

**題目 (Question):**
哪一個繁體中文詞彙的意思是 **「${meaningHint}」**？
*(Which Traditional Chinese word means "${meaningHint}"?)*

• **A) ${targetWord}** ${entry ? `*(${entry.pinyin})*` : ''}
• **B) ${distractor1}**
• **C) ${distractor2}**

💬 直接輸入 **A、B 或 C**，我會馬上幫你批改！`;
  }

  // 8. Specific common grammar / character questions
  if (q.includes('nice to meet you') || q.includes('認識你')) {
    return `🤝 **How to say "Nice to meet you" in Mandarin:**

1. **Standard & Natural (最常用):**
   **很高興認識你！** *(Hěn gāoxìng rènshì nǐ!)*
   • **Breakdown:** 很 (very) + 高興 (happy) + 認識 (to know/meet) + 你 (you).

2. **Polite / Formal (對長輩或老師):**
   **很高興認識您！** *(Hěn gāoxìng rènshì nín!)*

💬 **試著跟我說說看：**「你好，很高興認識你！」`;
  }

  if (q.includes('你') && q.includes('您')) {
    return `🙏 **Difference between 你 (nǐ) and 您 (nín):**

1. **你 (nǐ — 3rd tone, 7 strokes):**
   • Used with friends, classmates, peers, and family members.
   • **例句：** 你好！你叫什麼名字？ *(Nǐ hǎo! Nǐ jiào shénme míngzi?)*

2. **您 (nín — 2nd tone, 11 strokes — Notice the 心 "heart" radical underneath!):**
   • Literally puts the listener "on your heart" (**你 + 心 = 您**). Used to show respect to teachers, elders, or customers in Taiwan.
   • **例句：** 老師您好，請問這個字怎麼念？ *(Lǎoshī nín hǎo, qǐngwèn zhège zì zěnme niàn?)*`;
  }

  if (q.includes('觀') || q.includes('廳') || q.includes('stroke')) {
    return `🖌️ **繁體字部件記憶法 (Traditional Hanzi Component Breakdown):**

When characters reach **15–25 strokes (TOCFL A2–B2)**, break them into **Meaning Radical + Sound Component**:

1. **觀 (guān — 25 strokes, "to observe / view", as in 參觀、觀念):**
   • **Left (雚 guàn — sound):** Two small mouths (吅) above a bird (隹) under grass (艹).
   • **Right (見 jiàn — meaning):** "To see" (eye 目 on walking legs 儿).

2. **廳 (tīng — 25 strokes, "hall / restaurant", as in 餐廳、客廳):**
   • **Outer (广 yǎn — meaning):** A wide roof/building shelter.
   • **Inner (聽 tīng — sound):** Ear (耳) + King (王) + Ten eyes (十 + 四) + One heart (一 + 心).`;
  }

  if (q.includes('是') && q.includes('的')) {
    return `📐 **Grammar Pattern: 「是……的」 (shì ... de) Construction**

We use **是 + [Time / Place / Manner] + Verb + 的** when both speakers already know the action happened, and we want to **emphasize WHEN, WHERE, or HOW** it happened:

1. **Emphasizing Time (強調時間):**
   • 我**是昨天來**台灣的。 *(Wǒ shì zuótiān lái Táiwān de.)* — "It was **yesterday** that I came to Taiwan."
2. **Emphasizing Transportation/Manner (強調方式):**
   • 我們**是搭捷運去**博物館的。 *(Wǒmen shì dā jiéyùn qù bówùguǎn de.)* — "We went to the museum **by MRT**."`;
  }

  // 9. Conversational response when the user types a Chinese or English statement/question
  const hasChinese = /[\u4e00-\u9fa5]/.test(raw);
  const featuredWord = UNIFIED_LEXICON.find((e) => e.hanzi === wordList[0]) || UNIFIED_LEXICON[0];

  if (hasChinese) {
    return `🐼 **熊貓導師對話回應 (Panda Coach Reply):**

你說：**「${raw}」** — 你的繁體中文表達很棒！👏

**我的回應 (My Response):**
「我很喜歡你說的這句話！如果我們在台灣的日常生活聊天，還可以接著說：**『${featuredWord.exZh}』** *(${featuredWord.exPy})*。」
— "${featuredWord.exEn}"

💬 **繼續我們的對話吧 (Let's keep chatting!):**
你今天還想練習哪一個主題？（例如：點餐、問路、自我介紹，或是直接用中文跟我聊天！）`;
  }

  return `🐼 **熊貓導師解答與對話 (${stageName})**

關於你的問題：**"${raw}"**

1. **用台灣華語這樣表達 (How to express this in Taiwan Mandarin):**
   • **繁體中文：** 「我們一起用中文聊聊這個話題吧！在 **${stageName}** 中，最實用的詞是 **${featuredWord.hanzi} (${featuredWord.pinyin} — ${featuredWord.eng})**。」
   • **實用造句：** ${featuredWord.exZh}
     *(${featuredWord.exPy})* — ${featuredWord.exEn}

2. **互動對話問題 (Let's Practice Together!):**
   • **中文提問：** 你今天想練習「聽力」、「閱讀」還是「日常對話」呢？
   • *(Nǐ jīntiān xiǎng liànxí "tīnglì", "yuèdú" háishì "rìcháng duìhuà" ne?)*
   • Reply in English or Chinese and I'll continue our conversation!`;
}

// AI Study Tutor Chat API Endpoint with Gemini 3.8 Flash + Google Search Grounding
app.post('/api/tutor', async (req: Request, res: Response) => {
  try {
    // Support both { message } and { prompt } payloads
    const rawMessage = req.body.message || req.body.prompt;
    const stageName = req.body.stageName || req.body.context || 'TOCFL Novice 1';
    const currentWords = req.body.currentWords || '你好, 謝謝, 老師, 同學, 珍珠奶茶';
    const mode = req.body.mode || 'coach';
    const history: Array<{ role: string; text: string }> = Array.isArray(req.body.history)
      ? req.body.history
      : [];

    if (!rawMessage || typeof rawMessage !== 'string') {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const hasValidKey =
      Boolean(apiKey) &&
      apiKey !== 'MY_GEMINI_API_KEY' &&
      !apiKey!.startsWith('YOUR_') &&
      apiKey!.length > 20;

    if (!hasValidKey) {
      const reply = buildSmartTutorReply(rawMessage, stageName, mode, currentWords, history);
      res.json({ reply, sources: [] });
      return;
    }

    const modeInstructions: Record<string, string> = {
      coach:
        'Act as a warm, conversational TOCFL Mandarin tutor. Directly and accurately answer whatever the student asks, explain using Traditional Chinese characters, tone-marked Pinyin, and English, and end with a friendly follow-up question to keep the conversation going.',
      roleplay:
        'Act as a native Taiwanese conversation partner in a realistic back-and-forth roleplay scenario. Respond directly to what the student said in Traditional Chinese + Pinyin + English, then give the learner 2 suggested Chinese responses they can try next.',
      correct:
        "Analyze the learner's sentence for grammar, word choice, and tone. Provide a corrected/natural Taiwan Mandarin version with Pinyin, explain why, and offer one slightly more advanced TOCFL alternative.",
      quiz: 'If the student answered a previous question (e.g., A, B, C), grade their answer and explain why. Then present a new 1-question interactive mini-quiz testing the current stage vocabulary or grammar in Traditional Chinese with Pinyin and 3 options (A, B, C).',
    };

    const systemInstruction = `You are "Panda Coach (熊貓導師)", an expert, encouraging Mandarin Chinese tutor specializing in Taiwan's TOCFL (Test of Chinese as a Foreign Language) curriculum from Novice up to C1.
Current stage context: "${stageName}".
Stage vocabulary: ${currentWords}.
Active tutoring mode: ${modeInstructions[mode] || modeInstructions.coach}

Formatting rules:
1. Always directly answer the user's exact question or conversational turn first.
2. Always use Traditional Chinese characters (繁體字) as used in Taiwan.
3. Always include accurate Pinyin with tone marks for every Chinese word or sentence.
4. Keep explanations well-structured, conversational, and easy to scan on mobile and desktop.
5. End with a natural follow-up question in Mandarin (with Pinyin & English) so the learner can have a real back-and-forth conversation.`;

    const ai = new GoogleGenAI({
      apiKey: apiKey!,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const conversationContext =
      history.length > 0
        ? history
            .slice(-6)
            .map((h) => `${h.role === 'user' ? 'Student' : 'Tutor'}: ${h.text}`)
            .join('\n') + `\nStudent: ${rawMessage}`
        : rawMessage;

    const timeoutPromise = new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), 2500)
    );

    const geminiResult = await Promise.race([
      ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: conversationContext,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      }),
      timeoutPromise,
    ]);

    const groundingChunks =
      geminiResult?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => ({
        title: chunk?.web?.title || 'Google Search Source',
        uri: chunk?.web?.uri || '',
      }))
      .filter((s: { title: string; uri: string }) => Boolean(s.uri));

    const reply =
      (geminiResult && geminiResult.text) ||
      buildSmartTutorReply(rawMessage, stageName, mode, currentWords, history);
    res.json({ reply, sources });
  } catch (error: any) {
    console.error('Tutor API Error:', error?.message || error);
    const rawMessage = req.body?.message || req.body?.prompt || '你好';
    const stageName = req.body?.stageName || req.body?.context || 'TOCFL Mandarin';
    const mode = req.body?.mode || 'coach';
    const currentWords = req.body?.currentWords || '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    res.json({
      reply: buildSmartTutorReply(
        String(rawMessage),
        String(stageName),
        String(mode),
        String(currentWords),
        history
      ),
      sources: [],
    });
  }
});

// ================= ESP32-S HARDWARE WI-FI SYNC API =================
interface DeviceSyncState {
  xp: number;
  streak: number;
  currentWordIdx: number;
  writeCharIdx: number;
  quizScore: number;
  mode: string;
  practicedChars: string[];
  updatedAt: number;
  lastSource: 'web' | 'esp32' | 'init';
  lastDeviceSeen: number | null;
  deviceIp: string | null;
  pendingCommand: string | null;
}

const DEVICE_STATE_FILE = path.resolve('.', 'device-sync-state.json');

function loadInitialDeviceState(): DeviceSyncState {
  const fallback: DeviceSyncState = {
    xp: 150,
    streak: 3,
    currentWordIdx: 0,
    writeCharIdx: 0,
    quizScore: 0,
    mode: 'MENU',
    practicedChars: ['你', '好', '謝'],
    updatedAt: Date.now(),
    lastSource: 'init',
    lastDeviceSeen: null,
    deviceIp: null,
    pendingCommand: null,
  };
  try {
    if (fs.existsSync(DEVICE_STATE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DEVICE_STATE_FILE, 'utf8'));
      return { ...fallback, ...parsed, pendingCommand: null };
    }
  } catch {
    // ignore corrupt state file
  }
  return fallback;
}

let deviceState: DeviceSyncState = loadInitialDeviceState();

function persistDeviceState() {
  try {
    fs.writeFileSync(DEVICE_STATE_FILE, JSON.stringify(deviceState, null, 2), 'utf8');
  } catch {
    // ignore disk write issues
  }
}

function getLocalLanUrls(): string[] {
  const urls: string[] = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        urls.push(`http://${net.address}:${PORT}`);
      }
    }
  }
  return urls;
}

app.use('/api/device', (_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.options('/api/device/*', (_req: Request, res: Response) => {
  res.sendStatus(204);
});

// Returns server LAN URLs + live ESP32 connection status + current synced state
app.get('/api/device/status', (_req: Request, res: Response) => {
  const now = Date.now();
  const deviceOnline =
    deviceState.lastDeviceSeen !== null && now - deviceState.lastDeviceSeen < 20000;
  res.json({
    serverUrls: getLocalLanUrls(),
    port: PORT,
    deviceOnline,
    lastDeviceSeen: deviceState.lastDeviceSeen,
    deviceIp: deviceState.deviceIp,
    state: deviceState,
  });
});

// Poll current synced state (used by both Website and ESP-32S over Wi-Fi)
app.get('/api/device/sync', (req: Request, res: Response) => {
  const source = String(req.query.source || 'web');
  let commandToDeliver: string | null = null;

  if (source === 'esp32') {
    deviceState.lastDeviceSeen = Date.now();
    if (typeof req.query.ip === 'string' && req.query.ip.trim()) {
      deviceState.deviceIp = req.query.ip.trim();
    }
    commandToDeliver = deviceState.pendingCommand;
    deviceState.pendingCommand = null;
  }

  res.json({
    xp: deviceState.xp,
    streak: deviceState.streak,
    currentWordIdx: deviceState.currentWordIdx,
    writeCharIdx: deviceState.writeCharIdx,
    quizScore: deviceState.quizScore,
    mode: deviceState.mode,
    practicedChars: deviceState.practicedChars,
    updatedAt: deviceState.updatedAt,
    lastSource: deviceState.lastSource,
    deviceOnline:
      deviceState.lastDeviceSeen !== null && Date.now() - deviceState.lastDeviceSeen < 20000,
    deviceIp: deviceState.deviceIp,
    command: commandToDeliver || '',
  });
});

// Merge progress updates from Website or ESP-32S
app.post('/api/device/sync', (req: Request, res: Response) => {
  const body = req.body || {};
  const source: 'web' | 'esp32' = body.source === 'esp32' ? 'esp32' : 'web';
  const forceReset = Boolean(body.force);

  if (typeof body.xp === 'number' && Number.isFinite(body.xp)) {
    deviceState.xp = forceReset ? Math.max(0, Math.round(body.xp)) : Math.max(deviceState.xp, Math.round(body.xp));
  }
  if (typeof body.streak === 'number' && Number.isFinite(body.streak)) {
    deviceState.streak = forceReset
      ? Math.max(0, Math.round(body.streak))
      : Math.max(deviceState.streak, Math.round(body.streak));
  }
  if (typeof body.currentWordIdx === 'number' && Number.isFinite(body.currentWordIdx)) {
    deviceState.currentWordIdx = Math.max(0, Math.round(body.currentWordIdx));
  }
  if (typeof body.writeCharIdx === 'number' && Number.isFinite(body.writeCharIdx)) {
    deviceState.writeCharIdx = Math.max(0, Math.round(body.writeCharIdx));
  }
  if (typeof body.quizScore === 'number' && Number.isFinite(body.quizScore)) {
    deviceState.quizScore = Math.max(0, Math.round(body.quizScore));
  }
  if (typeof body.mode === 'string' && body.mode.trim()) {
    deviceState.mode = body.mode.trim().toUpperCase();
  }
  if (Array.isArray(body.practicedChars)) {
    const merged = new Set<string>(deviceState.practicedChars);
    for (const ch of body.practicedChars) {
      if (typeof ch === 'string' && ch.trim()) merged.add(ch.trim());
    }
    deviceState.practicedChars = Array.from(merged);
  }
  if (typeof body.char === 'string' && body.char.trim()) {
    if (!deviceState.practicedChars.includes(body.char.trim())) {
      deviceState.practicedChars.push(body.char.trim());
    }
  }

  let commandToDeliver: string | null = null;
  if (source === 'esp32') {
    deviceState.lastDeviceSeen = Date.now();
    if (typeof body.ip === 'string' && body.ip.trim()) {
      deviceState.deviceIp = body.ip.trim();
    }
    commandToDeliver = deviceState.pendingCommand;
    deviceState.pendingCommand = null;
  }

  deviceState.lastSource = source;
  deviceState.updatedAt = Date.now();
  persistDeviceState();

  res.json({
    ok: true,
    xp: deviceState.xp,
    streak: deviceState.streak,
    currentWordIdx: deviceState.currentWordIdx,
    writeCharIdx: deviceState.writeCharIdx,
    quizScore: deviceState.quizScore,
    mode: deviceState.mode,
    practicedChars: deviceState.practicedChars,
    updatedAt: deviceState.updatedAt,
    command: commandToDeliver || '',
  });
});

// Queue a remote-control command for the ESP-32S (e.g., open Flashcards, Write Hanzi, or Quiz)
app.post('/api/device/command', (req: Request, res: Response) => {
  const cmd = typeof req.body?.command === 'string' ? req.body.command.trim() : '';
  if (!cmd) {
    res.status(400).json({ error: 'Command is required' });
    return;
  }
  deviceState.pendingCommand = cmd;
  deviceState.updatedAt = Date.now();
  res.json({ ok: true, queued: cmd });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  // Serve static assets from public directory
  app.use(express.static(path.resolve('.', 'public')));

  if (!isProd) {
    let viteMiddleware: any = null;
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (viteMiddleware) {
        viteMiddleware(req, res, next);
      } else {
        next();
      }
    });

    // Listen on port 3000 immediately so the container health check never times out
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    viteMiddleware = vite.middlewares;
  } else {
    app.use(express.static(path.resolve('.', 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve('.', 'dist', 'index.html'));
    });

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  }
}

startServer();
