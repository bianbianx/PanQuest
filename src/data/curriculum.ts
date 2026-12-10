import type { LevelStage, HanziCharInfo, DictionaryItem } from '../types.ts';
import { FULL_TOCFL_8000_DICTIONARY } from './tocfl8000Lexicon.ts';
import { getStageOfficialAudioFolderUrl } from './modernChineseAudio.ts';
import { MODERN_CHINESE_BOOK1_DIALOGUES, getBook1LessonDialogue } from './modernChineseBook1Dialogues.ts';

export { MODERN_CHINESE_BOOK1_DIALOGUES, getBook1LessonDialogue };

export const OFFICIAL_B1_AUDIO_URL =
  'https://drive.google.com/drive/folders/1CVddKzozDowy0q7GpTdtKibkrLn4EsV1';

export const TOCFL_LEVELS: LevelStage[] = [
  // 0. NOVICE LEVEL: B1-L0 中文基礎 (Lesson 0: Fundamental Chinese Basics)
  {
    id: 'Intro',
    section: 'NOVICE LEVEL',
    sectionBadge: '🌱 NOVICE LEVEL',
    sectionSub: '第0課 中文基礎 (Lesson 0: Fundamental Chinese Basics)',
    name: 'Novice Level',
    title: 'Pinyin, Tones & Strokes',
    ref: 'Modern Chinese Book 1: Lesson 0 (第一冊 第0課 中文基礎)',
    icon: '🌱',
    officialAudio: getStageOfficialAudioFolderUrl('Intro'),
    dialogue: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們好！', py: 'Tóngxuémen hǎo!', en: 'Hello classmates!' },
      { speaker: '學生', cls: 'speaker-tomomi', zh: '老師好！', py: 'Lǎoshī hǎo!', en: 'Hello Teacher!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '懂了嗎？', py: 'Dǒng le ma?', en: 'Do you understand?' },
      { speaker: '學生', cls: 'speaker-zhongming', zh: '懂了，謝謝老師！', py: 'Dǒng le, xièxie lǎoshī!', en: 'Understood, thank you Teacher!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '再見！', py: 'Zàijiàn!', en: 'Goodbye!' },
      { speaker: '學生', cls: 'speaker-yiwen', zh: '老師再見！', py: 'Lǎoshī zàijiàn!', en: 'Goodbye Teacher!' },
    ],
    story: {
      title: '中文基礎與課堂用語 (Classroom Fundamentals & Pinyin)',
      text: '歡迎學習中文！中文有四個聲調：第一聲平平高高的（mā），第二聲向上升（má），第三聲先降後升（mǎ），第四聲向下落（mà）。認識基本筆畫「橫、豎、撇、捺、點、折、提」。在課堂上要說「老師好」、「謝謝」、「不客氣」、「對不起」、「沒關係」和「再見」。',
      pinyin:
        'Huānyíng xuéxí zhōngwén! Zhōngwén yǒu sì gè shēngdiào: dì-yī shēng píngpíng gāogāo de (mā), dì-èr shēng xiàngshàng shēng (má), dì-sān shēng xiān jiàng hòu shēng (mǎ), dì-sì shēng xiàngxià luò (mà). Rènshì jīběn bǐhuà "héng, shù, piě, nà, diǎn, zhé, tí". Zài kètáng shàng yào shuō "lǎoshī hǎo", "xièxie", "bú kèqì", "duìbuqǐ", "méi guānxi" hé "zàijiàn".',
      eng: 'Welcome to learning Chinese! Mandarin has 4 tones: 1st tone is high and flat (mā), 2nd tone rises (má), 3rd tone dips and rises (mǎ), 4th tone falls sharply (mà). Learn basic strokes "héng, shù, piě, nà, diǎn, zhé, tí". In the classroom, use polite expressions: "Hello Teacher", "Thank you", "You are welcome", "Sorry", "It is okay", and "Goodbye".',
    },
    words: [
      { char: '你好', pinyin: 'nǐ hǎo', pos: 'Phrase', eng: 'Hello / How are you', exZh: '你好！很高興認識你。', exPy: 'Nǐ hǎo! Hěn gāoxìng rènshì nǐ.', exEn: 'Hello! Nice to meet you.' },
      { char: '老師好', pinyin: 'lǎoshī hǎo', pos: 'Phrase', eng: 'Hello teacher', exZh: '老師好，早安！', exPy: "Lǎoshī hǎo, zǎo'ān!", exEn: 'Hello teacher, good morning!' },
      { char: '謝謝', pinyin: 'xièxie', pos: 'Vst', eng: 'Thank you', exZh: '謝謝老師！', exPy: 'Xièxie lǎoshī!', exEn: 'Thank you teacher!' },
      { char: '不客氣', pinyin: 'bú kèqì', pos: 'Phrase', eng: 'You are welcome', exZh: '不用客氣。', exPy: 'Bú yòng kèqì.', exEn: 'You are welcome.' },
      { char: '對不起', pinyin: 'duìbuqǐ', pos: 'Phrase', eng: 'Sorry / Excuse me', exZh: '對不起，我遲到了。', exPy: 'Duìbuqǐ, wǒ chídào le.', exEn: 'Sorry, I am late.' },
      { char: '沒關係', pinyin: 'méi guānxi', pos: 'Phrase', eng: 'It is okay / No problem', exZh: '沒關係，請坐。', exPy: 'Méi guānxi, qǐng zuò.', exEn: 'It is okay, please have a seat.' },
      { char: '再見', pinyin: 'zàijiàn', pos: 'Phrase', eng: 'Goodbye / See you again', exZh: '大家明天再見！', exPy: 'Dàjiā míngtiān zàijiàn!', exEn: 'See you all tomorrow!' },
      { char: '懂了嗎', pinyin: 'dǒng le ma', pos: 'Phrase', eng: 'Do you understand?', exZh: '請問大家懂了嗎？', exPy: 'Qǐngwèn dàjiā dǒng le ma?', exEn: 'Excuse me, does everyone understand?' },
      { char: '懂了', pinyin: 'dǒng le', pos: 'Phrase', eng: 'Understood', exZh: '我們都懂了。', exPy: 'Wǒmen dōu dǒng le.', exEn: 'We all understood.' },
      { char: '橫', pinyin: 'héng', pos: 'N', eng: 'Horizontal stroke (一)', exZh: '「一」只有一橫。', exPy: '"Yī" zhǐ yǒu yī héng.', exEn: '"One" has only a horizontal stroke.' },
      { char: '豎', pinyin: 'shù', pos: 'N', eng: 'Vertical stroke (丨)', exZh: '「十」是一橫一豎。', exPy: '"Shí" shì yī héng yī shù.', exEn: '"Ten" is one horizontal and one vertical stroke.' },
      { char: '撇', pinyin: 'piě', pos: 'N', eng: 'Downward-left stroke (丿)', exZh: '「八」是一撇一捺。', exPy: '"Bā" shì yī piě yī nà.', exEn: '"Eight" is one downward-left and one downward-right stroke.' },
      { char: '捺', pinyin: 'nà', pos: 'N', eng: 'Downward-right stroke (㇏)', exZh: '寫「大」要有一撇一捺。', exPy: 'Xiě "dà" yào yǒu yī piě yī nà.', exEn: 'Writing "big" requires a downward-left and downward-right stroke.' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify the universal greeting:', image: 'greeting-hello', imageAlt: 'Person waving hello', options: ['你好 (nǐ hǎo)', '謝謝 (xièxie)', '再見 (zàijiàn)', '對不起 (duìbuqǐ)'], correct: '你好 (nǐ hǎo)' },
      { type: 'fill-blank', q: 'Classroom Dialogue: <strong>老師：同學們好！<br>學生：_______！</strong>', options: ['老師好 (lǎoshī hǎo)', '再見 (zàijiàn)', '不客氣 (bú kèqì)', '對不起 (duìbuqǐ)'], correct: '老師好 (lǎoshī hǎo)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>謝謝老師！<div class="text-emerald-600 font-medium text-sm mt-1">(Xièxie lǎoshī!)</div></strong>', options: ['Thank you, teacher!', 'Goodbye, teacher!', 'Hello, teacher!', 'Sorry, teacher!'], correct: 'Thank you, teacher!' },
      { type: 'fill-blank', q: 'Courtesy Response: <strong>A: 對不起！(Duìbuqǐ!)<br>B: _______。</strong>', options: ['沒關係 (méi guānxi)', '謝謝 (xièxie)', '老師好 (lǎoshī hǎo)', '再見 (zàijiàn)'], correct: '沒關係 (méi guānxi)' },
      { type: 'mc-pinyin', q: 'Choose the characters for: <strong>zàijiàn (goodbye)</strong>', options: ['再見', '在見', '再健', '在健'], correct: '再見' },
      { type: 'fill-blank', q: 'Teacher check: <strong>老師：懂了嗎？<br>學生：_______，謝謝老師！</strong>', options: ['懂了 (dǒng le)', '不懂 (bù dǒng)', '你好 (nǐ hǎo)', '沒關係 (méi guānxi)'], correct: '懂了 (dǒng le)' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Hello teacher, thank you!"</strong>', tiles: ['老師好，(lǎoshī hǎo,)', '謝謝 (xièxie)', '老師！(lǎoshī!)'], correctOrder: ['老師好，(lǎoshī hǎo,)', '謝謝 (xièxie)', '老師！(lǎoshī!)'] },
    ],
  },

  // 1. NOVICE 1: Stage 1 Greetings & Self-Introduction
  {
    id: 'Stage1',
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Stage 1',
    title: 'Greetings & Self-Introduction',
    ref: 'Modern Chinese Book 1 Lesson 1: Greetings & Self-Introduction',
    icon: '1',
    officialAudio: getStageOfficialAudioFolderUrl('Stage1'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '大家好，我是王宜文。', py: 'Dàjiā hǎo, wǒ shì Wáng Yíwén.', en: 'Hello everyone, I am Wang Yiwen.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '你好，我叫李中明。', py: 'Nǐ hǎo, wǒ jiào Lǐ Zhōngmíng.', en: 'Hello, my name is Li Zhongming.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '認識你很高興！', py: 'Rènshì nǐ hěn gāoxìng!', en: 'Nice to meet you!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '認識你也很高興！', py: 'Rènshì nǐ yě hěn gāoxìng!', en: 'Nice to meet you too!' },
    ],
    story: {
      title: '新同學自我介紹 (New Classmate Introductions)',
      text: '李中明是印尼人，王宜文是臺灣人，他們是學生。小林友美是新同學，她是日本人，很漂亮，也很可愛。友美很喜歡臺灣，愛喝珍珠奶茶。他們都是同學，也是好朋友。',
      pinyin:
        "Lǐ Zhōngmíng shì Yìnnírén, Wáng Yíwén shì Táiwānrén, tāmen shì xuésheng. Xiǎolín Yǒuměi shì xīn tóngxué, tā shì Rìběnrén, hěn piàoliang, yě hěn kě'ài. Yǒuměi hěn xǐhuān Táiwān, ài hē zhēnzhū nǎichá. Tāmen dōu shì tóngxué, yě shì hǎo péngyǒu.",
      eng: 'Li Zhongming is Indonesian, Wang Yiwen is Taiwanese, and they are students. Kobayashi Tomomi is a new classmate; she is Japanese, very pretty, and very cute. Tomomi likes Taiwan very much and loves bubble milk tea. They are all classmates and good friends.',
    },
    words: [
      { char: '你好', pinyin: 'nǐ hǎo', pos: 'Phrase', eng: 'Hello / How are you', exZh: '你好！很高興認識你。', exPy: 'Nǐ hǎo! Hěn gāoxìng rènshì nǐ.', exEn: 'Hello! Nice to meet you.' },
      { char: '叫', pinyin: 'jiào', pos: 'Vst', eng: 'To be called / Named', exZh: '我叫王宜文。', exPy: 'Wǒ jiào Wáng Yíwén.', exEn: 'My name is Wang Yiwen.' },
      { char: '姓', pinyin: 'xìng', pos: 'Vst', eng: 'To be surnamed', exZh: '我姓王，叫宜文。', exPy: 'Wǒ xìng Wáng, jiào Yíwén.', exEn: 'My surname is Wang, named Yiwen.' },
      { char: '名字', pinyin: 'míngzi', pos: 'N', eng: 'First name / Full name', exZh: '他叫什麼名字？你知道嗎？', exPy: 'Tā jiào shénme míngzi? Nǐ zhīdào ma?', exEn: 'What is his name? Do you know?' },
      { char: '誰', pinyin: 'shéi', pos: 'N', eng: 'Who', exZh: '她是誰？她是新同學。', exPy: 'Tā shì shéi? Tā shì xīn tóngxué.', exEn: 'Who is she? She is a new classmate.' },
      { char: '大家', pinyin: 'dàjiā', pos: 'N', eng: 'Everyone / All', exZh: '大家好，我是小林友美。', exPy: 'Dàjiā hǎo, wǒ shì Xiǎolín Yǒuměi.', exEn: 'Hello everyone, I am Kobayashi Tomomi.' },
      { char: '朋友', pinyin: 'péngyǒu', pos: 'N', eng: 'Friend', exZh: '他是我的好朋友。', exPy: 'Tā shì wǒ de hǎo péngyǒu.', exEn: 'He is my good friend.' },
      { char: '姓名', pinyin: 'xìngmíng', pos: 'N', eng: 'Full name (Surname & given name)', exZh: '請問你的姓名？', exPy: 'Qǐngwèn nǐ de xìngmíng?', exEn: 'May I ask your full name?' },
      { char: '好', pinyin: 'hǎo', pos: 'Phrase', eng: 'Fine / Good / Well / OK', exZh: '你好嗎？我很好。', exPy: 'Nǐ hǎo ma? Wǒ hěn hǎo.', exEn: 'How are you? I am very well.' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify the greeting:', image: 'greeting-hello', imageAlt: 'Person waving hello', options: ['你好 (nǐ hǎo)', '謝謝 (xièxie)', '再見 (zàijiàn)', '對不起 (duìbuqǐ)'], correct: '你好 (nǐ hǎo)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the word for friend:', image: 'friends', imageAlt: 'Two smiling friends', options: ['朋友 (péngyǒu)', '同學 (tóngxué)', '大家 (dàjiā)', '誰 (shéi)'], correct: '朋友 (péngyǒu)' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>印尼學生____李，____中明。<div class="text-emerald-600 font-medium text-sm mt-1">(Yìnní xuésheng ____ Lǐ, ____ Zhōngmíng.)</div></strong>', options: ['姓、叫 (xìng, jiào)', '叫、姓 (jiào, xìng)', '是、叫 (shì, jiào)', '叫、是 (jiào, shì)'], correct: '姓、叫 (xìng, jiào)' },
      { type: 'mc-pinyin', q: 'Choose the characters for Pinyin: <strong>péngyǒu (friend)</strong>', options: ['朋友', '朋有', '明有', '朋又'], correct: '朋友' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>我叫王宜文。<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒ jiào Wáng Yíwén.)</div></strong>', options: ['My name is Wang Yiwen.', 'I know Wang Yiwen.', 'My surname is Wang Yiwen.', 'Who is Wang Yiwen?'], correct: 'My name is Wang Yiwen.' },
      { type: 'fill-blank', q: 'Comprehension: <strong>新同學叫什麼名字？<div class="text-emerald-600 font-medium text-sm mt-1">(Xīn tóngxué jiào shénme míngzi?)</div></strong>', options: ['友美 (Yǒuměi)', '宜文 (Yíwén)', '中明 (Zhōngmíng)', '小林 (Xiǎolín)'], correct: '友美 (Yǒuměi)' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"My surname is Kobayashi, named Tomomi."</strong>', tiles: ['我 (wǒ)', '姓 (xìng)', '小林，(Xiǎolín,)', '叫 (jiào)', '友美。(Yǒuměi.)'], correctOrder: ['我 (wǒ)', '姓 (xìng)', '小林，(Xiǎolín,)', '叫 (jiào)', '友美。(Yǒuměi.)'] },
    ],
  },

  // 2. NOVICE 1: Stage 2 Classmates & Characteristics
  {
    id: 'Stage2',
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Stage 2',
    title: 'Classmates & Characteristics',
    ref: 'Modern Chinese Book 1 Lesson 1: Classmates & Characteristics',
    icon: '2',
    officialAudio: getStageOfficialAudioFolderUrl('Stage2'),
    dialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '宜文，她是誰？妳知道嗎？', py: 'Yíwén, tā shì shéi? Nǐ zhīdào ma?', en: 'Yiwen, who is she? Do you know?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '她是新同學，叫小林友美。', py: 'Tā shì xīn tóngxué, jiào Xiǎolín Yǒuměi.', en: 'She is a new classmate, named Kobayashi Tomomi.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '新同學很可愛、很漂亮！', py: "Xīn tóngxué hěn kě'ài, hěn piàoliang!", en: 'The new classmate is very cute and pretty!' },
    ],
    words: [
      { char: '新', pinyin: 'xīn', pos: 'Vs', eng: 'New', exZh: '他是新同學。', exPy: 'Tā shì xīn tóngxué.', exEn: 'He is a new classmate.' },
      { char: '同學', pinyin: 'tóngxué', pos: 'N', eng: 'Classmate', exZh: '他是新同學。', exPy: 'Tā shì xīn tóngxué.', exEn: 'He is a new classmate.' },
      { char: '她', pinyin: 'tā', pos: 'N', eng: 'She / Her', exZh: '她是新同學。', exPy: 'Tā shì xīn tóngxué.', exEn: 'She is a new classmate.' },
      { char: '很', pinyin: 'hěn', pos: 'Adv', eng: 'Very', exZh: '她很漂亮。', exPy: 'Tā hěn piàoliang.', exEn: 'She is very pretty.' },
      { char: '可愛', pinyin: "kě'ài", pos: 'Vs', eng: 'Lovely / Cute', exZh: '新同學很可愛。', exPy: "Xīn tóngxué hěn kě'ài.", exEn: 'The new classmate is very cute.' },
      { char: '漂亮', pinyin: 'piàoliang', pos: 'Vs', eng: 'Pretty / Beautiful', exZh: '她很漂亮。', exPy: 'Tā hěn piàoliang.', exEn: 'She is very pretty.' },
      { char: '知道', pinyin: 'zhīdào', pos: 'Vst', eng: 'To know / Be aware', exZh: '他是誰？妳知道嗎？', exPy: 'Tā shì shéi? Nǐ zhīdào ma?', exEn: 'Who is he? Do you know?' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify the word for classmate:', image: 'classmates', imageAlt: 'Classmates studying with books', options: ['同學 (tóngxué)', '老師 (lǎoshī)', '朋友 (péngyǒu)', '大家 (dàjiā)'], correct: '同學 (tóngxué)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the descriptor (New):', image: 'new-item', imageAlt: 'Brand new shiny textbook', options: ['新 (xīn)', '好 (hǎo)', '很 (hěn)', '大 (dà)'], correct: '新 (xīn)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the word describing cute / lovely:', image: 'cute', imageAlt: 'Cute happy face', options: ['可愛 (kě\'ài)', '漂亮 (piàoliang)', '新 (xīn)', '好 (hǎo)'], correct: '可愛 (kě\'ài)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the word for pretty / beautiful:', image: 'pretty', imageAlt: 'Beautiful blooming blossom', options: ['漂亮 (piàoliang)', '可愛 (kě\'ài)', '新 (xīn)', '好 (hǎo)'], correct: '漂亮 (piàoliang)' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>中明：新同學很_______。<div class="text-emerald-600 font-medium text-sm mt-1">(Zhōngmíng: Xīn tóngxué hěn _______.)</div></strong>', options: ['漂亮 (piàoliang)', '可愛 (kě\'ài)', '日本 (Rìběn)', '同學 (tóngxué)'], correct: '漂亮 (piàoliang)' },
      { type: 'mc-pinyin', q: 'Choose the characters for: <strong>zhīdào (to know)</strong>', options: ['知道', '知導', '矢首', '知到'], correct: '知道' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"She is a new classmate, she is very cute."</strong>', tiles: ['她是 (tā shì)', '新同學，(xīn tóngxué,)', '她 (tā)', '很可愛。(hěn kě\'ài.)'], correctOrder: ['她是 (tā shì)', '新同學，(xīn tóngxué,)', '她 (tā)', '很可愛。(hěn kě\'ài.)'] },
    ],
  },

  // 3. NOVICE 1: Stage 3 Nationalities & Questions
  {
    id: 'Stage3',
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Stage 3',
    title: 'Nationalities & Questions',
    ref: 'Modern Chinese Book 1 Lesson 1: Nationalities & Questions',
    icon: '3',
    officialAudio: getStageOfficialAudioFolderUrl('Stage3'),
    dialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，妳是哪國人？', py: 'Yǒuměi, nǐ shì nǎ guó rén?', en: 'Tomomi, which country are you from?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '我是日本人。中明，你呢？', py: 'Wǒ shì Rìběnrén. Zhōngmíng, nǐ ne?', en: 'I am Japanese. Zhongming, what about you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我是印尼人。宜文是臺灣人。', py: 'Wǒ shì Yìnnírén. Yíwén shì Táiwānrén.', en: 'I am Indonesian. Yiwen is Taiwanese.' },
    ],
    words: [
      { char: '哪', pinyin: 'nǎ / něi', pos: 'Det', eng: 'Which', exZh: '他是哪國人？', exPy: 'Tā shì nǎ guó rén?', exEn: 'Which country is he from?' },
      { char: '國', pinyin: 'guó', pos: 'N', eng: 'Country / Nation', exZh: '他是哪國人？', exPy: 'Tā shì nǎ guó rén?', exEn: 'Which country is he from?' },
      { char: '日本', pinyin: 'Rìběn', pos: 'N', eng: 'Japan', exZh: '她是日本人，她不是台灣人。', exPy: 'Tā shì Rìběnrén, tā bú shì Táiwānrén.', exEn: 'She is Japanese, she is not Taiwanese.' },
      { char: '臺灣', pinyin: 'Táiwān', pos: 'N', eng: 'Taiwan', exZh: '我很喜歡台灣。', exPy: 'Wǒ hěn xǐhuān Táiwān.', exEn: 'I like Taiwan very much.' },
      { char: '中國', pinyin: 'Zhōngguó', pos: 'N', eng: 'China', exZh: '他是中國人。', exPy: 'Tā shì Zhōngguórén.', exEn: 'He is Chinese.' },
      { char: '美國', pinyin: 'Měiguó', pos: 'N', eng: 'The USA (America)', exZh: '他是美國人。', exPy: 'Tā shì Měiguórén.', exEn: 'He is an American.' },
      { char: '英國', pinyin: 'Yīngguó', pos: 'N', eng: 'The UK (Britain)', exZh: '他不是英國人。', exPy: 'Tā bú shì Yīngguórén.', exEn: 'He is not British.' },
      { char: '印尼', pinyin: 'Yìnní', pos: 'N', eng: 'Indonesia', exZh: '印尼學生姓李，叫中明。', exPy: 'Yìnní xuésheng xìng Lǐ, jiào Zhōngmíng.', exEn: 'The Indonesian student is surnamed Li, called Zhongming.' },
      { char: '嗎', pinyin: 'ma', pos: 'Ptc', eng: 'Question particle (Yes/No questions)', exZh: '他是誰？妳知道嗎？', exPy: 'Tā shì shéi? Nǐ zhīdào ma?', exEn: 'Who is he? Do you know?' },
      { char: '呢', pinyin: 'ne', pos: 'Ptc', eng: 'Question particle ("how about...?")', exZh: '我是臺灣人，你呢？', exPy: 'Wǒ shì Táiwānrén, nǐ ne?', exEn: 'I am Taiwanese, how about you?' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify the country:', image: 'japan', imageAlt: 'Japan flag', options: ['日本 (Rìběn)', '臺灣 (Táiwān)', '美國 (Měiguó)', '中國 (Zhōngguó)'], correct: '日本 (Rìběn)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the place:', image: 'taiwan', imageAlt: 'Taiwan flag', options: ['臺灣 (Táiwān)', '日本 (Rìběn)', '英國 (Yīngguó)', '印尼 (Yìnní)'], correct: '臺灣 (Táiwān)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the country:', image: 'usa', imageAlt: 'USA flag', options: ['美國 (Měiguó)', '英國 (Yīngguó)', '中國 (Zhōngguó)', '日本 (Rìběn)'], correct: '美國 (Měiguó)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the country:', image: 'uk', imageAlt: 'UK flag', options: ['英國 (Yīngguó)', '美國 (Měiguó)', '日本 (Rìběn)', '臺灣 (Táiwān)'], correct: '英國 (Yīngguó)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify Zhongming\'s country:', image: 'indonesia', imageAlt: 'Indonesia flag', options: ['印尼 (Yìnní)', '日本 (Rìběn)', '美國 (Měiguó)', '臺灣 (Táiwān)'], correct: '印尼 (Yìnní)' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>我是日本人，你_______？<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒ shì Rìběnrén, nǐ _______?)</div></strong>', options: ['呢 (ne)', '什麼 (shénme)', '嗎 (ma)', '哪 (nǎ)'], correct: '呢 (ne)' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Excuse me, which country are you from?"</strong>', tiles: ['請問 (qǐngwèn)', '你是 (nǐ shì)', '哪國 (nǎ guó)', '人？(rén?)'], correctOrder: ['請問 (qǐngwèn)', '你是 (nǐ shì)', '哪國 (nǎ guó)', '人？(rén?)'] },
    ],
  },

  // 4. NOVICE 1: Stage 4 Likes, Food & Drinks
  {
    id: 'Stage4',
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Stage 4',
    title: 'Likes, Food & Drinks',
    ref: 'Modern Chinese Book 1 Lesson 1: Likes, Food & Drinks',
    icon: '4',
    officialAudio: getStageOfficialAudioFolderUrl('Stage4'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，妳喜歡臺灣嗎？', py: 'Yǒuměi, nǐ xǐhuān Táiwān ma?', en: 'Tomomi, do you like Taiwan?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '我很喜歡臺灣！臺灣的水果很好吃。', py: 'Wǒ hěn xǐhuān Táiwān! Táiwān de shuǐguǒ hěn hǎochī.', en: 'I like Taiwan very much! Taiwan fruits are delicious.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳愛喝茶還是喝奶茶？', py: 'Nǐ ài hē chá háishì hē nǎichá?', en: 'Do you love drinking tea or milk tea?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '我最愛喝珍珠奶茶！', py: 'Wǒ zuì ài hē zhēnzhū nǎichá!', en: 'I love drinking bubble milk tea the most!' },
    ],
    words: [
      { char: '喜歡', pinyin: 'xǐhuān', pos: 'Vst', eng: 'To like', exZh: '你喜歡台灣嗎？我很喜歡台灣。', exPy: 'Nǐ xǐhuān Táiwān ma? Wǒ hěn xǐhuān Táiwān.', exEn: 'Do you like Taiwan? I like Taiwan very much.' },
      { char: '愛', pinyin: 'ài', pos: 'Vst', eng: 'To love', exZh: '我愛爸爸、媽媽。', exPy: 'Wǒ ài bàba, māma.', exEn: 'I love dad, mom.' },
      { char: '吃', pinyin: 'chī', pos: 'V', eng: 'To eat', exZh: '友美愛吃什麼？', exPy: 'Yǒuměi ài chī shénme?', exEn: 'What does Tomomi love to eat?' },
      { char: '喝', pinyin: 'hē', pos: 'V', eng: 'To drink', exZh: '我喜歡喝茶。', exPy: 'Wǒ xǐhuān hē chá.', exEn: 'I like to drink tea.' },
      { char: '茶', pinyin: 'chá', pos: 'N', eng: 'Tea', exZh: '我喜歡喝茶。', exPy: 'Wǒ xǐhuān hē chá.', exEn: 'I like to drink tea.' },
      { char: '珍珠奶茶', pinyin: 'zhēnzhū nǎichá', pos: 'Names', eng: 'Bubble milk tea (Boba tea)', exZh: '友美愛喝珍珠奶茶。', exPy: 'Yǒuměi ài hē zhēnzhū nǎichá.', exEn: 'Tomomi loves to drink bubble milk tea.' },
      { char: '奶茶', pinyin: 'nǎichá', pos: 'Names', eng: 'Milk tea', exZh: '你喜歡喝奶茶嗎？', exPy: 'Nǐ xǐhuān hē nǎichá ma?', exEn: 'Do you like to drink milk tea?' },
      { char: '水果', pinyin: 'shuǐguǒ', pos: 'N', eng: 'Fruit', exZh: '我愛吃水果。', exPy: 'Wǒ ài chī shuǐguǒ.', exEn: 'I love to eat fruit.' },
      { char: '水', pinyin: 'shuǐ', pos: 'N', eng: 'Water', exZh: '我喝水。', exPy: 'Wǒ hē shuǐ.', exEn: 'I drink water.' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify this famous Taiwanese drink:', image: 'bubble-tea', imageAlt: 'Bubble milk tea', options: ['珍珠奶茶 (zhēnzhū nǎichá)', '茶 (chá)', '水 (shuǐ)', '奶茶 (nǎichá)'], correct: '珍珠奶茶 (zhēnzhū nǎichá)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the hot drink:', image: 'tea', imageAlt: 'Cup of hot green tea', options: ['茶 (chá)', '水 (shuǐ)', '水果 (shuǐguǒ)', '奶茶 (nǎichá)'], correct: '茶 (chá)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the food item:', image: 'fruit', imageAlt: 'Fresh fruits', options: ['水果 (shuǐguǒ)', '茶 (chá)', '水 (shuǐ)', '奶茶 (nǎichá)'], correct: '水果 (shuǐguǒ)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the item:', image: 'water', imageAlt: 'Glass of water', options: ['水 (shuǐ)', '茶 (chá)', '水果 (shuǐguǒ)', '咖啡 (kāfēi)'], correct: '水 (shuǐ)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the action (eat):', image: 'eat', imageAlt: 'Eating action with bowl and chopsticks', options: ['吃 (chī)', '喝 (hē)', '看 (kàn)', '聽 (tīng)'], correct: '吃 (chī)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the action (drink):', image: 'drink', imageAlt: 'Drinking action with straw', options: ['喝 (hē)', '吃 (chī)', '愛 (ài)', '叫 (jiào)'], correct: '喝 (hē)' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"I like drinking tea."</strong>', tiles: ['我 (wǒ)', '喜歡 (xǐhuān)', '喝茶。(hē chá.)'], correctOrder: ['我 (wǒ)', '喜歡 (xǐhuān)', '喝茶。(hē chá.)'] },
    ],
  },

  // 5. NOVICE 1: Stage 5 Courtesy & Comprehension
  {
    id: 'Stage5',
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Stage 5',
    title: 'Courtesy & Comprehension',
    ref: 'Modern Chinese Book 1 Lesson 1: Courtesy & Comprehension',
    icon: '5',
    officialAudio: getStageOfficialAudioFolderUrl('Stage5'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '李中明，早安！', py: "Lǐ Zhōngmíng, zǎo'ān!", en: 'Li Zhongming, good morning!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '宜文早安！謝謝妳介紹新同學。', py: "Yíwén zǎo'ān! Xièxie nǐ jièshào xīn tóngxué.", en: 'Good morning Yiwen! Thank you for introducing the new classmate.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '不客氣！我們都是好朋友。', py: 'Bú kèqì! Wǒmen dōu shì hǎo péngyǒu.', en: 'You are welcome! We are all good friends.' },
    ],
    words: [
      { char: '謝謝', pinyin: 'xièxie', pos: 'Vst', eng: 'To thank / Thank you', exZh: '謝謝你的幫助。', exPy: 'Xièxie nǐ de bāngzhù.', exEn: 'Thank you for your help.' },
      { char: '不客氣', pinyin: 'bú kèqì', pos: 'Phrase', eng: 'You are welcome', exZh: 'A: 謝謝你。B: 不客氣。', exPy: 'A: Xièxie nǐ. B: Bú kèqì.', exEn: 'A: Thank you. B: You are welcome.' },
      { char: '自我介紹', pinyin: 'zìwǒ jièshào', pos: 'Phrase', eng: 'Self-introduction', exZh: '請大家自我介紹。', exPy: 'Qǐng dàjiā zìwǒ jièshào.', exEn: 'Please introduce yourselves, everyone.' },
      { char: '早安', pinyin: "zǎo'ān", pos: 'Phrase', eng: 'Good morning', exZh: '老師早安！', exPy: "Lǎoshī zǎo'ān!", exEn: 'Good morning, teacher!' },
      { char: '午安', pinyin: "wǔ'ān", pos: 'Phrase', eng: 'Good afternoon', exZh: '大家午安！', exPy: "Dàjiā wǔ'ān!", exEn: 'Good afternoon, everyone!' },
      { char: '晚安', pinyin: "wǎn'ān", pos: 'Phrase', eng: 'Good night', exZh: '爸爸媽媽，晚安！', exPy: "Bàba māma, wǎn'ān!", exEn: 'Good night, mom and dad!' },
      { char: '妳', pinyin: 'nǐ', pos: 'N', eng: 'You (female)', exZh: '請問妳姓什麼？', exPy: 'Qǐngwèn nǐ xìng shénme?', exEn: 'May I ask what your surname is?' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify this courteous expression:', image: 'thank-you', imageAlt: 'Thank you bow', options: ['謝謝 (xièxie)', '不客氣 (bú kèqì)', '早安 (zǎo\'ān)', '再見 (zàijiàn)'], correct: '謝謝 (xièxie)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the morning greeting:', image: 'morning', imageAlt: 'Good morning sun', options: ['早安 (zǎo\'ān)', '晚安 (wǎn\'ān)', '午安 (wǔ\'ān)', '你好 (nǐ hǎo)'], correct: '早安 (zǎo\'ān)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the night greeting:', image: 'night', imageAlt: 'Good night crescent moon', options: ['晚安 (wǎn\'ān)', '早安 (zǎo\'ān)', '午安 (wǔ\'ān)', '謝謝 (xièxie)'], correct: '晚安 (wǎn\'ān)' },
      { type: 'mc-picture', q: 'Look at the picture. Identify the pronoun for female you / she:', image: 'girl-she', imageAlt: 'Female student', options: ['妳 / 她 (nǐ / tā)', '他 (tā)', '我 (wǒ)', '誰 (shéi)'], correct: '妳 / 她 (nǐ / tā)' },
      { type: 'fill-blank', q: 'Dialogue: <strong>A: 謝謝你。(Xièxie nǐ.)<br>B: _______。</strong>', options: ['不客氣 (bú kèqì)', '對不起 (duìbuqǐ)', '再見 (zàijiàn)', '你好 (nǐ hǎo)'], correct: '不客氣 (bú kèqì)' },
      { type: 'fill-blank', q: 'Comprehension: <strong>友美姓什麼？<div class="text-emerald-600 font-medium text-sm mt-1">(Yǒuměi xìng shénme?)</div></strong>', options: ['小林 (Xiǎolín)', '林 (Lín)', '李 (Lǐ)', '王 (Wáng)'], correct: '小林 (Xiǎolín)' },
    ],
  },

  // 6. NOVICE 1: Checkpoint
  {
    id: 'N1_Checkpoint',
    isCheckpoint: true,
    section: 'NOVICE 1',
    sectionBadge: '🏮 NOVICE 1',
    sectionSub: '第一課 新同學 (Lesson 1: New Classmate)',
    name: 'Novice 1 Checkpoint',
    title: 'Lesson 1 Milestone Review',
    ref: 'Comprehensive Checkpoint Test for Lesson 1 (新同學 總驗收)',
    icon: '⭐',
    officialAudio: getStageOfficialAudioFolderUrl('N1_Checkpoint'),
    story: {
      title: '第一課 總結速讀 (Lesson 1 Summary Reading)',
      text: '李中明是印尼人，王宜文是臺灣人，他們是學生。小林友美是新同學，她是日本人，很漂亮，也很可愛。友美很喜歡臺灣，愛喝珍珠奶茶。他們都是同學，也是好朋友。',
      pinyin:
        "Lǐ Zhōngmíng shì Yìnnírén, Wáng Yíwén shì Táiwānrén, tāmen shì xuésheng. Xiǎolín Yǒuměi shì xīn tóngxué, tā shì Rìběnrén, hěn piàoliang, yě hěn kě'ài. Yǒuměi hěn xǐhuān Táiwān, ài hē zhēnzhū nǎichá. Tāmen dōu shì tóngxué, yě shì hǎo péngyǒu.",
      eng: 'Li Zhongming is Indonesian, Wang Yiwen is Taiwanese, and they are students. Kobayashi Tomomi is a new classmate; she is Japanese, very pretty, and cute. Tomomi likes Taiwan very much and loves bubble milk tea. They are all classmates and good friends.',
    },
    words: [
      { char: '朋友', pinyin: 'péngyǒu', pos: 'N', eng: 'Friend', exZh: '他是我的好朋友。', exPy: 'Tā shì wǒ de hǎo péngyǒu.', exEn: 'He is my good friend.' },
      { char: '同學', pinyin: 'tóngxué', pos: 'N', eng: 'Classmate', exZh: '我們都是同學。', exPy: 'Wǒmen dōu shì tóngxué.', exEn: 'We are all classmates.' },
      { char: '珍珠奶茶', pinyin: 'zhēnzhū nǎichá', pos: 'Names', eng: 'Bubble milk tea', exZh: '友美愛喝珍珠奶茶。', exPy: 'Yǒuměi ài hē zhēnzhū nǎichá.', exEn: 'Tomomi loves drinking bubble milk tea.' },
      { char: '自我介紹', pinyin: 'zìwǒ jièshào', pos: 'Phrase', eng: 'Self-introduction', exZh: '請大家自我介紹。', exPy: 'Qǐng dàjiā zìwǒ jièshào.', exEn: 'Please introduce yourselves.' },
    ],
    questions: [
      { type: 'fill-blank', q: 'Comprehensive Reading: <strong>新同學友美是哪國人？<div class="text-emerald-600 font-medium text-sm mt-1">(Xīn tóngxué Yǒuměi shì nǎ guó rén?)</div></strong>', storyHintZh: '小林友美是新同學，她是日本人。', options: ['日本人 (Rìběnrén)', '臺灣人 (Táiwānrén)', '印尼人 (Yìnnírén)', '美國人 (Měiguórén)'], correct: '日本人 (Rìběnrén)' },
      { type: 'fill-blank', q: 'Comprehensive Reading: <strong>友美愛喝什麼？<div class="text-emerald-600 font-medium text-sm mt-1">(Yǒuměi ài hē shénme?)</div></strong>', storyHintZh: '友美很喜歡臺灣，愛喝珍珠奶茶。', options: ['珍珠奶茶 (zhēnzhū nǎichá)', '水 (shuǐ)', '茶 (chá)', '水果 (shuǐguǒ)'], correct: '珍珠奶茶 (zhēnzhū nǎichá)' },
      { type: 'mc-pinyin', q: 'Choose the characters for: <strong>Táiwān (Taiwan)</strong>', options: ['臺灣', '檯灣', '大灣', '太灣'], correct: '臺灣' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>我們都是同學，也是好朋友。<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒmen dōu shì tóngxué, yě shì hǎo péngyǒu.)</div></strong>', options: ['We are all classmates, and also good friends.', 'We are students from different schools.', 'They are new teachers and students.', 'Who are your good friends?'], correct: 'We are all classmates, and also good friends.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Tomomi likes Taiwan very much and loves bubble milk tea."</strong>', tiles: ['友美 (Yǒuměi)', '很喜歡 (hěn xǐhuān)', '臺灣，(Táiwān,)', '愛喝 (ài hē)', '珍珠奶茶。(zhēnzhū nǎichá.)'], correctOrder: ['友美 (Yǒuměi)', '很喜歡 (hěn xǐhuān)', '臺灣，(Táiwān,)', '愛喝 (ài hē)', '珍珠奶茶。(zhēnzhū nǎichá.)'] },
    ],
  },

  // 7. NOVICE 2: Lesson 2 Time & Routines (Stages 1-5 + Checkpoint)
  {
    id: 'N2_Stage1',
    section: 'NOVICE 2',
    sectionBadge: '⏰ NOVICE 2',
    sectionSub: '第二課 你幾點去學校？ (Lesson 2: What Time Do You Go to School?)',
    name: 'Novice 2: Stage 1',
    title: 'Time & Clock Numbers',
    ref: 'Modern Chinese Book 1 Lesson 2: Time & Hours',
    icon: '1',
    officialAudio: getStageOfficialAudioFolderUrl('N2_Stage1'),
    dialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，請問現在幾點？', py: 'Yǒuměi, qǐngwèn xiànzài jǐ diǎn?', en: 'Tomomi, excuse me, what time is it now?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '現在早上六點三十分。', py: 'Xiànzài zǎoshang liù diǎn sānshí fēn.', en: 'It is 6:30 in the morning now.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '六點半！妳真早！', py: 'Liù diǎn bàn! Nǐ zhēn zǎo!', en: 'Six thirty! You are really early!' },
    ],
    story: {
      title: '時間與鐘點 (Time & Hours)',
      text: '友美是學生，十九歲。她早上六點三十分起床，七點去學校，八點四十分上課；中午十二點下課、吃午飯；下午一點去圖書館；四點回家做飯，晚上六點吃飯，十點睡覺。友美很忙！',
      pinyin:
        "Yǒuměi shì xuésheng, shíjiǔ suì. Tā zǎoshang liù diǎn sānshí fēn qǐchuáng, qī diǎn qù xuéxiào, bā diǎn sìshí fēn shàngkè; zhōngwǔ shí'èr diǎn xiàkè, chī wǔfàn; xiàwǔ yī diǎn qù túshūguǎn; sì diǎn huí jiā zuò fàn, wǎnshang liù diǎn chīfàn, shí diǎn shuìjiào. Yǒuměi hěn máng!",
      eng: 'Tomomi is a student, 19 years old. She wakes up at 6:30 AM, goes to school at 7:00, and attends class at 8:40; finishes class and eats lunch at 12:00 noon; goes to the library at 1:00 PM; goes home to cook at 4:00, eats dinner at 6:00 PM, and goes to sleep at 10:00. Tomomi is very busy!',
    },
    words: [
      { char: '點', pinyin: 'diǎn', pos: 'M', eng: "O'clock / Hour", exZh: '現在七點。', exPy: 'Xiànzài qī diǎn.', exEn: "It is 7 o'clock now." },
      { char: '分', pinyin: 'fēn', pos: 'M', eng: 'Minute', exZh: '六點三十分。', exPy: 'Liù diǎn sānshí fēn.', exEn: 'Six o\'clock thirty minutes.' },
      { char: '半', pinyin: 'bàn', pos: 'N', eng: 'Half past (:30)', exZh: '現在六點半。', exPy: 'Xiànzài liù diǎn bàn.', exEn: 'It is half past six now.' },
      { char: '幾點', pinyin: 'jǐ diǎn', pos: 'Phrase', eng: 'What time?', exZh: '你幾點去學校？', exPy: 'Nǐ jǐ diǎn qù xuéxiào?', exEn: 'What time do you go to school?' },
      { char: '現在', pinyin: 'xiànzài', pos: 'N', eng: 'Now / At present', exZh: '現在幾點？你知道嗎？', exPy: 'Xiànzài jǐ diǎn? Nǐ zhīdào ma?', exEn: 'What time is it now? Do you know?' },
      { char: '早上', pinyin: 'zǎoshang', pos: 'N', eng: 'Morning', exZh: '我早上六點起床。', exPy: 'Wǒ zǎoshang liù diǎn qǐchuáng.', exEn: 'I get up at 6 in the morning.' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. What time does the clock display (6:30)?', image: 'clock-time', imageAlt: 'Clock showing 6:30', options: ['六點三十分 (liù diǎn sānshí fēn)', '七點鐘 (qī diǎn zhōng)', '八點四十分 (bā diǎn sìshí fēn)', '十二點 (shí\'èr diǎn)'], correct: '六點三十分 (liù diǎn sānshí fēn)' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>請問_______幾點？<div class="text-emerald-600 font-medium text-sm mt-1">(Qǐngwèn _______ jǐ diǎn?)</div></strong>', options: ['現在 (xiànzài)', '誰 (shéi)', '哪裡 (nǎlǐ)', '名字 (míngzi)'], correct: '現在 (xiànzài)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>現在六點半。<div class="text-emerald-600 font-medium text-sm mt-1">(Xiànzài liù diǎn bàn.)</div></strong>', options: ['It is 6:30 now.', 'It is 6:00 now.', 'It is 7:30 now.', 'What time is it now?'], correct: 'It is 6:30 now.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Excuse me, what time is it now?"</strong>', tiles: ['請問 (qǐngwèn)', '現在 (xiànzài)', '幾點？(jǐ diǎn?)'], correctOrder: ['請問 (qǐngwèn)', '現在 (xiànzài)', '幾點？(jǐ diǎn?)'] },
    ],
  },

  // 8. NOVICE 2: Stage 2 Family, Numbers & Residence (PDF: 個人資料 & 房屋與家庭)
  {
    id: 'N2_Stage2',
    section: 'NOVICE 2',
    sectionBadge: '🏠 NOVICE 2',
    sectionSub: '第二課 家人、歲數與住處 (Lesson 2 Part 2: Family, Age & Residence)',
    name: 'Novice 2: Stage 2',
    title: 'Family, Numbers & Residence',
    ref: 'TOCFL Official Vocabulary: Personal Info & Family (個人資料、房屋與家庭)',
    icon: '2',
    officialAudio: getStageOfficialAudioFolderUrl('N2_Stage2'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '中明，你家有幾個人？你住在哪裡？', py: 'Zhōngmíng, nǐ jiā yǒu jǐ gè rén? Nǐ zhù zài nǎlǐ?', en: 'Zhongming, how many people are in your family? Where do you live?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我家有五個人：爸爸、媽媽、哥哥、妹妹和我。我今年二十歲，現在住在台灣。', py: 'Wǒ jiā yǒu wǔ gè rén: bàba, māma, gēge, mèimei hé wǒ. Wǒ jīnnián èrshí suì, xiànzài zhù zài Táiwān.', en: 'There are five people in my family: dad, mom, older brother, younger sister, and me. I am 20 years old this year, and now live in Taiwan.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '你有電話嗎？我們可以打電話給家人！', py: 'Nǐ yǒu diànhuà ma? Wǒmen kěyǐ dǎ diànhuà gěi jiārén!', en: 'Do you have a phone? We can make phone calls to our family!' },
    ],
    story: {
      title: '我的家庭與住處 (My Family & Residence)',
      text: '中明今年二十歲，他住在台灣一年了。他家有爸爸、媽媽、一個哥哥和一個妹妹，還有兩個可愛的小孩。他姐姐住在美國。中明常常在晚上八點打電話回家，跟爸爸媽媽說話。',
      pinyin:
        'Zhōngmíng jīnnián èrshí suì, tā zhù zài Táiwān yī nián le. Tā jiā yǒu bàba, māma, yí gè gēge hé yí gè mèimei, háiyǒu liǎng gè kě\'ài de xiǎohái. Tā jiějie zhù zài Měiguó. Zhōngmíng chángcháng zài wǎnshang bā diǎn dǎ diànhuà huí jiā, gēn bàba māma shuōhuà.',
      eng: 'Zhongming is 20 years old this year, and he has lived in Taiwan for one year. His family has his dad, mom, an older brother, a younger sister, and two cute children. His older sister lives in the US. Zhongming often calls home at 8 PM to talk with his parents.',
    },
    words: [
      { char: '爸爸', pinyin: 'bàba', pos: 'N', eng: 'Father / Dad', exZh: '我爸爸今年五十歲。', exPy: 'Wǒ bàba jīnnián wǔshí suì.', exEn: 'My dad is 50 years old this year.' },
      { char: '媽媽', pinyin: 'māma', pos: 'N', eng: 'Mother / Mom', exZh: '媽媽在家做飯。', exPy: 'Māma zài jiā zuò fàn.', exEn: 'Mom is cooking at home.' },
      { char: '哥哥', pinyin: 'gēge', pos: 'N', eng: 'Older brother', exZh: '我有一個哥哥。', exPy: 'Wǒ yǒu yí gè gēge.', exEn: 'I have an older brother.' },
      { char: '弟弟', pinyin: 'dìdi', pos: 'N', eng: 'Younger brother', exZh: '我弟弟是學生。', exPy: 'Wǒ dìdi shì xuésheng.', exEn: 'My younger brother is a student.' },
      { char: '姊姊(姐姐)', pinyin: 'jiějie', pos: 'N', eng: 'Older sister', exZh: '我姊姊住在台北。', exPy: 'Wǒ jiějie zhù zài Táiběi.', exEn: 'My older sister lives in Taipei.' },
      { char: '妹妹', pinyin: 'mèimei', pos: 'N', eng: 'Younger sister', exZh: '妹妹今年十歲。', exPy: 'Mèimei jīnnián shí suì.', exEn: 'My younger sister is 10 years old this year.' },
      { char: '小孩', pinyin: 'xiǎohái', pos: 'N', eng: 'Child / Kid', exZh: '這個小孩很可愛。', exPy: 'Zhège xiǎohái hěn kě\'ài.', exEn: 'This child is very cute.' },
      { char: '歲', pinyin: 'suì', pos: 'M', eng: 'Years old (age)', exZh: '請問你今年幾歲？', exPy: 'Qǐngwèn nǐ jīnnián jǐ suì?', exEn: 'Excuse me, how old are you this year?' },
      { char: '住', pinyin: 'zhù', pos: 'V', eng: 'To live / reside', exZh: '我現在住在台灣。', exPy: 'Wǒ xiànzài zhù zài Táiwān.', exEn: 'I currently live in Taiwan.' },
      { char: '家', pinyin: 'jiā', pos: 'N', eng: 'Home / Family', exZh: '歡迎來我家。', exPy: 'Huānyíng lái wǒ jiā.', exEn: 'Welcome to my home.' },
      { char: '電話', pinyin: 'diànhuà', pos: 'N', eng: 'Telephone / Phone', exZh: '請問你的電話號碼是多少？', exPy: 'Qǐngwèn nǐ de diànhuà hàomǎ shì duōshǎo?', exEn: 'What is your phone number?' },
      { char: '打電話', pinyin: 'dǎ diànhuà', pos: 'V-sep', eng: 'To make a phone call', exZh: '我晚上打電話給你。', exPy: 'Wǒ wǎnshang dǎ diànhuà gěi nǐ.', exEn: 'I will call you tonight.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Choose the Traditional Chinese characters for: <strong>jiějie (older sister)</strong>', options: ['姊姊(姐姐)', '妹妹', '哥哥', '弟弟'], correct: '姊姊(姐姐)' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>中明今年二十_______，現在_______在台灣。<div class="text-emerald-600 font-medium text-sm mt-1">(Zhōngmíng jīnnián èrshí _______, xiànzài _______ zài Táiwān.)</div></strong>', options: ['歲、住 (suì, zhù)', '年、家 (nián, jiā)', '點、住 (diǎn, zhù)', '歲、叫 (suì, jiào)'], correct: '歲、住 (suì, zhù)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>我晚上八點打電話回家。<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒ wǎnshang bā diǎn dǎ diànhuà huí jiā.)</div></strong>', options: ['I make a phone call home at 8 PM.', 'I go home at 8 AM.', 'My family calls me at 8 o\'clock.', 'Where does your family live?'], correct: 'I make a phone call home at 8 PM.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"I currently live in Taiwan."</strong>', tiles: ['我 (wǒ)', '現在 (xiànzài)', '住在 (zhù zài)', '台灣。(Táiwān.)'], correctOrder: ['我 (wǒ)', '現在 (xiànzài)', '住在 (zhù zài)', '台灣。(Táiwān.)'] },
    ],
  },

  // 9. NOVICE FINAL CHECKPOINT
  {
    id: 'Novice_Final',
    isFinalExam: true,
    section: 'NOVICE FINAL CHECKPOINT',
    sectionBadge: '🏆 NOVICE FINAL CHECKPOINT',
    sectionSub: 'Novice 1 & 2 總結大考驗 (Mastery Milestone Exam)',
    name: 'Novice Final Exam',
    title: 'Novice 1 & 2 Comprehensive Exam',
    ref: 'Comprehensive Final Exam covering Lessons 1 & 2 before advancing to Level A1',
    icon: '🏆',
    officialAudio: getStageOfficialAudioFolderUrl('Novice_Final'),
    story: {
      title: 'Novice 1 & 2 綜合速讀短文 (Comprehensive Milestone Reading)',
      text: '李中明是印尼人，王宜文是臺灣人，小林友美是日本人。友美十九歲，是學生。她早上六點三十分起床，七點去學校，八點四十分上課。中午十二點下課，她和同學吃午飯；下午去圖書館看書；四點回家做飯，晚上六點吃晚飯，十點睡覺。友美很喜歡臺灣，也愛喝珍珠奶茶。他們都是好朋友！',
      pinyin:
        "Lǐ Zhōngmíng shì Yìnnírén, Wáng Yíwén shì Táiwānrén, Xiǎolín Yǒuměi shì Rìběnrén. Yǒuměi shíjiǔ suì, shì xuésheng. Tā zǎoshang liù diǎn sānshí fēn qǐchuáng, qī diǎn qù xuéxiào, bā diǎn sìshí fēn shàngkè. Zhōngwǔ shí'èr diǎn xiàkè, tā hé tóngxué chī wǔfàn; xiàwǔ qù túshūguǎn kàn shū; sì diǎn huí jiā zuò fàn, wǎnshang liù diǎn chī wǎnfàn, shí diǎn shuìjiào. Yǒuměi hěn xǐhuān Táiwān, yě ài hē zhēnzhū nǎichá. Tāmen dōu shì hǎo péngyǒu!",
      eng: 'Li Zhongming is Indonesian, Wang Yiwen is Taiwanese, and Kobayashi Tomomi is Japanese. Tomomi is 19 years old and a student. She wakes up at 6:30 in the morning, goes to school at 7:00, and attends class at 8:40. At 12:00 noon class ends, and she eats lunch with classmates; in the afternoon she goes to the library to read; at 4:00 she goes home to cook, eats dinner at 6:00 PM, and sleeps at 10:00. Tomomi likes Taiwan very much and loves bubble milk tea. They are all good friends!',
    },
    words: [
      { char: '學生', pinyin: 'xuésheng', pos: 'N', eng: 'Student', exZh: '我們都是學生。', exPy: 'Wǒmen dōu shì xuésheng.', exEn: 'We are all students.' },
      { char: '珍珠奶茶', pinyin: 'zhēnzhū nǎichá', pos: 'Names', eng: 'Bubble milk tea', exZh: '友美愛喝珍珠奶茶。', exPy: 'Yǒuměi ài hē zhēnzhū nǎichá.', exEn: 'Tomomi loves bubble milk tea.' },
      { char: '起床', pinyin: 'qǐchuáng', pos: 'V-sep', eng: 'To get up', exZh: '早上六點半起床。', exPy: 'Zǎoshang liù diǎn bàn qǐchuáng.', exEn: 'Get up at 6:30 AM.' },
      { char: '圖書館', pinyin: 'túshūguǎn', pos: 'N', eng: 'Library', exZh: '去圖書館看書。', exPy: 'Qù túshūguǎn kàn shū.', exEn: 'Go to the library to read.' },
      { char: '忙', pinyin: 'máng', pos: 'Vs', eng: 'Busy', exZh: '友美很忙！', exPy: 'Yǒuměi hěn máng!', exEn: 'Tomomi is very busy!' },
    ],
    questions: [
      { type: 'fill-blank', q: 'Milestone Final: <strong>友美是哪國人？幾歲？<div class="text-emerald-600 font-medium text-sm mt-1">(Yǒuměi shì nǎ guó rén? Jǐ suì?)</div></strong>', storyHintZh: '小林友美是日本人。友美十九歲，是學生。', options: ['日本人，十九歲 (Rìběnrén, shíjiǔ suì)', '印尼人，十八歲 (Yìnnírén, shíbā suì)', '臺灣人，二十歲 (Táiwānrén, èrshí suì)', '美國人，十九歲 (Měiguórén, shíjiǔ suì)'], correct: '日本人，十九歲 (Rìběnrén, shíjiǔ suì)' },
      { type: 'fill-blank', q: 'Milestone Final: <strong>中明是哪國人？<div class="text-emerald-600 font-medium text-sm mt-1">(Zhōngmíng shì nǎ guó rén?)</div></strong>', storyHintZh: '李中明是印尼人，王宜文是臺灣人。', options: ['印尼人 (Yìnnírén)', '日本人 (Rìběnrén)', '臺灣人 (Táiwānrén)', '英國人 (Yīngguórén)'], correct: '印尼人 (Yìnnírén)' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"They are all classmates and also good friends."</strong>', tiles: ['他們 (tāmen)', '都是 (dōu shì)', '同學，(tóngxué,)', '也是 (yě shì)', '好朋友。(hǎo péngyǒu.)'], correctOrder: ['他們 (tāmen)', '都是 (dōu shì)', '同學，(tóngxué,)', '也是 (yě shì)', '好朋友。(hǎo péngyǒu.)'] },
    ],
  },

  // 10. LEVEL A1: Stage 1 Shopping, Prices & Gifts (PDF: 購物 & 禮物)
  {
    id: 'A1_Part1',
    section: 'LEVEL A1 (入門級)',
    sectionBadge: '🎁 LEVEL A1',
    sectionSub: '第三課 買生日禮物與購物 (Lesson 3: Shopping & Birthday Gifts)',
    name: 'A1: Stage 1',
    title: 'Shopping, Prices & Birthday Gifts',
    ref: 'TOCFL Band A (Level A1): Shopping & Currency (購物：買、錢、多少、貴、便宜、塊)',
    icon: '🎁',
    officialAudio: getStageOfficialAudioFolderUrl('A1_Part1'),
    dialogue: [
      { speaker: '友美', cls: 'speaker-tomomi', zh: '請問這本書多少錢？', py: 'Qǐngwèn zhè běn shū duōshǎo qián?', en: 'Excuse me, how much is this book?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '這本中文書兩百五十塊，一點也不貴，很便宜！', py: 'Zhè běn Zhōngwén shū liǎngbǎi wǔshí kuài, yìdiǎn yě bú guì, hěn piányí!', en: 'This Chinese book is 250 dollars; not expensive at all, very cheap!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '太好了！我想買兩本書和一個大蛋糕給友美。', py: 'Tài hǎo le! Wǒ xiǎng mǎi liǎng běn shū hé yí gè dà dàngāo gěi Yǒuměi.', en: 'Great! I want to buy two books and a big cake for Tomomi.' },
    ],
    story: {
      title: '買生日禮物 (Buying Birthday Gifts)',
      text: '今天是友美的生日。中明和宜文去商店買東西給她。大蛋糕五百塊，不貴也很漂亮；中文書一本兩百塊，很便宜。他們買了禮物給友美，大家都很開心！',
      pinyin:
        'Jīntiān shì Yǒuměi de shēngrì. Zhōngmíng hé Yíwén qù shāngdiàn mǎi dōngxi gěi tā. Dà dàngāo wǔbǎi kuài, bú guì yě hěn piàoliang; Zhōngwén shū yì běn liǎngbǎi kuài, hěn piányí. Tāmen mǎi le lǐwù gěi Yǒuměi, dàjiā dōu hěn kāixīn!',
      eng: 'Today is Tomomi\'s birthday. Zhongming and Yiwen go to the shop to buy things for her. A big cake is 500 dollars, not expensive and very pretty; a Chinese book is 200 dollars, very cheap. They bought gifts for Tomomi, and everyone is very happy!',
    },
    words: [
      { char: '買', pinyin: 'mǎi', pos: 'V', eng: 'To buy', exZh: '我們去買生日禮物。', exPy: 'Wǒmen qù mǎi shēngrì lǐwù.', exEn: 'We go to buy birthday gifts.' },
      { char: '錢', pinyin: 'qián', pos: 'N', eng: 'Money', exZh: '請問你有多少錢？', exPy: 'Qǐngwèn nǐ yǒu duōshǎo qián?', exEn: 'Excuse me, how much money do you have?' },
      { char: '多少', pinyin: 'duōshǎo', pos: 'Det', eng: 'How much / How many', exZh: '這個東西多少錢？', exPy: 'Zhège dōngxi duōshǎo qián?', exEn: 'How much is this item?' },
      { char: '給', pinyin: 'gěi', pos: 'V / Prep', eng: 'To give / For', exZh: '我買一本書給你。', exPy: 'Wǒ mǎi yì běn shū gěi nǐ.', exEn: 'I buy a book for you.' },
      { char: '貴', pinyin: 'guì', pos: 'Vs', eng: 'Expensive', exZh: '這部車子太貴了。', exPy: 'Zhè bù chēzi tài guì le.', exEn: 'This car is too expensive.' },
      { char: '便宜', pinyin: 'piányí', pos: 'Vs', eng: 'Cheap / Inexpensive', exZh: '這裡的水果很便宜。', exPy: 'Zhèlǐ de shuǐguǒ hěn piányí.', exEn: 'The fruit here is very cheap.' },
      { char: '塊', pinyin: 'kuài', pos: 'M', eng: 'Dollar (NT$) / Piece', exZh: '這杯茶五十塊。', exPy: 'Zhè bēi chá wǔshí kuài.', exEn: 'This cup of tea is 50 dollars.' },
      { char: '大', pinyin: 'dà', pos: 'Vs', eng: 'Big / Large', exZh: '我們買了一個大蛋糕。', exPy: 'Wǒmen mǎi le yí gè dà dàngāo.', exEn: 'We bought a big cake.' },
      { char: '小', pinyin: 'xiǎo', pos: 'Vs', eng: 'Small / Little', exZh: '我有一隻小狗。', exPy: 'Wǒ yǒu yì zhī xiǎo gǒu.', exEn: 'I have a small dog.' },
      { char: '想', pinyin: 'xiǎng', pos: 'Aux / Vst', eng: 'To want to / Would like to / To think', exZh: '我想買這本書。', exPy: 'Wǒ xiǎng mǎi zhè běn shū.', exEn: 'I would like to buy this book.' },
    ],
    questions: [
      { type: 'mc-picture', q: 'Look at the picture. Identify this birthday item (gift):', image: 'birthday-gift', imageAlt: 'Wrapped birthday gift with ribbon', options: ['禮物 (lǐwù)', '書 (shū)', '茶 (chá)', '水 (shuǐ)'], correct: '禮物 (lǐwù)' },
      { type: 'fill-blank', q: 'Shopping Dialogue: <strong>請問這本書_______錢？<div class="text-emerald-600 font-medium text-sm mt-1">(Qǐngwèn zhè běn shū _______ qián?)</div></strong>', options: ['多少 (duōshǎo)', '什麼 (shénme)', '哪裡 (nǎlǐ)', '幾點 (jǐ diǎn)'], correct: '多少 (duōshǎo)' },
      { type: 'mc-pinyin', q: 'Choose the characters for: <strong>piányí (cheap / inexpensive)</strong>', options: ['便宜', '便直', '貴宜', '便意'], correct: '便宜' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>這本書兩百五十塊，一點也不貴。<div class="text-emerald-600 font-medium text-sm mt-1">(Zhè běn shū liǎngbǎi wǔshí kuài, yìdiǎn yě bú guì.)</div></strong>', options: ['This book is 250 dollars, not expensive at all.', 'This book is 520 dollars, very expensive.', 'I want to buy 250 books.', 'How much is this cheap book?'], correct: 'This book is 250 dollars, not expensive at all.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"I want to buy a book for you."</strong>', tiles: ['我想 (wǒ xiǎng)', '買 (mǎi)', '一本書 (yì běn shū)', '給你。(gěi nǐ.)'], correctOrder: ['我想 (wǒ xiǎng)', '買 (mǎi)', '一本書 (yì běn shū)', '給你。(gěi nǐ.)'] },
    ],
  },

  // 11. LEVEL A1: Stage 2 School, Education & Classroom Skills (PDF: 教育)
  {
    id: 'A1_Stage2',
    section: 'LEVEL A1 (入門級)',
    sectionBadge: '🏫 LEVEL A1',
    sectionSub: '第四課 學校與中文課 (Lesson 4: University & Chinese Class)',
    name: 'A1: Stage 2',
    title: 'Education, Campus & Study Skills',
    ref: 'TOCFL Band A (Level A1): Education (教育：大學、學校、中文、字、筆、說、寫、聽、上課)',
    icon: '✏️',
    officialAudio: getStageOfficialAudioFolderUrl('A1_Stage2'),
    dialogue: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們，今天我們上課學寫中文字。大家有筆嗎？', py: 'Tóngxuémen, jīntiān wǒmen shàngkè xué xiě Zhōngwén zì. Dàjiā yǒu bǐ ma?', en: 'Classmates, today in class we learn to write Chinese characters. Does everyone have a pen?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '老師，我有筆！我很喜歡在大學學中文。', py: 'Lǎoshī, wǒ yǒu bǐ! Wǒ hěn xǐhuān zài dàxué xué Zhōngwén.', en: 'Teacher, I have a pen! I really like studying Chinese at the university.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '老師，請問這個字怎麼說、怎麼寫？', py: 'Lǎoshī, qǐngwèn zhège zì zěnme shuō, zěnme xiě?', en: 'Teacher, excuse me, how do we say and write this character?' },
    ],
    story: {
      title: '在大學學中文 (Studying Chinese at University)',
      text: '友美和中明在台灣的學校學中文。每天早上八點上課，他們聽老師說中文，也用筆寫中文字。如果有不懂的問題，他們就問老師。中明喜歡說中文，友美喜歡寫字。',
      pinyin:
        'Yǒuměi hé Zhōngmíng zài Táiwān de xuéxiào xué Zhōngwén. Měitiān zǎoshang bā diǎn shàngkè, tāmen tīng lǎoshī shuō Zhōngwén, yě yòng bǐ xiě Zhōngwén zì. Rúguǒ yǒu bù dǒng de wèntí, tāmen jiù wèn lǎoshī. Zhōngmíng xǐhuān shuō Zhōngwén, Yǒuměi xǐhuān xiě zì.',
      eng: 'Tomomi and Zhongming study Chinese at a school in Taiwan. Every morning at 8 o\'clock they attend class, listen to the teacher speak Chinese, and use pens to write Chinese characters. If there is a question they don\'t understand, they ask the teacher. Zhongming likes speaking Chinese, and Tomomi likes writing characters.',
    },
    words: [
      { char: '大學', pinyin: 'dàxué', pos: 'N', eng: 'University / College', exZh: '我哥哥讀大學。', exPy: 'Wǒ gēge dú dàxué.', exEn: 'My older brother attends university.' },
      { char: '學校', pinyin: 'xuéxiào', pos: 'N', eng: 'School', exZh: '學校離我家很近。', exPy: 'Xuéxiào lí wǒ jiā hěn jìn.', exEn: 'The school is very close to my home.' },
      { char: '中文', pinyin: 'Zhōngwén', pos: 'N', eng: 'Chinese language', exZh: '我們都在學中文。', exPy: 'Wǒmen dōu zài xué Zhōngwén.', exEn: 'We are all learning Chinese.' },
      { char: '字', pinyin: 'zì', pos: 'N', eng: 'Character / Word', exZh: '這個中文字很漂亮。', exPy: 'Zhège Zhōngwén zì hěn piàoliang.', exEn: 'This Chinese character is very pretty.' },
      { char: '筆', pinyin: 'bǐ', pos: 'N', eng: 'Pen / Pencil / Writing brush', exZh: '我去買一枝筆。', exPy: 'Wǒ qù mǎi yì zhī bǐ.', exEn: 'I am going to buy a pen.' },
      { char: '學', pinyin: 'xué', pos: 'V', eng: 'To learn / To study', exZh: '我喜歡學中文。', exPy: 'Wǒ xǐhuān xué Zhōngwén.', exEn: 'I like learning Chinese.' },
      { char: '問', pinyin: 'wèn', pos: 'V', eng: 'To ask', exZh: '不懂可以問老師。', exPy: 'Bù dǒng kěyǐ wèn lǎoshī.', exEn: 'If you don\'t understand, you can ask the teacher.' },
      { char: '說', pinyin: 'shuō', pos: 'V', eng: 'To speak / To say', exZh: '他很會說中文。', exPy: 'Tā hěn huì shuō Zhōngwén.', exEn: 'He can speak Chinese very well.' },
      { char: '寫', pinyin: 'xiě', pos: 'V', eng: 'To write', exZh: '請用筆寫你的名字。', exPy: 'Qǐng yòng bǐ xiě nǐ de míngzi.', exEn: 'Please write your name with a pen.' },
      { char: '聽', pinyin: 'tīng', pos: 'V', eng: 'To listen', exZh: '上課要聽老師說話。', exPy: 'Shàngkè yào tīng lǎoshī shuōhuà.', exEn: 'In class, listen to the teacher speak.' },
      { char: '上課', pinyin: 'shàngkè', pos: 'V-sep', eng: 'To attend class / Go to class', exZh: '我們早上八點上課。', exPy: 'Wǒmen zǎoshang bā diǎn shàngkè.', exEn: 'We attend class at 8 AM.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Choose the Traditional Chinese characters for: <strong>shàngkè (to attend class)</strong>', options: ['上課', '下課', '上學', '上車'], correct: '上課' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>我們在大學學_______，用_______寫字。<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒmen zài dàxué xué _______, yòng _______ xiě zì.)</div></strong>', options: ['中文、筆 (Zhōngwén, bǐ)', '學校、書 (xuéxiào, shū)', '朋友、水 (péngyǒu, shuǐ)', '電話、錢 (diànhuà, qián)'], correct: '中文、筆 (Zhōngwén, bǐ)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>老師，請問這個字怎麼說、怎麼寫？<div class="text-emerald-600 font-medium text-sm mt-1">(Lǎoshī, qǐngwèn zhège zì zěnme shuō, zěnme xiě?)</div></strong>', options: ['Teacher, excuse me, how do we say and write this character?', 'Teacher, when do we start and finish class today?', 'Do you have a pen and a book for class?', 'I like listening to Chinese and writing characters.'], correct: 'Teacher, excuse me, how do we say and write this character?' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"I like studying Chinese at the university."</strong>', tiles: ['我喜歡 (wǒ xǐhuān)', '在大學 (zài dàxué)', '學 (xué)', '中文。(Zhōngwén.)'], correctOrder: ['我喜歡 (wǒ xǐhuān)', '在大學 (zài dàxué)', '學 (xué)', '中文。(Zhōngwén.)'] },
    ],
  },

  // 12. LEVEL A1 CHECKPOINT (End of School World: Novice to A1)
  {
    id: 'A1_Checkpoint',
    world: 'school',
    difficultyLabel: 'Novice–A1 基礎漢字 (4–12 畫)',
    isCheckpoint: true,
    section: 'LEVEL A1 (入門級)',
    sectionBadge: '⭐ A1 CHECKPOINT',
    sectionSub: 'Level A1 入門級里程碑驗收 (Shopping & Education Review)',
    name: 'A1 Checkpoint',
    title: 'Level A1 Milestone Review',
    ref: 'TOCFL Level A1 Checkpoint: Complete School World (Novice–A1) to unlock Candy World (A2–B1)',
    icon: '⭐',
    officialAudio: getStageOfficialAudioFolderUrl('A1_Checkpoint'),
    story: {
      title: 'A1 入門級綜合閱讀：校園與購物 (Campus & Shopping)',
      text: '友美在台灣的大學學中文。今天下課以後，她和中明去學校附近的商店買筆和中文書。一枝筆二十塊，一本書兩百塊，都很便宜。他們還買了一個大蛋糕給宜文，因為明天是宜文的生日！',
      pinyin:
        'Yǒuměi zài Táiwān de dàxué xué Zhōngwén. Jīntiān xiàkè yǐhòu, tā hé Zhōngmíng qù xuéxiào fùjìn de shāngdiàn mǎi bǐ hé Zhōngwén shū. Yì zhī bǐ èrshí kuài, yì běn shū liǎngbǎi kuài, dōu hěn piányí. Tāmen hái mǎi le yí gè dà dàngāo gěi Yíwén, yīnwèi míngtiān shì Yíwén de shēngrì!',
      eng: 'Tomomi studies Chinese at a university in Taiwan. After class today, she and Zhongming went to a shop near the school to buy pens and Chinese books. One pen is 20 dollars and one book is 200 dollars; both are very cheap. They also bought a big cake for Yiwen because tomorrow is Yiwen\'s birthday!',
    },
    words: [
      { char: '便宜', pinyin: 'piányí', pos: 'Vs', eng: 'Cheap / Inexpensive', exZh: '這枝筆二十塊，很便宜。', exPy: 'Zhè zhī bǐ èrshí kuài, hěn piányí.', exEn: 'This pen is 20 dollars, very cheap.' },
      { char: '大學', pinyin: 'dàxué', pos: 'N', eng: 'University', exZh: '她在台灣的大學學中文。', exPy: 'Tā zài Táiwān de dàxué xué Zhōngwén.', exEn: 'She studies Chinese at a university in Taiwan.' },
      { char: '多少', pinyin: 'duōshǎo', pos: 'Det', eng: 'How much / How many', exZh: '請問這本書多少錢？', exPy: 'Qǐngwèn zhè běn shū duōshǎo qián?', exEn: 'How much is this book?' },
      { char: '上課', pinyin: 'shàngkè', pos: 'V-sep', eng: 'To attend class', exZh: '我們每天早上八點上課。', exPy: 'Wǒmen měitiān zǎoshang bā diǎn shàngkè.', exEn: 'We attend class at 8 AM every day.' },
    ],
    questions: [
      { type: 'fill-blank', q: 'A1 Reading Check: <strong>一枝筆和一本書多少錢？<div class="text-emerald-600 font-medium text-sm mt-1">(Yì zhī bǐ hé yì běn shū duōshǎo qián?)</div></strong>', storyHintZh: '一枝筆二十塊，一本書兩百塊，都很便宜。', options: ['筆二十塊，書兩百塊 (bǐ 20 kuài, shū 200 kuài)', '筆兩百塊，書二十塊 (bǐ 200 kuài, shū 20 kuài)', '都是五十塊 (dōu shì 50 kuài)', '一共五百塊 (yígòng 500 kuài)'], correct: '筆二十塊，書兩百塊 (bǐ 20 kuài, shū 200 kuài)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>我們去學校附近的商店買筆和中文書。<div class="text-emerald-600 font-medium text-sm mt-1">(Wǒmen qù xuéxiào fùjìn de shāngdiàn mǎi bǐ hé Zhōngwén shū.)</div></strong>', options: ['We go to the shop near the school to buy pens and Chinese books.', 'We study Chinese books and write with pens in the classroom.', 'How much are the pens and Chinese books at the university?', 'The teacher gave us Chinese books and pens.'], correct: 'We go to the shop near the school to buy pens and Chinese books.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"One pen is twenty dollars, very cheap."</strong>', tiles: ['一枝筆 (yì zhī bǐ)', '二十塊，(èrshí kuài,)', '很 (hěn)', '便宜。(piányí.)'], correctOrder: ['一枝筆 (yì zhī bǐ)', '二十塊，(èrshí kuài,)', '很 (hěn)', '便宜。(piányí.)'] },
    ],
  },

  // =========================================================================
  // WORLD 2: 🍬 CANDY KINGDOM (LEVEL A2 TO LEVEL B1 — HARDER TRADITIONAL HANZI)
  // =========================================================================

  // 13. LEVEL A2: Stage 1 Traditional Culture, Exhibitions & Museums
  {
    id: 'A2_Stage1',
    world: 'candy',
    difficultyLabel: 'A2 進階繁體字 (14–25 畫：藝、覽、觀、豐)',
    section: 'LEVEL A2 (基礎級 · 進階漢字)',
    sectionBadge: '🍬 LEVEL A2',
    sectionSub: '第五課 藝術展覽與傳統文化 (Lesson 5: Art Exhibitions & Traditional Culture)',
    name: 'A2: Stage 1',
    title: 'Art Exhibitions & Traditional Culture',
    ref: 'TOCFL Band A2 (Harder Traditional Characters): 傳統、藝術、展覽、參觀、博物館、豐富、欣賞',
    icon: '🎨',
    officialAudio: getStageOfficialAudioFolderUrl('A2_Stage1'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，週末故宮博物院有臺灣傳統藝術展覽，妳想一起去參觀嗎？', py: 'Yǒuměi, zhōumò Gùgōng Bówùyuàn yǒu Táiwān chuántǒng yìshù zhǎnlǎn, nǐ xiǎng yìqǐ qù cānguān ma?', en: 'Tomomi, this weekend the National Palace Museum has a Taiwanese traditional art exhibition; would you like to visit it together?' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '太棒了！我以前就聽說那裡的歷史文物非常豐富，一直很想親自去欣賞。', py: 'Tài bàng le! Wǒ yǐqián jiù tīngshuō nàlǐ de lìshǐ wénwù fēicháng fēngfù, yìzhí hěn xiǎng qīnzì qù xīnshǎng.', en: 'Awesome! I heard before that the historical artifacts there are very rich, and I have always wanted to appreciate them in person.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '展覽的內容一定很精彩，我們星期六早上九點在博物館門口集合吧！', py: 'Zhǎnlǎn de nèiróng yídìng hěn jīngcǎi, wǒmen xīngqīliù zǎoshang jiǔ diǎn zài bówùguǎn ménkǒu jíhé ba!', en: 'The exhibition content will surely be wonderful; let\'s meet at the museum entrance at 9 AM on Saturday!' },
    ],
    story: {
      title: '參觀故宮博物館與藝術展覽 (Visiting the Museum & Art Exhibition)',
      text: '臺灣保存了非常豐富的傳統文化與歷史藝術。這個週末，宜文帶友美和中明去參觀著名的博物館。展覽裡有古代的書法、繪畫與精緻的瓷器。雖然這些繁體字的筆畫比較複雜，可是透過導覽員的介紹，他們深刻體會到傳統藝術的美麗與價值。',
      pinyin:
        'Táiwān bǎocún le fēicháng fēngfù de chuántǒng wénhuà yǔ lìshǐ yìshù. Zhège zhōumò, Yíwén dài Yǒuměi hé Zhōngmíng qù cānguān zhùmíng de bówùguǎn. Zhǎnlǎn lǐ yǒu gǔdài de shūfǎ, huìhuà yǔ jīngzhì de cíqì. Suīrán zhèxiē fántǐzì de bǐhuà bǐjiào fùzá, kěshì tòuguò dǎolǎnyuán de jièshào, tāmen shēnkè tǐhuì dào chuántǒng yìshù de měilì yǔ jiàzhí.',
      eng: 'Taiwan preserves a very rich traditional culture and historical art. This weekend, Yiwen took Tomomi and Zhongming to visit a famous museum. In the exhibition there were ancient calligraphy, paintings, and exquisite porcelain. Although the strokes of these Traditional Chinese characters are relatively complex, through the tour guide\'s introduction, they deeply appreciated the beauty and value of traditional art.',
    },
    words: [
      { char: '傳統', pinyin: 'chuántǒng', pos: 'N / Vs', eng: 'Tradition / Traditional (傳 13畫 · 統 12畫)', exZh: '臺灣保存了豐富的傳統文化。', exPy: 'Táiwān bǎocún le fēngfù de chuántǒng wénhuà.', exEn: 'Taiwan preserves rich traditional culture.' },
      { char: '藝術', pinyin: 'yìshù', pos: 'N', eng: 'Art / Fine arts (藝 18畫 · 術 11畫)', exZh: '她對傳統藝術非常有興趣。', exPy: 'Tā duì chuántǒng yìshù fēicháng yǒu xìngqù.', exEn: 'She is very interested in traditional art.' },
      { char: '展覽', pinyin: 'zhǎnlǎn', pos: 'N / V', eng: 'Exhibition / To exhibit (展 10畫 · 覽 21畫)', exZh: '週末我們去看藝術展覽。', exPy: 'Zhōumò wǒmen qù kàn yìshù zhǎnlǎn.', exEn: 'We are going to see an art exhibition this weekend.' },
      { char: '參觀', pinyin: 'cānguān', pos: 'V', eng: 'To visit / To tour (參 11畫 · 觀 25畫)', exZh: '許多外國旅客來參觀故宮。', exPy: 'Xǔduō wàiguó lǚkè lái cānguān Gùgōng.', exEn: 'Many foreign tourists come to visit the National Palace Museum.' },
      { char: '博物館', pinyin: 'bówùguǎn', pos: 'N', eng: 'Museum (博 12畫 · 物 8畫 · 館 16畫)', exZh: '這座博物館的歷史非常悠久。', exPy: 'Zhè zuò bówùguǎn de lìshǐ fēicháng yōujiǔ.', exEn: 'This museum has a very long history.' },
      { char: '豐富', pinyin: 'fēngfù', pos: 'Vs', eng: 'Rich / Abundant / Plentiful (豐 18畫 · 富 12畫)', exZh: '這本書的內容非常豐富。', exPy: 'Zhè běn shū de nèiróng fēicháng fēngfù.', exEn: 'The content of this book is very rich.' },
      { char: '欣賞', pinyin: 'xīnshǎng', pos: 'V', eng: 'To appreciate / To enjoy (欣 8畫 · 賞 15畫)', exZh: '我們一起去欣賞音樂會與畫展。', exPy: 'Wǒmen yìqǐ qù xīnshǎng yīnyuèhuì yǔ huàzhǎn.', exEn: 'Let\'s go appreciate the concert and painting exhibition together.' },
      { char: '精彩', pinyin: 'jīngcǎi', pos: 'Vs', eng: 'Wonderful / Brilliant / Splendid (精 14畫 · 彩 11畫)', exZh: '今天的表演真是太精彩了！', exPy: 'Jīntiān de biǎoyǎn zhēn shì tài jīngcǎi le!', exEn: 'Today\'s performance was truly wonderful!' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Advanced Character Check: Choose the Traditional Chinese characters for <strong>zhǎnlǎn (exhibition)</strong>:', options: ['展覽', '參觀', '藝術', '傳統'], correct: '展覽' },
      { type: 'fill-blank', q: 'Fill in the complex characters: <strong>週末我們去_______故宮博物院的_______藝術展覽。</strong>', options: ['參觀、傳統 (cānguān, chuántǒng)', '欣賞、便宜 (xīnshǎng, piányí)', '展覽、簡單 (zhǎnlǎn, jiǎndān)', '運動、醫院 (yùndòng, yīyuàn)'], correct: '參觀、傳統 (cānguān, chuántǒng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>這座博物館保存了非常豐富的歷史與傳統藝術。</strong>', options: ['This museum preserves very rich history and traditional art.', 'This school library has many cheap Chinese books.', 'We waited a long time at the museum entrance.', 'Do you know how to write these traditional characters?'], correct: 'This museum preserves very rich history and traditional art.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"We went to visit the traditional art exhibition."</strong>', tiles: ['我們 (wǒmen)', '去參觀 (qù cānguān)', '傳統藝術 (chuántǒng yìshù)', '展覽。(zhǎnlǎn.)'], correctOrder: ['我們 (wǒmen)', '去參觀 (qù cānguān)', '傳統藝術 (chuántǒng yìshù)', '展覽。(zhǎnlǎn.)'] },
    ],
  },

  // 14. LEVEL A2: Stage 2 Transportation, Environment & Sustainability
  {
    id: 'A2_Stage2',
    world: 'candy',
    difficultyLabel: 'A2 進階繁體字 (15–21 畫：環、境、護、繼、續)',
    section: 'LEVEL A2 (基礎級 · 進階漢字)',
    sectionBadge: '🍬 LEVEL A2',
    sectionSub: '第六課 大眾運輸與環境保護 (Lesson 6: Public Transit & Environmental Protection)',
    name: 'A2: Stage 2',
    title: 'Transportation & Environmental Protection',
    ref: 'TOCFL Band A2 (Harder Traditional Characters): 環境、保護、選擇、繼續、減少、污染、公共汽車',
    icon: '🚌',
    officialAudio: getStageOfficialAudioFolderUrl('A2_Stage2'),
    dialogue: [
      { speaker: '友美', cls: 'speaker-tomomi', zh: '宜文，為了保護自然環境，我們今天出門選擇搭公共汽車或捷運，不要開車好嗎？', py: 'Yíwén, wèile bǎohù zìrán huánjìng, wǒmen jīntiān chūmén xuǎnzé dā gōnggòng qìchē huò jiéyùn, bú yào kāichē hǎo ma?', en: 'Yiwen, in order to protect the natural environment, let\'s choose to take the public bus or MRT today instead of driving, okay?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我完全贊成！搭乘大眾運輸工具不但方便，還能減少空氣污染。', py: 'Wǒ wánquán zànchéng! Dāchéng dàzhòng yùnshū gōngjù búdàn fāngbiàn, hái néng jiǎnshǎo kōngqì wūrǎn.', en: 'I completely agree! Taking public transportation is not only convenient, it also reduces air pollution.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '而且我們自備環保杯買飲料，繼續保持愛護地球的好習慣！', py: 'Érqiě wǒmen zìbèi huánbǎobēi mǎi yǐnliào, jìxù bǎochí àihù dìqiú de hǎo xíguàn!', en: 'Plus we bring our own eco-cups when buying drinks, continuing to keep up good habits that care for the Earth!' },
    ],
    story: {
      title: '綠色交通與環境保護 (Green Transit & Environmental Protection)',
      text: '近年來，臺灣非常重視環境保護。在臺北旅行的時候，大多數市民都會選擇搭乘捷運或公共汽車，減少自己開車造成的空氣污染。去買珍珠奶茶的時候，如果自己帶環保杯，商店還會折價五塊錢。大家一起繼續努力，讓生活環境變得更乾淨、更美麗。',
      pinyin:
        'Jìnnián lái, Táiwān fēicháng zhòngshì huánjìng bǎohù. Zài Táiběi lǚxíng de shíhou, dàduōshù shìmín dōu huì xuǎnzé dāchéng jiéyùn huò gōnggòng qìchē, jiǎnshǎo zìjǐ kāichē zàochéng de kōngqì wūrǎn. Qù mǎi zhēnzhū nǎichá de shíhou, rúguǒ zìjǐ dài huánbǎobēi, shāngdiàn hái huì zhéjià wǔ kuài qián. Dàjiā yìqǐ jìxù nǔlì, ràng shēnghuó huánjìng biànde gèng gānjìng, gèng měilì.',
      eng: 'In recent years, Taiwan has placed great emphasis on environmental protection. When traveling in Taipei, most citizens choose to take the MRT or public bus to reduce the air pollution caused by driving. When buying bubble milk tea, if you bring your own reusable cup, shops even give a 5-dollar discount. Everyone continues working hard together to make the living environment cleaner and more beautiful.',
    },
    words: [
      { char: '環境', pinyin: 'huánjìng', pos: 'N', eng: 'Environment / Surroundings (環 17畫 · 境 14畫)', exZh: '我們應該共同保護自然環境。', exPy: 'Wǒmen yīnggāi gòngtóng bǎohù zìrán huánjìng.', exEn: 'We should protect the natural environment together.' },
      { char: '保護', pinyin: 'bǎohù', pos: 'V', eng: 'To protect / To safeguard (保 9畫 · 護 20畫)', exZh: '保護地球是每個人的責任。', exPy: 'Bǎohù dìqiú shì měi gè rén de zérèn.', exEn: 'Protecting the Earth is everyone\'s responsibility.' },
      { char: '選擇', pinyin: 'xuǎnzé', pos: 'V / N', eng: 'To choose / Choice (選 16畫 · 擇 16畫)', exZh: '越來越多人選擇搭乘大眾運輸。', exPy: 'Yuèláiyuè duō rén xuǎnzé dāchéng dàzhòng yùnshū.', exEn: 'More and more people choose to take public transit.' },
      { char: '繼續', pinyin: 'jìxù', pos: 'V', eng: 'To continue / To carry on (繼 20畫 · 續 21畫)', exZh: '休息十分鐘以後，我們繼續上課。', exPy: 'Xiūxí shí fēnzhōng yǐhòu, wǒmen jìxù shàngkè.', exEn: 'After resting for ten minutes, we will continue class.' },
      { char: '減少', pinyin: 'jiǎnshǎo', pos: 'V', eng: 'To reduce / To decrease (減 12畫 · 少 4畫)', exZh: '坐公車可以減少空氣污染。', exPy: 'Zuò gōngchē kěyǐ jiǎnshǎo kōngqì wūrǎn.', exEn: 'Taking the bus can reduce air pollution.' },
      { char: '污染', pinyin: 'wūrǎn', pos: 'N / V', eng: 'Pollution / To pollute (污 6畫 · 染 9畫)', exZh: '工廠排放的廢氣會造成環境污染。', exPy: 'Gōngchǎng páifàng de fèiqì huì zàochéng huánjìng wūrǎn.', exEn: 'Exhaust emitted by factories causes environmental pollution.' },
      { char: '公共汽車', pinyin: 'gōnggòng qìchē', pos: 'N', eng: 'Public bus (汽 7畫 · 車 7畫)', exZh: '從這裡搭公共汽車非常方便。', exPy: 'Cóng zhèlǐ dā gōnggòng qìchē fēicháng fāngbiàn.', exEn: 'Taking the public bus from here is very convenient.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>jìxù (to continue — 41 total strokes)</strong>:', options: ['繼續', '選擇', '保護', '環境'], correct: '繼續' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>為了_______自然_______，我們選擇搭公共汽車。</strong>', options: ['保護、環境 (bǎohù, huánjìng)', '繼續、污染 (jìxù, wūrǎn)', '參觀、展覽 (cānguān, zhǎnlǎn)', '減少、時間 (jiǎnshǎo, shíjiān)'], correct: '保護、環境 (bǎohù, huánjìng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>搭乘公共汽車不但方便，還能減少空氣污染。</strong>', options: ['Taking the public bus is not only convenient, it can also reduce air pollution.', 'Driving a car to the museum is faster than taking the public bus.', 'We need to continue studying Chinese characters every morning.', 'Where is the nearest public bus stop from here?'], correct: 'Taking the public bus is not only convenient, it can also reduce air pollution.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"We should protect the natural environment together."</strong>', tiles: ['我們應該 (wǒmen yīnggāi)', '共同 (gòngtóng)', '保護 (bǎohù)', '自然環境。(zìrán huánjìng.)'], correctOrder: ['我們應該 (wǒmen yīnggāi)', '共同 (gòngtóng)', '保護 (bǎohù)', '自然環境。(zìrán huánjìng.)'] },
    ],
  },

  // 15. LEVEL A2: Stage 3 Healthcare, Exercise & Well-being
  {
    id: 'A2_Stage3',
    world: 'candy',
    difficultyLabel: 'A2 進階繁體字 (15–18 畫：醫、檢、鍛、鍊、複、雜)',
    section: 'LEVEL A2 (基礎級 · 進階漢字)',
    sectionBadge: '🍬 LEVEL A2',
    sectionSub: '第七課 醫療健康與規律鍛鍊 (Lesson 7: Healthcare & Regular Exercise)',
    name: 'A2: Stage 3',
    title: 'Healthcare, Exercise & Well-Being',
    ref: 'TOCFL Band A2 (Harder Traditional Characters): 醫院、檢查、健康、鍛鍊、壓力、複雜、休息',
    icon: '🏥',
    officialAudio: getStageOfficialAudioFolderUrl('A2_Stage3'),
    dialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，這學期的功課比較複雜，妳如果覺得壓力太大，一定要多休息。', py: 'Yǒuměi, zhè xuéqī de gōngkè bǐjiào fùzá, nǐ rúguǒ juéde yālì tài dà, yídìng yào duō xiūxí.', en: 'Tomomi, this semester\'s coursework is relatively complex; if you feel too much stress, you must rest more.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '謝謝中明！我上個星期去醫院做健康檢查，醫生也建議我每天運動鍛鍊身體。', py: 'Xièxie Zhōngmíng! Wǒ shàng gè xīngqī qù yīyuàn zuò jiànkāng jiǎnchá, yīshēng yě jiànyì wǒ měitiān yùndòng duànliàn shēntǐ.', en: 'Thank you Zhongming! Last week I went to the hospital for a health checkup, and the doctor also advised me to exercise and train my body every day.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '那我們每天下午五點去學校操場慢跑，一起保持身體健康吧！', py: 'Nà wǒmen měitiān xiàwǔ wǔ diǎn qù xuéxiào cāochǎng mànpǎo, yìqǐ bǎochí shēntǐ jiànkāng ba!', en: 'Then let\'s go jogging at the school track at 5 PM every day and stay healthy together!' },
    ],
    story: {
      title: '健康檢查與運動鍛鍊 (Health Checkups & Physical Exercise)',
      text: '現代學生的生活往往很忙碌，課業內容也越來越複雜。為了避免壓力影響睡眠，中明跟友美每個星期都會去體育館鍛鍊身體三次。除此之外，學校每年也會安排學生到醫院做詳細的健康檢查。醫生提醒大家：規律運動、均衡飲食與充足休息，才是維持健康的最佳方法。',
      pinyin:
        'Xiàndài xuésheng de shēnghuó wǎngwǎng hěn mánglù, kèyè nèiróng yě yuèláiyuè fùzá. Wèile bìmiǎn yālì yǐngxiǎng shuìmián, Zhōngmíng gēn Yǒuměi měi gè xīngqī dōu huì qù tǐyùguǎn duànliàn shēntǐ sān cì. Chúcǐ zhīwài, xuéxiào měinián yě huì ānpái xuésheng dào yīyuàn zuò xiángxì de jiànkāng jiǎnchá. Yīshēng tíxǐng dàjiā: guīlǜ yùndòng, jūnhéng yǐnshí yǔ chōngzú xiūxí, cái shì wéichí jiànkāng de zuìjiā fāngfǎ.',
      eng: 'Modern students\' lives are often busy, and coursework is increasingly complex. To prevent stress from affecting their sleep, Zhongming and Tomomi go to the gymnasium three times a week to train their bodies. In addition, the school arranges for students to go to the hospital for a detailed health checkup every year. The doctor reminds everyone: regular exercise, a balanced diet, and sufficient rest are the best ways to maintain health.',
    },
    words: [
      { char: '醫院', pinyin: 'yīyuàn', pos: 'N', eng: 'Hospital (醫 18畫 · 院 9畫)', exZh: '他去醫院做身體健康檢查。', exPy: 'Tā qù yīyuàn zuò shēntǐ jiànkāng jiǎnchá.', exEn: 'He went to the hospital for a physical health checkup.' },
      { char: '檢查', pinyin: 'jiǎnchá', pos: 'V / N', eng: 'To examine / Checkup / Inspection (檢 17畫 · 查 9畫)', exZh: '交作業以前要仔細檢查一次。', exPy: 'Jiāo zuòyè yǐqián yào zǐxì jiǎnchá yí cì.', exEn: 'Check carefully once before handing in homework.' },
      { char: '鍛鍊', pinyin: 'duànliàn', pos: 'V', eng: 'To exercise / To temper / To train (鍛 17畫 · 鍊 17畫)', exZh: '每天慢跑可以鍛鍊身體。', exPy: 'Měitiān mànpǎo kěyǐ duànliàn shēntǐ.', exEn: 'Jogging every day can train the body.' },
      { char: '複雜', pinyin: 'fùzá', pos: 'Vs', eng: 'Complex / Complicated (複 14畫 · 雜 18畫)', exZh: '這個繁體字的結構比較複雜。', exPy: 'Zhège fántǐzì de jiégòu bǐjiào fùzá.', exEn: 'The structure of this Traditional Chinese character is quite complex.' },
      { char: '壓力', pinyin: 'yālì', pos: 'N', eng: 'Stress / Pressure (壓 17畫 · 力 2畫)', exZh: '運動可以幫助我們減輕壓力。', exPy: 'Yùndòng kěyǐ bāngzhù wǒmen jiǎnqīng yālì.', exEn: 'Exercise can help us relieve stress.' },
      { char: '健康', pinyin: 'jiànkāng', pos: 'Vs / N', eng: 'Healthy / Health (健 11畫 · 康 11畫)', exZh: '身體健康比什麼都重要。', exPy: 'Shēntǐ jiànkāng bǐ shénme dōu zhòngyào.', exEn: 'Physical health is more important than anything.' },
      { char: '運動', pinyin: 'yùndòng', pos: 'V / N', eng: 'To exercise / Sports (運 13畫 · 動 11畫)', exZh: '你週末喜歡做什麼運動？', exPy: 'Nǐ zhōumò xǐhuān zuò shénme yùndòng?', exEn: 'What sports do you like to do on weekends?' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>duànliàn (to exercise / train — 34 total strokes)</strong>:', options: ['鍛鍊', '檢查', '複雜', '醫院'], correct: '鍛鍊' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>我上星期去_______做健康_______，醫生建議我多運動。</strong>', options: ['醫院、檢查 (yīyuàn, jiǎnchá)', '博物館、展覽 (bówùguǎn, zhǎnlǎn)', '餐廳、保護 (cāntīng, bǎohù)', '學校、污染 (xuéxiào, wūrǎn)'], correct: '醫院、檢查 (yīyuàn, jiǎnchá)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>雖然這些繁體字比較複雜，可是每天練習就會寫得很漂亮。</strong>', options: ['Although these Traditional characters are quite complex, practicing daily will make your writing beautiful.', 'Because the hospital checkup is complicated, you should rest more.', 'Exercising every afternoon helps reduce study stress.', 'This book has very simple characters and short sentences.'], correct: 'Although these Traditional characters are quite complex, practicing daily will make your writing beautiful.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Jogging every day can train the body."</strong>', tiles: ['每天 (měitiān)', '慢跑 (mànpǎo)', '可以 (kěyǐ)', '鍛鍊身體。(duànliàn shēntǐ.)'], correctOrder: ['每天 (měitiān)', '慢跑 (mànpǎo)', '可以 (kěyǐ)', '鍛鍊身體。(duànliàn shēntǐ.)'] },
    ],
  },

  // 16. LEVEL A2 CHECKPOINT (BAND A MASTERY EXAM)
  {
    id: 'A2_Checkpoint',
    world: 'candy',
    difficultyLabel: 'Band A (A2) 進階繁體字總驗收',
    isCheckpoint: true,
    section: 'LEVEL A2 (基礎級 · 進階漢字)',
    sectionBadge: '🏅 A2 CHECKPOINT',
    sectionSub: 'Band A (A2) 基礎級進階漢字總驗收 (A2 Advanced Hanzi Checkpoint)',
    name: 'A2 Checkpoint',
    title: 'TOCFL Level A2 Advanced Hanzi Review',
    ref: 'Comprehensive Level A2 Review: Culture, Environment & Healthcare',
    icon: '🏅',
    officialAudio: getStageOfficialAudioFolderUrl('A2_Checkpoint'),
    story: {
      title: 'A2 進階繁體字綜合短文 (A2 Comprehensive Reading)',
      text: '來臺灣讀書以後，友美不僅學會了欣賞傳統藝術與博物館展覽，也養成了保護自然環境的好習慣。她每天選擇搭乘公共汽車去上課，減少空氣污染。雖然A2階段的繁體字筆畫變得比較複雜，但是她每天堅持練習，並且透過規律運動鍛鍊身體、減輕壓力。',
      pinyin:
        'Lái Táiwān dúshū yǐhòu, Yǒuměi bùjǐn xuéhuì le xīnshǎng chuántǒng yìshù yǔ bówùguǎn zhǎnlǎn, yě yǎngchéng le bǎohù zìrán huánjìng de hǎo xíguàn. Tā měitiān xuǎnzé dāchéng gōnggòng qìchē qù shàngkè, jiǎnshǎo kōngqì wūrǎn. Suīrán A2 jiēduàn de fántǐzì bǐhuà biànde bǐjiào fùzá, dànshì tā měitiān jiānchí liànxí, bìngqiě tòuguò guīlǜ yùndòng duànliàn shēntǐ, jiǎnqīng yālì.',
      eng: 'After coming to Taiwan to study, Tomomi not only learned to appreciate traditional art and museum exhibitions, she also developed the good habit of protecting the natural environment. Every day she chooses to take the public bus to class to reduce air pollution. Although Traditional Chinese characters at the A2 stage have more complex strokes, she persists in practicing daily and relieves stress through regular exercise.',
    },
    words: [
      { char: '展覽', pinyin: 'zhǎnlǎn', pos: 'N / V', eng: 'Exhibition (31 strokes)', exZh: '我們去參觀傳統藝術展覽。', exPy: 'Wǒmen qù cānguān chuántǒng yìshù zhǎnlǎn.', exEn: 'We went to visit the traditional art exhibition.' },
      { char: '環境', pinyin: 'huánjìng', pos: 'N', eng: 'Environment (31 strokes)', exZh: '大家都應該保護自然環境。', exPy: 'Dàjiā dōu yīnggāi bǎohù zìrán huánjìng.', exEn: 'Everyone should protect the natural environment.' },
      { char: '鍛鍊', pinyin: 'duànliàn', pos: 'V', eng: 'To exercise / train (34 strokes)', exZh: '規律運動可以鍛鍊身體。', exPy: 'Guīlǜ yùndòng kěyǐ duànliàn shēntǐ.', exEn: 'Regular exercise trains the body.' },
      { char: '複雜', pinyin: 'fùzá', pos: 'Vs', eng: 'Complex / Complicated (32 strokes)', exZh: '這些繁體字的筆畫比較複雜。', exPy: 'Zhèxiē fántǐzì de bǐhuà bǐjiào fùzá.', exEn: 'The strokes of these Traditional characters are quite complex.' },
    ],
    questions: [
      { type: 'fill-blank', q: 'A2 Mastery Check: <strong>友美每天選擇搭公共汽車去上課，是為了_______自然_______。</strong>', options: ['保護、環境 (bǎohù, huánjìng)', '參觀、展覽 (cānguān, zhǎnlǎn)', '檢查、醫院 (jiǎnchá, yīyuàn)', '鍛鍊、壓力 (duànliàn, yālì)'], correct: '保護、環境 (bǎohù, huánjìng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>她透過規律運動鍛鍊身體、減輕壓力。</strong>', options: ['She trains her body and relieves stress through regular exercise.', 'She went to the museum to appreciate traditional art.', 'Taking public transportation reduces air pollution.', 'The doctor examined her health at the hospital.'], correct: 'She trains her body and relieves stress through regular exercise.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"We went to visit the traditional art exhibition."</strong>', tiles: ['我們 (wǒmen)', '去參觀 (qù cānguān)', '傳統藝術 (chuántǒng yìshù)', '展覽。(zhǎnlǎn.)'], correctOrder: ['我們 (wǒmen)', '去參觀 (qù cānguān)', '傳統藝術 (chuántǒng yìshù)', '展覽。(zhǎnlǎn.)'] },
    ],
  },

  // 17. LEVEL B1: Stage 1 Taiwanese Culinary Culture & Hospitality
  {
    id: 'B1_Stage1',
    world: 'candy',
    difficultyLabel: 'B1 進階繁體字 (16–25 畫：餐、廳、薦、讚、賞、禮)',
    section: 'LEVEL B1 (進階級 · 繁體詞彙)',
    sectionBadge: '🍬 LEVEL B1',
    sectionSub: '第八課 臺灣飲食文化與待客之道 (Lesson 8: Taiwanese Culinary Culture & Hospitality)',
    name: 'B1: Stage 1',
    title: 'Culinary Culture & Hospitality',
    ref: 'TOCFL Band B1 (Harder Traditional Characters): 餐廳、推薦、讚賞、邀請、禮貌、酸甜苦辣、招牌菜',
    icon: '🍜',
    officialAudio: getStageOfficialAudioFolderUrl('B1_Stage1'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '歡迎兩位！這家傳統餐廳的招牌菜遠近馳名，我特別推薦你們嚐嚐看。', py: 'Huānyíng liǎng wèi! Zhè jiā chuántǒng cāntīng de zhāopáicài yuǎnjìn-chímíng, wǒ tèbié tuījiàn nǐmen chángchang kàn.', en: 'Welcome both of you! The signature dishes of this traditional restaurant are famous far and wide; I specially recommend you try them.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '謝謝宜文熱情的邀請！這道料理融合了酸甜苦辣各種味道，真是令人讚賞！', py: 'Xièxie Yíwén rèqíng de yāoqǐng! Zhè dào liàolǐ rónghé le suāntián-kǔlà gèzhǒng wèidào, zhēn shì lìngrén zànshǎng!', en: 'Thank you for Yiwen\'s warm invitation! This dish blends sour, sweet, bitter, and spicy flavors—truly worthy of praise!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '服務生也很有禮貌，難怪每天都有這麼多顧客慕名而來。', py: 'Fúwùshēng yě hěn yǒu lǐmào, nánguài měitiān dōu yǒu zhème duō gùkè mùmíng-érlái.', en: 'The servers are also very polite; no wonder so many customers come here drawn by its reputation every day.' },
    ],
    story: {
      title: '臺灣餐廳的熱情待客之道 (Hospitality in Taiwanese Restaurants)',
      text: '臺灣的飲食文化非常多元。週末中午，宜文誠摯地邀請友美和中明到一家歷史悠久的餐廳聚餐。宜文向他們推薦了小籠包、紅燒牛肉麵與高山烏龍茶。友美品嚐以後讚不絕口，對廚師精湛的手藝表示高度讚賞。這頓豐盛的午餐不僅填飽了肚子，更拉近了彼此的友誼。',
      pinyin:
        'Táiwān de yǐnshí wénhuà fēicháng duōyuán. Zhōumò zhōngwǔ, Yíwén chéngzhì de yāoqǐng Yǒuměi hé Zhōngmíng dào yì jiā lìshǐ yōujiǔ de cāntīng jùcān. Yíwén xiàng tāmen tuījiàn le xiǎolóngbāo, hóngshāo niúròumiàn yǔ gāoshān wūlóngchá. Yǒuměi pǐncháng yǐhòu zànbùjuékǒu, duì chúshī jīngzhàn de shǒuyì biǎoshì gāodù zànshǎng. Zhè dùn fēngshèng de wǔcān bùjǐn tiánbǎo le dùzi, gèng lājìn le bǐcǐ de yǒuyì.',
      eng: 'Taiwan\'s culinary culture is remarkably diverse. At noon on the weekend, Yiwen sincerely invited Tomomi and Zhongming to dine at a restaurant with a long history. Yiwen recommended xiaolongbao, braised beef noodles, and high-mountain oolong tea. After tasting them, Tomomi was full of praise and expressed high admiration for the chef\'s exquisite craftsmanship.',
    },
    words: [
      { char: '餐廳', pinyin: 'cāntīng', pos: 'N', eng: 'Restaurant / Dining hall (餐 16畫 · 廳 25畫 = 41畫)', exZh: '這家餐廳的環境非常優雅。', exPy: 'Zhè jiā cāntīng de huánjìng fēicháng yōuyǎ.', exEn: 'The atmosphere of this restaurant is very elegant.' },
      { char: '推薦', pinyin: 'tuījiàn', pos: 'V', eng: 'To recommend (推 11畫 · 薦 16畫)', exZh: '請你推薦幾道臺灣特色料理。', exPy: 'Qǐng nǐ tuījiàn jǐ dào Táiwān tèsè liàolǐ.', exEn: 'Please recommend a few Taiwanese specialty dishes.' },
      { char: '讚賞', pinyin: 'zànshǎng', pos: 'V / N', eng: 'To praise / Admiration (讚 26畫 · 賞 15畫)', exZh: '廚師的手藝獲得大家一致讚賞。', exPy: 'Chúshī de shǒuyì huòdé dàjiā yízhì zànshǎng.', exEn: 'The chef\'s skill won unanimous praise from everyone.' },
      { char: '邀請', pinyin: 'yāoqǐng', pos: 'V / N', eng: 'To invite / Invitation (邀 17畫 · 請 15畫)', exZh: '感謝你熱情的邀請！', exPy: 'Gǎnxiè nǐ rèqíng de yāoqǐng!', exEn: 'Thank you for your warm invitation!' },
      { char: '禮貌', pinyin: 'lǐmào', pos: 'N / Vs', eng: 'Politeness / Courteous (禮 17畫 · 貌 14畫)', exZh: '對待長輩與朋友都要有禮貌。', exPy: 'Duìdài zhǎngbèi yǔ péngyǒu dōu yào yǒu lǐmào.', exEn: 'We should be polite toward elders and friends.' },
      { char: '酸甜苦辣', pinyin: 'suāntián-kǔlà', pos: 'Idiom', eng: 'Sour, sweet, bitter, spicy (joys and sorrows of life)', exZh: '這道菜融合了酸甜苦辣，層次豐富。', exPy: 'Zhè dào cài rónghé le suāntián-kǔlà, céngcì fēngfù.', exEn: 'This dish blends sour, sweet, bitter, and spicy flavors in rich layers.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>cāntīng (restaurant — 廳 has 25 strokes!)</strong>:', options: ['餐廳', '展覽', '醫院', '學校'], correct: '餐廳' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>謝謝妳熱情的_______，這家餐廳的招牌菜真是令人_______！</strong>', options: ['邀請、讚賞 (yāoqǐng, zànshǎng)', '檢查、保護 (jiǎnchá, bǎohù)', '減少、污染 (jiǎnshǎo, wūrǎn)', '運動、鍛鍊 (yùndòng, duànliàn)'], correct: '邀請、讚賞 (yāoqǐng, zànshǎng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>請你向我們推薦幾道這家餐廳的特色料理。</strong>', options: ['Please recommend to us a few specialty dishes of this restaurant.', 'How many people are in your party at the restaurant today?', 'We cooked Japanese food at home to treat our friends.', 'The servers at this restaurant are very polite and friendly.'], correct: 'Please recommend to us a few specialty dishes of this restaurant.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"The chef\'s skill won praise from everyone."</strong>', tiles: ['廚師的手藝 (chúshī de shǒuyì)', '獲得 (huòdé)', '大家一致 (dàjiā yízhì)', '讚賞。(zànshǎng.)'], correctOrder: ['廚師的手藝 (chúshī de shǒuyì)', '獲得 (huòdé)', '大家一致 (dàjiā yízhì)', '讚賞。(zànshǎng.)'] },
    ],
  },

  // 18. LEVEL B1: Stage 2 Modern Education, Experience & Critical Thinking
  {
    id: 'B1_Stage2',
    world: 'candy',
    difficultyLabel: 'B1 進階繁體字 (15–23 畫：驗、響、難、嚴、勵)',
    section: 'LEVEL B1 (進階級 · 繁體詞彙)',
    sectionBadge: '🍬 LEVEL B1',
    sectionSub: '第九課 獨立思考、經驗與求學態度 (Lesson 9: Critical Thinking, Experience & Study Attitude)',
    name: 'B1: Stage 2',
    title: 'Critical Thinking, Experience & Attitude',
    ref: 'TOCFL Band B1 (Harder Traditional Characters): 討論、經驗、影響、困難、態度、嚴格、鼓勵',
    icon: '💡',
    officialAudio: getStageOfficialAudioFolderUrl('B1_Stage2'),
    dialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，陳教授雖然對我們的報告要求很嚴格，但是他總是鼓勵我們獨立思考。', py: 'Yǒuměi, Chén jiàoshòu suīrán duì wǒmen de bàogào yāoqiú hěn yángé, dànshì tā zǒngshì gǔlì wǒmen dúlì sīkǎo.', en: 'Tomomi, although Professor Chen is very strict with our reports, he always encourages us to think independently.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '沒錯！透過分組討論，我們可以交換彼此的學習經驗，克服寫作上的困難。', py: 'Méicuò! Tòuguò fēnzǔ tǎolùn, wǒmen kěyǐ jiāohuàn bǐcǐ de xuéxí jīngyàn, kèfú xiězuò shàng de kùnnán.', en: 'That\'s right! Through group discussions, we can exchange our learning experiences and overcome difficulties in writing.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '積極的學習態度對未來有很大的影響，我們一起繼續加油！', py: 'Jījí de xuéxí tàidù duì wèilái yǒu hěn dà de yǐngxiǎng, wǒmen yìqǐ jìxù jiāyóu!', en: 'A positive learning attitude has a great impact on the future; let\'s keep working hard together!' },
    ],
    story: {
      title: '分組討論與寶貴經驗 (Group Discussions & Valuable Experience)',
      text: '在大學的高階中文課裡，老師非常重視學生的獨立思考能力。雖然閱讀學術文章與撰寫長篇報告相當困難，老師的要求也很嚴格，但是老師經常鼓勵大家在課堂上踴躍討論。透過分享彼此的生活經驗，中明與友美發現自己的中文表達能力有了顯著的進步，這種認真的態度也深深影響了其他同學。',
      pinyin:
        'Zài dàxué de gāojiē Zhōngwén kè lǐ, lǎoshī fēicháng zhòngshì xuésheng de dúlì sīkǎo nénglì. Suīrán yuèdú xuéshù wénzhāng yǔ zhuànxiě chángpiān bàogào xiāngdāng kùnnán, lǎoshī de yāoqiú yě hěn yángé, dànshì lǎoshī jīngcháng gǔlì dàjiā zài kètáng shàng yǒngyuè tǎolùn. Tòuguò fēnxiǎng bǐcǐ de shēnghuó jīngyàn, Zhōngmíng yǔ Yǒuměi fāxiàn zìjǐ de Zhōngwén biǎodá nénglì yǒu le xiǎnzhù de jìnbù, zhè zhǒng rènzhēn de tàidù yě shēnshēn yǐngxiǎng le qítā tóngxué.',
      eng: 'In the university\'s advanced Chinese class, the teacher places great emphasis on students\' independent thinking skills. Although reading academic articles and writing long reports is quite difficult and the teacher\'s standards are strict, the teacher frequently encourages everyone to discuss actively in class. By sharing their life experiences, Zhongming and Tomomi found their Chinese expression improved significantly, and this earnest attitude deeply influenced other classmates.',
    },
    words: [
      { char: '經驗', pinyin: 'jīngyàn', pos: 'N', eng: 'Experience (經 13畫 · 驗 23畫 = 36畫)', exZh: '這次旅行給我們留下了寶貴的經驗。', exPy: 'Zhè cì lǚxíng gěi wǒmen liúxià le bǎoguì de jīngyàn.', exEn: 'This trip left us with valuable experience.' },
      { char: '影響', pinyin: 'yǐngxiǎng', pos: 'V / N', eng: 'To influence / Impact (影 15畫 · 響 21畫 = 36畫)', exZh: '父母的言行對孩子有深遠的影響。', exPy: 'Fùmǔ de yánxíng duì háizi yǒu shēnyuǎn de yǐngxiǎng.', exEn: 'Parents\' words and deeds have a profound influence on children.' },
      { char: '嚴格', pinyin: 'yángé', pos: 'Vs', eng: 'Strict / Rigorous (嚴 20畫 · 格 10畫)', exZh: '老師對我們的發音要求非常嚴格。', exPy: 'Lǎoshī duì wǒmen de fāyīn yāoqiú fēicháng yángé.', exEn: 'The teacher is very strict about our pronunciation.' },
      { char: '鼓勵', pinyin: 'gǔlì', pos: 'V / N', eng: 'To encourage / Encouragement (鼓 13畫 · 勵 17畫)', exZh: '謝謝老師一直以來的支持與鼓勵。', exPy: 'Xièxie lǎoshī yìzhí yǐlái de zhīchí yǔ gǔlì.', exEn: 'Thank you Teacher for your continuous support and encouragement.' },
      { char: '討論', pinyin: 'tǎolùn', pos: 'V / N', eng: 'To discuss / Discussion (討 10畫 · 論 15畫)', exZh: '我們下課以後一起討論報告題目。', exPy: 'Wǒmen xiàkè yǐhòu yìqǐ tǎolùn bàogào tímù.', exEn: 'Let\'s discuss the report topic together after class.' },
      { char: '困難', pinyin: 'kùnnán', pos: 'Vs / N', eng: 'Difficult / Difficulty (困 7畫 · 難 19畫)', exZh: '遇到困難的時候不要輕易放棄。', exPy: 'Yùdào kùnnán de shíhou bú yào qīngyì fàngqì.', exEn: 'Do not give up easily when encountering difficulties.' },
      { char: '態度', pinyin: 'tàidù', pos: 'N', eng: 'Attitude / Manner (態 14畫 · 度 9畫)', exZh: '認真的學習態度是成功的關鍵。', exPy: 'Rènzhēn de xuéxí tàidù shì chénggōng de guānjiàn.', exEn: 'An earnest learning attitude is the key to success.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>yǐngxiǎng (influence / impact — 響 has 21 strokes!)</strong>:', options: ['影響', '經驗', '嚴格', '鼓勵'], correct: '影響' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>陳教授雖然要求很_______，但是總是_______我們獨立思考。</strong>', options: ['嚴格、鼓勵 (yángé, gǔlì)', '容易、保護 (róngyì, bǎohù)', '便宜、推薦 (piányí, tuījiàn)', '複雜、檢查 (fùzá, jiǎnchá)'], correct: '嚴格、鼓勵 (yángé, gǔlì)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>透過分組討論，我們可以交換彼此的學習經驗。</strong>', options: ['Through group discussions, we can exchange each other\'s learning experiences.', 'The teacher strictly examined our Chinese writing homework today.', 'Do not give up easily when you encounter difficulties in life.', 'A positive attitude has a profound impact on your future career.'], correct: 'Through group discussions, we can exchange each other\'s learning experiences.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Do not give up easily when encountering difficulties."</strong>', tiles: ['遇到困難 (yùdào kùnnán)', '的時候 (de shíhou)', '不要 (bú yào)', '輕易放棄。(qīngyì fàngqì.)'], correctOrder: ['遇到困難 (yùdào kùnnán)', '的時候 (de shíhou)', '不要 (bú yào)', '輕易放棄。(qīngyì fàngqì.)'] },
    ],
  },

  // 19. LEVEL B1: Stage 3 Interpersonal Communication, Empathy & Sincerity
  {
    id: 'B1_Stage3',
    world: 'candy',
    difficultyLabel: 'B1 進階繁體字 (15–23 畫：體、諒、關、懷、誠)',
    section: 'LEVEL B1 (進階級 · 繁體詞彙)',
    sectionBadge: '🍬 LEVEL B1',
    sectionSub: '第十課 人際溝通與同理關懷 (Lesson 10: Interpersonal Communication & Empathy)',
    name: 'B1: Stage 3',
    title: 'Communication, Empathy & Sincerity',
    ref: 'TOCFL Band B1 (Harder Traditional Characters): 溝通、體諒、關懷、誠實、誤會、感動、珍惜',
    icon: '🤝',
    officialAudio: getStageOfficialAudioFolderUrl('B1_Stage3'),
    dialogue: [
      { speaker: '友美', cls: 'speaker-tomomi', zh: '宜文，來自不同文化背景的朋友相處時，偶爾可能會產生誤會，妳覺得該怎麼辦？', py: 'Yíwén, láizì bùtóng wénhuà bèijǐng de péngyǒu xiāngchǔ shí, ǒu\'ěr kěnéng huì chǎnshēng wùhuì, nǐ juéde gāi zěnmebàn?', en: 'Yiwen, when friends from different cultural backgrounds get along, misunderstandings may occasionally arise; what do you think we should do?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '最重要的是保持誠實與耐心，透過坦誠的溝通來化解誤會，並且互相體諒。', py: 'Zuì zhòngyào de shì bǎochí chéngshí yǔ nàixīn, tòuguò tǎnchéng de gōutōng lái huàjiě wùhuì, bìngqiě hùxiāng tǐliàng.', en: 'The most important thing is to remain honest and patient, resolve misunderstandings through sincere communication, and show mutual empathy.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳說得真好！在異鄉讀書能遇到互相體諒、彼此關懷的好朋友，真讓人感動！', py: 'Nǐ shuō de zhēn hǎo! Zài yìxiāng dúshū néng yùdào hùxiāng tǐliàng, bǐcǐ guānhuái de hǎo péngyǒu, zhēn ràng rén gǎndòng!', en: 'Well said! Meeting good friends who empathize with and care for each other while studying abroad is truly touching!' },
    ],
    story: {
      title: '真誠溝通與互相體諒 (Sincere Communication & Mutual Empathy)',
      text: '人與人之間的相處需要智慧。中明、友美與宜文雖然來自印尼、日本與臺灣三個不同的國家，但是他們對待彼此總是十分誠實。當意見不同的時候，他們不會生氣，而是耐心地溝通、站在對方的角度互相體諒。這種溫暖的關懷讓友美深深感動，也更加珍惜這段跨國友誼。',
      pinyin:
        'Rén yǔ rén zhījiān de xiāngchǔ xūyào zhìhuì. Zhōngmíng, Yǒuměi yǔ Yíwén suīrán láizì Yìnní, Rìběn yǔ Táiwān sān gè bùtóng de guójiā, dànshì tāmen duìdài bǐcǐ zǒngshì shífēn chéngshí. Dāng yìjiàn bùtóng de shíhou, tāmen bú huì shēngqì, érshì nàixīn de gōutōng, zhàn zài duìfāng de jiǎodù hùxiāng tǐliàng. Zhè zhǒng wēnnuǎn de guānhuái ràng Yǒuměi shēnshēn gǎndòng, yě gèngjiā zhēnxī zhè duàn kuàguó yǒuyì.',
      eng: 'Getting along between people requires wisdom. Although Zhongming, Tomomi, and Yiwen come from three different countries—Indonesia, Japan, and Taiwan—they are always very honest with one another. When opinions differ, they do not get angry, but instead communicate patiently and empathize from the other person\'s perspective. This warm care deeply moved Tomomi and made her cherish this international friendship even more.',
    },
    words: [
      { char: '體諒', pinyin: 'tǐliàng', pos: 'V', eng: 'To empathize / Make allowances for (體 23畫 · 諒 15畫 = 38畫)', exZh: '好朋友之間應該互相體諒。', exPy: 'Hǎo péngyǒu zhījiān yīnggāi hùxiāng tǐliàng.', exEn: 'Good friends should empathize with and understand each other.' },
      { char: '關懷', pinyin: 'guānhuái', pos: 'V / N', eng: 'Care / Solicitude / To care for (關 19畫 · 懷 19畫 = 38畫)', exZh: '謝謝你在我生病時的溫暖關懷。', exPy: 'Xièxie nǐ zài wǒ shēngbìng shí de wēnnuǎn guānhuái.', exEn: 'Thank you for your warm care when I was sick.' },
      { char: '溝通', pinyin: 'gōutōng', pos: 'V / N', eng: 'To communicate / Communication (溝 13畫 · 通 11畫)', exZh: '良好的溝通可以減少許多誤會。', exPy: 'Liánghǎo de gōutōng kěyǐ jiǎnshǎo xǔduō wùhuì.', exEn: 'Good communication can reduce many misunderstandings.' },
      { char: '誠實', pinyin: 'chéngshí', pos: 'Vs', eng: 'Honest / Sincere (誠 13畫 · 實 14畫)', exZh: '做人最重要的是誠實守信。', exPy: 'Zuòrén zuì zhòngyào de shì chéngshí shǒuxìn.', exEn: 'The most important thing in life is to be honest and trustworthy.' },
      { char: '誤會', pinyin: 'wùhuì', pos: 'N / V', eng: 'Misunderstanding / To misunderstand (誤 14畫 · 會 13畫)', exZh: '把話說清楚就能化解彼此的誤會。', exPy: 'Bǎ huà shuō qīngchǔ jiù néng huàjiě bǐcǐ de wùhuì.', exEn: 'Speaking clearly can resolve mutual misunderstandings.' },
      { char: '珍惜', pinyin: 'zhēnxī', pos: 'Vst', eng: 'To cherish / To treasure (珍 9畫 · 惜 11畫)', exZh: '我們非常珍惜這段難得的友誼。', exPy: 'Wǒmen fēicháng zhēnxī zhè duàn nándé de yǒuyì.', exEn: 'We deeply cherish this rare friendship.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>tǐliàng (to empathize — 38 total strokes!)</strong>:', options: ['體諒', '關懷', '溝通', '誠實'], correct: '體諒' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>透過坦誠的_______，我們可以化解誤會並互相_______。</strong>', options: ['溝通、體諒 (gōutōng, tǐliàng)', '展覽、參觀 (zhǎnlǎn, cānguān)', '檢查、鍛鍊 (jiǎnchá, duànliàn)', '污染、減少 (wūrǎn, jiǎnshǎo)'], correct: '溝通、體諒 (gōutōng, tǐliàng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>這種溫暖的關懷讓她深深感動，也更加珍惜這段友誼。</strong>', options: ['This warm care deeply moved her and made her cherish this friendship even more.', 'Good communication can prevent misunderstandings between classmates.', 'The professor encouraged us to share our honest opinions in class.', 'Please recommend a quiet restaurant where we can talk.'], correct: 'This warm care deeply moved her and made her cherish this friendship even more.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Good communication can reduce many misunderstandings."</strong>', tiles: ['良好的 (liánghǎo de)', '溝通 (gōutōng)', '可以減少 (kěyǐ jiǎnshǎo)', '許多誤會。(xǔduō wùhuì.)'], correctOrder: ['良好的 (liánghǎo de)', '溝通 (gōutōng)', '可以減少 (kěyǐ jiǎnshǎo)', '許多誤會。(xǔduō wùhuì.)'] },
    ],
  },

  // 20. LEVEL B1 CHECKPOINT (End of Candy World: A2 to B1)
  {
    id: 'B1_Checkpoint',
    world: 'candy',
    difficultyLabel: 'A2–B1 進階繁體字總結大考',
    isFinalExam: true,
    section: 'LEVEL B1 (進階級 · 繁體詞彙)',
    sectionBadge: '🏰 CANDY WORLD SUMMIT',
    sectionSub: 'Candy World (A2–B1) 進階繁體字總驗收大考 (Unlock Winter World B1–C1)',
    name: 'B1 Mastery Exam',
    title: 'A2–B1 Candy Kingdom Mastery Exam',
    ref: 'Comprehensive A2–B1 Exam: Complete Candy World to advance to Winter World (B1–C1)',
    icon: '🏰',
    officialAudio: getStageOfficialAudioFolderUrl('B1_Checkpoint'),
    story: {
      title: 'A2–B1 進階繁體字綜合認證短文 (A2–B1 Mastery Passage)',
      text: '經過A2與B1階段的努力，中明與友美已經掌握了許多筆畫複雜的繁體字。無論是參觀博物館的傳統藝術展覽、搭乘大眾運輸保護自然環境，還是在餐廳向朋友推薦特色料理，他們都能流利表達。更重要的是，在嚴格的課業討論中，他們學會了互相體諒、真誠溝通與彼此關懷，累積了無比寶貴的人生經驗！',
      pinyin:
        'Jīngguò A2 yǔ B1 jiēduàn de nǔlì, Zhōngmíng yǔ Yǒuměi yǐjīng zhǎngwò le xǔduō bǐhuà fùzá de fántǐzì. Wúlùn shì cānguān bówùguǎn de chuántǒng yìshù zhǎnlǎn, dāchéng dàzhòng yùnshū bǎohù zìrán huánjìng, háishì zài cāntīng xiàng péngyǒu tuījiàn tèsè liàolǐ, tāmen dōu néng liúlì biǎodá. Gèng zhòngyào de shì, zài yángé de kèyè tǎolùn zhōng, tāmen xuéhuì le hùxiāng tǐliàng, zhēnchéng gōutōng yǔ bǐcǐ guānhuái, lěijī le wúbǐ bǎoguì de rénshēng jīngyàn!',
      eng: 'Through their efforts in the A2 and B1 stages, Zhongming and Tomomi have mastered many Traditional Chinese characters with complex strokes. Whether visiting traditional art exhibitions at museums, taking public transit to protect the natural environment, or recommending specialty dishes to friends at restaurants, they can express themselves fluently. Even more importantly, during rigorous coursework discussions, they learned mutual empathy, sincere communication, and care for one another, accumulating invaluable life experience!',
    },
    words: [
      { char: '餐廳', pinyin: 'cāntīng', pos: 'N', eng: 'Restaurant (41 strokes)', exZh: '我們在餐廳享用豐盛的晚餐。', exPy: 'Wǒmen zài cāntīng xiǎngyòng fēngshèng de wǎncān.', exEn: 'We enjoyed a sumptuous dinner at the restaurant.' },
      { char: '經驗', pinyin: 'jīngyàn', pos: 'N', eng: 'Experience (36 strokes)', exZh: '這是一次非常難忘的學習經驗。', exPy: 'Zhè shì yí cì fēicháng nánwàng de xuéxí jīngyàn.', exEn: 'This is an unforgettable learning experience.' },
      { char: '體諒', pinyin: 'tǐliàng', pos: 'V', eng: 'To empathize (38 strokes)', exZh: '朋友之間要懂得互相體諒。', exPy: 'Péngyǒu zhījiān yào dǒngde hùxiāng tǐliàng.', exEn: 'Friends should know how to empathize with each other.' },
      { char: '關懷', pinyin: 'guānhuái', pos: 'V / N', eng: 'Care / Solicitude (38 strokes)', exZh: '社會需要更多溫暖的關懷。', exPy: 'Shèhuì xūyào gèng duō wēnnuǎn de guānhuái.', exEn: 'Society needs more warm care.' },
    ],
    questions: [
      { type: 'fill-blank', q: 'A2–B1 Final Exam: <strong>在嚴格的課業討論中，他們學會了互相_______與真誠_______。</strong>', options: ['體諒、溝通 (tǐliàng, gōutōng)', '展覽、參觀 (zhǎnlǎn, cānguān)', '污染、減少 (wūrǎn, jiǎnshǎo)', '醫院、檢查 (yīyuàn, jiǎnchá)'], correct: '體諒、溝通 (tǐliàng, gōutōng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>中明與友美已經掌握了許多筆畫複雜的繁體字，累積了寶貴的經驗。</strong>', options: ['Zhongming and Tomomi have mastered many complex-stroke Traditional characters and accumulated valuable experience.', 'They think writing Traditional Chinese characters is too difficult to learn.', 'They went to the restaurant to celebrate finishing their first semester.', 'Taking the public bus every day helps protect the natural environment.'], correct: 'Zhongming and Tomomi have mastered many complex-stroke Traditional characters and accumulated valuable experience.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Friends should know how to empathize with each other."</strong>', tiles: ['朋友之間 (péngyǒu zhījiān)', '要懂得 (yào dǒngde)', '互相 (hùxiāng)', '體諒。(tǐliàng.)'], correctOrder: ['朋友之間 (péngyǒu zhījiān)', '要懂得 (yào dǒngde)', '互相 (hùxiāng)', '體諒。(tǐliàng.)'] },
    ],
  },

  // =========================================================================
  // WORLD 3: ❄️ WINTER WONDERLAND (LEVEL B1 ADVANCED TO C1 — MASTER HANZI)
  // =========================================================================

  // 21. LEVEL B1–B2 BRIDGE: Social Phenomena & Media Literacy
  {
    id: 'B1_Advanced',
    world: 'winter',
    difficultyLabel: 'B1–B2 高階繁體字 (15–23 畫：媒、體、導、辨、謹、慎)',
    section: 'LEVEL B1–B2 (高階銜接 · 社會與媒體)',
    sectionBadge: '❄️ B1–B2 BRIDGE',
    sectionSub: '第十一課 媒體資訊與獨立思辨 (Lesson 11: Media Literacy & Critical Discernment)',
    name: 'B1–B2: Stage 1',
    title: 'Social Phenomena & Media Literacy',
    ref: 'TOCFL Band B (Winter World Stage 1): 媒體、報導、現象、辨別、謹慎、真相、責任',
    icon: '📰',
    officialAudio: getStageOfficialAudioFolderUrl('B1_Advanced'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '現代網路媒體發達，每天都有成千上萬則新聞報導，我們該如何辨別真假？', py: 'Xiàndài wǎnglù méitǐ fādá, měitiān dōu yǒu chéngqiān-shàngwàn zé xīnwén bàodǎo, wǒmen gāi rúhé biànbié zhēnjiǎ?', en: 'Modern internet media is highly developed, with tens of thousands of news reports daily; how should we discern truth from falsehood?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '面對複雜的社會現象，我們必須保持謹慎的態度，查證消息來源才能了解真相。', py: 'Miànduì fùzá de shèhuì xiànxiàng, wǒmen bìxū bǎochí jǐnshèn de tàidù, cházhèng xiāoxí láiyuán cáinéng liǎojiě zhēnxiàng.', en: 'Facing complex social phenomena, we must maintain a cautious attitude and verify sources to understand the truth.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '說得對！不隨便轉發未經證實的資訊，也是每位公民應盡的社會責任。', py: 'Shuō de duì! Bù suíbiàn zhuǎnfā wèijīng zhèngshí de zīxùn, yě shì měi wèi gōngmín yīng jìn de shèhuì zérèn.', en: 'Well said! Not casually forwarding unverified information is also a social responsibility every citizen should fulfill.' },
    ],
    story: {
      title: '資訊時代的媒體識讀 (Media Literacy in the Information Age)',
      text: '隨著智慧型手機與社群媒體的普及，資訊傳播的速度比以前快了許多。然而，部分誇大不實的報導也容易引起社會大眾的誤解與恐慌。因此，在閱讀新聞的時候，我們應該培養獨立思辨的能力，謹慎辨別事實與觀點，避免受到片面資訊的影響。',
      pinyin:
        'Suízhe zhìhuìxíng shǒujī yǔ shèqún méitǐ de pǔjí, zīxùn chuánbō de sùdù bǐ yǐqián kuài le xǔduō. Rán\'ér, bùfèn kuādà bùshí de bàodǎo yě róngyì yǐnqǐ shèhuì dàzhòng de wùjiě yǔ kǒnghuāng. Yīncǐ, zài yuèdú xīnwén de shíhou, wǒmen yīnggāi péiyǎng dúlì sībiàn de nénglì, jǐnshèn biànbié shìshí yǔ guāndiǎn, bìmiǎn shòudào piànmiàn zīxùn de yǐngxiǎng.',
      eng: 'With the popularity of smartphones and social media, information spreads much faster than before. However, some exaggerated and untrue reports can easily cause public misunderstanding and panic. Therefore, when reading news, we should cultivate critical discernment, cautiously distinguish facts from opinions, and avoid being influenced by one-sided information.',
    },
    words: [
      { char: '媒體', pinyin: 'méitǐ', pos: 'N', eng: 'Media / Press (媒 12畫 · 體 23畫 = 35畫)', exZh: '社群媒體深刻改變了現代人的溝通方式。', exPy: 'Shèqún méitǐ shēnkè gǎibiàn le xiàndàirén de gōutōng fāngshì.', exEn: 'Social media has profoundly changed how modern people communicate.' },
      { char: '報導', pinyin: 'bàodǎo', pos: 'V / N', eng: 'News report / To report (報 12畫 · 導 16畫)', exZh: '這篇新聞報導詳細分析了經濟現象。', exPy: 'Zhè piān xīnwén bàodǎo xiángxì fēnxī le jīngjì xiànxiàng.', exEn: 'This news report analyzed the economic phenomenon in detail.' },
      { char: '辨別', pinyin: 'biànbié', pos: 'V', eng: 'To discern / To distinguish (辨 16畫 · 別 7畫)', exZh: '讀者必須學會辨別資訊的真偽。', exPy: 'Dúzhě bìxū xuéhuì biànbié zīxùn de zhēnwěi.', exEn: 'Readers must learn to discern the authenticity of information.' },
      { char: '謹慎', pinyin: 'jǐnshèn', pos: 'Vs', eng: 'Cautious / Prudent (謹 18畫 · 慎 13畫 = 31畫)', exZh: '處理重要資料的時候一定要特別謹慎。', exPy: 'Chǔlǐ zhòngyào zīliào de shíhou yídìng yào tèbié jǐnshèn.', exEn: 'When handling important data, one must be especially cautious.' },
      { char: '現象', pinyin: 'xiànxiàng', pos: 'N', eng: 'Phenomenon / Appearance (現 11畫 · 象 12畫)', exZh: '少子化是許多國家共同面臨的社會現象。', exPy: 'Shǎozǐhuà shì xǔduō guójiā gòngtóng miànlín de shèhuì xiànxiàng.', exEn: 'Declining birthrates are a social phenomenon faced by many countries.' },
      { char: '責任', pinyin: 'zérèn', pos: 'N', eng: 'Responsibility / Duty (責 11畫 · 任 6畫)', exZh: '查證事實是新聞工作者的基本責任。', exPy: 'Cházhèng shìshí shì xīnwén gōngzuòzhě de jīběn zérèn.', exEn: 'Verifying facts is the basic responsibility of journalists.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Advanced Character Check: Choose the Traditional characters for <strong>jǐnshèn (cautious / prudent — 31 total strokes)</strong>:', options: ['謹慎', '辨別', '報導', '媒體'], correct: '謹慎' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>面對複雜的網路新聞_______，我們應該_______辨別真假。</strong>', options: ['報導、謹慎 (bàodǎo, jǐnshèn)', '餐廳、推薦 (cāntīng, tuījiàn)', '展覽、參觀 (zhǎnlǎn, cānguān)', '醫院、鍛鍊 (yīyuàn, duànliàn)'], correct: '報導、謹慎 (bàodǎo, jǐnshèn)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>我們應該培養獨立思辨的能力，謹慎辨別事實與觀點。</strong>', options: ['We should cultivate independent discernment and cautiously distinguish facts from opinions.', 'Social media allows us to share photos and videos with friends easily.', 'This news report was written by a famous university professor.', 'Every citizen has the responsibility to protect the natural environment.'], correct: 'We should cultivate independent discernment and cautiously distinguish facts from opinions.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Readers must learn to discern the authenticity of information."</strong>', tiles: ['讀者 (dúzhě)', '必須學會 (bìxū xuéhuì)', '辨別 (biànbié)', '資訊的真偽。(zīxùn de zhēnwěi.)'], correctOrder: ['讀者 (dúzhě)', '必須學會 (bìxū xuéhuì)', '辨別 (biànbié)', '資訊的真偽。(zīxùn de zhēnwěi.)'] },
    ],
  },

  // 22. LEVEL B2: Stage 1 Workplace Competition, AI & Tech Innovation
  {
    id: 'B2_Stage1',
    world: 'winter',
    difficultyLabel: 'B2 高階繁體字 (16–22 畫：競、爭、創、戰、趨、勢)',
    section: 'LEVEL B2 (高階級 · 科技與職場)',
    sectionBadge: '❄️ LEVEL B2',
    sectionSub: '第十二課 職場競爭與科技創新 (Lesson 12: Workplace Competition & Tech Innovation)',
    name: 'B2: Stage 1',
    title: 'Workplace Competition & Tech Innovation',
    ref: 'TOCFL Band B2 (Harder Traditional Characters): 競爭、創新、專業、挑戰、趨勢、效率、人工智慧',
    icon: '💻',
    officialAudio: getStageOfficialAudioFolderUrl('B2_Stage1'),
    dialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '中明，隨著人工智慧與自動化科技的快速發展，未來職場的競爭似乎越來越激烈了。', py: 'Zhōngmíng, suízhe réngōng zhìhuì yǔ zìdònghuà kējì de kuàisù fāzhǎn, wèilái zhíchǎng de jìngzhēng sìhū yuèláiyuè jīliè le.', en: 'Zhongming, with the rapid development of AI and automation technology, future workplace competition seems increasingly intense.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '確實如此！但科技也能提升工作效率。只要我們持續精進專業領域，就能把挑戰化為機會。', py: 'Quèshí rúcǐ! Dàn kējì yě néng tíshēng gōngzuò xiàolǜ. Zhǐyào wǒmen chíxù jīngjìn zhuānyè lǐngyù, jiù néng bǎ tiǎozhàn huàwéi jīhuì.', en: 'Indeed! But technology also boosts work efficiency. As long as we keep refining our professional expertise, we can turn challenges into opportunities.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '而且跨文化溝通與創新思維是機器無法取代的優勢，這正是我們努力的方向！', py: 'Érqiě kuàwénhuà gōutōng yǔ chuàngxīn sīwéi shì jīqì wúfǎ qǔdài de yōushì, zhè zhèng shì wǒmen nǔlì de fāngxiàng!', en: 'Moreover, cross-cultural communication and innovative thinking are advantages machines cannot replace—that is the exact direction of our efforts!' },
    ],
    story: {
      title: '科技創新與未來職場趨勢 (Tech Innovation & Future Workplace Trends)',
      text: '臺灣在全球半導體與資訊科技產業中扮演著舉足輕重的角色。面對瞬息萬變的國際市場與激烈的競爭，企業不僅需要具備專業知識的工程師，更渴求擁有創新思維與跨文化視野的人才。善用人工智慧工具來提升效率，並勇敢迎接新時代的挑戰，已成為當代青年不可或缺的核心能力。',
      pinyin:
        'Táiwān zài quánqiú bàndǎotǐ yǔ zīxùn kējì chǎnyè zhōng bànyǎnzhe jǔzú-qīngzhòng de juésè. Miànduì shùnxī-wànbiàn de guójì shìchǎng yǔ jīliè de jìngzhēng, qìyè bùjǐn xūyào jùbèi zhuānyè zhīshì de gōngchéngshī, gèng kěqiú yōngyǒu chuàngxīn sīwéi yǔ kuàwénhuà shìyě de réncái. Shànyòng réngōng zhìhuì gōngjù lái tíshēng xiàolǜ, bìng yǒnggǎn yíngjiē xīn shídài de tiǎozhàn, yǐ chéngwéi dāngdài qīngnián bùkě-huòquē de héxīn nénglì.',
      eng: 'Taiwan plays a pivotal role in the global semiconductor and IT industries. Facing a rapidly changing international market and fierce competition, enterprises not only need engineers with professional knowledge, but also eagerly seek talent with innovative thinking and cross-cultural perspectives. Making good use of AI tools to boost efficiency and bravely embracing new-era challenges have become indispensable core competencies.',
    },
    words: [
      { char: '競爭', pinyin: 'jìngzhēng', pos: 'V / N', eng: 'To compete / Competition (競 20畫 · 爭 8畫 = 28畫)', exZh: '在激烈的市場競爭中，品質最為重要。', exPy: 'Zài jīliè de shìchǎng jìngzhēng zhōng, pǐnzhì zuìwéi zhòngyào.', exEn: 'In fierce market competition, quality is paramount.' },
      { char: '創新', pinyin: 'chuàngxīn', pos: 'V / N / Vs', eng: 'To innovate / Innovation (創 12畫 · 新 13畫 = 25畫)', exZh: '企業必須不斷創新才能持續發展。', exPy: 'Qìyè bìxū búduàn chuàngxīn cáinéng chíxù fāzhǎn.', exEn: 'Enterprises must constantly innovate to develop sustainably.' },
      { char: '趨勢', pinyin: 'qūshì', pos: 'N', eng: 'Trend / Tendency (趨 17畫 · 勢 13畫 = 30畫)', exZh: '數位轉型是全球產業的必然趨勢。', exPy: 'Shùwèi zhuǎnxíng shì quánqiú chǎnyè de bìrán qūshì.', exEn: 'Digital transformation is an inevitable trend in global industry.' },
      { char: '挑戰', pinyin: 'tiǎozhàn', pos: 'V / N', eng: 'To challenge / Challenge (挑 9畫 · 戰 16畫 = 25畫)', exZh: '他勇敢接受這項艱難的工作挑戰。', exPy: 'Tā yǒnggǎn jiēshòu zhè xiàng jiānnán de gōngzuò tiǎozhàn.', exEn: 'He bravely accepted this tough work challenge.' },
      { char: '專業', pinyin: 'zhuānyè', pos: 'N / Vs', eng: 'Profession / Specialized / Professional (專 11畫 · 業 13畫)', exZh: '她在自己的專業領域表現非常傑出。', exPy: 'Tā zài zìjǐ de zhuānyè lǐngyù biǎoxiàn fēicháng jiéchū.', exEn: 'She performs outstandingly in her professional field.' },
      { char: '效率', pinyin: 'xiàolǜ', pos: 'N', eng: 'Efficiency (效 10畫 · 率 11畫)', exZh: '善用科技工具能大幅提升工作效率。', exPy: 'Shànyòng kējì gōngjù néng dàfú tíshēng gōngzuò xiàolǜ.', exEn: 'Using tech tools well can greatly improve work efficiency.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>jìngzhēng (competition — 競 has 20 strokes!)</strong>:', options: ['競爭', '趨勢', '創新', '挑戰'], correct: '競爭' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>面對激烈的職場_______，我們必須持續精進_______能力並勇於創新。</strong>', options: ['競爭、專業 (jìngzhēng, zhuānyè)', '環境、保護 (huánjìng, bǎohù)', '餐廳、推薦 (cāntīng, tuījiàn)', '醫院、檢查 (yīyuàn, jiǎnchá)'], correct: '競爭、專業 (jìngzhēng, zhuānyè)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>數位轉型與人工智慧是全球產業發展的必然趨勢。</strong>', options: ['Digital transformation and artificial intelligence are inevitable trends in global industrial development.', 'Working overtime at a technology company is very stressful.', 'He wants to find a job as a Chinese teacher after graduating.', 'Can computers replace human creativity and empathy?'], correct: 'Digital transformation and artificial intelligence are inevitable trends in global industrial development.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Enterprises must constantly innovate to develop sustainably."</strong>', tiles: ['企業 (qìyè)', '必須 (bìxū)', '不斷創新 (búduàn chuàngxīn)', '才能持續發展。(cáinéng chíxù fāzhǎn.)'], correctOrder: ['企業 (qìyè)', '必須 (bìxū)', '不斷創新 (búduàn chuàngxīn)', '才能持續發展。(cáinéng chíxù fāzhǎn.)'] },
    ],
  },

  // 23. LEVEL B2: Stage 2 Global Perspectives, Climate Change & Sustainability
  {
    id: 'B2_Stage2',
    world: 'winter',
    difficultyLabel: 'B2 高階繁體字 (19–25 畫：續、態、變、遷、觀)',
    section: 'LEVEL B2 (高階級 · 全球與生態)',
    sectionBadge: '❄️ LEVEL B2',
    sectionSub: '第十三課 氣候變遷、生態與多元價值觀 (Lesson 13: Climate Change, Ecology & Pluralistic Values)',
    name: 'B2: Stage 2',
    title: 'Ecological Sustainability & Global Values',
    ref: 'TOCFL Band B2 (Harder Traditional Characters): 永續、生態、氣候變遷、價值觀、尊重、包容',
    icon: '🌏',
    officialAudio: getStageOfficialAudioFolderUrl('B2_Stage2'),
    dialogue: [
      { speaker: '友美', cls: 'speaker-tomomi', zh: '近年來全球氣候變遷加劇，如何在經濟發展與生態保育之間取得平衡，是各國共同的難題。', py: 'Jìnnián lái quánqiú qìhòu biànqiān jiājù, rúhé zài jīngjì fāzhǎn yǔ shēngtài bǎoyù zhījiān qǔdé pínghéng, shì gèguó gòngtóng de nántí.', en: 'In recent years global climate change has intensified; how to strike a balance between economic development and ecological conservation is a shared challenge for all nations.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '沒錯，推動再生能源與永續發展，才能為下一代保留生機盎然的自然生態。', py: 'Méicuò, tuīdòng zàishēng néngyuán yǔ yǒngxù fāzhǎn, cáinéng wèi xià yí dài bǎoliú shēngjī-àngrán de zìrán shēngtài.', en: 'Indeed, promoting renewable energy and sustainable development is the only way to preserve a vibrant natural ecology for the next generation.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '同時在跨文化社會裡，我們也要尊重並包容不同的價值觀，攜手合作解決全球危機。', py: 'Tóngshí zài kuàwénhuà shèhuì lǐ, wǒmen yě yào zūnzhòng bìng bāoróng bùtóng de jiàzhíguān, xīshǒu hézuò jiějué quánqiú wēijī.', en: 'At the same time, in a cross-cultural society, we must respect and embrace diverse values, working hand in hand to solve global crises.' },
    ],
    story: {
      title: '永續生態與跨文化包容 (Ecological Sustainability & Cross-Cultural Inclusion)',
      text: '面對極端氣候變遷帶來的嚴峻考驗，臺灣積極推動綠色轉型與海洋生態保育。無論是減少碳排放還是發展循環經濟，都體現了「永續發展」的核心理念。此外，在多元開放的社會中，人們學會尊重彼此相異的文化背景與價值觀。唯有兼具生態關懷與人文包容，人類社會才能邁向和諧共榮的未來。',
      pinyin:
        'Miànduì jíduān qìhòu biànqiān dàilái de yánjùn kǎoyàn, Táiwān jījí tuīdòng lǜsè zhuǎnxíng yǔ hǎiyáng shēngtài bǎoyù. Wúlùn shì jiǎnshǎo tànpáifàng háishì fāzhǎn xúnhuán jīngjì, dōu tǐxiàn le "yǒngxù fāzhǎn" de héxīn lǐniàn. Cǐwài, zài duōyuán kāifàng de shèhuì zhōng, rénmen xuéhuì zūnzhòng bǐcǐ xiāngyì de wénhuà bèijǐng yǔ jiàzhíguān. Wéiyǒu jiānjù shēngtài guānhuái yǔ rénwén bāoróng, rénlèi shèhuì cáinéng màixiàng héxié gòngróng de wèilái.',
      eng: 'Facing the severe tests brought by extreme climate change, Taiwan actively promotes green transformation and marine ecological conservation. Both reducing carbon emissions and developing a circular economy embody the core concept of "sustainable development." Furthermore, in a diverse and open society, people learn to respect differing cultural backgrounds and values.',
    },
    words: [
      { char: '氣候變遷', pinyin: 'qìhòu biànqiān', pos: 'N', eng: 'Climate change (變 23畫 · 遷 15畫)', exZh: '極端氣候變遷對全球農業造成嚴重影響。', exPy: 'Jíduān qìhòu biànqiān duì quánqiú nóngyè zàochéng yánzhòng yǐngxiǎng.', exEn: 'Extreme climate change has a severe impact on global agriculture.' },
      { char: '價值觀', pinyin: 'jiàzhíguān', pos: 'N', eng: 'Values / Value system (價 15畫 · 值 10畫 · 觀 25畫 = 50畫)', exZh: '我們應該尊重不同文化的價值觀。', exPy: 'Wǒmen yīnggāi zūnzhòng bùtóng wénhuà de jiàzhíguān.', exEn: 'We should respect the values of different cultures.' },
      { char: '永續', pinyin: 'yǒngxù', pos: 'Vs', eng: 'Sustainable / Perpetual (永 5畫 · 續 21畫)', exZh: '環境保護是實現永續發展的基石。', exPy: 'Huánjìng bǎohù shì shíxiàn yǒngxù fāzhǎn de jīshí.', exEn: 'Environmental protection is the cornerstone of sustainable development.' },
      { char: '生態', pinyin: 'shēngtài', pos: 'N', eng: 'Ecology / Ecosystem (生 5畫 · 態 14畫)', exZh: '高山森林擁有豐富的自然生態。', exPy: 'Gāoshān sēnlín yōngyǒu fēngfù de zìrán shēngtài.', exEn: 'High-mountain forests possess a rich natural ecology.' },
      { char: '尊重', pinyin: 'zūnzhòng', pos: 'V / N', eng: 'To respect / Respect (尊 12畫 · 重 9畫)', exZh: '互相尊重是跨文化交流的第一步。', exPy: 'Hùxiāng zūnzhòng shì kuàwénhuà jiāoliú de dì-yī bù.', exEn: 'Mutual respect is the first step in cross-cultural exchange.' },
      { char: '包容', pinyin: 'bāoróng', pos: 'V / N', eng: 'To embrace / Tolerance / Inclusion (包 5畫 · 容 10畫)', exZh: '臺灣社會展現出多元與包容的精神。', exPy: 'Táiwān shèhuì zhǎnxiàn chū duōyuán yǔ bāoróng de jīngshén.', exEn: 'Taiwanese society demonstrates a spirit of diversity and inclusion.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'High-Stroke Character Check: Choose the Traditional characters for <strong>qìhòu biànqiān (climate change — 變 has 23 strokes!)</strong>:', options: ['氣候變遷', '價值觀', '永續發展', '自然生態'], correct: '氣候變遷' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>在多元社會裡，我們應該_______並包容不同的_______。</strong>', options: ['尊重、價值觀 (zūnzhòng, jiàzhíguān)', '競爭、趨勢 (jìngzhēng, qūshì)', '檢查、醫院 (jiǎnchá, yīyuàn)', '減少、污染 (jiǎnshǎo, wūrǎn)'], correct: '尊重、價值觀 (zūnzhòng, jiàzhíguān)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>如何在經濟發展與生態保育之間取得平衡，是各國共同的難題。</strong>', options: ['How to strike a balance between economic development and ecological conservation is a shared challenge for all nations.', 'Promoting renewable energy is the fastest way to boost economic growth.', 'Different countries have different cultural traditions and eating habits.', 'We took the public bus to visit the national park in the mountains.'], correct: 'How to strike a balance between economic development and ecological conservation is a shared challenge for all nations.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"We should respect the values of different cultures."</strong>', tiles: ['我們應該 (wǒmen yīnggāi)', '尊重 (zūnzhòng)', '不同文化的 (bùtóng wénhuà de)', '價值觀。(jiàzhíguān.)'], correctOrder: ['我們應該 (wǒmen yīnggāi)', '尊重 (zūnzhòng)', '不同文化的 (bùtóng wénhuà de)', '價值觀。(jiàzhíguān.)'] },
    ],
  },

  // 24. LEVEL B2: Stage 3 Classical Four-Character Idioms (成語) & Formal Discourse
  {
    id: 'B2_Stage3',
    world: 'winter',
    difficultyLabel: 'B2 高階成語與書面語 (16–22 畫：融、貫、潛、辭)',
    section: 'LEVEL B2 (高階級 · 成語典故)',
    sectionBadge: '❄️ LEVEL B2',
    sectionSub: '第十四課 華語四字成語與正式書面語 (Lesson 14: Four-Character Idioms & Formal Written Chinese)',
    name: 'B2: Stage 3',
    title: 'Four-Character Idioms (成語) & Formal Chinese',
    ref: 'TOCFL Band B2 (Advanced Idioms): 融會貫通、潛移默化、義不容辭、舉世聞名、實事求是',
    icon: '📜',
    officialAudio: getStageOfficialAudioFolderUrl('B2_Stage3'),
    dialogue: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們，到了B2高階級，學會運用四字成語能讓你們的文章與演講更加精煉生動。', py: 'Tóngxuémen, dào le B2 Gāojiējí, xuéhuì yùnyòng sìzì chéngyǔ néng ràng nǐmen de wénzhāng yǔ yǎnjiǎng gèngjiā jīngliàn shēngdòng.', en: 'Classmates, at the B2 Upper-Intermediate level, learning to use four-character idioms will make your essays and speeches much more concise and vivid.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '老師，我覺得環境對人的影響是「潛移默化」的，不知不覺中我的中文思維進步了許多！', py: 'Lǎoshī, wǒ juéde huánjìng duì rén de yǐngxiǎng shì "qiányí-mòhuà" de, bùzhī-bùjué zhōng wǒ de Zhōngwén sīwéi jìnbù le xǔduō!', en: 'Teacher, I feel the environment\'s influence on people is "imperceptible and gradual" (潛移默化); without realizing it, my Chinese thinking has improved so much!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '只要把學過的詞彙與語法「融會貫通」，並且抱持「實事求是」的態度，就能寫出好文章！', py: 'Zhǐyào bǎ xué guo de cíhuì yǔ yǔfǎ "rónghuì-guàntōng", bìngqiě bàochí "shíshì-qiúshì" de tàidù, jiù néng xiěchū hǎo wénzhāng!', en: 'As long as we "thoroughly master and integrate" (融會貫通) the vocabulary and grammar we learned and maintain a "truth-seeking" (實事求是) attitude, we can write great essays!' },
    ],
    story: {
      title: '成語的智慧與高階表達 (The Wisdom of Idioms & Advanced Expression)',
      text: '華語成語濃縮了數千年的歷史文化與哲學智慧。例如，臺灣的阿里山與太魯閣峽谷「舉世聞名」；在優良的學習環境中，學生的品格會受到「潛移默化」的薰陶；面對公益與環保事業，每個人都覺得「義不容辭」；而做學問更需要將知識「融會貫通」、抱持「實事求是」的精神。掌握這些成語，標誌著你的中文已經邁入高階水準。',
      pinyin:
        'Huáyǔ chéngyǔ nóngsuō le shùqiān nián de lìshǐ wénhuà yǔ zhéxué zhìhuì. Lìrú, Táiwān de Ālǐshān yǔ Tàilǔgé Xiágǔ "jǔshì-wénmíng"; zài yōuliáng de xuéxí huánjìng zhōng, xuésheng de pǐngé huì shòudào "qiányí-mòhuà" de xūntáo; miànduì gōngyì yǔ huánbǎo shìyè, měi gè rén dōu juéde "yìbùróngcí"; ér zuò xuéwèn gèng xūyào jiāng zhīshì "rónghuì-guàntōng", bàochí "shíshì-qiúshì" de jīngshén. Zhǎngwò zhèxiē chéngyǔ, biāozhìzhe nǐ de Zhōngwén yǐjīng màirù gāojiē shuǐzhǔn.',
      eng: 'Chinese idioms condense thousands of years of historical culture and philosophical wisdom. For instance, Taiwan\'s Alishan and Taroko Gorge are "world-renowned" (舉世聞名); in a fine learning environment, students\' character is nurtured through "imperceptible influence" (潛移默化); facing public welfare and environmental protection, everyone feels it is a "duty one cannot shirk" (義不容辭); and scholarship requires "integrating and mastering knowledge thoroughly" (融會貫通) with a "pragmatic, truth-seeking" (實事求是) spirit.',
    },
    words: [
      { char: '融會貫通', pinyin: 'rónghuì-guàntōng', pos: 'Idiom', eng: 'To master and integrate thoroughly (融 16畫 · 會 13畫 · 貫 11畫 · 通 11畫)', exZh: '讀書不能死背，必須把知識融會貫通。', exPy: 'Dúshū bù néng sǐbèi, bìxū bǎ zhīshì rónghuì-guàntōng.', exEn: 'Studying cannot rely on rote memorization; one must integrate and master knowledge thoroughly.' },
      { char: '潛移默化', pinyin: 'qiányí-mòhuà', pos: 'Idiom', eng: 'Imperceptible, gradual influence (潛 15畫 · 移 11畫 · 默 16畫 · 化 4畫)', exZh: '藝術與文學能在潛移默化中提升人的氣質。', exPy: 'Yìshù yǔ wénxué néng zài qiányí-mòhuà zhōng tíshēng rén de qìzhì.', exEn: 'Art and literature can elevate one\'s temperament through imperceptible influence.' },
      { char: '義不容辭', pinyin: 'yìbùróngcí', pos: 'Idiom', eng: 'Duty-bound / Moral obligation one cannot decline (義 13畫 · 辭 19畫)', exZh: '保護自然生態是我們義不容辭的責任。', exPy: 'Bǎohù zìrán shēngtài shì wǒmen yìbùróngcí de zérèn.', exEn: 'Protecting the natural ecology is our duty-bound responsibility.' },
      { char: '舉世聞名', pinyin: 'jǔshì-wénmíng', pos: 'Idiom', eng: 'World-famous / Renowned globally (舉 16畫 · 世 5畫 · 聞 14畫 · 名 6畫)', exZh: '故宮博物院的翠玉白菜舉世聞名。', exPy: 'Gùgōng Bówùyuàn de Cuìyù Báicài jǔshì-wénmíng.', exEn: 'The Jadeite Cabbage at the National Palace Museum is world-famous.' },
      { char: '實事求是', pinyin: 'shíshì-qiúshì', pos: 'Idiom', eng: 'To seek truth from facts / Pragmatic and objective (實 14畫)', exZh: '科學研究必須抱持實事求是的態度。', exPy: 'Kēxué yánjiū bìxū bàochí shíshì-qiúshì de tàidù.', exEn: 'Scientific research must maintain a truth-seeking attitude.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Idiom Check: Choose the four-character idiom for <strong>rónghuì-guàntōng (to master and integrate thoroughly)</strong>:', options: ['融會貫通', '潛移默化', '義不容辭', '舉世聞名'], correct: '融會貫通' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>保護地球生態是每位公民_______的責任。</strong>', options: ['義不容辭 (yìbùróngcí)', '酸甜苦辣 (suāntián-kǔlà)', '舉世聞名 (jǔshì-wénmíng)', '潛移默化 (qiányí-mòhuà)'], correct: '義不容辭 (yìbùróngcí)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>讀書不能死背，必須把學過的知識融會貫通。</strong>', options: ['Studying cannot rely on rote memorization; you must integrate and master the knowledge you learned.', 'Taiwan\'s night markets and high-mountain tea are famous around the world.', 'The environment has an imperceptible influence on children\'s character.', 'Scientific research requires a cautious and truth-seeking attitude.'], correct: 'Studying cannot rely on rote memorization; you must integrate and master the knowledge you learned.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Protecting the natural ecology is our duty-bound responsibility."</strong>', tiles: ['保護自然生態 (bǎohù zìrán shēngtài)', '是我們 (shì wǒmen)', '義不容辭的 (yìbùróngcí de)', '責任。(zérèn.)'], correctOrder: ['保護自然生態 (bǎohù zìrán shēngtài)', '是我們 (shì wǒmen)', '義不容辭的 (yìbùróngcí de)', '責任。(zérèn.)'] },
    ],
  },

  // 25. LEVEL B2 FINAL CHECKPOINT
  {
    id: 'B2_Final',
    world: 'winter',
    difficultyLabel: 'B2 高階級綜合認證大考',
    isCheckpoint: true,
    section: 'LEVEL B2 (高階級 · 總驗收)',
    sectionBadge: '🎓 B2 CERTIFICATION',
    sectionSub: 'TOCFL Band B (Level B2) 高階級綜合認證大考 (Unlock Level C1 流利級)',
    name: 'B2 Final Exam',
    title: 'TOCFL Level B2 Certification Exam',
    ref: 'Official TOCFL Band B2 Mastery Exam before advancing to Band C (Level C1)',
    icon: '🎓',
    officialAudio: getStageOfficialAudioFolderUrl('B2_Final'),
    story: {
      title: 'TOCFL B2 高階級綜合論述短文 (Level B2 Certification Passage)',
      text: '在面對全球氣候變遷與科技快速創新的時代，當代青年必須具備跨領域的專業能力與獨立思辨的精神。面對網路媒體龐雜的報導，我們應謹慎辨別事實；在職場競爭中，善用科技提升效率並將知識融會貫通；在社會生活裡，尊重多元價值觀並把推動永續發展視為義不容辭的責任。',
      pinyin:
        'Zài miànduì quánqiú qìhòu biànqiān yǔ kējì kuàisù chuàngxīn de shídài, dāngdài qīngnián bìxū jùbèi kuàlǐngyù de zhuānyè nénglì yǔ dúlì sībiàn de jīngshén. Miànduì wǎnglù méitǐ pángzá de bàodǎo, wǒmen yīng jǐnshèn biànbié shìshí; zài zhíchǎng jìngzhēng zhōng, shànyòng kējì tíshēng xiàolǜ bìng jiāng zhīshì rónghuì-guàntōng; zài shèhuì shēnghuó lǐ, zūnzhòng duōyuán jiàzhíguān bìng bǎ tuīdòng yǒngxù fāzhǎn shìwéi yìbùróngcí de zérèn.',
      eng: 'In an era of global climate change and rapid technological innovation, contemporary youth must possess interdisciplinary professional capabilities and a spirit of critical discernment. Facing complex internet media reports, we should cautiously discern facts; in workplace competition, leverage technology to improve efficiency and thoroughly integrate knowledge; and in social life, respect diverse values and regard promoting sustainable development as an unshirkable duty.',
    },
    words: [
      { char: '融會貫通', pinyin: 'rónghuì-guàntōng', pos: 'Idiom', eng: 'To master and integrate thoroughly', exZh: '她將中西方藝術理念融會貫通。', exPy: 'Tā jiāng Zhōng-Xīfāng yìshù lǐniàn rónghuì-guàntōng.', exEn: 'She thoroughly integrated Chinese and Western artistic concepts.' },
      { char: '氣候變遷', pinyin: 'qìhòu biànqiān', pos: 'N', eng: 'Climate change', exZh: '因應氣候變遷需要國際社會攜手合作。', exPy: 'Yīnyìng qìhòu biànqiān xūyào guójì shèhuì xīshǒu hézuò.', exEn: 'Responding to climate change requires international cooperation.' },
      { char: '競爭', pinyin: 'jìngzhēng', pos: 'V / N', eng: 'Competition', exZh: '創新思維提升了企業的國際競爭力。', exPy: 'Chuàngxīn sīwéi tíshēng le qìyè de guójì jìngzhēnglì.', exEn: 'Innovative thinking enhanced the company\'s international competitiveness.' },
      { char: '謹慎', pinyin: 'jǐnshèn', pos: 'Vs', eng: 'Cautious / Prudent', exZh: '我們應以謹慎的態度查證媒體報導。', exPy: 'Wǒmen yīng yǐ jǐnshèn de tàidù cházhèng méitǐ bàodǎo.', exEn: 'We should verify media reports with a cautious attitude.' },
    ],
    questions: [
      { type: 'fill-blank', q: 'B2 Certification Exam: <strong>面對龐雜的網路媒體報導，我們應該_______辨別事實，並將所學知識_______。</strong>', options: ['謹慎、融會貫通 (jǐnshèn, rónghuì-guàntōng)', '便宜、酸甜苦辣 (piányí, suāntián-kǔlà)', '簡單、舉世聞名 (jiǎndān, jǔshì-wénmíng)', '容易、上課時間 (róngyì, shàngkè shíjiān)'], correct: '謹慎、融會貫通 (jǐnshèn, rónghuì-guàntōng)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>尊重多元價值觀並把推動永續發展視為義不容辭的責任。</strong>', options: ['Respect diverse values and regard promoting sustainable development as a duty-bound responsibility.', 'Economic development is much more important than ecological protection.', 'We learned many four-character idioms in our advanced Chinese class.', 'Technology companies require employees to work eight hours a day.'], correct: 'Respect diverse values and regard promoting sustainable development as a duty-bound responsibility.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Innovative thinking enhanced international competitiveness."</strong>', tiles: ['創新思維 (chuàngxīn sīwéi)', '提升了 (tíshēng le)', '企業的 (qìyè de)', '國際競爭力。(guójì jìngzhēnglì.)'], correctOrder: ['創新思維 (chuàngxīn sīwéi)', '提升了 (tíshēng le)', '企業的 (qìyè de)', '國際競爭力。(guójì jìngzhēnglì.)'] },
    ],
  },

  // 26. LEVEL C1 (流利級): Stage 1 Academic Discourse, Economics & Philosophy
  {
    id: 'C1_Stage1',
    world: 'winter',
    difficultyLabel: 'C1 流利級高難度繁體 (17–23 畫：邏、輯、蕭、鍵、巔、峰)',
    section: 'LEVEL C1 (流利級 · 學術與哲學)',
    sectionBadge: '❄️ LEVEL C1',
    sectionSub: '第十五課 學術思辨、經濟轉型與哲學邏輯 (Lesson 15: Academic Discourse, Economic Transformation & Philosophy)',
    name: 'C1: Stage 1',
    title: 'Academic Discourse, Economics & Philosophy',
    ref: 'TOCFL Band C (Level C1): 哲學、邏輯、經濟蕭條、轉型、關鍵、巔峰、淵博',
    icon: '🏛️',
    officialAudio: getStageOfficialAudioFolderUrl('C1_Stage1'),
    dialogue: [
      { speaker: '陳教授', cls: 'speaker-teacher', zh: '在撰寫碩士論文時，論證過程必須符合嚴謹的邏輯，並展現淵博的文獻學養。', py: 'Zài zhuànxiě shuòshì lùnwén shí, lùnzhèng guòchéng bìxū fúhé yánjǐn de luójí, bìng zhǎnxiàn yuānbó de wénxiàn xuéyǎng.', en: 'When writing a master\'s thesis, the argumentation process must conform to rigorous logic and demonstrate erudite scholarly mastery of literature.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '教授，我的研究探討全球經濟蕭條期間，高科技產業如何透過數位轉型突破瓶頸。', py: 'Jiàoshòu, wǒ de yánjiū tàntǎo quánqiú jīngjì xiāotiáo qījiān, gāokējì chǎnyè rúhé tòuguò shùwèi zhuǎnxíng túpò píngjǐng.', en: 'Professor, my research explores how high-tech industries break through bottlenecks via digital transformation during global economic downturns.' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '我則從東方哲學的視角出發，分析傳統美學如何引領現代設計邁向藝術巔峰！', py: 'Wǒ zé cóng Dōngfāng zhéxué de shìjiǎo chūfā, fēnxī chuántǒng měixué rúhé yǐnlǐng xiàndài shèjì màixiàng yìshù diānfēng!', en: 'And I start from the perspective of Eastern philosophy, analyzing how traditional aesthetics guide modern design toward the pinnacle of art!' },
    ],
    story: {
      title: '學術殿堂的邏輯思辨與產業轉型 (Logical Inquiry in Academia & Industrial Transformation)',
      text: '進入C1流利級階段，學習者需要閱讀深奧的學術專著與政經評論。當全球面臨通貨膨脹與經濟蕭條的雙重考驗時，掌握關鍵技術並加速產業轉型，是國家維持競爭力的核心策略。而在人文領域，學者們憑藉淵博的學識與嚴密的邏輯，深入剖析東方哲學的思想脈絡，引領當代文化研究邁向新的巔峰。',
      pinyin:
        'Jìnrù C1 Liúlìjí jiēduàn, xuéxízhě xūyào yuèdú shēn\'ào de xuéshù zhuānzhù yǔ zhèngjīng pínglùn. Dāng quánqiú miànlín tōnghuò péngzhàng yǔ jīngjì xiāotiáo de shuāngchóng kǎoyàn shí, zhǎngwò guānjiàn jìshù bìng jiāsù chǎnyè zhuǎnxíng, shì guójiā wéichí jìngzhēnglì de héxīn cèlüè. Ér zài rénwén lǐngyù, xuézhěmen píngjiè yuānbó de xuéshì yǔ yánmì de luójí, shēnrù pōuxī Dōngfāng zhéxué de sīxiǎng màiluò, yǐnlǐng dāngdài wénhuà yánjiū màixiàng xīn de diānfēng.',
      eng: 'Entering the C1 Fluent stage, learners read profound academic monographs and political-economic commentary. When the world faces the dual tests of inflation and economic recession, mastering key technologies and accelerating industrial transformation are core strategies for maintaining national competitiveness. In the humanities, scholars rely on erudite knowledge and rigorous logic to deeply analyze Eastern philosophical lineages, leading contemporary cultural research to new peaks.',
    },
    words: [
      { char: '邏輯', pinyin: 'luójí', pos: 'N', eng: 'Logic / Reasoning (邏 22畫 · 輯 16畫 = 38畫)', exZh: '這篇學術論文的推論邏輯非常嚴密。', exPy: 'Zhè piān xuéshù lùnwén de tuīlùn luójí fēicháng yánmì.', exEn: 'The deductive logic of this academic paper is extremely rigorous.' },
      { char: '關鍵', pinyin: 'guānjiàn', pos: 'N / Vs', eng: 'Key / Crucial factor / Hinge (關 19畫 · 鍵 17畫 = 36畫)', exZh: '掌握核心技術是產業轉型的關鍵。', exPy: 'Zhǎngwò héxīn jìshù shì chǎnyè zhuǎnxíng de guānjiàn.', exEn: 'Mastering core technology is the key to industrial transformation.' },
      { char: '巔峰', pinyin: 'diānfēng', pos: 'N', eng: 'Pinnacle / Summit / Peak (巔 22畫 · 峰 10畫 = 32畫)', exZh: '這位藝術家的創作達到了人生的巔峰。', exPy: 'Zhè wèi yìshùjiā de chuàngzuò dádào le rénshēng de diānfēng.', exEn: 'This artist\'s creation reached the pinnacle of his life.' },
      { char: '經濟蕭條', pinyin: 'jīngjì xiāotiáo', pos: 'N', eng: 'Economic recession / Depression (蕭 18畫 · 條 11畫)', exZh: '政府採取多項政策以應對全球經濟蕭條。', exPy: 'Zhèngfǔ cǎiqǔ duō xiàng zhèngcè yǐ yìngduì quánqiú jīngjì xiāotiáo.', exEn: 'The government adopted multiple policies to cope with the global economic downturn.' },
      { char: '淵博', pinyin: 'yuānbó', pos: 'Vs', eng: 'Erudite / Profound and extensive (淵 11畫 · 博 12畫)', exZh: '陳教授學識淵博，深受學生敬重。', exPy: 'Chén jiàoshòu xuéshì yuānbó, shēn shòu xuésheng jìngzhòng.', exEn: 'Professor Chen is erudite and deeply respected by students.' },
      { char: '哲學', pinyin: 'zhéxué', pos: 'N', eng: 'Philosophy (哲 10畫 · 學 16畫)', exZh: '東方哲學強調人與自然的和諧共存。', exPy: 'Dōngfāng zhéxué qiángdiào rén yǔ zìrán de héxié gòngcún.', exEn: 'Eastern philosophy emphasizes harmonious coexistence between humanity and nature.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'C1 Advanced Character Check: Choose the Traditional characters for <strong>luójí (logic — 邏 has 22 strokes, 輯 has 16 strokes!)</strong>:', options: ['邏輯', '巔峰', '關鍵', '淵博'], correct: '邏輯' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>陳教授學識_______，他要求論文必須符合嚴密的_______。</strong>', options: ['淵博、邏輯 (yuānbó, luójí)', '便宜、簡單 (piányí, jiǎndān)', '熱鬧、餐廳 (rènào, cāntīng)', '健康、運動 (jiànkāng, yùndòng)'], correct: '淵博、邏輯 (yuānbó, luójí)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>掌握關鍵技術並加速產業轉型，是應對全球經濟蕭條的核心策略。</strong>', options: ['Mastering key technologies and accelerating industrial transformation are core strategies for coping with a global economic downturn.', 'Eastern philosophy teaches us to respect nature and live a simple life.', 'The professor encouraged us to write our master\'s thesis in Traditional Chinese.', 'This artist reached the pinnacle of his career after studying abroad.'], correct: 'Mastering key technologies and accelerating industrial transformation are core strategies for coping with a global economic downturn.' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Mastering core technology is the key to industrial transformation."</strong>', tiles: ['掌握核心技術 (zhǎngwò héxīn jìshù)', '是 (shì)', '產業轉型的 (chǎnyè zhuǎnxíng de)', '關鍵。(guānjiàn.)'], correctOrder: ['掌握核心技術 (zhǎngwò héxīn jìshù)', '是 (shì)', '產業轉型的 (chǎnyè zhuǎnxíng de)', '關鍵。(guānjiàn.)'] },
    ],
  },

  // 27. LEVEL C1 (流利級): Stage 2 Literary Appreciation, Aesthetics & Classical Rhetoric
  {
    id: 'C1_Stage2',
    world: 'winter',
    difficultyLabel: 'C1 流利級高難度繁體 (19–29 畫：辭、蘊、鬱、觀)',
    section: 'LEVEL C1 (流利級 · 文學與美學)',
    sectionBadge: '❄️ LEVEL C1',
    sectionSub: '第十六課 文學賞析、文化底蘊與修辭美學 (Lesson 16: Literary Appreciation, Cultural Heritage & Rhetoric)',
    name: 'C1: Stage 2',
    title: 'Literary Aesthetics & Classical Rhetoric',
    ref: 'TOCFL Band C (Level C1): 修辭、意境、底蘊、鬱鬱蔥蔥、淋漓盡致、嘆為觀止',
    icon: '🖋️',
    officialAudio: getStageOfficialAudioFolderUrl('C1_Stage2'),
    dialogue: [
      { speaker: '友美', cls: 'speaker-tomomi', zh: '宜文，讀完這篇描寫臺灣山林的散文，作者把「鬱鬱蔥蔥」的森林意境表現得淋漓盡致！', py: 'Yíwén, dú wán zhè piān miáoxiě Táiwān shānlín de sǎnwén, zuòzhě bǎ "yùyù-cōngcōng" de sēnlín yìjìng biǎoxiàn de línlí-jìnzhì!', en: 'Yiwen, after reading this prose describing Taiwan\'s mountain forests, the author expressed the artistic conception of the "lush and verdant" (鬱鬱蔥蔥, 鬱=29 strokes!) forest most vividly!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '是啊！「鬱」這個字有二十九畫，是繁體字文化底蘊的代表之一，妳連這麼難的字都學會了！', py: 'Shì a! "Yù" zhège zì yǒu èrshíjiǔ huà, shì fántǐzì wénhuà dǐyùn de dàibiǎo zhī yī, nǐ lián zhème nán de zì dōu xuéhuì le!', en: 'Indeed! The character "鬱" has 29 strokes and represents the deep cultural heritage of Traditional characters—you\'ve even mastered such a difficult character!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '古典詩詞與現代修辭的巧妙結合，真是令人嘆為觀止！', py: 'Gǔdiǎn shīcí yǔ xiàndài xiūcí de qiǎomiào jiéhé, zhēn shì lìngrén tànwéi-guānzhǐ!', en: 'The ingenious combination of classical poetry and modern rhetoric is truly breathtaking (嘆為觀止)!' },
    ],
    story: {
      title: '繁體字的文化底蘊與文學意境 (Cultural Heritage of Traditional Characters & Literary Aesthetics)',
      text: '正體（繁體）漢字承載著深厚的歷史文化底蘊。以二十九畫的「鬱」字為例，既能形容山林「鬱鬱蔥蔥」的繁茂生機，也能描繪文人內心深沉的情感。優秀的文學家善於運用精妙的修辭，將壯麗的自然景觀與細膩的人生感悟表現得淋漓盡致。當讀者細細品味其中的意境時，無不對華語文字千錘百鍊的美學嘆為觀止。',
      pinyin:
        'Zhèngtǐ (fántǐ) Hànzì chéngzàizhe shēnhòu de lìshǐ wénhuà dǐyùn. Yǐ èrshíjiǔ huà de "yù" zì wéilì, jì néng xíngróng shānlín "yùyù-cōngcōng" de fánmào shēngjī, yě néng miáohuì wénrén nèixīn shēnchén de qínggǎn. Yōuxiù de wénxuéjiā shànyú yùnyòng jīngmiào de xiūcí, jiāng zhuànglì de zìrán jǐngguān yǔ xìnì de rénshēng gǎnwù biǎoxiàn de línlí-jìnzhì. Dāng dúzhě xìxì pǐnwèi qízhōng de yìjìng shí, wúbù duì Huáyǔ wénzì qiānchuí-bǎiliàn de měixué tànwéi-guānzhǐ.',
      eng: 'Traditional Chinese characters carry a profound historical and cultural heritage. Taking the 29-stroke character "鬱" as an example, it can describe both the lush vitality of "verdant" (鬱鬱蔥蔥) mountain forests and the deep emotions within a writer\'s heart. Outstanding literary masters excel at using exquisite rhetoric to express magnificent natural landscapes and delicate life insights most vividly (淋漓盡致), leaving readers in awe (嘆為觀止).',
    },
    words: [
      { char: '鬱鬱蔥蔥', pinyin: 'yùyù-cōngcōng', pos: 'Idiom', eng: 'Lush, verdant and thriving (鬱 29畫 · 蔥 13畫)', exZh: '阿里山上的千年神木依然鬱鬱蔥蔥。', exPy: 'Ālǐshān shàng de qiānnián shénmù yīrán yùyù-cōngcōng.', exEn: 'The thousand-year-old sacred trees on Alishan remain lush and verdant.' },
      { char: '文化底蘊', pinyin: 'wénhuà dǐyùn', pos: 'N', eng: 'Cultural heritage and depth (底 8畫 · 蘊 19畫)', exZh: '這座古城展現出深厚的文化底蘊。', exPy: 'Zhè zuò gǔchéng zhǎnxiàn chū shēnhòu de wénhuà dǐyùn.', exEn: 'This ancient city displays a profound cultural heritage.' },
      { char: '淋漓盡致', pinyin: 'línlí-jìnzhì', pos: 'Idiom', eng: 'Most vividly and thoroughly (淋 11畫 · 漓 14畫 · 盡 14畫 · 致 10畫)', exZh: '演員將角色的內心世界表現得淋漓盡致。', exPy: 'Yǎnyuán jiāng juésè de nèixīn shìjiè biǎoxiàn de línlí-jìnzhì.', exEn: 'The actor expressed the character\'s inner world most vividly and thoroughly.' },
      { char: '嘆為觀止', pinyin: 'tànwéi-guānzhǐ', pos: 'Idiom', eng: 'To acclaim as the acme of perfection / Breathtaking (觀 25畫)', exZh: '太魯閣峽谷的鬼斧神工令人嘆為觀止。', exPy: 'Tàilǔgé Xiágǔ de guǐfǔ-shéngōng lìngrén tànwéi-guānzhǐ.', exEn: 'The magnificent craftsmanship of nature in Taroko Gorge is breathtaking.' },
      { char: '修辭', pinyin: 'xiūcí', pos: 'N', eng: 'Rhetoric / Figures of speech (修 10畫 · 辭 19畫 = 29畫)', exZh: '恰當的修辭能讓文章更具感染力。', exPy: 'Qiàdàng de xiūcí néng ràng wénzhāng gèng jù gǎnrǎnlì.', exEn: 'Appropriate rhetoric makes writing much more compelling.' },
      { char: '意境', pinyin: 'yìjìng', pos: 'N', eng: 'Artistic conception / Mood (意 13畫 · 境 14畫 = 27畫)', exZh: '這幅山水畫充滿了空靈幽遠的意境。', exPy: 'Zhè fú shānshuǐhuà chōngmǎn le kōnglíng yōuyuǎn de yìjìng.', exEn: 'This landscape painting is filled with an ethereal and serene artistic mood.' },
    ],
    questions: [
      { type: 'mc-pinyin', q: 'Master Character Check: Choose the idiom containing the 29-stroke character <strong>鬱 (yùyù-cōngcōng — lush and verdant)</strong>:', options: ['鬱鬱蔥蔥', '淋漓盡致', '嘆為觀止', '融會貫通'], correct: '鬱鬱蔥蔥' },
      { type: 'fill-blank', q: 'Fill in the blank: <strong>作者運用精妙的_______，將山林的意境表現得_______！</strong>', options: ['修辭、淋漓盡致 (xiūcí, línlí-jìnzhì)', '邏輯、經濟蕭條 (luójí, jīngjì xiāotiáo)', '媒體、新聞報導 (méitǐ, xīnwén bàodǎo)', '餐廳、酸甜苦辣 (cāntīng, suāntián-kǔlà)'], correct: '修辭、淋漓盡致 (xiūcí, línlí-jìnzhì)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>太魯閣峽谷的壯麗景觀與深厚的文化底蘊，真是令人嘆為觀止！</strong>', options: ['The magnificent scenery of Taroko Gorge and profound cultural heritage are truly breathtaking!', 'The actor practiced every day to master the difficult lines in the movie.', 'Traditional Chinese characters have more strokes than simplified characters.', 'We took the train to visit the ancient city on the east coast of Taiwan.'], correct: 'The magnificent scenery of Taroko Gorge and profound cultural heritage are truly breathtaking!' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"This ancient city displays a profound cultural heritage."</strong>', tiles: ['這座古城 (zhè zuò gǔchéng)', '展現出 (zhǎnxiàn chū)', '深厚的 (shēnhòu de)', '文化底蘊。(wénhuà dǐyùn.)'], correctOrder: ['這座古城 (zhè zuò gǔchéng)', '展現出 (zhǎnxiàn chū)', '深厚的 (shēnhòu de)', '文化底蘊。(wénhuà dǐyùn.)'] },
    ],
  },

  // 28. LEVEL C1 FINAL EXAM (TOCFL BAND C GRAND MASTERY SUMMIT)
  {
    id: 'C1_Final',
    world: 'winter',
    difficultyLabel: 'TOCFL C1 流利級終極巔峰認證',
    isFinalExam: true,
    section: 'LEVEL C1 FINAL EXAM (流利級終極巔峰)',
    sectionBadge: '👑 C1 GRAND SUMMIT',
    sectionSub: 'TOCFL Band C (Level C1) 流利級終極認證大考 (Novice → A1 → A2 → B1 → B2 → C1)',
    name: 'C1 Final Exam',
    title: 'TOCFL Level C1 Grand Mastery Summit',
    ref: 'Official TOCFL Complete Mastery Summit: Novice–A1 (School) → A2–B1 (Candy) → B1–C1 (Winter)',
    icon: '👑',
    officialAudio: getStageOfficialAudioFolderUrl('C1_Final'),
    dialogue: [
      { speaker: '陳教授', cls: 'speaker-teacher', zh: '恭喜你們！從最基礎的拼音與筆畫，一路披荊斬棘登上了 TOCFL C1 流利級的冰雪巔峰！', py: 'Gōngxǐ nǐmen! Cóng zuì jīchǔ de pīnyīn yǔ bǐhuà, yílù pījīng-zhǎnjí dēngshàng le TOCFL C1 Liúlìjí de bīngxuě diānfēng!', en: 'Congratulations! From the most basic Pinyin and strokes, you have overcome all obstacles to reach the TOCFL C1 Fluent snow peak!' },
      { speaker: '友美', cls: 'speaker-tomomi', zh: '謝謝教授的教導！現在無論是二十九畫的「鬱」，還是深奧的文學修辭與哲學著作，我都無所畏懼了！', py: 'Xièxie jiàoshòu de jiàodǎo! Xiànzài wúlùn shì èrshíjiǔ huà de "yù", háishì shēn\'ào de wénxué xiūcí yǔ zhéxué zhùzuò, wǒ dōu wúsuǒ-wèijù le!', en: 'Thank you for your guidance, Professor! Now whether it\'s the 29-stroke character "鬱" or profound literary rhetoric and philosophical works, I am fearless!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '學無止境，我們會將所學融會貫通，在國際舞台上展現深厚的華語底蘊！', py: 'Xuéwúzhǐjìng, wǒmen huì jiāng suǒxué rónghuì-guàntōng, zài guójì wǔtái shàng zhǎnxiàn shēnhòu de Huáyǔ dǐyùn!', en: 'Learning is boundless; we will thoroughly integrate what we have learned and demonstrate profound Chinese mastery on the international stage!' },
    ],
    story: {
      title: '登頂 TOCFL C1 流利級巔峰 (Ascending the TOCFL C1 Fluent Summit)',
      text: '回顧這段漫長而充實的學習旅程：在校園文具地圖（Novice–A1）裡，我們打下了紮實的發音與基礎漢字根基；在糖果冒險王國（A2–B1）中，我們學會了參觀藝術展覽、保護自然環境、體諒他人與獨立思考；而在冰糖雪國巔峰（B1–C1）裡，我們更進一步掌握了媒體思辨、職場創新、永續生態、四字成語以及高階學術邏輯與文學修辭。恭喜你圓滿完成 TOCFL 全階段挑戰，榮登 C1 流利級終極金榜！',
      pinyin:
        'Huígù zhè duàn màncháng ér chōngshí de xuéxí lǚchéng: zài Xiàoyuán Wénjù Dìtú (Novice–A1) lǐ, wǒmen dǎxià le zhāshí de fāyīn yǔ jīchǔ Hànzì gēnjī; zài Tángguǒ Màoxiǎn Wángguó (A2–B1) zhōng, wǒmen xuéhuì le cānguān yìshù zhǎnlǎn, bǎohù zìrán huánjìng, tǐliàng tārén yǔ dúlì sīkǎo; ér zài Bīngtáng Xuěguó Diānfēng (B1–C1) lǐ, wǒmen gèng jìnyíbù zhǎngwò le méitǐ sībiàn, zhíchǎng chuàngxīn, yǒngxù shēngtài, sìzì chéngyǔ yǐjí gāojiē xuéshù luójí yǔ wénxué xiūcí. Gōngxǐ nǐ yuánmǎn wánchéng TOCFL quán jiēduàn tiǎozhàn, róngdēng C1 Liúlìjí zhōngjí jīnbǎng!',
      eng: 'Looking back on this fulfilling learning journey: in the School Stationery Map (Novice–A1), we built a solid foundation in pronunciation and basic Hanzi; in the Candy Kingdom (A2–B1), we learned to visit art exhibitions, protect the environment, empathize with others, and think critically; and in the Frosted Winter Peak (B1–C1), we mastered media literacy, workplace innovation, ecological sustainability, four-character idioms, academic logic, and literary rhetoric. Congratulations on reaching the TOCFL C1 Grand Summit!',
    },
    words: [
      { char: '鬱鬱蔥蔥', pinyin: 'yùyù-cōngcōng', pos: 'Idiom', eng: 'Lush and verdant (鬱 29畫)', exZh: '山林間鬱鬱蔥蔥，生機盎然。', exPy: 'Shānlín jiān yùyù-cōngcōng, shēngjī-àngrán.', exEn: 'The mountain forests are lush, verdant, and full of vitality.' },
      { char: '融會貫通', pinyin: 'rónghuì-guàntōng', pos: 'Idiom', eng: 'Thoroughly master and integrate', exZh: '他將哲學邏輯與文學修辭融會貫通。', exPy: 'Tā jiāng zhéxué luójí yǔ wénxué xiūcí rónghuì-guàntōng.', exEn: 'He thoroughly integrated philosophical logic and literary rhetoric.' },
      { char: '淋漓盡致', pinyin: 'línlí-jìnzhì', pos: 'Idiom', eng: 'Most vividly and thoroughly', exZh: '這篇文章將文化底蘊展現得淋漓盡致。', exPy: 'Zhè piān wénzhāng jiāng wénhuà dǐyùn zhǎnxiàn de línlí-jìnzhì.', exEn: 'This essay displays cultural depth most vividly and thoroughly.' },
      { char: '嘆為觀止', pinyin: 'tànwéi-guānzhǐ', pos: 'Idiom', eng: 'Breathtaking / Acme of perfection', exZh: '正體漢字的結構美學令人嘆為觀止。', exPy: 'Zhèngtǐ Hànzì de jiégòu měixué lìngrén tànwéi-guānzhǐ.', exEn: 'The structural aesthetics of Traditional Chinese characters are breathtaking.' },
      { char: '巔峰', pinyin: 'diānfēng', pos: 'N', eng: 'Pinnacle / Summit (巔 22畫)', exZh: '恭喜你成功登上華語學習的巔峰！', exPy: 'Gōngxǐ nǐ chénggōng dēngshàng Huáyǔ xuéxí de diānfēng!', exEn: 'Congratulations on successfully reaching the summit of Chinese learning!' },
    ],
    questions: [
      { type: 'fill-blank', q: 'C1 Grand Summit Exam: <strong>優秀的學者能將深奧的哲學_______與文學_______融會貫通。</strong>', options: ['邏輯、修辭 (luójí, xiūcí)', '餐廳、禮物 (cāntīng, lǐwù)', '公車、時間 (gōngchē, shíjiān)', '水果、奶茶 (shuǐguǒ, nǎichá)'], correct: '邏輯、修辭 (luójí, xiūcí)' },
      { type: 'fill-blank', q: 'C1 Grand Summit Exam: <strong>正體漢字承載著深厚的文化_______，其結構美學令人_______！</strong>', options: ['底蘊、嘆為觀止 (dǐyùn, tànwéi-guānzhǐ)', '現象、經濟蕭條 (xiànxiàng, jīngjì xiāotiáo)', '運動、身體健康 (yùndòng, shēntǐ jiànkāng)', '便宜、生日快樂 (piányí, shēngrì kuàilè)'], correct: '底蘊、嘆為觀止 (dǐyùn, tànwéi-guānzhǐ)' },
      { type: 'mc-char-to-eng', q: 'Translate: <strong>學無止境，我們會將所學融會貫通，在國際舞台上展現深厚的華語底蘊！</strong>', options: ['Learning is boundless; we will thoroughly integrate what we have learned and demonstrate profound Chinese mastery on the international stage!', 'We have finished studying all the basic Chinese characters in the textbook.', 'Studying abroad in Taiwan was a very happy memory for all of us.', 'Please write your name and phone number with a pen on the form.'], correct: 'Learning is boundless; we will thoroughly integrate what we have learned and demonstrate profound Chinese mastery on the international stage!' },
      { type: 'word-bank', q: 'Sentence Builder: <strong>"Congratulations on reaching the summit of Chinese learning!"</strong>', tiles: ['恭喜你 (gōngxǐ nǐ)', '成功登上 (chénggōng dēngshàng)', '華語學習的 (Huáyǔ xuéxí de)', '巔峰！(diānfēng!)'], correctOrder: ['恭喜你 (gōngxǐ nǐ)', '成功登上 (chénggōng dēngshàng)', '華語學習的 (Huáyǔ xuéxí de)', '巔峰！(diānfēng!)'] },
    ],
  },
];

export const HANZI_INFO_MAP: Record<string, HanziCharInfo> = {
  // Novice – A1 (School World: 4–12 strokes)
  你: { pinyin: 'nǐ', meaning: 'you', radical: '亻 (Person 人)', strokeCount: 7, strokes: ['撇 (piě)', '豎 (shù)', '撇 (piě)', '橫鉤 (hénggōu)', '豎鉤 (shùgōu)', '撇 (piě)', '點 (diǎn)'] },
  好: { pinyin: 'hǎo', meaning: 'good / well', radical: '女 (Woman 女)', strokeCount: 6, strokes: ['撇點 (piědiǎn)', '撇 (piě)', '提 (tí)', '橫撇 (héngpiě)', '彎鉤 (wāngōu)', '橫 (héng)'] },
  謝: { pinyin: 'xiè', meaning: 'to thank', radical: '言 (Speech 言)', strokeCount: 17, strokes: ['點 (diǎn)', '橫折提 (héngzhétí)', '撇 (piě)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '豎折 (shùzhé)'] },
  不: { pinyin: 'bù / bú', meaning: 'not / no', radical: '一 (One 一)', strokeCount: 4, strokes: ['橫 (héng)', '撇 (piě)', '豎 (shù)', '點 (diǎn)'] },
  客: { pinyin: 'kè', meaning: 'guest / customer', radical: '宀 (Roof 宀)', strokeCount: 9, strokes: ['點 (diǎn)', '點 (diǎn)', '橫撇 (héngpiě)', '撇 (piě)', '橫撇 (héngpiě)', '捺 (nà)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)'] },
  氣: { pinyin: 'qì', meaning: 'air / spirit', radical: '气 (Steam 气)', strokeCount: 10, strokes: ['撇 (piě)', '橫 (héng)', '橫 (héng)', '橫折斜鉤 (héngzhéxiégōu)', '點 (diǎn)', '點 (diǎn)', '提 (tí)', '撇 (piě)', '捺 (nà)'] },
  對: { pinyin: 'duì', meaning: 'correct / right', radical: '寸 (Inch 寸)', strokeCount: 14, strokes: ['撇 (piě)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '豎鉤 (shùgōu)', '點 (diǎn)'] },
  起: { pinyin: 'qǐ', meaning: 'to rise / get up', radical: '走 (Walk 走)', strokeCount: 10, strokes: ['橫 (héng)', '豎 (shù)', '橫 (héng)', '豎 (shù)', '橫 (héng)', '撇 (piě)', '捺 (nà)', '橫折 (héngzhé)', '豎彎鉤 (shùwāngōu)'] },
  老: { pinyin: 'lǎo', meaning: 'old / teacher', radical: '耂 (Old 耂)', strokeCount: 6, strokes: ['橫 (héng)', '豎 (shù)', '橫 (héng)', '撇 (piě)', '撇 (piě)', '豎彎鉤 (shùwāngōu)'] },
  師: { pinyin: 'shī', meaning: 'master / teacher', radical: '巾 (Cloth 巾)', strokeCount: 10, strokes: ['撇 (piě)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折鉤 (héngzhégōu)', '豎 (shù)'] },
  學: { pinyin: 'xué', meaning: 'to study / learn', radical: '子 (Child 子)', strokeCount: 16, strokes: ['撇 (piě)', '點 (diǎn)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)', '撇 (piě)', '點 (diǎn)', '點 (diǎn)', '橫鉤 (hénggōu)', '橫折 (héngzhé)', '彎鉤 (wāngōu)', '橫 (héng)', '橫撇 (héngpiě)', '豎鉤 (shùgōu)', '橫 (héng)'] },
  生: { pinyin: 'shēng', meaning: 'student / birth', radical: '生 (Life 生)', strokeCount: 5, strokes: ['撇 (piě)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫 (héng)'] },
  朋: { pinyin: 'péng', meaning: 'friend', radical: '月 (Moon 月)', strokeCount: 8, strokes: ['撇 (piě)', '橫折鉤 (héngzhégōu)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '橫折鉤 (héngzhégōu)', '橫 (héng)', '橫 (héng)'] },
  友: { pinyin: 'yǒu', meaning: 'friend', radical: '又 (Again 又)', strokeCount: 4, strokes: ['橫 (héng)', '撇 (piě)', '橫撇 (héngpiě)', '捺 (nà)'] },
  美: { pinyin: 'měi', meaning: 'beautiful / America', radical: '羊 (Sheep 羊)', strokeCount: 9, strokes: ['點 (diǎn)', '撇 (piě)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '捺 (nà)'] },
  日: { pinyin: 'rì', meaning: 'sun / day / Japan', radical: '日 (Sun 日)', strokeCount: 4, strokes: ['豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)'] },
  本: { pinyin: 'běn', meaning: 'origin / book', radical: '木 (Wood 木)', strokeCount: 5, strokes: ['橫 (héng)', '豎 (shù)', '撇 (piě)', '捺 (nà)', '橫 (héng)'] },
  茶: { pinyin: 'chá', meaning: 'tea', radical: '艹 (Grass 草)', strokeCount: 9, strokes: ['橫 (héng)', '豎 (shù)', '豎 (shù)', '撇 (piě)', '捺 (nà)', '橫 (héng)', '豎鉤 (shùgōu)', '撇 (piě)', '點 (diǎn)'] },
  水: { pinyin: 'shuǐ', meaning: 'water', radical: '水 (Water 水)', strokeCount: 4, strokes: ['豎鉤 (shùgōu)', '橫撇 (héngpiě)', '撇 (piě)', '捺 (nà)'] },
  點: { pinyin: 'diǎn', meaning: "o'clock / dot", radical: '黑 (Black 黑)', strokeCount: 17, strokes: ['豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)'] },
  買: { pinyin: 'mǎi', meaning: 'to buy', radical: '貝 (Shell 貝)', strokeCount: 12, strokes: ['橫鉤 (hénggōu)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)'] },
  心: { pinyin: 'xīn', meaning: 'heart / happy', radical: '心 (Heart 心)', strokeCount: 4, strokes: ['點 (diǎn)', '臥鉤 (wògōu)', '點 (diǎn)', '點 (diǎn)'] },

  // A2 – B1 Harder Traditional Characters (Candy World: 14–26 strokes)
  藝: { pinyin: 'yì', meaning: 'art / skill / talent', radical: '艸 (Grass 艸)', strokeCount: 18, strokes: ['橫 (héng)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '豎 (shù)', '提 (tí)', '橫折彎鉤 (héngzhéwāngōu)', '點 (diǎn)', '橫 (héng)', '撇折 (piězhé)', '點 (diǎn)'] },
  覽: { pinyin: 'lǎn', meaning: 'to view / exhibit / inspect', radical: '見 (See 見)', strokeCount: 21, strokes: ['橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '豎 (shù)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '豎彎鉤 (shùwāngōu)'] },
  觀: { pinyin: 'guān', meaning: 'to observe / view / outlook', radical: '見 (See 見)', strokeCount: 25, strokes: ['橫 (héng)', '豎 (shù)', '豎 (shù)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '撇 (piě)', '豎彎鉤 (shùwāngōu)'] },
  環: { pinyin: 'huán', meaning: 'ring / environment / surround', radical: '玉 (Jade 玉)', strokeCount: 17, strokes: ['橫 (héng)', '橫 (héng)', '豎 (shù)', '提 (tí)', '豎 (shù)', '橫折 (héngzhé)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '豎提 (shùtí)', '撇 (piě)', '捺 (nà)'] },
  護: { pinyin: 'hù', meaning: 'to protect / guard / shield', radical: '言 (Speech 言)', strokeCount: 20, strokes: ['點 (diǎn)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '豎 (shù)', '撇 (piě)', '豎 (shù)', '橫撇 (héngpiě)', '捺 (nà)'] },
  續: { pinyin: 'xù', meaning: 'to continue / extend', radical: '糸 (Silk 糸)', strokeCount: 21, strokes: ['撇折 (piězhé)', '撇折 (piězhé)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)'] },
  醫: { pinyin: 'yī', meaning: 'medicine / hospital / doctor', radical: '酉 (Wine 酉)', strokeCount: 18, strokes: ['橫 (héng)', '撇 (piě)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)', '豎折 (shùzhé)', '撇 (piě)', '橫折彎 (héngzhéwān)', '橫撇 (héngpiě)', '捺 (nà)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)'] },
  鍛: { pinyin: 'duàn', meaning: 'to forge / temper / exercise', radical: '金 (Gold 金)', strokeCount: 17, strokes: ['撇 (piě)', '點 (diǎn)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '點 (diǎn)', '撇 (piě)', '提 (tí)', '撇 (piě)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '橫折彎 (héngzhéwān)', '橫撇 (héngpiě)', '捺 (nà)'] },
  鍊: { pinyin: 'liàn', meaning: 'chain / smelt / train', radical: '金 (Gold 金)', strokeCount: 17, strokes: ['撇 (piě)', '點 (diǎn)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '點 (diǎn)', '撇 (piě)', '提 (tí)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '撇 (piě)', '捺 (nà)'] },
  複: { pinyin: 'fù', meaning: 'complex / duplicate / repeat', radical: '衣 (Clothing 衤)', strokeCount: 14, strokes: ['點 (diǎn)', '橫撇 (héngpiě)', '豎 (shù)', '撇 (piě)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '橫撇 (héngpiě)', '捺 (nà)'] },
  雜: { pinyin: 'zá', meaning: 'mixed / complex / miscellaneous', radical: '隹 (Short-tailed bird 隹)', strokeCount: 18, strokes: ['點 (diǎn)', '橫 (héng)', '撇 (piě)', '點 (diǎn)', '橫 (héng)', '豎 (shù)', '撇 (piě)', '點 (diǎn)', '撇 (piě)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫 (héng)'] },
  餐: { pinyin: 'cān', meaning: 'meal / dining / food', radical: '食 (Food 食)', strokeCount: 16, strokes: ['豎 (shù)', '橫 (héng)', '撇 (piě)', '橫撇 (héngpiě)', '點 (diǎn)', '橫撇 (héngpiě)', '捺 (nà)', '撇 (piě)', '捺 (nà)', '點 (diǎn)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '豎提 (shùtí)', '撇 (piě)', '點 (diǎn)'] },
  廳: { pinyin: 'tīng', meaning: 'hall / restaurant / office', radical: '广 (Cliff 广)', strokeCount: 25, strokes: ['點 (diǎn)', '橫 (héng)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '點 (diǎn)', '臥鉤 (wògōu)'] },
  讚: { pinyin: 'zàn', meaning: 'to praise / commend / applaud', radical: '言 (Speech 言)', strokeCount: 26, strokes: ['點 (diǎn)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫 (héng)', '撇 (piě)', '豎彎鉤 (shùwāngōu)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)'] },
  驗: { pinyin: 'yàn', meaning: 'experience / examine / verify', radical: '馬 (Horse 馬)', strokeCount: 23, strokes: ['橫 (héng)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折鉤 (héngzhégōu)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)', '撇 (piě)', '捺 (nà)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '點 (diǎn)'] },
  響: { pinyin: 'xiǎng', meaning: 'echo / sound / influence', radical: '音 (Sound 音)', strokeCount: 21, strokes: ['撇折 (piězhé)', '撇折 (piězhé)', '點 (diǎn)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '豎提 (shùtí)', '點 (diǎn)', '橫折彎鉤 (héngzhéwāngōu)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)'] },
  體: { pinyin: 'tǐ', meaning: 'body / empathy / system', radical: '骨 (Bone 骨)', strokeCount: 23, strokes: ['豎 (shù)', '橫折 (héngzhé)', '橫折 (héngzhé)', '點 (diǎn)', '橫撇 (héngpiě)', '豎 (shù)', '橫折鉤 (héngzhégōu)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '竖 (shù)', '橫 (héng)'] },
  懷: { pinyin: 'huái', meaning: 'bosom / care / cherish', radical: '心 (Heart 忄)', strokeCount: 19, strokes: ['點 (diǎn)', '點 (diǎn)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '撇 (piě)', '豎 (shù)', '撇 (piě)', '捺 (nà)'] },

  // B2 – C1 Master Traditional Characters (Winter World: 18–29 strokes)
  競: { pinyin: 'jìng', meaning: 'to compete / contend / strive', radical: '立 (Stand 立)', strokeCount: 20, strokes: ['點 (diǎn)', '橫 (héng)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '豎彎鉤 (shùwāngōu)', '點 (diǎn)', '橫 (héng)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇 (piě)', '豎彎鉤 (shùwāngōu)'] },
  變: { pinyin: 'biàn', meaning: 'to change / transform / climate shift', radical: '言 (Speech 言)', strokeCount: 23, strokes: ['點 (diǎn)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '撇折 (piězhé)', '撇折 (piězhé)', '點 (diǎn)', '撇 (piě)', '橫撇 (héngpiě)', '捺 (nà)'] },
  辭: { pinyin: 'cí', meaning: 'rhetoric / diction / decline', radical: '辛 (Bitter 辛)', strokeCount: 19, strokes: ['撇 (piě)', '點 (diǎn)', '點 (diǎn)', '撇 (piě)', '橫折 (héngzhé)', '豎 (shù)', '撇 (piě)', '點 (diǎn)', '點 (diǎn)', '橫 (héng)', '點 (diǎn)', '撇 (piě)', '橫 (héng)', '橫 (héng)', '豎 (shù)'] },
  邏: { pinyin: 'luó', meaning: 'logic / patrol / sequence', radical: '辵 (Walk 辶)', strokeCount: 22, strokes: ['豎 (shù)', '橫折 (héngzhé)', '豎 (shù)', '豎 (shù)', '橫 (héng)', '撇折 (piězhé)', '撇折 (piězhé)', '點 (diǎn)', '撇 (piě)', '豎 (shù)', '點 (diǎn)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '豎 (shù)', '橫 (héng)', '點 (diǎn)', '橫折折撇 (héngzhézhépiě)', '捺 (nà)'] },
  巔: { pinyin: 'diān', meaning: 'summit / mountain peak / pinnacle', radical: '山 (Mountain 山)', strokeCount: 22, strokes: ['豎 (shù)', '豎折 (shùzhé)', '豎 (shù)', '橫 (héng)', '豎 (shù)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)', '橫 (héng)', '撇 (piě)', '豎 (shù)', '橫折 (héngzhé)', '橫 (héng)', '橫 (héng)', '橫 (héng)', '撇 (piě)', '點 (diǎn)'] },
  鬱: { pinyin: 'yù', meaning: 'lush / verdant / profound / dense', radical: '鬯 (Sacrificial wine 鬯)', strokeCount: 29, strokes: ['橫 (héng)', '豎 (shù)', '撇 (piě)', '點 (diǎn)', '撇 (piě)', '點 (diǎn)', '點 (diǎn)', '點 (diǎn)', '橫 (héng)', '竖折 (shùzhé)', '豎 (shù)', '橫 (héng)', '豎 (shù)', '撇 (piě)', '捺 (nà)', '橫折鉤 (héngzhégōu)', '撇 (piě)', '點 (diǎn)', '撇 (piě)', '撇 (piě)', '撇 (piě)'] },
};

export const INITIAL_DICTIONARY: DictionaryItem[] = FULL_TOCFL_8000_DICTIONARY;

export const CURRICULUM_STAGES = TOCFL_LEVELS;

