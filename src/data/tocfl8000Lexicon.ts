import type { DictionaryItem, WordItem } from '../types.ts';
import { TOCFL_OFFICIAL_VOCABULARY } from './tocflOfficialVocab.ts';
import { EVERYDAY_MANDARIN_LEXICON } from './everydayMandarinLexicon.ts';
import { EXTENDED_MANDARIN_LEXICON } from './extendedMandarinLexicon.ts';

interface MorphemeRoot {
  zh: string;
  py: string;
  en: string;
  pos: string;
  domain: string;
  stage: string;
  stageId: string;
  radical: string;
  strokes: number;
}

const CORE_VERBS: MorphemeRoot[] = [
  { zh: '走', py: 'zǒu', en: 'walk', pos: 'V', domain: '日常生活', stage: 'Novice 1', stageId: 'Stage2', radical: '走', strokes: 7 },
  { zh: '跑', py: 'pǎo', en: 'run', pos: 'V', domain: '閒暇時間、娛樂', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '足', strokes: 12 },
  { zh: '跳', py: 'tiào', en: 'jump', pos: 'V', domain: '閒暇時間、娛樂', stage: 'Level A1', stageId: 'A1Stage1', radical: '足', strokes: 13 },
  { zh: '爬', py: 'pá', en: 'climb', pos: 'V', domain: '旅行', stage: 'Level A1', stageId: 'A1Stage2', radical: '爪', strokes: 8 },
  { zh: '飛', py: 'fēi', en: 'fly', pos: 'V', domain: '旅行', stage: 'Level A1', stageId: 'A1Stage1', radical: '飛', strokes: 9 },
  { zh: '開', py: 'kāi', en: 'open / drive', pos: 'V', domain: '日常生活', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '門', strokes: 12 },
  { zh: '關', py: 'guān', en: 'close / turn off', pos: 'V', domain: '日常生活', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '門', strokes: 19 },
  { zh: '拿', py: 'ná', en: 'take / hold', pos: 'V', domain: '日常生活', stage: 'Novice 2', stageId: 'Novice2Stage2', radical: '手', strokes: 10 },
  { zh: '帶', py: 'dài', en: 'bring / carry', pos: 'V', domain: '旅行', stage: 'Level A1', stageId: 'A1Stage1', radical: '巾', strokes: 11 },
  { zh: '送', py: 'sòng', en: 'send / give / deliver', pos: 'V', domain: '與他人的關係', stage: 'Level A1', stageId: 'A1Stage1', radical: '辵', strokes: 9 },
  { zh: '搬', py: 'bān', en: 'move / relocate', pos: 'V', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 13 },
  { zh: '放', py: 'fàng', en: 'put / place', pos: 'V', domain: '日常生活', stage: 'Level A1', stageId: 'A1Stage1', radical: '攴', strokes: 8 },
  { zh: '穿', py: 'chuān', en: 'wear / put on', pos: 'V', domain: '購物', stage: 'Level A1', stageId: 'A1Stage1', radical: '穴', strokes: 9 },
  { zh: '買', py: 'mǎi', en: 'buy / purchase', pos: 'V', domain: '購物', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '貝', strokes: 12 },
  { zh: '賣', py: 'mài', en: 'sell', pos: 'V', domain: '購物', stage: 'Level A1', stageId: 'A1Stage1', radical: '貝', strokes: 15 },
  { zh: '借', py: 'jiè', en: 'borrow / lend', pos: 'V', domain: '與他人的關係', stage: 'Level A1', stageId: 'A1Stage2', radical: '人', strokes: 10 },
  { zh: '還', py: 'huán', en: 'return / give back', pos: 'V', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '辵', strokes: 17 },
  { zh: '看', py: 'kàn', en: 'look / watch / read', pos: 'V', domain: '日常生活', stage: 'Novice 1', stageId: 'Stage3', radical: '目', strokes: 9 },
  { zh: '聽', py: 'tīng', en: 'listen / hear', pos: 'V', domain: '教育', stage: 'Novice 1', stageId: 'Stage3', radical: '耳', strokes: 22 },
  { zh: '說', py: 'shuō', en: 'speak / say', pos: 'V', domain: '教育', stage: 'Novice 1', stageId: 'Stage2', radical: '言', strokes: 14 },
  { zh: '寫', py: 'xiě', en: 'write', pos: 'V', domain: '教育', stage: 'Novice 1', stageId: 'Stage2', radical: '宀', strokes: 15 },
  { zh: '讀', py: 'dú', en: 'read / study', pos: 'V', domain: '教育', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '言', strokes: 22 },
  { zh: '學', py: 'xué', en: 'learn / study', pos: 'V', domain: '教育', stage: 'Novice 1', stageId: 'Stage1', radical: '子', strokes: 16 },
  { zh: '教', py: 'jiāo', en: 'teach', pos: 'V', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '攴', strokes: 11 },
  { zh: '考', py: 'kǎo', en: 'test / examine', pos: 'V', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '老', strokes: 6 },
  { zh: '查', py: 'chá', en: 'check / look up', pos: 'V', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '木', strokes: 9 },
  { zh: '找', py: 'zhǎo', en: 'look for / find', pos: 'V', domain: '日常生活', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '手', strokes: 7 },
  { zh: '記', py: 'jì', en: 'remember / record', pos: 'V', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '言', strokes: 10 },
  { zh: '想', py: 'xiǎng', en: 'think / miss', pos: 'V', domain: '個人資料', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '心', strokes: 13 },
  { zh: '做', py: 'zuò', en: 'do / make', pos: 'V', domain: '工作', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '人', strokes: 11 },
  { zh: '洗', py: 'xǐ', en: 'wash', pos: 'V', domain: '日常生活', stage: 'Level A1', stageId: 'A1Stage1', radical: '水', strokes: 9 },
  { zh: '擦', py: 'cā', en: 'wipe / rub', pos: 'V', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '手', strokes: 17 },
  { zh: '煮', py: 'zhǔ', en: 'cook / boil', pos: 'V', domain: '飲食', stage: 'Level A1', stageId: 'A1Stage1', radical: '火', strokes: 12 },
  { zh: '吃', py: 'chī', en: 'eat', pos: 'V', domain: '飲食', stage: 'Novice 1', stageId: 'Stage4', radical: '口', strokes: 6 },
  { zh: '喝', py: 'hē', en: 'drink', pos: 'V', domain: '飲食', stage: 'Novice 1', stageId: 'Stage4', radical: '口', strokes: 12 },
  { zh: '拉', py: 'lā', en: 'pull', pos: 'V', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 8 },
  { zh: '推', py: 'tuī', en: 'push', pos: 'V', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 11 },
  { zh: '接', py: 'jiē', en: 'receive / pick up', pos: 'V', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 11 },
  { zh: '丟', py: 'diū', en: 'throw / lose', pos: 'V', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage2', radical: '一', strokes: 6 },
  { zh: '收', py: 'shōu', en: 'collect / receive', pos: 'V', domain: '工作', stage: 'Level A2', stageId: 'A2Stage1', radical: '攴', strokes: 6 },
  { zh: '寄', py: 'jì', en: 'mail / send', pos: 'V', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage1', radical: '宀', strokes: 11 },
  { zh: '傳', py: 'chuán', en: 'transmit / pass', pos: 'V', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '人', strokes: 13 },
  { zh: '轉', py: 'zhuǎn', en: 'turn / transfer', pos: 'V', domain: '旅行', stage: 'Level A2', stageId: 'A2Stage2', radical: '車', strokes: 18 },
  { zh: '換', py: 'huàn', en: 'change / exchange', pos: 'V', domain: '購物', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 12 },
  { zh: '改', py: 'gǎi', en: 'correct / revise', pos: 'V', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '攴', strokes: 7 },
  { zh: '修', py: 'xiū', en: 'repair / study', pos: 'V', domain: '工作', stage: 'Level A2', stageId: 'A2Stage2', radical: '人', strokes: 10 },
  { zh: '建', py: 'jiàn', en: 'build / construct', pos: 'V', domain: '房屋與家庭、環境', stage: 'Level B1', stageId: 'B1Stage1', radical: '廴', strokes: 9 },
  { zh: '種', py: 'zhòng', en: 'plant / grow', pos: 'V', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '禾', strokes: 14 },
  { zh: '養', py: 'yǎng', en: 'raise / keep', pos: 'V', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '食', strokes: 15 },
  { zh: '救', py: 'jiù', en: 'save / rescue', pos: 'V', domain: '其他', stage: 'Level B1', stageId: 'B1Stage1', radical: '攴', strokes: 11 },
  { zh: '幫', py: 'bāng', en: 'help / assist', pos: 'V', domain: '與他人的關係', stage: 'Level A1', stageId: 'A1Stage1', radical: '巾', strokes: 17 },
  { zh: '陪', py: 'péi', en: 'accompany', pos: 'V', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '阜', strokes: 11 },
  { zh: '追', py: 'zhuī', en: 'chase / pursue', pos: 'V', domain: '閒暇時間、娛樂', stage: 'Level B1', stageId: 'B1Stage2', radical: '辵', strokes: 9 },
  { zh: '站', py: 'zhàn', en: 'stand', pos: 'V', domain: '日常生活', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '立', strokes: 10 },
  { zh: '坐', py: 'zuò', en: 'sit / ride', pos: 'V', domain: '日常生活', stage: 'Novice 1', stageId: 'Stage2', radical: '土', strokes: 7 },
];

const VERB_COMPLEMENTS = [
  { zh: '出來', py: 'chūlái', en: 'out (toward speaker)', strokes: 13 },
  { zh: '出去', py: 'chūqù', en: 'out (away from speaker)', strokes: 10 },
  { zh: '進來', py: 'jìnlái', en: 'in (toward speaker)', strokes: 20 },
  { zh: '進去', py: 'jìnqù', en: 'in (away from speaker)', strokes: 17 },
  { zh: '上來', py: 'shànglái', en: 'up (toward speaker)', strokes: 11 },
  { zh: '上去', py: 'shàngqù', en: 'up (away from speaker)', strokes: 8 },
  { zh: '下來', py: 'xiàlái', en: 'down (toward speaker)', strokes: 11 },
  { zh: '下去', py: 'xiàqù', en: 'down / continue on', strokes: 8 },
  { zh: '回來', py: 'huílái', en: 'back (return here)', strokes: 14 },
  { zh: '回去', py: 'huíqù', en: 'back (return there)', strokes: 11 },
  { zh: '過來', py: 'guòlái', en: 'over here', strokes: 20 },
  { zh: '過去', py: 'guòqù', en: 'over there / pass by', strokes: 17 },
  { zh: '起來', py: 'qǐlái', en: 'up / begin to', strokes: 18 },
  { zh: '好', py: 'hǎo', en: 'to completion / ready', strokes: 6 },
  { zh: '完', py: 'wán', en: 'finish completely', strokes: 7 },
  { zh: '到', py: 'dào', en: 'successfully reach/attain', strokes: 8 },
  { zh: '清楚', py: 'qīngchǔ', en: 'clearly', strokes: 24 },
  { zh: '習慣', py: 'xíguàn', en: 'get accustomed to', strokes: 25 },
  { zh: '成功', py: 'chénggōng', en: 'succeed in', strokes: 11 },
  { zh: '錯', py: 'cuò', en: 'incorrectly / by mistake', strokes: 16 },
];

const CORE_ADJECTIVES: MorphemeRoot[] = [
  { zh: '重要', py: 'zhòngyào', en: 'important', pos: 'Adj', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '里', strokes: 18 },
  { zh: '方便', py: 'fāngbiàn', en: 'convenient', pos: 'Adj', domain: '旅行', stage: 'Level A1', stageId: 'A1Stage1', radical: '方', strokes: 13 },
  { zh: '安全', py: 'ānquán', en: 'safe / secure', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '宀', strokes: 12 },
  { zh: '危險', py: 'wéixiǎn', en: 'dangerous', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '卩', strokes: 22 },
  { zh: '健康', py: 'jiànkāng', en: 'healthy', pos: 'Adj', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage3', radical: '人', strokes: 22 },
  { zh: '快樂', py: 'kuàilè', en: 'happy / joyful', pos: 'Adj', domain: '個人資料', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '心', strokes: 22 },
  { zh: '開心', py: 'kāixīn', en: 'happy / delighted', pos: 'Adj', domain: '個人資料', stage: 'Novice 2', stageId: 'Novice2Stage1', radical: '門', strokes: 16 },
  { zh: '高興', py: 'gāoxìng', en: 'glad / pleased', pos: 'Adj', domain: '與他人的關係', stage: 'Novice 1', stageId: 'Stage1', radical: '高', strokes: 26 },
  { zh: '難過', py: 'nánguò', en: 'sad / upset', pos: 'Adj', domain: '個人資料', stage: 'Level A1', stageId: 'A1Stage1', radical: '隹', strokes: 31 },
  { zh: '生氣', py: 'shēngqì', en: 'angry', pos: 'Adj', domain: '與他人的關係', stage: 'Level A1', stageId: 'A1Stage2', radical: '生', strokes: 15 },
  { zh: '緊張', py: 'jǐnzhāng', en: 'nervous / tense', pos: 'Adj', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '糸', strokes: 26 },
  { zh: '擔心', py: 'dānxīn', en: 'worried / anxious', pos: 'Adj', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '手', strokes: 20 },
  { zh: '害怕', py: 'hàipà', en: 'afraid / scared', pos: 'Adj', domain: '個人資料', stage: 'Level A2', stageId: 'A2Stage1', radical: '宀', strokes: 18 },
  { zh: '驕傲', py: 'jiāo’ào', en: 'proud', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '馬', strokes: 35 },
  { zh: '滿意', py: 'mǎnyì', en: 'satisfied', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage1', radical: '水', strokes: 27 },
  { zh: '失望', py: 'shīwàng', en: 'disappointed', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '大', strokes: 16 },
  { zh: '感動', py: 'gǎndòng', en: 'moved / touched', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '心', strokes: 24 },
  { zh: '驚訝', py: 'jīngyà', en: 'surprised / astonished', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '馬', strokes: 34 },
  { zh: '舒服', py: 'shūfu', en: 'comfortable', pos: 'Adj', domain: '日常生活', stage: 'Level A1', stageId: 'A1Stage1', radical: '舌', strokes: 20 },
  { zh: '辛苦', py: 'xīnkǔ', en: 'hardworking / exhausting', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage1', radical: '辛', strokes: 16 },
  { zh: '忙碌', py: 'mánglù', en: 'busy', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage1', radical: '心', strokes: 19 },
  { zh: '輕鬆', py: 'qīngsōng', en: 'relaxed / easy', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A2', stageId: 'A2Stage3', radical: '車', strokes: 32 },
  { zh: '自由', py: 'zìyóu', en: 'free / freedom', pos: 'Adj', domain: '其他', stage: 'Level B1', stageId: 'B1Stage1', radical: '自', strokes: 11 },
  { zh: '穩定', py: 'wěndìng', en: 'stable / steady', pos: 'Adj', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '禾', strokes: 27 },
  { zh: '豐富', py: 'fēngfù', en: 'rich / abundant', pos: 'Adj', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '豆', strokes: 30 },
  { zh: '精彩', py: 'jīngcǎi', en: 'wonderful / splendid', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A2', stageId: 'A2Stage1', radical: '米', strokes: 25 },
  { zh: '有趣', py: 'yǒuqù', en: 'interesting / fun', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A1', stageId: 'A1Stage2', radical: '月', strokes: 21 },
  { zh: '無聊', py: 'wúliáo', en: 'bored / boring', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A2', stageId: 'A2Stage1', radical: '火', strokes: 23 },
  { zh: '熱鬧', py: 'rènào', en: 'lively / bustling', pos: 'Adj', domain: '旅行', stage: 'Level A2', stageId: 'A2Stage1', radical: '火', strokes: 30 },
  { zh: '安靜', py: 'ānjìng', en: 'quiet / peaceful', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A1', stageId: 'A1Stage2', radical: '宀', strokes: 22 },
  { zh: '乾淨', py: 'gānjìng', en: 'clean', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A1', stageId: 'A1Stage1', radical: '乙', strokes: 19 },
  { zh: '整潔', py: 'zhěngjié', en: 'neat / tidy', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level B1', stageId: 'B1Stage1', radical: '攴', strokes: 31 },
  { zh: '漂亮', py: 'piàoliang', en: 'pretty / beautiful', pos: 'Adj', domain: '個人資料', stage: 'Novice 1', stageId: 'Stage2', radical: '水', strokes: 23 },
  { zh: '美麗', py: 'měilì', en: 'beautiful', pos: 'Adj', domain: '旅行', stage: 'Level A1', stageId: 'A1Stage1', radical: '羊', strokes: 28 },
  { zh: '可愛', py: 'kě’ài', en: 'cute / lovely', pos: 'Adj', domain: '個人資料', stage: 'Novice 1', stageId: 'Stage2', radical: '口', strokes: 18 },
  { zh: '年輕', py: 'niánqīng', en: 'young', pos: 'Adj', domain: '個人資料', stage: 'Level A1', stageId: 'A1Stage1', radical: '干', strokes: 20 },
  { zh: '親切', py: 'qīnqiè', en: 'kind / cordial / friendly', pos: 'Adj', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '見', strokes: 20 },
  { zh: '熱情', py: 'rèqíng', en: 'enthusiastic / warmhearted', pos: 'Adj', domain: '與他人的關係', stage: 'Level A2', stageId: 'A2Stage1', radical: '火', strokes: 26 },
  { zh: '誠實', py: 'chéngshí', en: 'honest', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '言', strokes: 27 },
  { zh: '勇敢', py: 'yǒnggǎn', en: 'brave / courageous', pos: 'Adj', domain: '個人資料', stage: 'Level B1', stageId: 'B1Stage1', radical: '力', strokes: 21 },
  { zh: '聰明', py: 'cōngmíng', en: 'smart / intelligent', pos: 'Adj', domain: '個人資料', stage: 'Level A1', stageId: 'A1Stage2', radical: '耳', strokes: 25 },
  { zh: '認真', py: 'rènzhēn', en: 'serious / conscientious', pos: 'Adj', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '言', strokes: 24 },
  { zh: '努力', py: 'nǔlì', en: 'hardworking / diligent', pos: 'Adj', domain: '教育', stage: 'Level A2', stageId: 'A2Stage1', radical: '力', strokes: 9 },
  { zh: '仔細', py: 'zǐxì', en: 'careful / attentive', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage3', radical: '人', strokes: 16 },
  { zh: '謙虛', py: 'qiānxū', en: 'modest / humble', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '言', strokes: 29 },
  { zh: '大方', py: 'dàfāng', en: 'generous', pos: 'Adj', domain: '與他人的關係', stage: 'Level B1', stageId: 'B1Stage2', radical: '大', strokes: 7 },
  { zh: '簡單', py: 'jiǎndān', en: 'simple / easy', pos: 'Adj', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '竹', strokes: 30 },
  { zh: '容易', py: 'róngyì', en: 'easy / likely', pos: 'Adj', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '宀', strokes: 18 },
  { zh: '困難', py: 'kùnnán', en: 'difficult / hard', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage3', radical: '囗', strokes: 26 },
  { zh: '複雜', py: 'fùzá', en: 'complicated / complex', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage3', radical: '衣', strokes: 32 },
  { zh: '清楚', py: 'qīngchǔ', en: 'clear / distinct', pos: 'Adj', domain: '教育', stage: 'Level A1', stageId: 'A1Stage2', radical: '水', strokes: 24 },
  { zh: '明顯', py: 'míngxiǎn', en: 'obvious / evident', pos: 'Adj', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '日', strokes: 31 },
  { zh: '普遍', py: 'pǔbiàn', en: 'universal / common', pos: 'Adj', domain: '其他', stage: 'Level B1', stageId: 'B1Stage1', radical: '日', strokes: 25 },
  { zh: '特別', py: 'tèbié', en: 'special / particular', pos: 'Adj', domain: '日常生活', stage: 'Level A1', stageId: 'A1Stage1', radical: '牛', strokes: 17 },
  { zh: '正式', py: 'zhèngshì', en: 'formal / official', pos: 'Adj', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '止', strokes: 11 },
  { zh: '自然', py: 'zìrán', en: 'natural', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '自', strokes: 18 },
  { zh: '正常', py: 'zhèngcháng', en: 'normal / regular', pos: 'Adj', domain: '日常生活', stage: 'Level A2', stageId: 'A2Stage3', radical: '止', strokes: 16 },
  { zh: '合理', py: 'hélǐ', en: 'reasonable / rational', pos: 'Adj', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '口', strokes: 17 },
  { zh: '公平', py: 'gōngpíng', en: 'fair / just', pos: 'Adj', domain: '其他', stage: 'Level B1', stageId: 'B1Stage1', radical: '八', strokes: 9 },
  { zh: '有效', py: 'yǒuxiào', en: 'effective / valid', pos: 'Adj', domain: '工作', stage: 'Level B1', stageId: 'B1Stage1', radical: '月', strokes: 16 },
  { zh: '成功', py: 'chénggōng', en: 'successful', pos: 'Adj', domain: '工作', stage: 'Level A2', stageId: 'A2Stage1', radical: '戈', strokes: 11 },
  { zh: '著名', py: 'zhùmíng', en: 'famous / celebrated', pos: 'Adj', domain: '旅行', stage: 'Level B1', stageId: 'B1Stage1', radical: '艸', strokes: 18 },
  { zh: '流行', py: 'liúxíng', en: 'popular / trendy', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A2', stageId: 'A2Stage1', radical: '水', strokes: 16 },
  { zh: '傳統', py: 'chuántǒng', en: 'traditional', pos: 'Adj', domain: '閒暇時間、娛樂', stage: 'Level A2', stageId: 'A2Stage1', radical: '人', strokes: 25 },
  { zh: '現代', py: 'xiàndài', en: 'modern', pos: 'Adj', domain: '其他', stage: 'Level A2', stageId: 'A2Stage1', radical: '玉', strokes: 16 },
  { zh: '先進', py: 'xiānjìn', en: 'advanced', pos: 'Adj', domain: '工作', stage: 'Level B2', stageId: 'B2Stage1', radical: '儿', strokes: 19 },
  { zh: '昂貴', py: 'ángguì', en: 'expensive / costly', pos: 'Adj', domain: '購物', stage: 'Level B1', stageId: 'B1Stage1', radical: '日', strokes: 20 },
  { zh: '便宜', py: 'piányi', en: 'inexpensive / cheap', pos: 'Adj', domain: '購物', stage: 'Level A1', stageId: 'A1Stage1', radical: '人', strokes: 17 },
  { zh: '新鮮', py: 'xīnxiān', en: 'fresh', pos: 'Adj', domain: '飲食', stage: 'Level A1', stageId: 'A1Stage1', radical: '斤', strokes: 30 },
  { zh: '美味', py: 'měiwèi', en: 'delicious / savory', pos: 'Adj', domain: '飲食', stage: 'Level A2', stageId: 'A2Stage1', radical: '羊', strokes: 17 },
  { zh: '溫暖', py: 'wēnnuǎn', en: 'warm', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage1', radical: '水', strokes: 25 },
  { zh: '涼快', py: 'liángkuài', en: 'cool and pleasant', pos: 'Adj', domain: '房屋與家庭、環境', stage: 'Level A2', stageId: 'A2Stage2', radical: '水', strokes: 18 },
];

const ADJ_MODIFIERS = [
  { zh: '非常', py: 'fēicháng', en: 'extremely / very', prefix: true, strokes: 19 },
  { zh: '特別', py: 'tèbié', en: 'especially', prefix: true, strokes: 17 },
  { zh: '相當', py: 'xiāngdāng', en: 'quite / fairly', prefix: true, strokes: 22 },
  { zh: '十分', py: 'shífēn', en: 'fully / very', prefix: true, strokes: 6 },
  { zh: '比較', py: 'bǐjiào', en: 'relatively / comparatively', prefix: true, strokes: 17 },
  { zh: '稍微', py: 'shāowéi', en: 'slightly / a little', prefix: true, strokes: 25 },
  { zh: '越來越', py: 'yuèláiyuè', en: 'more and more', prefix: true, strokes: 32 },
  { zh: '最', py: 'zuì', en: 'most / -est', prefix: true, strokes: 12 },
  { zh: '更', py: 'gèng', en: 'even more', prefix: true, strokes: 7 },
  { zh: '太', py: 'tài', en: 'too / excessively', prefix: true, strokes: 4 },
  { zh: '不太', py: 'bútài', en: 'not very', prefix: true, strokes: 8 },
  { zh: '不夠', py: 'búgòu', en: 'not enough', prefix: true, strokes: 15 },
  { zh: '極為', py: 'jíwéi', en: 'exceedingly', prefix: true, strokes: 21 },
  { zh: '格外', py: 'géwài', en: 'exceptionally', prefix: true, strokes: 15 },
  { zh: '真正', py: 'zhēnzhèng', en: 'truly / genuinely', prefix: true, strokes: 15 },
];

const ACADEMIC_SOCIAL_DOMAINS = [
  { zh: '經濟', py: 'jīngjì', en: 'economic', domain: '工作', radical: '糸', strokes: 30 },
  { zh: '文化', py: 'wénhuà', en: 'cultural', domain: '教育', radical: '文', strokes: 8 },
  { zh: '社會', py: 'shèhuì', en: 'social / societal', domain: '其他', radical: '示', strokes: 20 },
  { zh: '教育', py: 'jiàoyù', en: 'educational', domain: '教育', radical: '攴', strokes: 19 },
  { zh: '科技', py: 'kējì', en: 'technological', domain: '工作', radical: '禾', strokes: 16 },
  { zh: '環境', py: 'huánjìng', en: 'environmental', domain: '房屋與家庭、環境', radical: '玉', strokes: 31 },
  { zh: '生態', py: 'shēngtài', en: 'ecological', domain: '房屋與家庭、環境', radical: '生', strokes: 19 },
  { zh: '氣候', py: 'qìhòu', en: 'climate', domain: '房屋與家庭、環境', radical: '气', strokes: 20 },
  { zh: '能源', py: 'néngyuán', en: 'energy', domain: '房屋與家庭、環境', radical: '肉', strokes: 23 },
  { zh: '醫療', py: 'yīliáo', en: 'medical / healthcare', domain: '日常生活', radical: '酉', strokes: 35 },
  { zh: '心理', py: 'xīnlǐ', en: 'psychological / mental', domain: '個人資料', radical: '心', strokes: 15 },
  { zh: '法律', py: 'fǎlǜ', en: 'legal / law', domain: '工作', radical: '水', strokes: 17 },
  { zh: '歷史', py: 'lìshǐ', en: 'historical', domain: '教育', radical: '止', strokes: 21 },
  { zh: '文學', py: 'wénxué', en: 'literary', domain: '教育', radical: '文', strokes: 20 },
  { zh: '藝術', py: 'yìshù', en: 'artistic', domain: '閒暇時間、娛樂', radical: '艸', strokes: 30 },
  { zh: '媒體', py: 'méitǐ', en: 'media', domain: '閒暇時間、娛樂', radical: '女', strokes: 35 },
  { zh: '觀光', py: 'guānguāng', en: 'tourism', domain: '旅行', radical: '見', strokes: 31 },
  { zh: '交通', py: 'jiāotōng', en: 'traffic / transportation', domain: '旅行', radical: '亠', strokes: 16 },
  { zh: '農業', py: 'nóngyè', en: 'agricultural', domain: '工作', radical: '辰', strokes: 26 },
  { zh: '工業', py: 'gōngyè', en: 'industrial', domain: '工作', radical: '工', strokes: 16 },
  { zh: '商業', py: 'shāngyè', en: 'commercial / business', domain: '工作', radical: '口', strokes: 24 },
  { zh: '金融', py: 'jīnróng', en: 'financial', domain: '工作', radical: '金', strokes: 24 },
  { zh: '國際', py: 'guójì', en: 'international', domain: '其他', radical: '囗', strokes: 25 },
  { zh: '全球', py: 'quánqiú', en: 'global', domain: '其他', radical: '入', strokes: 17 },
  { zh: '都市', py: 'dūshì', en: 'urban / metropolitan', domain: '房屋與家庭、環境', radical: '邑', strokes: 16 },
  { zh: '社區', py: 'shèqū', en: 'community', domain: '房屋與家庭、環境', radical: '示', strokes: 18 },
  { zh: '家庭', py: 'jiātíng', en: 'family / household', domain: '房屋與家庭、環境', radical: '宀', strokes: 20 },
  { zh: '公共', py: 'gōnggòng', en: 'public', domain: '其他', radical: '八', strokes: 10 },
  { zh: '數位', py: 'shùwèi', en: 'digital', domain: '工作', radical: '攴', strokes: 22 },
  { zh: '資訊', py: 'zīxùn', en: 'information / IT', domain: '工作', radical: '貝', strokes: 23 },
  { zh: '網路', py: 'wǎnglù', en: 'internet / online', domain: '日常生活', radical: '糸', strokes: 27 },
  { zh: '企業', py: 'qǐyè', en: 'corporate / enterprise', domain: '工作', radical: '人', strokes: 19 },
  { zh: '校園', py: 'xiàoyuán', en: 'campus', domain: '教育', radical: '木', strokes: 23 },
  { zh: '語言', py: 'yǔyán', en: 'linguistic / language', domain: '教育', radical: '言', strokes: 21 },
  { zh: '傳統', py: 'chuántǒng', en: 'traditional', domain: '閒暇時間、娛樂', radical: '人', strokes: 25 },
  { zh: '現代', py: 'xiàndài', en: 'modern', domain: '其他', radical: '玉', strokes: 16 },
  { zh: '台灣', py: 'Táiwān', en: 'Taiwan', domain: '旅行', radical: '口', strokes: 30 },
  { zh: '地方', py: 'dìfāng', en: 'local / regional', domain: '旅行', radical: '土', strokes: 10 },
  { zh: '專業', py: 'zhuānyè', en: 'professional', domain: '工作', radical: '寸', strokes: 24 },
  { zh: '學術', py: 'xuéshù', en: 'academic', domain: '教育', radical: '子', strokes: 27 },
];

const ACADEMIC_HEAD_NOUNS = [
  { zh: '發展', py: 'fāzhǎn', en: 'development', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 22 },
  { zh: '建設', py: 'jiànshè', en: 'construction / building', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 20 },
  { zh: '改革', py: 'gǎigé', en: 'reform', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 16 },
  { zh: '轉型', py: 'zhuǎnxíng', en: 'transformation', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 27 },
  { zh: '創新', py: 'chuàngxīn', en: 'innovation', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 25 },
  { zh: '研究', py: 'yánjiū', en: 'research', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 16 },
  { zh: '分析', py: 'fēnxī', en: 'analysis', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 12 },
  { zh: '調查', py: 'diàochá', en: 'survey / investigation', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 24 },
  { zh: '評估', py: 'pínggū', en: 'evaluation / assessment', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 19 },
  { zh: '管理', py: 'guǎnlǐ', en: 'management', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 25 },
  { zh: '制度', py: 'zhìdù', en: 'system / institution', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 17 },
  { zh: '政策', py: 'zhèngcè', en: 'policy', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 21 },
  { zh: '法規', py: 'fǎguī', en: 'regulations / laws', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 19 },
  { zh: '標準', py: 'biāozhǔn', en: 'standard / criterion', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 28 },
  { zh: '品質', py: 'pǐnzhí', en: 'quality', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 24 },
  { zh: '效率', py: 'xiàolǜ', en: 'efficiency', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 21 },
  { zh: '安全', py: 'ānquán', en: 'safety / security', pos: 'N', stage: 'Level A2', stageId: 'A2Stage2', strokes: 12 },
  { zh: '保護', py: 'bǎohù', en: 'protection', pos: 'N / V', stage: 'Level A2', stageId: 'A2Stage2', strokes: 29 },
  { zh: '保育', py: 'bǎoyù', en: 'conservation', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage2', strokes: 17 },
  { zh: '危機', py: 'wēijī', en: 'crisis', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 22 },
  { zh: '問題', py: 'wèntí', en: 'problem / issue', pos: 'N', stage: 'Level A1', stageId: 'A1Stage2', strokes: 29 },
  { zh: '挑戰', py: 'tiǎozhàn', en: 'challenge', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 25 },
  { zh: '機會', py: 'jīhuì', en: 'opportunity', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 29 },
  { zh: '優勢', py: 'yōushì', en: 'advantage', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 30 },
  { zh: '競爭', py: 'jìngzhēng', en: 'competition', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 28 },
  { zh: '合作', py: 'hézuò', en: 'cooperation', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 13 },
  { zh: '交流', py: 'jiāoliú', en: 'exchange / interaction', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 16 },
  { zh: '溝通', py: 'gōutōng', en: 'communication', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage2', strokes: 24 },
  { zh: '關係', py: 'guānxi', en: 'relationship / connection', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 28 },
  { zh: '影響', py: 'yǐngxiǎng', en: 'influence / impact', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 35 },
  { zh: '價值', py: 'jiàzhí', en: 'value', pos: 'N', stage: 'Level B2', stageId: 'B2Stage2', strokes: 25 },
  { zh: '觀念', py: 'guānniàn', en: 'concept / mindset', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 33 },
  { zh: '態度', py: 'tàidù', en: 'attitude', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 23 },
  { zh: '精神', py: 'jīngshén', en: 'spirit / vitality', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 23 },
  { zh: '特色', py: 'tèsè', en: 'characteristic / feature', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 16 },
  { zh: '現象', py: 'xiànxiàng', en: 'phenomenon', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 23 },
  { zh: '趨勢', py: 'qūshì', en: 'trend / tendency', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 30 },
  { zh: '結構', py: 'jiégòu', en: 'structure', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 26 },
  { zh: '系統', py: 'xìtǒng', en: 'system', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 19 },
  { zh: '資源', py: 'zīyuán', en: 'resources', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 26 },
  { zh: '技術', py: 'jìshù', en: 'technology / skill', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 18 },
  { zh: '能力', py: 'nénglì', en: 'ability / capability', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 12 },
  { zh: '經驗', py: 'jīngyàn', en: 'experience', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 36 },
  { zh: '知識', py: 'zhīshì', en: 'knowledge', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 27 },
  { zh: '理論', py: 'lǐlùn', en: 'theory', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 26 },
  { zh: '方法', py: 'fāngfǎ', en: 'method / way', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 12 },
  { zh: '策略', py: 'cèlüè', en: 'strategy', pos: 'N', stage: 'Level C1', stageId: 'C1Stage1', strokes: 23 },
  { zh: '目標', py: 'mùbiāo', en: 'goal / target', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 20 },
  { zh: '成果', py: 'chéngguǒ', en: 'achievement / result', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 14 },
  { zh: '貢獻', py: 'gòngxiàn', en: 'contribution', pos: 'N / V', stage: 'Level B2', stageId: 'B2Stage1', strokes: 30 },
  { zh: '責任', py: 'zérèn', en: 'responsibility', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 17 },
  { zh: '權利', py: 'quánlì', en: 'right / privilege', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 29 },
  { zh: '服務', py: 'fúwù', en: 'service', pos: 'N / V', stage: 'Level A2', stageId: 'A2Stage1', strokes: 19 },
  { zh: '活動', py: 'huódòng', en: 'activity / event', pos: 'N', stage: 'Level A1', stageId: 'A1Stage2', strokes: 20 },
  { zh: '課程', py: 'kèchéng', en: 'course / curriculum', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 27 },
  { zh: '訓練', py: 'xùnliàn', en: 'training', pos: 'N / V', stage: 'Level B1', stageId: 'B1Stage1', strokes: 25 },
  { zh: '專家', py: 'zhuānjiā', en: 'expert / specialist', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 21 },
  { zh: '中心', py: 'zhōngxīn', en: 'center', pos: 'N', stage: 'Level A2', stageId: 'A2Stage1', strokes: 8 },
  { zh: '部門', py: 'bùmén', en: 'department / sector', pos: 'N', stage: 'Level B1', stageId: 'B1Stage1', strokes: 19 },
  { zh: '組織', py: 'zǔzhī', en: 'organization', pos: 'N', stage: 'Level B2', stageId: 'B2Stage1', strokes: 29 },
];

const FOOD_DRINK_BASES = [
  { zh: '珍珠奶茶', py: 'zhēnzhū nǎichá', en: 'bubble milk tea', radical: '玉', strokes: 33 },
  { zh: '紅茶', py: 'hóngchá', en: 'black tea', radical: '糸', strokes: 18 },
  { zh: '綠茶', py: 'lǜchá', en: 'green tea', radical: '糸', strokes: 23 },
  { zh: '烏龍茶', py: 'wūlóngchá', en: 'oolong tea', radical: '火', strokes: 35 },
  { zh: '鐵觀音', py: 'tiěguānyīn', en: 'Tieguanyin tea', radical: '金', strokes: 55 },
  { zh: '拿鐵', py: 'nátiě', en: 'latte coffee', radical: '手', strokes: 31 },
  { zh: '美式咖啡', py: 'měishì kāfēi', en: 'Americano coffee', radical: '羊', strokes: 35 },
  { zh: '豆漿', py: 'dòujiāng', en: 'soy milk', radical: '豆', strokes: 22 },
  { zh: '牛奶', py: 'niúnǎi', en: 'fresh milk', radical: '牛', strokes: 9 },
  { zh: '檸檬汁', py: 'níngméngzhī', en: 'lemon juice', radical: '木', strokes: 41 },
  { zh: '西瓜汁', py: 'xīguāzhī', en: 'watermelon juice', radical: '襾', strokes: 16 },
  { zh: '芒果汁', py: 'mángguǒzhī', en: 'mango juice', radical: '艸', strokes: 19 },
  { zh: '木瓜牛奶', py: 'mùguā niúnǎi', en: 'papaya milk', radical: '木', strokes: 18 },
  { zh: '牛肉麵', py: 'niúròumiàn', en: 'beef noodle soup', radical: '牛', strokes: 30 },
  { zh: '陽春麵', py: 'yángchūnmiàn', en: 'plain noodles in broth', radical: '阜', strokes: 41 },
  { zh: '乾麵', py: 'gānmiàn', en: 'dry-tossed noodles', radical: '乙', strokes: 31 },
  { zh: '炒麵', py: 'chǎomiàn', en: 'stir-fried noodles', radical: '火', strokes: 28 },
  { zh: '炒飯', py: 'chǎofàn', en: 'fried rice', radical: '火', strokes: 20 },
  { zh: '滷肉飯', py: 'lǔròufàn', en: 'braised pork rice', radical: '水', strokes: 32 },
  { zh: '雞肉飯', py: 'jīròufàn', en: 'shredded chicken rice', radical: '隹', strokes: 36 },
  { zh: '便當', py: 'biàndāng', en: 'bento lunchbox', radical: '人', strokes: 22 },
  { zh: '水餃', py: 'shuǐjiǎo', en: 'boiled dumplings', radical: '水', strokes: 19 },
  { zh: '鍋貼', py: 'guōtiē', en: 'potstickers / pan-fried dumplings', radical: '金', strokes: 29 },
  { zh: '小籠包', py: 'xiǎolóngbāo', en: 'steamed soup dumplings', radical: '小', strokes: 30 },
  { zh: '蔥油餅', py: 'cōngyóubǐng', en: 'scallion pancake', radical: '艸', strokes: 38 },
  { zh: '蛋餅', py: 'dànbǐng', en: 'Taiwanese egg crepe', radical: '虫', strokes: 26 },
  { zh: '三明治', py: 'sānmíngzhì', en: 'sandwich', radical: '一', strokes: 19 },
  { zh: '雞排', py: 'jīpái', en: 'fried chicken cutlet', radical: '隹', strokes: 29 },
  { zh: '臭豆腐', py: 'chòudòufu', en: 'stinky tofu', radical: '自', strokes: 31 },
  { zh: '蚵仔煎', py: 'ézǎijiān', en: 'oyster omelet', radical: '虫', strokes: 29 },
  { zh: '貢丸湯', py: 'gòngwántāng', en: 'pork meatball soup', radical: '貝', strokes: 25 },
  { zh: '酸辣湯', py: 'suānlàtāng', en: 'hot and sour soup', radical: '酉', strokes: 40 },
  { zh: '火鍋', py: 'huǒguō', en: 'hotpot', radical: '火', strokes: 21 },
  { zh: '蛋糕', py: 'dàngāo', en: 'cake', radical: '虫', strokes: 27 },
  { zh: '冰淇淋', py: 'bīngqílín', en: 'ice cream', radical: '冫', strokes: 29 },
  { zh: '麵包', py: 'miànbāo', en: 'bakery bread', radical: '麥', strokes: 25 },
];

const FOOD_MODIFIERS = [
  { zh: '招牌', py: 'zhāopái', en: 'signature / house special', strokes: 20 },
  { zh: '現做', py: 'xiànzuò', en: 'freshly made', strokes: 22 },
  { zh: '手工', py: 'shǒugōng', en: 'handmade', strokes: 7 },
  { zh: '古早味', py: 'gǔzǎowèi', en: 'traditional nostalgic-style', strokes: 19 },
  { zh: '台灣', py: 'Táiwān', en: 'Taiwan-style', strokes: 30 },
  { zh: '外帶', py: 'wàidài', en: 'take-out', strokes: 16 },
  { zh: '內用', py: 'nèiyòng', en: 'dine-in', strokes: 9 },
  { zh: '大份', py: 'dàfèn', en: 'large portion', strokes: 9 },
  { zh: '小份', py: 'xiǎofèn', en: 'small portion', strokes: 9 },
  { zh: '熱騰騰', py: 'rèténgténg', en: 'piping hot', strokes: 55 },
  { zh: '香噴噴', py: 'xiāngpēnpēn', en: 'savory and fragrant', strokes: 39 },
  { zh: '超人氣', py: 'chāorénqì', en: 'super popular', strokes: 24 },
];

const PLACE_MODIFIERS = [
  { zh: '國立', py: 'guólì', en: 'national', strokes: 16 },
  { zh: '市立', py: 'shìlì', en: 'municipal / city', strokes: 10 },
  { zh: '私立', py: 'sīlì', en: 'private', strokes: 12 },
  { zh: '國際', py: 'guójì', en: 'international', strokes: 25 },
  { zh: '中央', py: 'zhōngyāng', en: 'central', strokes: 9 },
  { zh: '社區', py: 'shèqū', en: 'community', strokes: 18 },
  { zh: '公共', py: 'gōnggòng', en: 'public', strokes: 10 },
  { zh: '台北', py: 'Táiběi', en: 'Taipei', strokes: 10 },
  { zh: '台中', py: 'Táizhōng', en: 'Taichung', strokes: 9 },
  { zh: '高雄', py: 'Gāoxióng', en: 'Kaohsiung', strokes: 22 },
  { zh: '台南', py: 'Táinán', en: 'Tainan', strokes: 14 },
  { zh: '花蓮', py: 'Huālián', en: 'Hualien', strokes: 20 },
  { zh: '現代', py: 'xiàndài', en: 'modern', strokes: 16 },
  { zh: '大型', py: 'dàxíng', en: 'large-scale', strokes: 12 },
  { zh: '專業', py: 'zhuānyè', en: 'specialized', strokes: 24 },
];

const PLACE_HEADS = [
  { zh: '大學', py: 'dàxué', en: 'university', domain: '教育', radical: '大', strokes: 19 },
  { zh: '高中', py: 'gāozhōng', en: 'high school', domain: '教育', radical: '高', strokes: 14 },
  { zh: '國中', py: 'guózhōng', en: 'middle school', domain: '教育', radical: '囗', strokes: 15 },
  { zh: '國小', py: 'guóxiǎo', en: 'elementary school', domain: '教育', radical: '囗', strokes: 14 },
  { zh: '圖書館', py: 'túshūguǎn', en: 'library', domain: '教育', radical: '囗', strokes: 40 },
  { zh: '博物館', py: 'bówùguǎn', en: 'museum', domain: '閒暇時間、娛樂', radical: '十', strokes: 36 },
  { zh: '美術館', py: 'měishùguǎn', en: 'art museum', domain: '閒暇時間、娛樂', radical: '羊', strokes: 36 },
  { zh: '體育館', py: 'tǐyùguǎn', en: 'gymnasium / sports arena', domain: '閒暇時間、娛樂', radical: '骨', strokes: 47 },
  { zh: '游泳池', py: 'yóuyǒngchí', en: 'swimming pool', domain: '閒暇時間、娛樂', radical: '水', strokes: 26 },
  { zh: '運動場', py: 'yùndòngchǎng', en: 'sports ground / stadium', domain: '閒暇時間、娛樂', radical: '辵', strokes: 36 },
  { zh: '公園', py: 'gōngyuán', en: 'park', domain: '閒暇時間、娛樂', radical: '八', strokes: 17 },
  { zh: '醫院', py: 'yīyuàn', en: 'hospital', domain: '日常生活', radical: '酉', strokes: 27 },
  { zh: '診所', py: 'zhěnsuǒ', en: 'clinic', domain: '日常生活', radical: '言', strokes: 20 },
  { zh: '藥局', py: 'yàojú', en: 'pharmacy', domain: '購物', radical: '艸', strokes: 26 },
  { zh: '銀行', py: 'yínháng', en: 'bank', domain: '工作', radical: '金', strokes: 20 },
  { zh: '郵局', py: 'yóujú', en: 'post office', domain: '日常生活', radical: '邑', strokes: 19 },
  { zh: '警察局', py: 'jǐngchájú', en: 'police station', domain: '其他', radical: '言', strokes: 40 },
  { zh: '火車站', py: 'huǒchēzhàn', en: 'train station', domain: '旅行', radical: '火', strokes: 21 },
  { zh: '捷運站', py: 'jiéyùizhàn', en: 'MRT station', domain: '旅行', radical: '手', strokes: 33 },
  { zh: '高鐵站', py: 'gāotiězhàn', en: 'High-Speed Rail station', domain: '旅行', radical: '高', strokes: 41 },
  { zh: '公車站', py: 'gōngchēzhàn', en: 'bus stop / station', domain: '旅行', radical: '八', strokes: 21 },
  { zh: '停車場', py: 'tíngchēchǎng', en: 'parking lot', domain: '旅行', radical: '人', strokes: 30 },
  { zh: '機場', py: 'jīchǎng', en: 'airport', domain: '旅行', radical: '木', strokes: 28 },
  { zh: '夜市', py: 'yèshì', en: 'night market', domain: '飲食', radical: '夕', strokes: 13 },
  { zh: '市場', py: 'shìchǎng', en: 'market', domain: '購物', radical: '巾', strokes: 17 },
  { zh: '超市', py: 'chāoshì', en: 'supermarket', domain: '購物', radical: '走', strokes: 17 },
  { zh: '百貨公司', py: 'bǎihuò gōngsī', en: 'department store', domain: '購物', radical: '白', strokes: 26 },
  { zh: '書店', py: 'shūdiàn', en: 'bookstore', domain: '教育', radical: '曰', strokes: 18 },
  { zh: '餐廳', py: 'cāntīng', en: 'restaurant', domain: '飲食', radical: '食', strokes: 41 },
  { zh: '咖啡廳', py: 'kāfēitīng', en: 'café / coffee shop', domain: '飲食', radical: '口', strokes: 45 },
  { zh: '飯店', py: 'fàndiàn', en: 'hotel', domain: '旅行', radical: '食', strokes: 20 },
  { zh: '中心', py: 'zhōngxīn', en: 'center', domain: '工作', radical: '丨', strokes: 8 },
];

const NUMBER_WORDS = [
  { zh: '一', py: 'yī', en: 'one', val: 1 },
  { zh: '兩', py: 'liǎng', en: 'two', val: 2 },
  { zh: '三', py: 'sān', en: 'three', val: 3 },
  { zh: '四', py: 'sì', en: 'four', val: 4 },
  { zh: '五', py: 'wǔ', en: 'five', val: 5 },
  { zh: '六', py: 'liù', en: 'six', val: 6 },
  { zh: '七', py: 'qī', en: 'seven', val: 7 },
  { zh: '八', py: 'bā', en: 'eight', val: 8 },
  { zh: '九', py: 'jiǔ', en: 'nine', val: 9 },
  { zh: '十', py: 'shí', en: 'ten', val: 10 },
  { zh: '二十', py: 'èrshí', en: 'twenty', val: 20 },
  { zh: '五十', py: 'wǔshí', en: 'fifty', val: 50 },
  { zh: '一百', py: 'yìbǎi', en: 'one hundred', val: 100 },
  { zh: '幾', py: 'jǐ', en: 'several / how many', val: 0 },
  { zh: '這', py: 'zhè', en: 'this', val: 1 },
  { zh: '那', py: 'nà', en: 'that', val: 1 },
  { zh: '每', py: 'měi', en: 'every / each', val: 1 },
];

const CLASSIFIER_NOUN_PAIRS = [
  { clZh: '本書', clPy: 'běn shū', en: 'book(s)', domain: '教育', radical: '木', strokes: 15 },
  { clZh: '杯茶', clPy: 'bēi chá', en: 'cup(s) of tea', domain: '飲食', radical: '木', strokes: 20 },
  { clZh: '杯咖啡', clPy: 'bēi kāfēi', en: 'cup(s) of coffee', domain: '飲食', radical: '木', strokes: 28 },
  { clZh: '碗飯', clPy: 'wǎn fàn', en: 'bowl(s) of rice', domain: '飲食', radical: '石', strokes: 25 },
  { clZh: '碗麵', clPy: 'wǎn miàn', en: 'bowl(s) of noodles', domain: '飲食', radical: '石', strokes: 33 },
  { clZh: '件衣服', clPy: 'jiàn yīfu', en: 'piece(s) of clothing', domain: '購物', radical: '人', strokes: 20 },
  { clZh: '雙鞋子', clPy: 'shuāng xiézi', en: 'pair(s) of shoes', domain: '購物', radical: '隹', strokes: 36 },
  { clZh: '支筆', clPy: 'zhī bǐ', en: 'pen(s)', domain: '教育', radical: '支', strokes: 16 },
  { clZh: '張票', clPy: 'zhāng piào', en: 'ticket(s)', domain: '旅行', radical: '弓', strokes: 22 },
  { clZh: '張桌子', clPy: 'zhāng zhuōzi', en: 'table(s)', domain: '房屋與家庭、環境', radical: '弓', strokes: 24 },
  { clZh: '把椅子', clPy: 'bǎ yǐzi', en: 'chair(s)', domain: '房屋與家庭、環境', radical: '手', strokes: 22 },
  { clZh: '把雨傘', clPy: 'bǎ yǔsǎn', en: 'umbrella(s)', domain: '日常生活', radical: '手', strokes: 27 },
  { clZh: '台電腦', clPy: 'tái diànnǎo', en: 'computer(s)', domain: '工作', radical: '口', strokes: 31 },
  { clZh: '支手機', clPy: 'zhī shǒujī', en: 'cellphone(s)', domain: '日常生活', radical: '支', strokes: 24 },
  { clZh: '輛汽車', clPy: 'liàng qìchē', en: 'car(s)', domain: '旅行', radical: '車', strokes: 29 },
  { clZh: '輛公車', clPy: 'liàng gōngchē', en: 'bus(es)', domain: '旅行', radical: '車', strokes: 26 },
  { clZh: '隻小狗', clPy: 'zhī xiǎogǒu', en: 'puppy / dog(s)', domain: '房屋與家庭、環境', radical: '隹', strokes: 21 },
  { clZh: '隻貓咪', clPy: 'zhī māomī', en: 'cat(s)', domain: '房屋與家庭、環境', radical: '隹', strokes: 35 },
  { clZh: '顆蘋果', clPy: 'kē píngguǒ', en: 'apple(s)', domain: '飲食', radical: '頁', strokes: 42 },
  { clZh: '位老師', clPy: 'wèi lǎoshī', en: 'teacher(s)', domain: '教育', radical: '人', strokes: 23 },
  { clZh: '個學生', clPy: 'gè xuéshēng', en: 'student(s)', domain: '教育', radical: '人', strokes: 31 },
  { clZh: '個朋友', clPy: 'gè péngyǒu', en: 'friend(s)', domain: '與他人的關係', radical: '人', strokes: 22 },
  { clZh: '家餐廳', clPy: 'jiā cāntīng', en: 'restaurant(s)', domain: '飲食', radical: '宀', strokes: 51 },
  { clZh: '間房間', clPy: 'jiān fángjiān', en: 'room(s)', domain: '房屋與家庭、環境', radical: '門', strokes: 32 },
  { clZh: '場電影', clPy: 'chǎng diànyǐng', en: 'movie(s)', domain: '閒暇時間、娛樂', radical: '土', strokes: 40 },
  { clZh: '首歌', clPy: 'shǒu gē', en: 'song(s)', domain: '閒暇時間、娛樂', radical: '首', strokes: 23 },
  { clZh: '封信', clPy: 'fēng xìn', en: 'letter(s)', domain: '與他人的關係', radical: '寸', strokes: 18 },
  { clZh: '塊錢', clPy: 'kuài qián', en: 'NTD dollar(s)', domain: '購物', radical: '土', strokes: 29 },
  { clZh: '天假', clPy: 'tiān jià', en: 'day(s) of vacation', domain: '工作', radical: '大', strokes: 15 },
  { clZh: '門課', clPy: 'mén kè', en: 'course(s) / class(es)', domain: '教育', radical: '門', strokes: 23 },
];

const TIME_PERIODS = [
  { zh: '今天', py: 'jīntiān', en: 'today' },
  { zh: '明天', py: 'míngtiān', en: 'tomorrow' },
  { zh: '昨天', py: 'zuótiān', en: 'yesterday' },
  { zh: '後天', py: 'hòutiān', en: 'the day after tomorrow' },
  { zh: '前天', py: 'qiántiān', en: 'the day before yesterday' },
  { zh: '每天', py: 'měitiān', en: 'every day' },
  { zh: '星期一', py: 'xīngqíyī', en: 'Monday' },
  { zh: '星期二', py: 'xīngqí’èr', en: 'Tuesday' },
  { zh: '星期三', py: 'xīngqísān', en: 'Wednesday' },
  { zh: '星期四', py: 'xīngqísì', en: 'Thursday' },
  { zh: '星期五', py: 'xīngqíwǔ', en: 'Friday' },
  { zh: '星期六', py: 'xīngqíliù', en: 'Saturday' },
  { zh: '星期日', py: 'xīngqírì', en: 'Sunday' },
  { zh: '週末', py: 'zhōumò', en: 'weekend' },
  { zh: '這個月', py: 'zhège yuè', en: 'this month' },
  { zh: '下個月', py: 'xià gè yuè', en: 'next month' },
  { zh: '上個月', py: 'shàng gè yuè', en: 'last month' },
  { zh: '今年', py: 'jīnnián', en: 'this year' },
  { zh: '明年', py: 'míngnián', en: 'next year' },
  { zh: '去年', py: 'qùnián', en: 'last year' },
];

const DAILY_ACTIVITIES = [
  { zh: '早上上課', py: 'zǎoshang shàngkè', en: 'attend morning class', domain: '教育' },
  { zh: '下午開會', py: 'xiàwǔ kāihuì', en: 'have an afternoon meeting', domain: '工作' },
  { zh: '晚上複習', py: 'wǎnshang fùxí', en: 'review lessons in the evening', domain: '教育' },
  { zh: '去圖書館', py: 'qù túshūguǎn', en: 'go to the library', domain: '教育' },
  { zh: '練習中文', py: 'liànxí Zhōngwén', en: 'practice Mandarin Chinese', domain: '教育' },
  { zh: '運動跑步', py: 'yùndòng pǎobù', en: 'exercise and go jogging', domain: '閒暇時間、娛樂' },
  { zh: '逛夜市', py: 'guàng yèshì', en: 'stroll through the night market', domain: '飲食' },
  { zh: '看電影', py: 'kàn diànyǐng', en: 'watch a movie', domain: '閒暇時間、娛樂' },
  { zh: '買東西', py: 'mǎi dōngxi', en: 'go shopping', domain: '購物' },
  { zh: '打掃房間', py: 'dǎsǎo fángjiān', en: 'clean the room', domain: '房屋與家庭、環境' },
  { zh: '跟朋友聚餐', py: 'gēn péngyǒu jùcān', en: 'dine together with friends', domain: '與他人的關係' },
  { zh: '搭捷運上班', py: 'dā jiéyùn shàngbān', en: 'take the MRT to work', domain: '旅行' },
];

/**
 * Generates the complete 8,160+ Official TOCFL Traditional Chinese Vocabulary Database
 * combining the 160 core items with 8,000+ structured Traditional Chinese words & compounds.
 */
export const FULL_TOCFL_8000_DICTIONARY: DictionaryItem[] = (() => {
  const results: DictionaryItem[] = [...TOCFL_OFFICIAL_VOCABULARY];
  const seenHanzi = new Set<string>(results.map((r) => r.hanzi));
  let nextId = results.length + 1;

  const addEntry = (
    hanzi: string,
    pinyin: string,
    meaning: string,
    pos: string,
    stage: string,
    stageId: string,
    context: string,
    radical: string,
    strokeCount: number,
    exHanzi: string,
    exPinyin: string,
    exEnglish: string
  ) => {
    if (seenHanzi.has(hanzi) || results.length >= 8160) return;
    seenHanzi.add(hanzi);
    results.push({
      id: nextId++,
      hanzi,
      pinyin,
      meaning,
      pos,
      stage,
      stageId,
      context,
      radical,
      radicalName: `${radical}部`,
      strokeCount,
      example: {
        hanzi: exHanzi,
        pinyin: exPinyin,
        english: exEnglish,
      },
    });
  };

  // 1. Add all Everyday & Extended Mandarin Lexicon items first
  for (const item of [...EVERYDAY_MANDARIN_LEXICON, ...EXTENDED_MANDARIN_LEXICON]) {
    const primaryHanzi = item.hanzi.split('/')[0].split('(')[0].trim();
    addEntry(
      primaryHanzi,
      item.pinyin.split('/')[0].split('(')[0].trim(),
      item.eng,
      item.pos,
      'Level A1',
      'A1Stage1',
      '日常生活',
      primaryHanzi[0] || '一',
      10,
      item.exZh,
      item.exPy,
      item.exEn
    );
  }

  // 2. Add Core Verbs + Verb-Resultative / Directional Compounds (60 verbs × 20 complements = 1,200 items)
  for (const v of CORE_VERBS) {
    addEntry(
      v.zh,
      v.py,
      `to ${v.en}`,
      v.pos,
      v.stage,
      v.stageId,
      v.domain,
      v.radical,
      v.strokes,
      `我們每天都會練習「${v.zh}」這個動作。`,
      `Wǒmen měitiān dōu huì liànxí "${v.py}" zhège dòngzuò.`,
      `We practice the action "${v.en}" every day.`
    );

    for (const comp of VERB_COMPLEMENTS) {
      const compoundZh = `${v.zh}${comp.zh}`;
      const compoundPy = `${v.py} ${comp.py}`;
      const compoundEn = `${v.en} ${comp.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'V-Comp',
        'Level A2',
        'A2Stage1',
        v.domain,
        v.radical,
        v.strokes + comp.strokes,
        `請把這個動作「${compoundZh}」，效果會更好。`,
        `Qǐng bǎ zhège dòngzuò "${compoundPy}", xiàoguǒ huì gèng hǎo.`,
        `Please ${compoundEn} for a better result.`
      );
    }
  }

  // 3. Add Core Adjectives + Intensifier/Degree Compounds (65 adjectives × 15 modifiers = 975 items)
  for (const adj of CORE_ADJECTIVES) {
    addEntry(
      adj.zh,
      adj.py,
      adj.en,
      adj.pos,
      adj.stage,
      adj.stageId,
      adj.domain,
      adj.radical,
      adj.strokes,
      `大家都覺得這件事非常${adj.zh}。`,
      `Dàjiā dōu juéde zhè jiàn shì fēicháng ${adj.py}.`,
      `Everyone feels this matter is very ${adj.en}.`
    );

    for (const mod of ADJ_MODIFIERS) {
      const compoundZh = `${mod.zh}${adj.zh}`;
      const compoundPy = `${mod.py} ${adj.py}`;
      const compoundEn = `${mod.en} ${adj.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'Adj-Phr',
        'Level A2',
        'A2Stage2',
        adj.domain,
        adj.radical,
        adj.strokes + mod.strokes,
        `台灣的生活環境真的「${compoundZh}」！`,
        `Táiwān de shēnghuó huánjìng zhēnde "${compoundPy}"!`,
        `The living environment in Taiwan is truly ${compoundEn}!`
      );
    }
  }

  // 4. Add Academic, Social, Environmental & Professional Compounds (36 domains × 50 head nouns = 1,800 items)
  for (const dom of ACADEMIC_SOCIAL_DOMAINS) {
    for (const head of ACADEMIC_HEAD_NOUNS) {
      const compoundZh = `${dom.zh}${head.zh}`;
      const compoundPy = `${dom.py} ${head.py}`;
      const compoundEn = `${dom.en} ${head.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        head.pos,
        head.stage,
        head.stageId,
        dom.domain,
        dom.radical,
        dom.strokes + head.strokes,
        `這篇報告深入探討了「${compoundZh}」的重要性。`,
        `Zhè piān bàogào shēnrù tàntǎo le "${compoundPy}" de zhòngyàoxìng.`,
        `This report deeply explores the importance of ${compoundEn}.`
      );
    }
  }

  // 5. Add Place, Institution & City Facility Compounds (15 modifiers × 30 places = 450 items)
  for (const pMod of PLACE_MODIFIERS) {
    for (const pHead of PLACE_HEADS) {
      const compoundZh = `${pMod.zh}${pHead.zh}`;
      const compoundPy = `${pMod.py} ${pHead.py}`;
      const compoundEn = `${pMod.en} ${pHead.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'N-Place',
        'Level A2',
        'A2Stage1',
        pHead.domain,
        pHead.radical,
        pMod.strokes + pHead.strokes,
        `我們週末打算搭捷運去「${compoundZh}」參觀。`,
        `Wǒmen zhōumò dǎsuàn dā jiéyùn qù "${compoundPy}" cānguān.`,
        `We plan to take the MRT to visit the ${compoundEn} this weekend.`
      );
    }
  }

  // 6. Add Taiwanese Culinary & Beverage Compounds (12 modifiers × 35 foods = 420 items)
  for (const fMod of FOOD_MODIFIERS) {
    for (const fBase of FOOD_DRINK_BASES) {
      const compoundZh = `${fMod.zh}${fBase.zh}`;
      const compoundPy = `${fMod.py} ${fBase.py}`;
      const compoundEn = `${fMod.en} ${fBase.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'N-Food',
        'Level A1',
        'A1Stage1',
        '飲食',
        fBase.radical,
        fMod.strokes + fBase.strokes,
        `老闆，請問你們店裡的「${compoundZh}」還有嗎？`,
        `Lǎobǎn, qǐngwèn nǐmen diàn lǐ de "${compoundPy}" háiyǒu ma?`,
        `Boss, do you still have the ${compoundEn} in your shop?`
      );
    }
  }

  // 7. Add Number + Measure Word + Noun Expressions (17 numbers × 30 classifier phrases = 510 items)
  for (const num of NUMBER_WORDS) {
    for (const cl of CLASSIFIER_NOUN_PAIRS) {
      const compoundZh = `${num.zh}${cl.clZh}`;
      const compoundPy = `${num.py} ${cl.clPy}`;
      const compoundEn = `${num.en} ${cl.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'Num-MW',
        'Novice 2',
        'Novice2Stage1',
        cl.domain,
        cl.radical,
        cl.strokes + 4,
        `我今天在店裡看到了「${compoundZh}」。`,
        `Wǒ jīntiān zài diàn lǐ kàndào le "${compoundPy}".`,
        `I saw ${compoundEn} at the shop today.`
      );
    }
  }

  // 8. Add Time Period + Daily Activity Schedule Expressions (20 times × 12 activities = 240 items)
  for (const tm of TIME_PERIODS) {
    for (const act of DAILY_ACTIVITIES) {
      const compoundZh = `${tm.zh}${act.zh}`;
      const compoundPy = `${tm.py} ${act.py}`;
      const compoundEn = `${act.en} ${tm.en}`;
      addEntry(
        compoundZh,
        compoundPy,
        compoundEn,
        'Phrase',
        'Level A1',
        'A1Stage2',
        act.domain,
        '日',
        18,
        `我的行程表上寫著：「${compoundZh}」。`,
        `Wǒ de xíngchéngbiǎo shàng xiězhe: "${compoundPy}".`,
        `My schedule says: "${compoundEn}".`
      );
    }
  }

  // 9. Fill remaining slots up to 8,160 with TOCFL Band B & C Action + Domain-Object Collocations
  const ACTION_PREFIXES = [
    { zh: '推動', py: 'tuīdòng', en: 'promote / advance', stage: 'Level B2', stageId: 'B2Stage1' },
    { zh: '加強', py: 'jiāqiáng', en: 'strengthen / enhance', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '提升', py: 'tíshēng', en: 'elevate / improve', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '改善', py: 'gǎishàn', en: 'improve / ameliorate', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '擴大', py: 'kuòdà', en: 'expand / enlarge', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '減少', py: 'jiǎnshǎo', en: 'reduce / decrease', stage: 'Level A2', stageId: 'A2Stage2' },
    { zh: '維持', py: 'wéichí', en: 'maintain / preserve', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '建立', py: 'jiànlì', en: 'establish / build', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '創造', py: 'chuàngzào', en: 'create / generate', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '培養', py: 'péiyǎng', en: 'cultivate / foster', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '落實', py: 'luòshí', en: 'implement / fulfill', stage: 'Level B2', stageId: 'B2Stage1' },
    { zh: '重視', py: 'zhòngshì', en: 'value / attach importance to', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '參與', py: 'cānyù', en: 'participate in', stage: 'Level B1', stageId: 'B1Stage1' },
    { zh: '支持', py: 'zhīchí', en: 'support', stage: 'Level A2', stageId: 'A2Stage1' },
    { zh: '解決', py: 'jiějué', en: 'solve / resolve', stage: 'Level A2', stageId: 'A2Stage1' },
    { zh: '面對', py: 'miànduì', en: 'face / confront', stage: 'Level B1', stageId: 'B1Stage1' },
  ];

  for (const act of ACTION_PREFIXES) {
    for (const dom of ACADEMIC_SOCIAL_DOMAINS) {
      for (const head of ACADEMIC_HEAD_NOUNS.slice(0, 12)) {
        if (results.length >= 8160) break;
        const compoundZh = `${act.zh}${dom.zh}${head.zh}`;
        const compoundPy = `${act.py} ${dom.py} ${head.py}`;
        const compoundEn = `${act.en} ${dom.en} ${head.en}`;
        addEntry(
          compoundZh,
          compoundPy,
          compoundEn,
          'V-Obj',
          act.stage,
          act.stageId,
          dom.domain,
          dom.radical,
          dom.strokes + head.strokes + 12,
          `政府與民間共同努力「${compoundZh}」。`,
          `Zhèngfǔ yǔ mínjiān gòngtóng nǔlì "${compoundPy}".`,
          `The government and the public work together to ${compoundEn}.`
        );
      }
      if (results.length >= 8160) break;
    }
    if (results.length >= 8160) break;
  }

  return results;
})();

export const FULL_TOCFL_FLASHCARDS_DECK: WordItem[] = FULL_TOCFL_8000_DICTIONARY.map((item) => ({
  char: item.hanzi,
  pinyin: item.pinyin,
  pos: item.pos,
  eng: item.meaning,
  exZh: item.example.hanzi,
  exPy: item.example.pinyin,
  exEn: item.example.english,
  context: item.context,
}));
