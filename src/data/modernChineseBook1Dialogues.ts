/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Official Tamkang University CLC 《時代華語 第一冊》 (Modern Chinese Book 1)
 * Complete Dialogues (對話一 & 對話二), Short Readings (短文), Vocabulary & Audio Mappings
 * Source: https://sites.google.com/clc.tku.edu.tw/modernchinese-official/第一冊
 */

import type { DialogueLine, StoryData, WordItem } from '../types.ts';

export interface ModernChineseBook1LessonDialogue {
  key: string; // 'B1-L00' .. 'B1-L16'
  lesson: number;
  unitNum: string;
  band: 'Band A' | 'Band B' | 'Band C';
  level: 'Novice 1' | 'Novice 2' | 'A1' | 'A2';
  titleZh: string;
  titleEn: string;
  ref: string;
  folderId: string;
  dialogue1AudioId: string;
  dialogue2AudioId?: string;
  readingAudioId?: string;
  dialogue1: DialogueLine[];
  dialogue2: DialogueLine[];
  combinedDialogue: DialogueLine[];
  reading: StoryData;
  vocab: string[];
  words: WordItem[];
}

export const MODERN_CHINESE_BOOK1_DIALOGUES: ModernChineseBook1LessonDialogue[] = [
  // =========================================================================
  // LESSON 0: 中文基礎 (Chinese Basics: Pinyin, Tones & Classroom Expressions)
  // =========================================================================
  {
    key: 'B1-L00',
    lesson: 0,
    unitNum: '00',
    band: 'Band A',
    level: 'Novice 1',
    titleZh: '第0課 中文基礎',
    titleEn: 'Chinese Basics: Greetings, Tones & Classroom Expressions',
    ref: '時代華語 第一冊 · 第0課 中文基礎 (Modern Chinese Book 1 · Lesson 0)',
    folderId: '1lIHhM3tCi60Ug1yG9fw0K8kAdrhvB2yj',
    dialogue1AudioId: '1HAbVfIJ5h2xqlQEUq4PGLAyVcIJsa_3F',
    dialogue2AudioId: '1XCSRRGyd8XavRfmo3swz_TG1c-3mr5PQ',
    readingAudioId: '1BfnMqMUdFN_wirVRO5MvBGcvXhhUyfnS',
    dialogue1: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們好！請進，請坐。', py: 'Tóngxuémen hǎo! Qǐng jìn, qǐng zuò.', en: 'Hello classmates! Please come in, please sit down.' },
      { speaker: '學生', cls: 'speaker-tomomi', zh: '老師好！謝謝老師。', py: 'Lǎoshī hǎo! Xièxie lǎoshī.', en: 'Hello Teacher! Thank you, Teacher.' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '不客氣。我們現在開始上課。請聽我說，請跟我念。', py: 'Bú kèqì. Wǒmen xiànzài kāishǐ shàngkè. Qǐng tīng wǒ shuō, qǐng gēn wǒ niàn.', en: 'You are welcome. Let us start class now. Please listen to me and repeat after me.' },
      { speaker: '學生', cls: 'speaker-zhongming', zh: '對不起，老師，請問這個字怎麼念？', py: 'Duìbuqǐ, lǎoshī, qǐngwèn zhège zì zěnme niàn?', en: 'Excuse me, Teacher, how do you pronounce this character?' },
    ],
    dialogue2: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '沒關係。這個字念「好」，第三聲。大家懂了嗎？', py: 'Méi guānxi. Zhège zì niàn "hǎo", dì-sān shēng. Dàjiā dǒng le ma?', en: 'No problem. This character is pronounced "hǎo", third tone. Does everyone understand?' },
      { speaker: '學生', cls: 'speaker-yiwen', zh: '懂了，謝謝老師！', py: 'Dǒng le, xièxie lǎoshī!', en: 'Understood, thank you Teacher!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '很好！今天下課了，同學們再見！', py: 'Hěn hǎo! Jīntiān xiàkè le, tóngxuémen zàijiàn!', en: 'Very good! Class is dismissed for today, goodbye classmates!' },
      { speaker: '學生', cls: 'speaker-tomomi', zh: '老師再見！明天見！', py: 'Lǎoshī zàijiàn! Míngtiān jiàn!', en: 'Goodbye Teacher! See you tomorrow!' },
    ],
    combinedDialogue: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們好！請進，請坐。', py: 'Tóngxuémen hǎo! Qǐng jìn, qǐng zuò.', en: 'Hello classmates! Please come in, please sit down.' },
      { speaker: '學生', cls: 'speaker-tomomi', zh: '老師好！謝謝老師。', py: 'Lǎoshī hǎo! Xièxie lǎoshī.', en: 'Hello Teacher! Thank you, Teacher.' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '不客氣。我們現在開始上課。請聽我說，請跟我念。', py: 'Bú kèqì. Wǒmen xiànzài kāishǐ shàngkè. Qǐng tīng wǒ shuō, qǐng gēn wǒ niàn.', en: 'You are welcome. Let us start class now. Please listen to me and repeat after me.' },
      { speaker: '學生', cls: 'speaker-zhongming', zh: '對不起，老師，請問這個字怎麼念？', py: 'Duìbuqǐ, lǎoshī, qǐngwèn zhège zì zěnme niàn?', en: 'Excuse me, Teacher, how do you pronounce this character?' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '沒關係。這個字念「好」，第三聲。大家懂了嗎？', py: 'Méi guānxi. Zhège zì niàn "hǎo", dì-sān shēng. Dàjiā dǒng le ma?', en: 'No problem. This character is pronounced "hǎo", third tone. Does everyone understand?' },
      { speaker: '學生', cls: 'speaker-yiwen', zh: '懂了，謝謝老師！', py: 'Dǒng le, xièxie lǎoshī!', en: 'Understood, thank you Teacher!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '很好！今天下課了，同學們再見！', py: 'Hěn hǎo! Jīntiān xiàkè le, tóngxuémen zàijiàn!', en: 'Very good! Class is dismissed for today, goodbye classmates!' },
      { speaker: '學生', cls: 'speaker-tomomi', zh: '老師再見！明天見！', py: 'Lǎoshī zàijiàn! Míngtiān jiàn!', en: 'Goodbye Teacher! See you tomorrow!' },
    ],
    reading: {
      title: '中文基礎與課堂用語 (Classroom Fundamentals & Pinyin)',
      text: '歡迎學習中文！中文有四個聲調：第一聲平平高高的（mā），第二聲向上升（má），第三聲先降後升（mǎ），第四聲向下落（mà），還有輕聲。認識基本筆畫「橫、豎、撇、捺、點、折、提」。在課堂上常說「你好」、「老師好」、「謝謝」、「不客氣」、「對不起」、「沒關係」、「請問」、「懂了嗎」和「再見」。',
      pinyin: 'Huānyíng xuéxí Zhōngwén! Zhōngwén yǒu sì gè shēngdiào: dì-yī shēng píngpíng gāogāo de (mā), dì-èr shēng xiàngshàng shēng (má), dì-sān shēng xiān jiàng hòu shēng (mǎ), dì-sì shēng xiàngxià luò (mà), háiyǒu qīngshēng. Rènshì jīběn bǐhuà "héng, shù, piě, nà, diǎn, zhé, tí". Zài kètáng shàng cháng shuō "nǐ hǎo", "lǎoshī hǎo", "xièxie", "bú kèqì", "duìbuqǐ", "méi guānxi", "qǐngwèn", "dǒng le ma" hé "zàijiàn".',
      eng: 'Welcome to learning Chinese! Mandarin has four main tones plus a neutral tone. Learn the basic character strokes "héng, shù, piě, nà, diǎn, zhé, tí". In the classroom, use polite expressions: "Hello", "Hello Teacher", "Thank you", "You are welcome", "Sorry", "It is okay", "Excuse me", "Do you understand?", and "Goodbye".',
    },
    vocab: ['你好', '老師', '謝謝', '不客氣', '對不起', '沒關係', '請', '請問', '懂', '再見'],
    words: [
      { char: '你好', pinyin: 'nǐ hǎo', pos: 'Phrase', eng: 'Hello / How do you do', exZh: '你好！很高興認識你。', exPy: 'Nǐ hǎo! Hěn gāoxìng rènshì nǐ.', exEn: 'Hello! Nice to meet you.' },
      { char: '謝謝', pinyin: 'xièxie', pos: 'V', eng: 'Thank you', exZh: '謝謝老師！', exPy: 'Xièxie lǎoshī!', exEn: 'Thank you, Teacher!' },
      { char: '不客氣', pinyin: 'bú kèqì', pos: 'Phrase', eng: 'You are welcome', exZh: '謝謝你！不客氣！', exPy: 'Xièxie nǐ! Bú kèqì!', exEn: 'Thank you! You are welcome!' },
      { char: '對不起', pinyin: 'duìbuqǐ', pos: 'Phrase', eng: 'I am sorry / Excuse me', exZh: '對不起，我遲到了。', exPy: 'Duìbuqǐ, wǒ chídào le.', exEn: 'Sorry, I am late.' },
      { char: '沒關係', pinyin: 'méi guānxi', pos: 'Phrase', eng: 'It is okay / Never mind', exZh: '沒關係，請坐。', exPy: 'Méi guānxi, qǐng zuò.', exEn: 'It is okay, please sit down.' },
      { char: '再見', pinyin: 'zàijiàn', pos: 'V', eng: 'Goodbye / See you again', exZh: '老師再見！', exPy: 'Lǎoshī zàijiàn!', exEn: 'Goodbye, Teacher!' },
    ],
  },

  // =========================================================================
  // LESSON 1: 新同學 (New Classmate)
  // =========================================================================
  {
    key: 'B1-L01',
    lesson: 1,
    unitNum: '01',
    band: 'Band A',
    level: 'Novice 1',
    titleZh: '第一課 新同學',
    titleEn: 'New Classmate',
    ref: '時代華語 第一冊 · 第一課 新同學 (Modern Chinese Book 1 · Lesson 1)',
    folderId: '1OTrAUzAg-zgHognGtnB3dEPwdNrG_Xmn',
    dialogue1AudioId: '17_lRbDp5E1uVdBzCszjIVNhLk4lwv-2G',
    dialogue2AudioId: '1X6cGIFVdShCzCBj49RNzQThUwzq2bcff',
    readingAudioId: '10I89BXrIc-J8vVyN_x_KrXHCTaKvxkWq',
    dialogue1: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '宜文，她是誰？', py: 'Yíwén, tā shì shéi?', en: 'Yiwen, who is she?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '她是新同學，叫友美。她很可愛。', py: "Tā shì xīn tóngxué, jiào Yǒuměi. Tā hěn kě'ài.", en: 'She is a new classmate, named Tomomi. She is very cute.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '她是哪國人？妳知道嗎？', py: 'Tā shì nǎ guó rén? Nǐ zhīdào ma?', en: 'What nationality is she? Do you know?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我知道，她是日本人。', py: 'Wǒ zhīdào, tā shì Rìběnrén.', en: 'I know, she is Japanese.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '她很漂亮。', py: 'Tā hěn piàoliang.', en: 'She is very pretty.' },
    ],
    dialogue2: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳好！我叫李中明，請問妳貴姓？', py: 'Nǐ hǎo! Wǒ jiào Lǐ Zhōngmíng, qǐngwèn nǐ guìxìng?', en: 'Hello! My name is Li Zhongming. May I ask your surname?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我姓小林，叫友美。', py: 'Wǒ xìng Xiǎolín, jiào Yǒuměi.', en: 'My surname is Kobayashi, and my given name is Tomomi.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '請問妳是哪國人？', py: 'Qǐngwèn nǐ shì nǎ guó rén?', en: 'Excuse me, what nationality are you?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我是日本人，你呢？', py: 'Wǒ shì Rìběnrén, nǐ ne?', en: 'I am Japanese, and you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我是印尼人。妳喜歡臺灣嗎？', py: 'Wǒ shì Yìnnírén. Nǐ xǐhuān Táiwān ma?', en: 'I am Indonesian. Do you like Taiwan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我很喜歡臺灣！', py: 'Wǒ hěn xǐhuān Táiwān!', en: 'I like Taiwan very much!' },
    ],
    combinedDialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '宜文，她是誰？', py: 'Yíwén, tā shì shéi?', en: 'Yiwen, who is she?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '她是新同學，叫友美。她很可愛。', py: "Tā shì xīn tóngxué, jiào Yǒuměi. Tā hěn kě'ài.", en: 'She is a new classmate, named Tomomi. She is very cute.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '她是哪國人？妳知道嗎？', py: 'Tā shì nǎ guó rén? Nǐ zhīdào ma?', en: 'What nationality is she? Do you know?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我知道，她是日本人。', py: 'Wǒ zhīdào, tā shì Rìběnrén.', en: 'I know, she is Japanese.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '她很漂亮。', py: 'Tā hěn piàoliang.', en: 'She is very pretty.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳好！我叫李中明，請問妳貴姓？', py: 'Nǐ hǎo! Wǒ jiào Lǐ Zhōngmíng, qǐngwèn nǐ guìxìng?', en: 'Hello! My name is Li Zhongming. May I ask your surname?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我姓小林，叫友美。', py: 'Wǒ xìng Xiǎolín, jiào Yǒuměi.', en: 'My surname is Kobayashi, and my given name is Tomomi.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '請問妳是哪國人？', py: 'Qǐngwèn nǐ shì nǎ guó rén?', en: 'Excuse me, what nationality are you?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我是日本人，你呢？', py: 'Wǒ shì Rìběnrén, nǐ ne?', en: 'I am Japanese, and you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我是印尼人。妳喜歡臺灣嗎？', py: 'Wǒ shì Yìnnírén. Nǐ xǐhuān Táiwān ma?', en: 'I am Indonesian. Do you like Taiwan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我很喜歡臺灣！', py: 'Wǒ hěn xǐhuān Táiwān!', en: 'I like Taiwan very much!' },
    ],
    reading: {
      title: '新同學小林友美 (New Classmate Kobayashi Tomomi)',
      text: '李中明是印尼人，王宜文是臺灣人，他們是學生。小林友美是新同學，她是日本人，很漂亮，也很可愛。友美很喜歡臺灣，愛吃水果，也愛喝珍珠奶茶。他們都是同學，也是好朋友。',
      pinyin: "Lǐ Zhōngmíng shì Yìnnírén, Wáng Yíwén shì Táiwānrén, tāmen shì xuésheng. Xiǎolín Yǒuměi shì xīn tóngxué, tā shì Rìběnrén, hěn piàoliang, yě hěn kě'ài. Yǒuměi hěn xǐhuān Táiwān, ài chī shuǐguǒ, yě ài hē zhēnzhū nǎichá. Tāmen dōu shì tóngxué, yě shì hǎo péngyǒu.",
      eng: 'Li Zhongming is Indonesian, Wang Yiwen is Taiwanese, and they are students. Kobayashi Tomomi is a new classmate; she is Japanese, very pretty, and very cute. Tomomi likes Taiwan very much, loves eating fruit, and loves drinking bubble milk tea. They are all classmates and good friends.',
    },
    vocab: ['同學', '新', '誰', '叫', '可愛', '哪', '國', '知道', '日本', '漂亮', '姓', '臺灣', '喜歡', '珍珠奶茶', '朋友'],
    words: [
      { char: '同學', pinyin: 'tóngxué', pos: 'N', eng: 'Classmate', exZh: '她是新同學，叫友美。', exPy: 'Tā shì xīn tóngxué, jiào Yǒuměi.', exEn: 'She is a new classmate, named Tomomi.' },
      { char: '可愛', pinyin: "kě'ài", pos: 'Vs', eng: 'Cute / Lovely', exZh: '新同學很可愛。', exPy: "Xīn tóngxué hěn kě'ài.", exEn: 'The new classmate is very cute.' },
      { char: '知道', pinyin: 'zhīdào', pos: 'Vst', eng: 'To know', exZh: '她是哪國人？妳知道嗎？', exPy: 'Tā shì nǎ guó rén? Nǐ zhīdào ma?', exEn: 'What nationality is she? Do you know?' },
      { char: '漂亮', pinyin: 'piàoliang', pos: 'Vs', eng: 'Pretty / Beautiful', exZh: '她很漂亮。', exPy: 'Tā hěn piàoliang.', exEn: 'She is very pretty.' },
      { char: '喜歡', pinyin: 'xǐhuān', pos: 'Vst', eng: 'To like', exZh: '我很喜歡臺灣。', exPy: 'Wǒ hěn xǐhuān Táiwān.', exEn: 'I like Taiwan very much.' },
      { char: '珍珠奶茶', pinyin: 'zhēnzhū nǎichá', pos: 'N', eng: 'Bubble milk tea', exZh: '友美愛喝珍珠奶茶。', exPy: 'Yǒuměi ài hē zhēnzhū nǎichá.', exEn: 'Tomomi loves drinking bubble milk tea.' },
    ],
  },

  // =========================================================================
  // LESSON 2: 你幾點去學校？ (What Time Do You Go to School?)
  // =========================================================================
  {
    key: 'B1-L02',
    lesson: 2,
    unitNum: '02',
    band: 'Band A',
    level: 'Novice 1',
    titleZh: '第二課 你幾點去學校？',
    titleEn: 'What Time Do You Go to School?',
    ref: '時代華語 第一冊 · 第二課 你幾點去學校？ (Modern Chinese Book 1 · Lesson 2)',
    folderId: '1qUAJIeK-DRNCAOPrCFjjnFryCvI7jwsi',
    dialogue1AudioId: '1uHcPZ_Jxu5OwJ9ngj7hVJoAkMFs7oQ80',
    dialogue2AudioId: '1uLPyEKqXfCaeJshy8d8Pw9aji_jRB-pJ',
    readingAudioId: '1VVYUIQJGf5uxhCMPGMpuV-qusJLOrnyX',
    dialogue1: [
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '中明，今天是星期一，你幾點去學校？', py: 'Zhōngmíng, jīntiān shì xīngqīyī, nǐ jǐ diǎn qù xuéxiào?', en: 'Zhongming, today is Monday. What time do you go to school?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我今天早上沒有課，九點去圖書館。', py: 'Wǒ jīntiān zǎoshang méiyǒu kè, jiǔ diǎn qù túshūguǎn.', en: 'I do not have class this morning; I am going to the library at 9:00.' },
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '中午呢？你中午回家吃飯嗎？', py: 'Zhōngwǔ ne? Nǐ zhōngwǔ huí jiā chīfàn ma?', en: 'What about noon? Are you coming home for lunch at noon?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我下午有課，中午不回家。', py: 'Wǒ xiàwǔ yǒu kè, zhōngwǔ bù huí jiā.', en: 'I have class in the afternoon, so I am not coming home at noon.' },
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '你下午幾點下課？', py: 'Nǐ xiàwǔ jǐ diǎn xiàkè?', en: 'What time do you finish class in the afternoon?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我下午四點四十分下課。', py: 'Wǒ xiàwǔ sì diǎn sìshí fēn xiàkè.', en: 'I finish class at 4:40 in the afternoon.' },
    ],
    dialogue2: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美、中明，這個星期天是我的生日，你們來我家，好不好？', py: 'Yǒuměi, Zhōngmíng, zhège xīngqītiān shì wǒ de shēngrì, nǐmen lái wǒ jiā, hǎo bu hǎo?', en: 'Tomomi, Zhongming, this Sunday is my birthday. Why don’t you come to my house?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '太好了！星期天幾點？', py: 'Tài hǎo le! Xīngqītiān jǐ diǎn?', en: 'Great! What time on Sunday?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '晚上六點半，好嗎？', py: 'Wǎnshang liù diǎn bàn, hǎo ma?', en: '6:30 in the evening, okay?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '好，我們星期天晚上六點半見！', py: 'Hǎo, wǒmen xīngqītiān wǎnshang liù diǎn bàn jiàn!', en: 'Okay, see you at 6:30 PM on Sunday!' },
    ],
    combinedDialogue: [
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '中明，今天是星期一，你幾點去學校？', py: 'Zhōngmíng, jīntiān shì xīngqīyī, nǐ jǐ diǎn qù xuéxiào?', en: 'Zhongming, today is Monday. What time do you go to school?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我今天早上沒有課，九點去圖書館。', py: 'Wǒ jīntiān zǎoshang méiyǒu kè, jiǔ diǎn qù túshūguǎn.', en: 'I do not have class this morning; I am going to the library at 9:00.' },
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '中午呢？你中午回家吃飯嗎？', py: 'Zhōngwǔ ne? Nǐ zhōngwǔ huí jiā chīfàn ma?', en: 'What about noon? Are you coming home for lunch at noon?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我下午有課，中午不回家。', py: 'Wǒ xiàwǔ yǒu kè, zhōngwǔ bù huí jiā.', en: 'I have class in the afternoon, so I am not coming home at noon.' },
      { speaker: '媽媽', cls: 'speaker-teacher', zh: '你下午幾點下課？', py: 'Nǐ xiàwǔ jǐ diǎn xiàkè?', en: 'What time do you finish class in the afternoon?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我下午四點四十分下課。', py: 'Wǒ xiàwǔ sì diǎn sìshí fēn xiàkè.', en: 'I finish class at 4:40 in the afternoon.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美、中明，這個星期天是我的生日，你們來我家，好不好？', py: 'Yǒuměi, Zhōngmíng, zhège xīngqītiān shì wǒ de shēngrì, nǐmen lái wǒ jiā, hǎo bu hǎo?', en: 'Tomomi, Zhongming, this Sunday is my birthday. Why don’t you come to my house?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '太好了！星期天幾點？', py: 'Tài hǎo le! Xīngqītiān jǐ diǎn?', en: 'Great! What time on Sunday?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '晚上六點半，好嗎？', py: 'Wǎnshang liù diǎn bàn, hǎo ma?', en: '6:30 in the evening, okay?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '好，我們星期天晚上六點半見！', py: 'Hǎo, wǒmen xīngqītiān wǎnshang liù diǎn bàn jiàn!', en: 'Okay, see you at 6:30 PM on Sunday!' },
    ],
    reading: {
      title: '友美的一天 (Tomomi’s Day)',
      text: '友美是學生，今年十九歲。她早上六點三十分起床，七點去學校，八點四十分上課；中午十二點下課、吃午飯；下午一點去圖書館看書；四點回家做飯，晚上六點吃晚飯，十點睡覺。友美每天都很忙！',
      pinyin: "Yǒuměi shì xuésheng, jīnnián shíjiǔ suì. Tā zǎoshang liù diǎn sānshí fēn qǐchuáng, qī diǎn qù xuéxiào, bā diǎn sìshí fēn shàngkè; zhōngwǔ shí'èr diǎn xiàkè, chī wǔfàn; xiàwǔ yī diǎn qù túshūguǎn kànshū; sì diǎn huí jiā zuòfàn, wǎnshang liù diǎn chī wǎnfàn, shí diǎn shuìjiào. Yǒuměi měitiān dōu hěn máng!",
      eng: 'Tomomi is a student and is 19 years old this year. She gets up at 6:30 AM, goes to school at 7:00, and starts class at 8:40; finishes class and eats lunch at 12:00 noon; goes to the library to read at 1:00 PM; returns home to cook at 4:00, eats dinner at 6:00 PM, and goes to sleep at 10:00 PM. Tomomi is very busy every day!',
    },
    vocab: ['現在', '幾點', '點', '分', '半', '早上', '中午', '下午', '晚上', '起床', '上課', '下課', '圖書館', '回家', '睡覺', '生日'],
    words: [
      { char: '幾點', pinyin: 'jǐ diǎn', pos: 'Phrase', eng: 'What time?', exZh: '你幾點去學校？', exPy: 'Nǐ jǐ diǎn qù xuéxiào?', exEn: 'What time do you go to school?' },
      { char: '圖書館', pinyin: 'túshūguǎn', pos: 'N', eng: 'Library', exZh: '我九點去圖書館。', exPy: 'Wǒ jiǔ diǎn qù túshūguǎn.', exEn: 'I go to the library at 9:00.' },
      { char: '下課', pinyin: 'xiàkè', pos: 'V-sep', eng: 'To finish class', exZh: '我下午四點四十分下課。', exPy: 'Wǒ xiàwǔ sì diǎn sìshí fēn xiàkè.', exEn: 'I finish class at 4:40 PM.' },
      { char: '起床', pinyin: 'qǐchuáng', pos: 'V-sep', eng: 'To get up (out of bed)', exZh: '她早上六點半起床。', exPy: 'Tā zǎoshang liù diǎn bàn qǐchuáng.', exEn: 'She gets up at 6:30 AM.' },
      { char: '睡覺', pinyin: 'shuìjiào', pos: 'V-sep', eng: 'To sleep', exZh: '我晚上十點睡覺。', exPy: 'Wǒ wǎnshang shí diǎn shuìjiào.', exEn: 'I go to sleep at 10 PM.' },
      { char: '生日', pinyin: 'shēngrì', pos: 'N', eng: 'Birthday', exZh: '這個星期天是我的生日。', exPy: 'Zhège xīngqītiān shì wǒ de shēngrì.', exEn: 'This Sunday is my birthday.' },
    ],
  },

  // =========================================================================
  // LESSON 3: 買生日禮物 (Buying a Birthday Gift)
  // =========================================================================
  {
    key: 'B1-L03',
    lesson: 3,
    unitNum: '03',
    band: 'Band A',
    level: 'Novice 2',
    titleZh: '第三課 買生日禮物',
    titleEn: 'Buying a Birthday Gift',
    ref: '時代華語 第一冊 · 第三課 買生日禮物 (Modern Chinese Book 1 · Lesson 3)',
    folderId: '1C4icAR90Bf-QojdgaBjYDsJEcPisvGz_',
    dialogue1AudioId: '16-dpK6okKwiIiXrsc-JMJ-pq4ouL6CLW',
    dialogue2AudioId: '1ECzSFjke3D0KJrdff3ZiTsQ40YV0mjMV',
    readingAudioId: '1Darejzwx-yKAiy3P_B7CpfMNc22prOmp',
    dialogue1: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，這個星期天是宜文的生日，妳想送她什麼生日禮物？', py: 'Yǒuměi, zhège xīngqītiān shì Yíwén de shēngrì, nǐ xiǎng sòng tā shénme shēngrì lǐwù?', en: 'Tomomi, this Sunday is Yiwen’s birthday. What birthday gift do you want to give her?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文喜歡看書，我想買兩本書送給她。你呢？', py: 'Yíwén xǐhuān kànshū, wǒ xiǎng mǎi liǎng běn shū sòng gěi tā. Nǐ ne?', en: 'Yiwen likes reading books; I want to buy two books for her. And you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我想買一些花和一個大蛋糕。我們下午一起去商店買，好不好？', py: 'Wǒ xiǎng mǎi yìxiē huā hé yí gè dà dàngāo. Wǒmen xiàwǔ yìqǐ qù shāngdiàn mǎi, hǎo bu hǎo?', en: 'I want to buy some flowers and a big cake. Shall we go to the shop together this afternoon?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好啊！我們下課以後一起去。', py: 'Hǎo a! Wǒmen xiàkè yǐhòu yìqǐ qù.', en: 'Sure! Let’s go together after class.' },
    ],
    dialogue2: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '中明，你看，這種小鉛筆怎麼樣？一枝多少錢？', py: 'Zhōngmíng, nǐ kàn, zhè zhǒng xiǎo qiānbǐ zěnmeyàng? Yì zhī duōshǎo qián?', en: 'Zhongming, look, how about this kind of small pencil? How much is one?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '這種一枝三十元，一點也不貴，很便宜。', py: 'Zhè zhǒng yì zhī sānshí yuán, yìdiǎn yě bú guì, hěn piányí.', en: 'This kind is 30 NTD each—not expensive at all, very cheap.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '紅色的、白色的都很好看。宜文常常穿白色的衣服，她也喜歡白色。', py: 'Hóngsè de, báisè de dōu hěn hǎokàn. Yíwén chángcháng chuān báisè de yīfu, tā yě xǐhuān báisè.', en: 'Both the red ones and white ones look great. Yiwen often wears white clothes and likes white.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好，那我買兩枝白色的筆和兩本書，一共兩百六十塊。', py: 'Hǎo, nà wǒ mǎi liǎng zhī báisè de bǐ hé liǎng běn shū, yígòng liǎngbǎi liùshí kuài.', en: 'Okay, then I’ll buy two white pens and two books, 260 dollars in total.' },
    ],
    combinedDialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，這個星期天是宜文的生日，妳想送她什麼生日禮物？', py: 'Yǒuměi, zhège xīngqītiān shì Yíwén de shēngrì, nǐ xiǎng sòng tā shénme shēngrì lǐwù?', en: 'Tomomi, this Sunday is Yiwen’s birthday. What birthday gift do you want to give her?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文喜歡看書，我想買兩本書送給她。你呢？', py: 'Yíwén xǐhuān kànshū, wǒ xiǎng mǎi liǎng běn shū sòng gěi tā. Nǐ ne?', en: 'Yiwen likes reading books; I want to buy two books for her. And you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我想買一些花和一個大蛋糕。我們下午一起去商店買，好不好？', py: 'Wǒ xiǎng mǎi yìxiē huā hé yí gè dà dàngāo. Wǒmen xiàwǔ yìqǐ qù shāngdiàn mǎi, hǎo bu hǎo?', en: 'I want to buy some flowers and a big cake. Shall we go to the shop together this afternoon?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '中明，你看，這種小鉛筆怎麼樣？一枝多少錢？', py: 'Zhōngmíng, nǐ kàn, zhè zhǒng xiǎo qiānbǐ zěnmeyàng? Yì zhī duōshǎo qián?', en: 'Zhongming, look, how about this kind of small pencil? How much is one?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '這種一枝三十元，一點也不貴，很便宜。', py: 'Zhè zhǒng yì zhī sānshí yuán, yìdiǎn yě bú guì, hěn piányí.', en: 'This kind is 30 NTD each—not expensive at all, very cheap.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '紅色的、白色的都很好看。宜文常常穿白色的衣服，她也喜歡白色。', py: 'Hóngsè de, báisè de dōu hěn hǎokàn. Yíwén chángcháng chuān báisè de yīfu, tā yě xǐhuān báisè.', en: 'Both the red ones and white ones look great. Yiwen often wears white clothes and likes white.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好，那我買兩枝白色的筆和兩本書，一共兩百六十塊。', py: 'Hǎo, nà wǒ mǎi liǎng zhī báisè de bǐ hé liǎng běn shū, yígòng liǎngbǎi liùshí kuài.', en: 'Okay, then I’ll buy two white pens and two books, 260 dollars in total.' },
    ],
    reading: {
      title: '買生日禮物給宜文 (Buying Birthday Gifts for Yiwen)',
      text: '這個星期天是宜文的生日。今天下課以後，友美和中明去學校附近的商店買生日禮物給她。友美買了兩本書和兩枝白色的鉛筆，一枝筆三十塊，一本書一百塊，都很便宜。中明買了一些漂亮的花和一個大蛋糕。星期天晚上大家一起去宜文家吃蛋糕，都很開心！',
      pinyin: 'Zhège xīngqītiān shì Yíwén de shēngrì. Jīntiān xiàkè yǐhòu, Yǒuměi hé Zhōngmíng qù xuéxiào fùjìn de shāngdiàn mǎi shēngrì lǐwù gěi tā. Yǒuměi mǎi le liǎng běn shū hé liǎng zhī báisè de qiānbǐ, yì zhī bǐ sānshí kuài, yì běn shū yìbǎi kuài, dōu hěn piányí. Zhōngmíng mǎi le yìxiē piàoliang de huā hé yí gè dà dàngāo. Xīngqītiān wǎnshang dàjiā yìqǐ qù Yíwén jiā chī dàngāo, dōu hěn kāixīn!',
      eng: 'This Sunday is Yiwen’s birthday. After class today, Tomomi and Zhongming went to a shop near school to buy birthday gifts for her. Tomomi bought two books and two white pencils; one pen was 30 NTD and one book was 100 NTD, both very cheap. Zhongming bought some pretty flowers and a big cake. On Sunday evening everyone went to Yiwen’s home to eat cake and had a wonderful time!',
    },
    vocab: ['買', '禮物', '想', '送', '書', '本', '枝', '鉛筆', '多少', '錢', '塊', '元', '便宜', '貴', '顏色', '紅色', '白色', '好看', '衣服'],
    words: [
      { char: '禮物', pinyin: 'lǐwù', pos: 'N', eng: 'Gift / Present', exZh: '妳想送她什麼生日禮物？', exPy: 'Nǐ xiǎng sòng tā shénme shēngrì lǐwù?', exEn: 'What birthday gift do you want to give her?' },
      { char: '多少', pinyin: 'duōshǎo', pos: 'Det', eng: 'How much / How many', exZh: '請問這枝筆多少錢？', exPy: 'Qǐngwèn zhè zhī bǐ duōshǎo qián?', exEn: 'Excuse me, how much is this pen?' },
      { char: '便宜', pinyin: 'piányí', pos: 'Vs', eng: 'Cheap / Inexpensive', exZh: '這種一枝三十元，很便宜。', exPy: 'Zhè zhǒng yì zhī sānshí yuán, hěn piányí.', exEn: 'This kind is 30 NTD each, very cheap.' },
      { char: '貴', pinyin: 'guì', pos: 'Vs', eng: 'Expensive', exZh: '這本書一點也不貴。', exPy: 'Zhè běn shū yìdiǎn yě bú guì.', exEn: 'This book is not expensive at all.' },
      { char: '好看', pinyin: 'hǎokàn', pos: 'Vs', eng: 'Good-looking / Nice', exZh: '紅色的、白色的都很好看。', exPy: 'Hóngsè de, báisè de dōu hěn hǎokàn.', exEn: 'Both the red ones and white ones look nice.' },
    ],
  },

  // =========================================================================
  // LESSON 4: 你要咖啡還是茶？ (Do You Want Coffee or Tea?)
  // =========================================================================
  {
    key: 'B1-L04',
    lesson: 4,
    unitNum: '04',
    band: 'Band A',
    level: 'Novice 2',
    titleZh: '第四課 你要咖啡還是茶？',
    titleEn: 'Do You Want Coffee or Tea?',
    ref: '時代華語 第一冊 · 第四課 你要咖啡還是茶？ (Modern Chinese Book 1 · Lesson 4)',
    folderId: '1oI8sXw1CdhRVTmB1UWmEAslA4BuvHC6g',
    dialogue1AudioId: '1oJX2nr6YNW_PnMAX7LCFivEHpwvRPEi1',
    dialogue2AudioId: '1L3yN8tM3fII3Be_A6bSQ2H0Mn0b_qxPH',
    readingAudioId: '1uN0rY-eM8IbTaHPv3IY46nb-G89a2Ztv',
    dialogue1: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '天氣好熱，我很渴，我們去買飲料，好不好？', py: 'Tiānqì hǎo rè, wǒ hěn kě, wǒmen qù mǎi yǐnliào, hǎo bu hǎo?', en: 'The weather is so hot and I am very thirsty. Shall we go buy some drinks?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好啊！你想喝什麼？咖啡還是茶？', py: 'Hǎo a! Nǐ xiǎng hē shénme? Kāfēi háishì chá?', en: 'Sure! What would you like to drink? Coffee or tea?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '咖啡跟茶我都喜歡。我現在也很餓，想吃東西。', py: 'Kāfēi gēn chá wǒ dōu xǐhuān. Wǒ xiànzài yě hěn è, xiǎng chī dōngxi.', en: 'I like both coffee and tea. I am also very hungry right now and want to eat something.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '學校前面有一家餐廳，他們的牛肉麵很好吃，也很便宜，也有賣很多飲料。', py: 'Xuéxiào qiánmiàn yǒu yì jiā cāntīng, tāmen de niúròumiàn hěn hǎochī, yě hěn piányí, yě yǒu mài hěn duō yǐnliào.', en: 'There is a restaurant in front of the school; their beef noodles are delicious and cheap, and they also sell many drinks.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '太好了！我們現在就去吧！', py: 'Tài hǎo le! Wǒmen xiànzài jiù qù ba!', en: 'Awesome! Let’s go right now!' },
    ],
    dialogue2: [
      { speaker: '店員', cls: 'speaker-teacher', zh: '歡迎光臨！請問你們想吃什麼？', py: 'Huānyíng guānglín! Qǐngwèn nǐmen xiǎng chī shénme?', en: 'Welcome! May I ask what you would like to eat?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我要一碗牛肉麵和十個水餃。友美，妳要吃麵還是吃水餃？', py: 'Wǒ yào yì wǎn niúròumiàn hé shí gè shuǐjiǎo. Yǒuměi, nǐ yào chī miàn háishì chī shuǐjiǎo?', en: 'I would like one bowl of beef noodles and ten dumplings. Tomomi, do you want noodles or dumplings?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我要一碗小碗的牛肉麵。請問你們有烏龍茶嗎？', py: 'Wǒ yào yì wǎn xiǎo wǎn de niúròumiàn. Qǐngwèn nǐmen yǒu wūlóngchá ma?', en: 'I want a small bowl of beef noodles. Do you have oolong tea?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '有，我們有冰的烏龍茶，也有熱的咖啡。', py: 'Yǒu, wǒmen yǒu bīng de wūlóngchá, yě yǒu rè de kāfēi.', en: 'Yes, we have iced oolong tea and hot coffee.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '那我們要一杯冰烏龍茶和一杯熱咖啡。請問一共多少錢？', py: 'Nà wǒmen yào yì bēi bīng wūlóngchá hé yì bēi rè kāfēi. Qǐngwèn yígòng duōshǎo qián?', en: 'Then we will take one cup of iced oolong tea and one cup of hot coffee. How much is that in total?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '一共三百二十塊。', py: 'Yígòng sānbǎi èrshí kuài.', en: 'That is 320 dollars in total.' },
    ],
    combinedDialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '天氣好熱，我很渴，我們去買飲料，好不好？', py: 'Tiānqì hǎo rè, wǒ hěn kě, wǒmen qù mǎi yǐnliào, hǎo bu hǎo?', en: 'The weather is so hot and I am very thirsty. Shall we go buy some drinks?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好啊！你想喝什麼？咖啡還是茶？', py: 'Hǎo a! Nǐ xiǎng hē shénme? Kāfēi háishì chá?', en: 'Sure! What would you like to drink? Coffee or tea?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '咖啡跟茶我都喜歡。我現在也很餓，想吃東西。', py: 'Kāfēi gēn chá wǒ dōu xǐhuān. Wǒ xiànzài yě hěn è, xiǎng chī dōngxi.', en: 'I like both coffee and tea. I am also very hungry right now and want to eat something.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '學校前面有一家餐廳，他們的牛肉麵很好吃，也很便宜，也有賣很多飲料。', py: 'Xuéxiào qiánmiàn yǒu yì jiā cāntīng, tāmen de niúròumiàn hěn hǎochī, yě hěn piányí, yě yǒu mài hěn duō yǐnliào.', en: 'There is a restaurant in front of the school; their beef noodles are delicious and cheap, and they also sell many drinks.' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '歡迎光臨！請問你們想吃什麼？', py: 'Huānyíng guānglín! Qǐngwèn nǐmen xiǎng chī shénme?', en: 'Welcome! May I ask what you would like to eat?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我要一碗牛肉麵和十個水餃。友美，妳要吃麵還是吃水餃？', py: 'Wǒ yào yì wǎn niúròumiàn hé shí gè shuǐjiǎo. Yǒuměi, nǐ yào chī miàn háishì chī shuǐjiǎo?', en: 'I would like one bowl of beef noodles and ten dumplings. Tomomi, do you want noodles or dumplings?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我要一碗小碗的牛肉麵，還要一杯冰烏龍茶和一杯熱咖啡。請問一共多少錢？', py: 'Wǒ yào yì wǎn xiǎo wǎn de niúròumiàn, hái yào yì bēi bīng wūlóngchá hé yì bēi rè kāfēi. Qǐngwèn yígòng duōshǎo qián?', en: 'I want a small bowl of beef noodles, plus an iced oolong tea and a hot coffee. How much is it in total?' },
      { speaker: '店員', cls: 'speaker-teacher', zh: '一共三百二十塊。', py: 'Yígòng sānbǎi èrshí kuài.', en: 'That is 320 dollars in total.' },
    ],
    reading: {
      title: '臺灣的飲料店與牛肉麵 (Taiwanese Drink Shops & Beef Noodles)',
      text: '臺灣的夏天很熱，路上有很多飲料店，賣紅茶、綠茶、烏龍茶、咖啡和珍珠奶茶。今天中午下課以後，中明跟友美又餓又渴，他們去學校前面的餐廳吃午飯。那家餐廳的牛肉麵和水餃都很好吃，也一點都不貴。中明喝了熱咖啡，友美喝了冰烏龍茶，他們都覺得太好喝了！',
      pinyin: 'Táiwān de xiàtiān hěn rè, lù shàng yǒu hěn duō yǐnliàodiàn, mài hóngchá, lǜchá, wūlóngchá, kāfēi hé zhēnzhū nǎichá. Jīntiān zhōngwǔ xiàkè yǐhòu, Zhōngmíng gēn Yǒuměi yòu è yòu kě, tāmen qù xuéxiào qiánmiàn de cāntīng chī wǔfàn. Nà jiā cāntīng de niúròumiàn hé shuǐjiǎo dōu hěn hǎochī, yě yìdiǎn dōu bú guì. Zhōngmíng hē le rè kāfēi, Yǒuměi hē le bīng wūlóngchá, tāmen dōu juéde tài hǎohē le!',
      eng: 'Summers in Taiwan are hot, and there are many drink shops along the street selling black tea, green tea, oolong tea, coffee, and bubble milk tea. Today after class at noon, Zhongming and Tomomi were both hungry and thirsty, so they went to the restaurant in front of the school for lunch. Both the beef noodles and dumplings there are delicious and not expensive at all.',
    },
    vocab: ['咖啡', '茶', '還是', '天氣', '熱', '渴', '餓', '飲料', '牛肉麵', '水餃', '好吃', '好喝', '餐廳', '碗', '杯', '賣', '一共'],
    words: [
      { char: '還是', pinyin: 'háishì', pos: 'Conj', eng: 'Or (in questions)', exZh: '你要喝咖啡還是茶？', exPy: 'Nǐ yào hē kāfēi háishì chá?', exEn: 'Do you want to drink coffee or tea?' },
      { char: '飲料', pinyin: 'yǐnliào', pos: 'N', eng: 'Beverage / Drink', exZh: '天氣好熱，我們去買飲料。', exPy: 'Tiānqì hǎo rè, wǒmen qù mǎi yǐnliào.', exEn: 'The weather is hot; let’s go buy drinks.' },
      { char: '牛肉麵', pinyin: 'niúròumiàn', pos: 'N', eng: 'Beef noodle soup', exZh: '他們的牛肉麵很好吃。', exPy: 'Tāmen de niúròumiàn hěn hǎochī.', exEn: 'Their beef noodles are very delicious.' },
      { char: '水餃', pinyin: 'shuǐjiǎo', pos: 'N', eng: 'Boiled dumplings', exZh: '我要十個水餃。', exPy: 'Wǒ yào shí gè shuǐjiǎo.', exEn: 'I want ten boiled dumplings.' },
      { char: '渴', pinyin: 'kě', pos: 'Vs', eng: 'Thirsty', exZh: '我很渴，想喝水。', exPy: 'Wǒ hěn kě, xiǎng hē shuǐ.', exEn: 'I am very thirsty and want to drink water.' },
      { char: '餓', pinyin: 'è', pos: 'Vs', eng: 'Hungry', exZh: '我現在也很餓，想吃東西。', exPy: 'Wǒ xiànzài yě hěn è, xiǎng chī dōngxi.', exEn: 'I am also very hungry now and want to eat something.' },
    ],
  },

  // =========================================================================
  // LESSON 5: 我的錢包在哪裡？ (Where Is My Wallet?)
  // =========================================================================
  {
    key: 'B1-L05',
    lesson: 5,
    unitNum: '05',
    band: 'Band A',
    level: 'Novice 2',
    titleZh: '第五課 我的錢包在哪裡？',
    titleEn: 'Where Is My Wallet?',
    ref: '時代華語 第一冊 · 第五課 我的錢包在哪裡？ (Modern Chinese Book 1 · Lesson 5)',
    folderId: '1_foC2yAEJvdN5XlGmOK3dKGHLoKWIFd6',
    dialogue1AudioId: '1rncZRq4iMc7_pRZwgO2tS4-m46rBDcJ9',
    dialogue2AudioId: '1ymqhQT4Fc7jgM8V6V9lhYBCm6JxqJTGz',
    readingAudioId: '19NQSBgW_hfqu2ZZMUdqwrihXlPIVSZzk',
    dialogue1: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，妳這個星期天有空嗎？妳在做什麼？', py: 'Yǒuměi, nǐ zhège xīngqītiān yǒu kòng ma? Nǐ zài zuò shénme?', en: 'Tomomi, are you free this Sunday? What are you doing?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我在房間裡聽音樂。星期天下午我有空，你有什麼事嗎？', py: 'Wǒ zài fángjiān lǐ tīng yīnyuè. Xīngqītiān xiàwǔ wǒ yǒu kòng, nǐ yǒu shénme shì ma?', en: 'I am listening to music in my room. I am free Sunday afternoon; what’s up?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '學校旁邊有一家新的咖啡廳，那裡的下午茶和巧克力冰淇淋很有名，我們一起去吃吧！', py: 'Xuéxiào pángbiān yǒu yì jiā xīn de kāfēitīng, nàlǐ de xiàwǔchá hé qiǎokèlì bīngqílín hěn yǒumíng, wǒmen yìqǐ qù chī ba!', en: 'There is a new café next to the school famous for its afternoon tea and chocolate ice cream. Let’s go eat there together!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好啊！我們星期天下午兩點半在咖啡廳前面見。', py: 'Hǎo a! Wǒmen xīngqītiān xiàwǔ liǎng diǎn bàn zài kāfēitīng qiánmiàn jiàn.', en: 'Sure! Let’s meet in front of the café at 2:30 PM on Sunday.' },
    ],
    dialogue2: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '糟了！我的錢包呢？我的錢包在哪裡？', py: 'Zāo le! Wǒ de qiánbāo ne? Wǒ de qiánbāo zài nǎlǐ?', en: 'Oh no! Where is my wallet?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '在你的書包裡面嗎？還是在桌子上面？', py: 'Zài nǐ de shūbāo lǐmiàn ma? Háishì zài zhuōzi shàngmiàn?', en: 'Is it inside your schoolbag? Or on top of the desk?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '書包裡面沒有，桌子上面跟椅子下面也都沒有！', py: 'Shūbāo lǐmiàn méiyǒu, zhuōzi shàngmiàn gēn yǐzi xiàmiàn yě dōu méiyǒu!', en: 'It’s not inside my bag, and it’s not on the desk or under the chair either!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '你看，電視旁邊那本字典後面是什麼？', py: 'Nǐ kàn, diànshì pángbiān nà běn zìdiǎn hòumiàn shì shénme?', en: 'Look, what is that behind the dictionary next to the TV?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '啊！那就是我的錢包跟手機！謝謝妳，宜文！', py: 'A! Nà jiù shì wǒ de qiánbāo gēn shǒujī! Xièxie nǐ, Yíwén!', en: 'Ah! That is my wallet and phone! Thank you, Yiwen!' },
    ],
    combinedDialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，妳這個星期天有空嗎？學校旁邊有一家新的咖啡廳，我們去吃巧克力冰淇淋吧！', py: 'Yǒuměi, nǐ zhège xīngqītiān yǒu kòng ma? Xuéxiào pángbiān yǒu yì jiā xīn de kāfēitīng, wǒmen qù chī qiǎokèlì bīngqílín ba!', en: 'Tomomi, are you free this Sunday? There is a new café next to school; let’s go eat chocolate ice cream!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好啊！我們星期天下午兩點半在咖啡廳前面見。', py: 'Hǎo a! Wǒmen xīngqītiān xiàwǔ liǎng diǎn bàn zài kāfēitīng qiánmiàn jiàn.', en: 'Sure! Let’s meet in front of the café at 2:30 PM on Sunday.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '糟了！我的錢包呢？我的錢包在哪裡？', py: 'Zāo le! Wǒ de qiánbāo ne? Wǒ de qiánbāo zài nǎlǐ?', en: 'Oh no! Where is my wallet?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '在你的書包裡面嗎？還是在桌子上面？', py: 'Zài nǐ de shūbāo lǐmiàn ma? Háishì zài zhuōzi shàngmiàn?', en: 'Is it inside your schoolbag? Or on top of the desk?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '書包裡面沒有，桌子上面跟椅子下面也都沒有！', py: 'Shūbāo lǐmiàn méiyǒu, zhuōzi shàngmiàn gēn yǐzi xiàmiàn yě dōu méiyǒu!', en: 'It’s not inside my bag, and it’s not on the desk or under the chair either!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '你看，電視旁邊那本字典後面是什麼？', py: 'Nǐ kàn, diànshì pángbiān nà běn zìdiǎn hòumiàn shì shénme?', en: 'Look, what is that behind the dictionary next to the TV?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '啊！那就是我的錢包跟手機！謝謝妳，宜文！', py: 'A! Nà jiù shì wǒ de qiánbāo gēn shǒujī! Xièxie nǐ, Yíwén!', en: 'Ah! That is my wallet and phone! Thank you, Yiwen!' },
    ],
    reading: {
      title: '我的房間與小狗小貓 (My Room, Puppy & Kitten)',
      text: '我家的旁邊有一家咖啡廳，咖啡廳的前面有一個小公園。我的房間不大，可是很乾淨。房間裡面有一張床、一張桌子和兩張椅子。桌子上面有電腦、書和鉛筆；床的旁邊有一個大窗戶。我家還有一隻小狗和一隻小貓，小狗在門外面玩，小貓喜歡在椅子下面睡覺。',
      pinyin: 'Wǒ jiā de pángbiān yǒu yì jiā kāfēitīng, kāfēitīng de qiánmiàn yǒu yí gè xiǎo gōngyuán. Wǒ de fángjiān bú dà, kěshì hěn gānjìng. Fángjiān lǐmiàn yǒu yì zhāng chuáng, yì zhāng zhuōzi hé liǎng zhāng yǐzi. Zhuōzi shàngmiàn yǒu diànnǎo, shū hé qiānbǐ; chuáng de pángbiān yǒu yí gè dà chuānghu. Wǒ jiā háiyǒu yì zhī xiǎogǒu hé yì zhī xiǎomāo, xiǎogǒu zài mén wàimiàn wán, xiǎomāo xǐhuān zài yǐzi xiàmiàn shuìjiào.',
      eng: 'Next to my house is a café, and in front of the café is a small park. My room is not big, but it is very clean. Inside the room there is a bed, a desk, and two chairs. On the desk are a computer, books, and pencils; beside the bed is a big window. My family also has a puppy and a kitten; the puppy plays outside the door, and the kitten likes sleeping under the chair.',
    },
    vocab: ['錢包', '哪裡', '上面', '下面', '裡面', '外面', '前面', '後面', '旁邊', '桌子', '椅子', '房間', '床', '咖啡廳', '冰淇淋'],
    words: [
      { char: '錢包', pinyin: 'qiánbāo', pos: 'N', eng: 'Wallet / Purse', exZh: '我的錢包在哪裡？', exPy: 'Wǒ de qiánbāo zài nǎlǐ?', exEn: 'Where is my wallet?' },
      { char: '上面', pinyin: 'shàngmiàn', pos: 'N', eng: 'On top of / Above', exZh: '書在桌子上面。', exPy: 'Shū zài zhuōzi shàngmiàn.', exEn: 'The book is on top of the desk.' },
      { char: '下面', pinyin: 'xiàmiàn', pos: 'N', eng: 'Under / Below', exZh: '小貓在椅子下面。', exPy: 'Xiǎomāo zài yǐzi xiàmiàn.', exEn: 'The kitten is under the chair.' },
      { char: '旁邊', pinyin: 'pángbiān', pos: 'N', eng: 'Next to / Beside', exZh: '學校旁邊有一家咖啡廳。', exPy: 'Xuéxiào pángbiān yǒu yì jiā kāfēitīng.', exEn: 'There is a café next to the school.' },
      { char: '桌子', pinyin: 'zhuōzi', pos: 'N', eng: 'Desk / Table', exZh: '房間裡有一張桌子。', exPy: 'Fángjiān lǐ yǒu yì zhāng zhuōzi.', exEn: 'There is a desk in the room.' },
      { char: '椅子', pinyin: 'yǐzi', pos: 'N', eng: 'Chair', exZh: '請拉一張椅子過來坐。', exPy: 'Qǐng lā yì zhāng yǐzi guòlái zuò.', exEn: 'Please pull over a chair and sit down.' },
    ],
  },

  // =========================================================================
  // LESSON 6: 週末去打網球吧！ (Let's Play Tennis This Weekend!)
  // =========================================================================
  {
    key: 'B1-L06',
    lesson: 6,
    unitNum: '06',
    band: 'Band A',
    level: 'A1',
    titleZh: '第六課 週末去打網球吧！',
    titleEn: "Let's Play Tennis This Weekend!",
    ref: '時代華語 第一冊 · 第六課 週末去打網球吧！ (Modern Chinese Book 1 · Lesson 6)',
    folderId: '1yES5fyjUn981PbUscoIzQYbaKFpvBfNs',
    dialogue1AudioId: '1GMNbUhhJbNUXiWrl4rvM7Obtxg9yPqVQ',
    dialogue2AudioId: '14qevT1Tb9uuXBeRhBqImwmq3VLlNfGn6',
    readingAudioId: '1BFZ4273ZbV8kdym8NgGzekH5m2AsUlrf',
    dialogue1: [
      { speaker: '國安', cls: 'speaker-zhongming', zh: '今天天氣很不錯，海邊的風景也很漂亮，我想去游泳，妳們想去嗎？', py: 'Jīntiān tiānqì hěn búcuò, hǎibiān de fēngjǐng yě hěn piàoliang, wǒ xiǎng qù yóuyǒng, nǐmen xiǎng qù ma?', en: 'The weather is very nice today, and the scenery at the beach is pretty too. I want to go swimming; do you want to go?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我不會游泳。宜文，妳會游泳嗎？', py: 'Wǒ bú huì yóuyǒng. Yíwén, nǐ huì yóuyǒng ma?', en: 'I cannot swim. Yiwen, do you know how to swim?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我會游泳，可是游得不太好。', py: 'Wǒ huì yóuyǒng, kěshì yóu de bú tài hǎo.', en: 'I can swim, but I do not swim very well.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '那我們去跑步，怎麼樣？', py: 'Nà wǒmen qù pǎobù, zěnmeyàng?', en: 'Then how about we go running?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我不喜歡跑步，我跑步跑得很慢。', py: 'Wǒ bù xǐhuān pǎobù, wǒ pǎobù pǎo de hěn màn.', en: 'I do not like running; I run very slowly.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '打網球怎麼樣？中明說妳網球打得很好，我們週末一起去打網球吧！', py: 'Dǎ wǎngqiú zěnmeyàng? Zhōngmíng shuō nǐ wǎngqiú dǎ de hěn hǎo, wǒmen zhōumò yìqǐ qù dǎ wǎngqiú ba!', en: 'How about playing tennis? Zhongming said you play tennis very well; let’s go play tennis together this weekend!' },
    ],
    dialogue2: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '國安，你週末常常做什麼運動？', py: 'Guóān, nǐ zhōumò chángcháng zuò shénme yùndòng?', en: 'Guo-an, what sports do you often play on weekends?' },
      { speaker: '國安', cls: 'speaker-teacher', zh: '我喜歡打籃球和踢足球。臺灣人喜歡什麼運動？', py: 'Wǒ xǐhuān dǎ lánqiú hé tī zúqiú. Táiwānrén xǐhuān shénme yùndòng?', en: 'I like playing basketball and soccer. What sports do Taiwanese people like?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '很多臺灣人喜歡打棒球，也喜歡去山上爬山、看風景。', py: 'Hěn duō Táiwānrén xǐhuān dǎ bàngqiú, yě xǐhuān qù shān shàng páshān, kàn fēngjǐng.', en: 'Many Taiwanese people like playing baseball, and they also like hiking in the mountains to enjoy the scenery.' },
      { speaker: '國安', cls: 'speaker-teacher', zh: '你中文說得真好，也說得很快！', py: 'Nǐ Zhōngwén shuō de zhēn hǎo, yě shuō de hěn kuài!', en: 'You speak Chinese really well, and you speak very fast too!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '哪裡，我每天都跟臺灣朋友一起練習說中文。', py: 'Nǎlǐ, wǒ měitiān dōu gēn Táiwān péngyǒu yìqǐ liànxí shuō Zhōngwén.', en: 'Not at all, I practice speaking Chinese with my Taiwanese friends every day.' },
    ],
    combinedDialogue: [
      { speaker: '國安', cls: 'speaker-zhongming', zh: '今天天氣很不錯，海邊的風景也很漂亮，我想去游泳，妳們想去嗎？', py: 'Jīntiān tiānqì hěn búcuò, hǎibiān de fēngjǐng yě hěn piàoliang, wǒ xiǎng qù yóuyǒng, nǐmen xiǎng qù ma?', en: 'The weather is very nice today, and the scenery at the beach is pretty too. I want to go swimming; do you want to go?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我不會游泳。宜文，妳會游泳嗎？', py: 'Wǒ bú huì yóuyǒng. Yíwén, nǐ huì yóuyǒng ma?', en: 'I cannot swim. Yiwen, do you know how to swim?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我會游泳，可是游得不太好。', py: 'Wǒ huì yóuyǒng, kěshì yóu de bú tài hǎo.', en: 'I can swim, but I do not swim very well.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '那我們去跑步，怎麼樣？', py: 'Nà wǒmen qù pǎobù, zěnmeyàng?', en: 'Then how about we go running?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我不喜歡跑步，我跑步跑得很慢。', py: 'Wǒ bù xǐhuān pǎobù, wǒ pǎobù pǎo de hěn màn.', en: 'I do not like running; I run very slowly.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '打網球怎麼樣？中明說妳網球打得很好，我們週末一起去打網球吧！', py: 'Dǎ wǎngqiú zěnmeyàng? Zhōngmíng shuō nǐ wǎngqiú dǎ de hěn hǎo, wǒmen zhōumò yìqǐ qù dǎ wǎngqiú ba!', en: 'How about playing tennis? Zhongming said you play tennis very well; let’s go play tennis together this weekend!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '很多臺灣人喜歡打棒球和打籃球，也喜歡去山上爬山、看風景。', py: 'Hěn duō Táiwānrén xǐhuān dǎ bàngqiú hé dǎ lánqiú, yě xǐhuān qù shān shàng páshān, kàn fēngjǐng.', en: 'Many Taiwanese people like playing baseball and basketball, and they also like hiking in the mountains to see the scenery.' },
    ],
    reading: {
      title: '週末的運動與休閒 (Weekend Sports & Leisure)',
      text: '中明跟他的朋友們都很喜歡運動。國安喜歡去海邊游泳，也喜歡踢足球，他游泳游得很快。友美不會游泳，跑步也跑得很慢，可是她的網球打得非常好。中明喜歡打籃球和打棒球。這個週末天氣很好，他們決定星期六早上一起去學校的球場打網球，下午去海邊看美麗的風景。',
      pinyin: 'Zhōngmíng gēn tā de péngyǒumen dōu hěn xǐhuān yùndòng. Guóān xǐhuān qù hǎibiān yóuyǒng, yě xǐhuān tī zúqiú, tā yóuyǒng yóu de hěn kuài. Yǒuměi bú huì yóuyǒng, pǎobù yě pǎo de hěn màn, kěshì tā de wǎngqiú dǎ de fēicháng hǎo. Zhōngmíng xǐhuān dǎ lánqiú hé dǎ bàngqiú. Zhège zhōumò tiānqì hěn hǎo, tāmen juédìng xīngqīliù zǎoshang yìqǐ qù xuéxiào de qiúchǎng dǎ wǎngqiú, xiàwǔ qù hǎibiān kàn měilì de fēngjǐng.',
      eng: 'Zhongming and his friends all love sports. Guo-an likes swimming at the beach and playing soccer; he swims very fast. Tomomi cannot swim and runs slowly, but she plays tennis very well. Zhongming likes playing basketball and baseball. The weather is great this weekend, so they decided to play tennis at the school court on Saturday morning and visit the beach in the afternoon.',
    },
    vocab: ['週末', '網球', '籃球', '棒球', '足球', '游泳', '跑步', '運動', '海邊', '風景', '會', '得', '快', '慢'],
    words: [
      { char: '運動', pinyin: 'yùndòng', pos: 'N / V', eng: 'Sports / To exercise', exZh: '你週末常常做什麼運動？', exPy: 'Nǐ zhōumò chángcháng zuò shénme yùndòng?', exEn: 'What sports do you often do on weekends?' },
      { char: '游泳', pinyin: 'yóuyǒng', pos: 'V-sep', eng: 'To swim', exZh: '我會游泳，可是游得不太好。', exPy: 'Wǒ huì yóuyǒng, kěshì yóu de bú tài hǎo.', exEn: 'I can swim, but not very well.' },
      { char: '跑步', pinyin: 'pǎobù', pos: 'V-sep', eng: 'To run / To jog', exZh: '我跑步跑得很慢。', exPy: 'Wǒ pǎobù pǎo de hěn màn.', exEn: 'I run very slowly.' },
      { char: '風景', pinyin: 'fēngjǐng', pos: 'N', eng: 'Scenery / Landscape', exZh: '海邊的風景很漂亮。', exPy: 'Hǎibiān de fēngjǐng hěn piàoliang.', exEn: 'The scenery at the beach is very pretty.' },
      { char: '快', pinyin: 'kuài', pos: 'Vs', eng: 'Fast / Quick', exZh: '你中文說得很快！', exPy: 'Nǐ Zhōngwén shuō de hěn kuài!', exEn: 'You speak Chinese very fast!' },
      { char: '慢', pinyin: 'màn', pos: 'Vs', eng: 'Slow', exZh: '請你說慢一點。', exPy: 'Qǐng nǐ shuō màn yìdiǎn.', exEn: 'Please speak a little slower.' },
    ],
  },

  // =========================================================================
  // LESSON 7: 怎麼到飯店去？ (How Do You Get to the Hotel?)
  // =========================================================================
  {
    key: 'B1-L07',
    lesson: 7,
    unitNum: '07',
    band: 'Band A',
    level: 'A1',
    titleZh: '第七課 怎麼到飯店去？',
    titleEn: 'How Do You Get to the Hotel?',
    ref: '時代華語 第一冊 · 第七課 怎麼到飯店去？ (Modern Chinese Book 1 · Lesson 7)',
    folderId: '1f8XI-fzeX1cFmW4OeB7zs9MdSaszV8qK',
    dialogue1AudioId: '1zIPbe7y5l5sWTvUG6m8Fal55bWGaxCra',
    dialogue2AudioId: '1l0TNjXOQeVddkce0Ewt5I-_kvkrdrHcy',
    readingAudioId: '1JfM45_dGtmw-Cgwn45l5OcHSXbYAF6iF',
    dialogue1: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '元真，我們明天幾點去找妳的韓國朋友？', py: 'Yuánzhēn, wǒmen míngtiān jǐ diǎn qù zhǎo nǐ de Hánguó péngyǒu?', en: 'Yuanzhen, what time are we going to meet your Korean friend tomorrow?' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '我們下午四點要到天美飯店，她在那裡等我們。', py: 'Wǒmen xiàwǔ sì diǎn yào dào Tiānměi Fàndiàn, tā zài nàlǐ děng wǒmen.', en: 'We need to arrive at Tianmei Hotel at 4:00 PM; she will wait for us there.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們要怎麼去？坐捷運還是坐公車？', py: 'Wǒmen yào zěnme qù? Zuò jiéyùn háishì zuò gōngchē?', en: 'How should we get there? By MRT or by bus?' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '聽說那家飯店不遠，我想我們可以從學校走路去。', py: 'Tīngshuō nà jiā fàndiàn bù yuǎn, wǒ xiǎng wǒmen kěyǐ cóng xuéxiào zǒulù qù.', en: 'I heard that hotel is not far; I think we can walk there from school.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '可是我不知道怎麼走，妳知道嗎？', py: 'Kěshì wǒ bù zhīdào zěnme zǒu, nǐ zhīdào ma?', en: 'But I do not know the way; do you know?' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '我也不知道。我們可以先上網看地圖。啊！上課了！我們先上課吧。', py: 'Wǒ yě bù zhīdào. Wǒmen kěyǐ xiān shàngwǎng kàn dìtú. A! Shàngkè le! Wǒmen xiān shàngkè ba.', en: 'I do not know either. We can go online to check the map first. Oh! Class is starting! Let’s attend class first.' },
    ],
    dialogue2: [
      { speaker: '元真', cls: 'speaker-yiwen', zh: '友美，妳看，天美飯店在大學路。我現在知道怎麼去了。', py: 'Yǒuměi, nǐ kàn, Tiānměi Fàndiàn zài Dàxué Lù. Wǒ xiànzài zhīdào zěnme qù le.', en: 'Tomomi, look, Tianmei Hotel is on University Road. Now I know how to get there.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '啊！天美飯店在這裡！我知道這個地方，那裡有郵局跟超級市場。', py: 'A! Tiānměi Fàndiàn zài zhèlǐ! Wǒ zhīdào zhège dìfāng, nàlǐ yǒu yóujú gēn chāojí shìchǎng.', en: 'Ah! Tianmei Hotel is right here! I know this place; there is a post office and a supermarket there.' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '我想走路去，一定很快。', py: 'Wǒ xiǎng zǒulù qù, yídìng hěn kuài.', en: 'I want to walk there; it will surely be fast.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '可是我覺得那裡有一點遠，走路去太累了。', py: 'Kěshì wǒ juéde nàlǐ yǒu yìdiǎn yuǎn, zǒulù qù tài lèi le.', en: 'But I feel it is a bit far, and walking there is too tiring.' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '那妳想怎麼去？', py: 'Nà nǐ xiǎng zěnme qù?', en: 'Then how would you like to go?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們坐公車或者坐捷運比較好，又快又方便！', py: 'Wǒmen zuò gōngchē huòzhě zuò jiéyùn bǐjiào hǎo, yòu kuài yòu fāngbiàn!', en: 'Taking the bus or the MRT is better—both fast and convenient!' },
    ],
    combinedDialogue: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '元真，我們明天幾點去找妳的韓國朋友？', py: 'Yuánzhēn, wǒmen míngtiān jǐ diǎn qù zhǎo nǐ de Hánguó péngyǒu?', en: 'Yuanzhen, what time are we going to meet your Korean friend tomorrow?' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '我們下午四點要到天美飯店，她在那裡等我們。', py: 'Wǒmen xiàwǔ sì diǎn yào dào Tiānměi Fàndiàn, tā zài nàlǐ děng wǒmen.', en: 'We need to arrive at Tianmei Hotel at 4:00 PM; she will wait for us there.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們要怎麼去？坐捷運還是坐公車？', py: 'Wǒmen yào zěnme qù? Zuò jiéyùn háishì zuò gōngchē?', en: 'How should we get there? By MRT or by bus?' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '聽說那家飯店不遠，我們可以先上網看地圖。妳看，天美飯店在大學路！', py: 'Tīngshuō nà jiā fàndiàn bù yuǎn, wǒmen kěyǐ xiān shàngwǎng kàn dìtú. Nǐ kàn, Tiānměi Fàndiàn zài Dàxué Lù!', en: 'I heard that hotel is not far; we can check the map online first. Look, Tianmei Hotel is on University Road!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我知道這個地方，那裡有郵局跟超級市場。可是走路去有一點遠，太累了。', py: 'Wǒ zhīdào zhège dìfāng, nàlǐ yǒu yóujú gēn chāojí shìchǎng. Kěshì zǒulù qù yǒu yìdiǎn yuǎn, tài lèi le.', en: 'I know this place; there is a post office and a supermarket there. But walking there is a bit far and too tiring.' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '那我們坐公車或者坐捷運去吧！', py: 'Nà wǒmen zuò gōngchē huòzhě zuò jiéyùn qù ba!', en: 'Then let’s take the bus or the MRT there!' },
    ],
    reading: {
      title: '坐捷運到天美飯店 (Taking the MRT to Tianmei Hotel)',
      text: '元真的韓國朋友來臺灣旅行，住在大學路的天美飯店。天美飯店附近有郵局、超級市場和捷運站，非常方便。本來元真想從學校走路到飯店去，可是友美上網看地圖以後，覺得那裡離學校有一點遠，走路要走三十分鐘，太累了。所以她們決定先從學校坐公車到捷運站，再坐捷運到天美飯店，只要十五分鐘就到了！',
      pinyin: 'Yuánzhēn de Hánguó péngyǒu lái Táiwān lǚxíng, zhù zài Dàxué Lù de Tiānměi Fàndiàn. Tiānměi Fàndiàn fùjìn yǒu yóujú, chāojí shìchǎng hé jiéyùnzhàn, fēicháng fāngbiàn. Běnlái Yuánzhēn xiǎng cóng xuéxiào zǒulù dào fàndiàn qù, kěshì Yǒuměi shàngwǎng kàn dìtú yǐhòu, juéde nàlǐ lí xuéxiào yǒu yìdiǎn yuǎn, zǒulù yào zǒu sānshí fēnzhōng, tài lèi le. Suǒyǐ tāmen juédìng xiān cóng xuéxiào zuò gōngchē dào jiéyùnzhàn, zài zuò jiéyùn dào Tiānměi Fàndiàn, zhǐ yào shíwǔ fēnzhōng jiù dào le!',
      eng: 'Yuanzhen’s Korean friend came to Taiwan for travel and is staying at Tianmei Hotel on University Road. Near Tianmei Hotel there is a post office, a supermarket, and an MRT station, which is very convenient. Originally Yuanzhen wanted to walk from school to the hotel, but after checking the map online, Tomomi felt it was a bit far and walking would take 30 minutes. So they decided to take the bus and MRT, arriving in just 15 minutes!',
    },
    vocab: ['飯店', '怎麼', '坐', '捷運', '公車', '走路', '遠', '近', '地圖', '郵局', '超級市場', '覺得', '累', '或者', '方便'],
    words: [
      { char: '飯店', pinyin: 'fàndiàn', pos: 'N', eng: 'Hotel', exZh: '我們下午四點要到天美飯店。', exPy: 'Wǒmen xiàwǔ sì diǎn yào dào Tiānměi Fàndiàn.', exEn: 'We need to arrive at Tianmei Hotel at 4 PM.' },
      { char: '捷運', pinyin: 'jiéyùn', pos: 'N', eng: 'MRT / Metro', exZh: '坐公車或者坐捷運比較好。', exPy: 'Zuò gōngchē huòzhě zuò jiéyùn bǐjiào hǎo.', exEn: 'Taking the bus or the MRT is better.' },
      { char: '公車', pinyin: 'gōngchē', pos: 'N', eng: 'Bus', exZh: '我每天坐公車去學校。', exPy: 'Wǒ měitiān zuò gōngchē qù xuéxiào.', exEn: 'I take the bus to school every day.' },
      { char: '地圖', pinyin: 'dìtú', pos: 'N', eng: 'Map', exZh: '我們可以先上網看地圖。', exPy: 'Wǒmen kěyǐ xiān shàngwǎng kàn dìtú.', exEn: 'We can go online to check the map first.' },
      { char: '遠', pinyin: 'yuǎn', pos: 'Vs', eng: 'Far', exZh: '我覺得那裡有一點遠。', exPy: 'Wǒ juéde nàlǐ yǒu yìdiǎn yuǎn.', exEn: 'I think that place is a bit far.' },
      { char: '累', pinyin: 'lèi', pos: 'Vs', eng: 'Tired / Tiring', exZh: '走路去太累了。', exPy: 'Zǒulù qù tài lèi le.', exEn: 'Walking there is too tiring.' },
    ],
  },

  // =========================================================================
  // LESSON 8: 這條裙子真好看 (This Skirt Looks Really Nice)
  // =========================================================================
  {
    key: 'B1-L08',
    lesson: 8,
    unitNum: '08',
    band: 'Band A',
    level: 'A1',
    titleZh: '第八課 這條裙子真好看',
    titleEn: 'This Skirt Looks Really Nice',
    ref: '時代華語 第一冊 · 第八課 這條裙子真好看 (Modern Chinese Book 1 · Lesson 8)',
    folderId: '1ToEjwJPfqclDjuJ2-JkChAmUkU4mJkWn',
    dialogue1AudioId: '1Yx4dw4_L6gbhuakYBtyhuDKGhq70dTrH',
    dialogue2AudioId: '1Bt3iNgXDyf_9tGooulThPzQlHsnqHmxT',
    readingAudioId: '1iyftgHJJK6Al-keVt-huhctIsgkcgJrg',
    dialogue1: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '元真，妳的這條裙子真好看，我很喜歡。', py: 'Yuánzhēn, nǐ de zhè tiáo qúnzi zhēn hǎokàn, wǒ hěn xǐhuān.', en: 'Yuanzhen, this skirt of yours looks really nice; I like it very much.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '謝謝，這是我去年的生日禮物。', py: 'Xièxie, zhè shì wǒ qùnián de shēngrì lǐwù.', en: 'Thank you, this was my birthday gift from last year.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '聽說這個牌子的東西很貴，可是很多人喜歡。', py: 'Tīngshuō zhège páizi de dōngxi hěn guì, kěshì hěn duō rén xǐhuān.', en: 'I heard things from this brand are expensive, yet many people like them.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '嗯，因為這個牌子很有名，衣服、褲子和裙子都很好看，所以很多人買。百貨公司都有，不難找。', py: 'Ng, yīnwèi zhège páizi hěn yǒumíng, yīfu, kùzi hé qúnzi dōu hěn hǎokàn, suǒyǐ hěn duō rén mǎi. Bǎihuò gōngsī dōu yǒu, bù nán zhǎo.', en: 'Yes, because this brand is famous and its clothes, pants, and skirts all look nice, many people buy them. Department stores all have it.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我很想去看，可是我最近胖了兩公斤，怕衣服不好買。', py: 'Wǒ hěn xiǎng qù kàn, kěshì wǒ zuìjìn pàng le liǎng gōngjīn, pà yīfu bù hǎo mǎi.', en: 'I really want to go look, but I gained two kilograms recently and worry clothes will be hard to buy.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '妳胖了嗎？我不覺得啊！我跟妳一起去看看，我也想買今年夏天的新衣服。', py: 'Nǐ pàng le ma? Wǒ bù juéde a! Wǒ gēn nǐ yìqǐ qù kànkan, wǒ yě xiǎng mǎi jīnnián xiàtiān de xīn yīfu.', en: 'Did you gain weight? I don’t think so! I’ll go look with you; I also want to buy new clothes for this summer.' },
    ],
    dialogue2: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '妳看，這條黃色的褲子不錯吧？', py: 'Nǐ kàn, zhè tiáo huángsè de kùzi búcuò ba?', en: 'Look, these yellow pants are pretty good, right?' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '很好看。這條藍色的也很漂亮，藍色是今年流行的顏色。', py: 'Hěn hǎokàn. Zhè tiáo lánsè de yě hěn piàoliang, lánsè shì jīnnián liúxíng de yánsè.', en: 'Very nice. These blue ones are also very pretty; blue is this year’s trendy color.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '這兩條我都去穿穿看。（五分鐘以後）都太短、也太小了！', py: 'Zhè liǎng tiáo wǒ dōu qù chuānchuan kàn. (Wǔ fēnzhōng yǐhòu) Dōu tài duǎn, yě tài xiǎo le!', en: 'I will go try both pairs on. (Five minutes later) Both are too short and too small!' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '沒關係，我們下個週末再來看。對了，妳要買鞋子吧？', py: 'Méi guānxi, wǒmen xià gè zhōumò zài lái kàn. Duì le, nǐ yào mǎi xiézi ba?', en: 'It’s okay, we can come look again next weekend. By the way, you want to buy shoes, right?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '是啊，我想買一雙黑色的鞋子。', py: 'Shì a, wǒ xiǎng mǎi yì shuāng hēisè de xiézi.', en: 'Yes, I want to buy a pair of black shoes.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '鞋子都在一樓，我們坐電梯到樓下去吧！九點了，百貨公司快要關門了。', py: 'Xiézi dōu zài yī lóu, wǒmen zuò diàntī dào lóuxià qù ba! Jiǔ diǎn le, bǎihuò gōngsī kuàiyào guānmén le.', en: 'Shoes are all on the first floor; let’s take the elevator downstairs! It’s 9:00, and the department store is about to close.' },
    ],
    combinedDialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '元真，妳的這條裙子真好看，我很喜歡。', py: 'Yuánzhēn, nǐ de zhè tiáo qúnzi zhēn hǎokàn, wǒ hěn xǐhuān.', en: 'Yuanzhen, this skirt of yours looks really nice; I like it very much.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '謝謝，這是我去年的生日禮物。這個牌子很有名，百貨公司都有，我跟妳一起去看看！', py: 'Xièxie, zhè shì wǒ qùnián de shēngrì lǐwù. Zhège páizi hěn yǒumíng, bǎihuò gōngsī dōu yǒu, wǒ gēn nǐ yìqǐ qù kànkan!', en: 'Thank you, this was my birthday gift from last year. This brand is famous and available at department stores; I’ll go look with you!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '妳看，這條黃色的褲子不錯吧？', py: 'Nǐ kàn, zhè tiáo huángsè de kùzi búcuò ba?', en: 'Look, these yellow pants are pretty good, right?' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '很好看。這條藍色的也很漂亮，藍色是今年流行的顏色。', py: 'Hěn hǎokàn. Zhè tiáo lánsè de yě hěn piàoliang, lánsè shì jīnnián liúxíng de yánsè.', en: 'Very nice. These blue ones are also very pretty; blue is this year’s trendy color.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '這兩條我都去穿穿看……都太短、也太小了！不過我想買一雙黑色的鞋子。', py: 'Zhè liǎng tiáo wǒ dōu qù chuānchuan kàn... Dōu tài duǎn, yě tài xiǎo le! Búguò wǒ xiǎng mǎi yì shuāng hēisè de xiézi.', en: 'I’ll try both on... Both are too short and too small! However, I want to buy a pair of black shoes.' },
      { speaker: '元真', cls: 'speaker-tomomi', zh: '鞋子都在一樓，我們坐電梯到樓下去吧！九點了，百貨公司快要關門了。', py: 'Xiézi dōu zài yī lóu, wǒmen zuò diàntī dào lóuxià qù ba! Jiǔ diǎn le, bǎihuò gōngsī kuàiyào guānmén le.', en: 'Shoes are all on the first floor; let’s take the elevator downstairs! It’s 9:00, and the department store is about to close.' },
    ],
    reading: {
      title: '去百貨公司買新衣服 (Shopping for New Clothes at the Department Store)',
      text: '夏天快要到了，宜文和元真週末一起去百貨公司買新衣服。元真喜歡穿裙子，宜文喜歡穿褲子。宜文試穿了黃色跟藍色兩條褲子，藍色是今年最流行的顏色，可是那兩條褲子都太短、也太小了。後來她們坐電梯到一樓去買鞋子。宜文買了一雙黑色的鞋子，穿起來非常舒服，價格也不貴！',
      pinyin: 'Xiàtiān kuàiyào dào le, Yíwén hé Yuánzhēn zhōumò yìqǐ qù bǎihuò gōngsī mǎi xīn yīfu. Yuánzhēn xǐhuān chuān qúnzi, Yíwén xǐhuān chuān kùzi. Yíwén shìchuān le huángsè gēn lánsè liǎng tiáo kùzi, lánsè shì jīnnián zuì liúxíng de yánsè, kěshì nà liǎng tiáo kùzi dōu tài duǎn, yě tài xiǎo le. Hòulái tāmen zuò diàntī dào yī lóu qù mǎi xiézi. Yíwén mǎi le yì shuāng hēisè de xiézi, chuān qǐlái fēicháng shūfu, jiàgé yě bú guì!',
      eng: 'Summer is almost here, so Yiwen and Yuanzhen went to the department store together on the weekend to buy new clothes. Yuanzhen likes wearing skirts, while Yiwen likes wearing pants. Yiwen tried on a yellow pair and a blue pair of pants; blue is the most popular color this year, but both pairs were too short and too small. Later they took the elevator to the first floor to buy shoes. Yiwen bought a pair of black shoes that are very comfortable and reasonably priced!',
    },
    vocab: ['裙子', '褲子', '鞋子', '百貨公司', '牌子', '有名', '因為', '所以', '流行', '穿', '短', '長', '雙', '條', '電梯'],
    words: [
      { char: '裙子', pinyin: 'qúnzi', pos: 'N', eng: 'Skirt', exZh: '妳的這條裙子真好看。', exPy: 'Nǐ de zhè tiáo qúnzi zhēn hǎokàn.', exEn: 'This skirt of yours looks really nice.' },
      { char: '褲子', pinyin: 'kùzi', pos: 'N', eng: 'Pants / Trousers', exZh: '這條黃色的褲子不錯吧？', exPy: 'Zhè tiáo huángsè de kùzi búcuò ba?', exEn: 'These yellow pants are pretty good, right?' },
      { char: '百貨公司', pinyin: 'bǎihuò gōngsī', pos: 'N', eng: 'Department store', exZh: '九點了，百貨公司快要關門了。', exPy: 'Jiǔ diǎn le, bǎihuò gōngsī kuàiyào guānmén le.', exEn: 'It is 9:00; the department store is about to close.' },
      { char: '流行', pinyin: 'liúxíng', pos: 'Vs', eng: 'Fashionable / Popular / Trendy', exZh: '藍色是今年流行的顏色。', exPy: 'Lánsè shì jīnnián liúxíng de yánsè.', exEn: 'Blue is this year’s trendy color.' },
      { char: '鞋子', pinyin: 'xiézi', pos: 'N', eng: 'Shoes', exZh: '我想買一雙黑色的鞋子。', exPy: 'Wǒ xiǎng mǎi yì shuāng hēisè de xiézi.', exEn: 'I want to buy a pair of black shoes.' },
    ],
  },

  // =========================================================================
  // LESSON 9: 我的中文課 (My Chinese Class)
  // =========================================================================
  {
    key: 'B1-L09',
    lesson: 9,
    unitNum: '09',
    band: 'Band A',
    level: 'A1',
    titleZh: '第九課 我的中文課',
    titleEn: 'My Chinese Class',
    ref: '時代華語 第一冊 · 第九課 我的中文課 (Modern Chinese Book 1 · Lesson 9)',
    folderId: '1gdzmkg5JE9UF6Yit2AxbxJnrBKWtbmMy',
    dialogue1AudioId: '1kZG1sW-iHrvxGJnmvA15oq7fy67G4bFb',
    dialogue2AudioId: '1_kHXN1nZ-eSHGYsLJ9XPjfsaGfeuSrIi',
    readingAudioId: '1Ik6HJjZfHbwriSrclL5VXp3XDOqhwiYh',
    dialogue1: [
      { speaker: '國安', cls: 'speaker-zhongming', zh: '友美，這幾個句子的意思我不太懂，妳能幫我解釋一下嗎？', py: 'Yǒuměi, zhè jǐ gè jùzi de yìsi wǒ bú tài dǒng, nǐ néng bāng wǒ jiěshì yíxià ma?', en: 'Tomomi, I do not quite understand the meaning of these sentences; can you help explain them to me?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我覺得這課的語法有一點難，我也不太懂。', py: 'Wǒ juéde zhè kè de yǔfǎ yǒu yìdiǎn nán, wǒ yě bú tài dǒng.', en: 'I feel the grammar in this lesson is a little difficult; I don’t quite understand it either.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '是啊，中文字的筆畫很多，這課真的不容易學。', py: 'Shì a, Zhōngwén zì de bǐhuà hěn duō, zhè kè zhēnde bù róngyì xué.', en: 'Yeah, Chinese characters have many strokes; this lesson is really not easy to learn.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們可以去問家樂，他非常聰明，中文說得很好，我相信他一定懂。', py: 'Wǒmen kěyǐ qù wèn Jiālè, tā fēicháng cōngmíng, Zhōngwén shuō de hěn hǎo, wǒ xiāngxìn tā yídìng dǒng.', en: 'We can go ask Jiale; he is very smart and speaks Chinese well. I believe he definitely understands.' },
    ],
    dialogue2: [
      { speaker: '國安', cls: 'speaker-zhongming', zh: '那麼我們現在去找家樂吧！他在哪裡？', py: 'Nàme wǒmen xiànzài qù zhǎo Jiālè ba! Tā zài nǎlǐ?', en: 'Then let’s go find Jiale right now! Where is he?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '他現在正在上書法課，從下午兩點上到四點。我們四點再去找他吧。', py: 'Tā xiànzài zhèngzài shàng shūfǎ kè, cóng xiàwǔ liǎng diǎn shàng dào sì diǎn. Wǒmen sì diǎn zài qù zhǎo tā ba.', en: 'He is currently in calligraphy class from 2:00 to 4:00 PM. Let’s go find him at 4:00.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '不行，從四點到五點半我有英文課。我們晚上六點在圖書館見，怎麼樣？', py: 'Bù xíng, cóng sì diǎn dào wǔ diǎn bàn wǒ yǒu Yīngwén kè. Wǒmen wǎnshang liù diǎn zài túshūguǎn jiàn, zěnmeyàng?', en: 'That won’t work; from 4:00 to 5:30 I have English class. How about we meet at the library at 6:00 PM?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好，我先回宿舍寫功課、複習生詞，六點再跟你在圖書館見！', py: 'Hǎo, wǒ xiān huí sùshè xiě gōngkè, fùxí shēngcí, liù diǎn zài gēn nǐ zài túshūguǎn jiàn!', en: 'Okay, I will return to the dorm first to do homework and review new words, then meet you at the library at 6:00!' },
    ],
    combinedDialogue: [
      { speaker: '國安', cls: 'speaker-zhongming', zh: '友美，這幾個句子的意思我不太懂，妳能幫我解釋一下嗎？', py: 'Yǒuměi, zhè jǐ gè jùzi de yìsi wǒ bú tài dǒng, nǐ néng bāng wǒ jiěshì yíxià ma?', en: 'Tomomi, I do not quite understand the meaning of these sentences; can you help explain them to me?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我覺得這課的語法有一點難，我也不太懂。我們可以去問家樂，他非常聰明！', py: 'Wǒ juéde zhè kè de yǔfǎ yǒu yìdiǎn nán, wǒ yě bú tài dǒng. Wǒmen kěyǐ qù wèn Jiālè, tā fēicháng cōngmíng!', en: 'I feel the grammar in this lesson is a little difficult. We can go ask Jiale; he is very smart!' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '那麼我們現在去找家樂吧！', py: 'Nàme wǒmen xiànzài qù zhǎo Jiālè ba!', en: 'Then let’s go find Jiale now!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '他現在正在上書法課，從下午兩點上到四點。我們四點再去找他吧。', py: 'Tā xiànzài zhèngzài shàng shūfǎ kè, cóng xiàwǔ liǎng diǎn shàng dào sì diǎn. Wǒmen sì diǎn zài qù zhǎo tā ba.', en: 'He is currently in calligraphy class from 2:00 to 4:00 PM. Let’s go find him at 4:00.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '不行，從四點到五點半我有英文課。我們晚上六點在圖書館見，怎麼樣？', py: 'Bù xíng, cóng sì diǎn dào wǔ diǎn bàn wǒ yǒu Yīngwén kè. Wǒmen wǎnshang liù diǎn zài túshūguǎn jiàn, zěnmeyàng?', en: 'That won’t work; from 4:00 to 5:30 I have English class. How about we meet at the library at 6:00 PM?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '好，我先回宿舍寫功課、複習生詞，六點在圖書館見！', py: 'Hǎo, wǒ xiān huí sùshè xiě gōngkè, fùxí shēngcí, liù diǎn zài túshūguǎn jiàn!', en: 'Okay, I will go back to the dorm first to do homework and review vocabulary; see you at the library at 6:00!' },
    ],
    reading: {
      title: '我的中文課與書法課 (My Chinese Class & Calligraphy Class)',
      text: '友美和國安每天早上從八點到十二點在大學上中文課。老師教他們說中文、聽錄音，也教他們寫繁體字。雖然中文字跟語法有一點難，可是老師教得很好，同學們也都很認真。下午友美回宿舍寫功課、複習生詞；家樂很喜歡中華文化，他每個星期三下午都去上書法課，現在已經能寫出很漂亮的毛筆字了！',
      pinyin: 'Yǒuměi hé Guóān měitiān zǎoshang cóng bā diǎn dào shí’èr diǎn zài dàxué shàng Zhōngwén kè. Lǎoshī jiāo tāmen shuō Zhōngwén, tīng lùyīn, yě jiāo tāmen xiě fántǐzì. Suīrán Zhōngwén zì gēn yǔfǎ yǒu yìdiǎn nán, kěshì lǎoshī jiāo de hěn hǎo, tóngxuémen yě dōu hěn rènzhēn. Xiàwǔ Yǒuměi huí sùshè xiě gōngkè, fùxí shēngcí; Jiālè hěn xǐhuān Zhōnghuá wénhuà, tā měi gè xīngqīsān xiàwǔ dōu qù shàng shūfǎ kè, xiànzài yǐjīng néng xiěchū hěn piàoliang de máobǐzì le!',
      eng: 'Tomomi and Guo-an attend Chinese class at the university every morning from 8:00 to 12:00. The teacher teaches them to speak Chinese, listen to recordings, and write Traditional characters. Although Chinese characters and grammar are a bit difficult, the teacher teaches very well and the students are diligent. In the afternoon Tomomi returns to the dorm to do homework and review new words, while Jiale attends calligraphy class.',
    },
    vocab: ['中文課', '句子', '意思', '難', '容易', '聰明', '書法', '從', '到', '宿舍', '功課', '複習', '生詞', '語法', '認真'],
    words: [
      { char: '意思', pinyin: 'yìsi', pos: 'N', eng: 'Meaning', exZh: '這幾個句子的意思我不太懂。', exPy: 'Zhè jǐ gè jùzi de yìsi wǒ bú tài dǒng.', exEn: 'I don’t quite understand the meaning of these sentences.' },
      { char: '容易', pinyin: 'róngyì', pos: 'Vs', eng: 'Easy', exZh: '這課真的不容易學。', exPy: 'Zhè kè zhēnde bù róngyì xué.', exEn: 'This lesson is really not easy to learn.' },
      { char: '聰明', pinyin: 'cōngmíng', pos: 'Vs', eng: 'Smart / Intelligent', exZh: '家樂非常聰明。', exPy: 'Jiālè fēicháng cōngmíng.', exEn: 'Jiale is very smart.' },
      { char: '書法', pinyin: 'shūfǎ', pos: 'N', eng: 'Calligraphy', exZh: '他現在正在上書法課。', exPy: 'Tā xiànzài zhèngzài shàng shūfǎ kè.', exEn: 'He is currently taking a calligraphy class.' },
      { char: '功課', pinyin: 'gōngkè', pos: 'N', eng: 'Homework / Schoolwork', exZh: '我先回宿舍寫功課。', exPy: 'Wǒ xiān huí sùshè xiě gōngkè.', exEn: 'I will go back to the dorm first to do homework.' },
      { char: '複習', pinyin: 'fùxí', pos: 'V', eng: 'To review (lessons)', exZh: '每天都要複習生詞跟語法。', exPy: 'Měitiān dōu yào fùxí shēngcí gēn yǔfǎ.', exEn: 'Review vocabulary and grammar every day.' },
    ],
  },

  // =========================================================================
  // LESSON 10: 最近感冒的人很多 (Many People Caught a Cold Lately)
  // =========================================================================
  {
    key: 'B1-L10',
    lesson: 10,
    unitNum: '10',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十課 最近感冒的人很多',
    titleEn: 'Many People Caught a Cold Lately',
    ref: '時代華語 第一冊 · 第十課 最近感冒的人很多 (Modern Chinese Book 1 · Lesson 10)',
    folderId: '1jmh7VUZDes0VO6TESczDCdHg-YHh20Ku',
    dialogue1AudioId: '19swY9Bt-7oecnJ2CsJstyDpsccDPr-XT',
    dialogue2AudioId: '1SPHI5_c0AOgkesh7OX2kGJLxZsXWetX8',
    readingAudioId: '1uIhF4UCBe_o7zGPzfr5Pv6e7N_81VVtN',
    dialogue1: [
      { speaker: '元真', cls: 'speaker-yiwen', zh: '老師，國安今天請假，他感冒發燒了，不能來上課。', py: 'Lǎoshī, Guóān jīntiān qǐngjià, tā gǎnmào fāshāo le, bù néng lái shàngkè.', en: 'Teacher, Guo-an is asking for sick leave today; he caught a cold and has a fever, so he cannot come to class.' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '他發燒了？那他應該快去看醫生。', py: 'Tā fāshāo le? Nà tā yīnggāi kuài qù kàn yīshēng.', en: 'He has a fever? Then he should go see a doctor soon.' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '國安告訴我，他今天會去看醫生，他家附近有一家不錯的醫院。', py: 'Guóān gàosù wǒ, tā jīntiān huì qù kàn yīshēng, tā jiā fùjìn yǒu yì jiā búcuò de yīyuàn.', en: 'Guo-an told me he will go see a doctor today; there is a good hospital near his home.' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '最近天氣變冷，感冒的人很多，你們出門要戴口罩，也要常常洗手。', py: 'Zuìjìn tiānqì biàn lěng, gǎnmào de rén hěn duō, nǐmen chūmén yào dài kǒuzhào, yě yào chángcháng xǐshǒu.', en: 'The weather has turned cold lately and many people have caught colds. Wear a mask when going out and wash your hands often.' },
      { speaker: '元真', cls: 'speaker-yiwen', zh: '好，我下課以後想帶一些水果去看他，請他多喝水、多休息。', py: 'Hǎo, wǒ xiàkè yǐhòu xiǎng dài yìxiē shuǐguǒ qù kàn tā, qǐng tā duō hē shuǐ, duō xiūxí.', en: 'Okay, after class I want to bring some fruit to visit him and tell him to drink more water and rest more.' },
    ],
    dialogue2: [
      { speaker: '醫生', cls: 'speaker-teacher', zh: '你哪裡不舒服？', py: 'Nǐ nǎlǐ bù shūfu?', en: 'Where do you feel unwell?' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '醫生，我昨天晚上開始頭痛、喉嚨痛，今天早上還有一點發燒和咳嗽。', py: 'Yīshēng, wǒ zuótiān wǎnshang kāishǐ tóutòng, hóulóng tòng, jīntiān zǎoshang háiyǒu yìdiǎn fāshāo hé késòu.', en: 'Doctor, last night I started having a headache and sore throat, and this morning I also have a slight fever and cough.' },
      { speaker: '醫生', cls: 'speaker-teacher', zh: '你感冒了。這幾天要按時吃藥，多喝溫水、多休息，不要太累。', py: 'Nǐ gǎnmào le. Zhè jǐ tiān yào ànshí chīyào, duō hē wēnshuǐ, duō xiūxí, búyào tài lèi.', en: 'You caught a cold. Take your medicine on time over the next few days, drink plenty of warm water, rest more, and don’t get too tired.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '請問這個藥怎麼吃？', py: 'Qǐngwèn zhège yào zěnme chī?', en: 'Excuse me, how should I take this medicine?' },
      { speaker: '醫生', cls: 'speaker-teacher', zh: '一天三次，飯後吃。如果身體好了，就可以去學校上課。', py: 'Yì tiān sān cì, fànhòu chī. Rúguǒ shēntǐ hǎo le, jiù kěyǐ qù xuéxiào shàngkè.', en: 'Three times a day, after meals. Once you feel better, you can go back to school.' },
    ],
    combinedDialogue: [
      { speaker: '元真', cls: 'speaker-yiwen', zh: '老師，國安今天請假，他感冒發燒了，不能來上課。', py: 'Lǎoshī, Guóān jīntiān qǐngjià, tā gǎnmào fāshāo le, bù néng lái shàngkè.', en: 'Teacher, Guo-an is asking for sick leave today; he caught a cold and has a fever, so he cannot come to class.' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '他發燒了？那他應該快去看醫生。最近感冒的人很多，你們要戴口罩，也要常常洗手。', py: 'Tā fāshāo le? Nà tā yīnggāi kuài qù kàn yīshēng. Zuìjìn gǎnmào de rén hěn duō, nǐmen yào dài kǒuzhào, yě yào chángcháng xǐshǒu.', en: 'He has a fever? Then he should see a doctor soon. Many people have caught colds lately; wear a mask and wash your hands often.' },
      { speaker: '醫生', cls: 'speaker-teacher', zh: '你哪裡不舒服？', py: 'Nǐ nǎlǐ bù shūfu?', en: 'Where do you feel unwell?' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '醫生，我頭痛、喉嚨痛，今天早上還有一點發燒。請問這個藥怎麼吃？', py: 'Yīshēng, wǒ tóutòng, hóulóng tòng, jīntiān zǎoshang háiyǒu yìdiǎn fāshāo. Qǐngwèn zhège yào zěnme chī?', en: 'Doctor, I have a headache, a sore throat, and a slight fever this morning. How should I take this medicine?' },
      { speaker: '醫生', cls: 'speaker-teacher', zh: '一天三次，飯後吃。要多喝溫水、多休息，如果好了就可以去學校上課。', py: 'Yì tiān sān cì, fànhòu chī. Yào duō hē wēnshuǐ, duō xiūxí, rúguǒ hǎo le jiù kěyǐ qù xuéxiào shàngkè.', en: 'Three times a day after meals. Drink plenty of warm water and rest; when you recover you can return to class.' },
    ],
    reading: {
      title: '我的同學感冒了 (My Classmate Caught a Cold)',
      text: '最近天氣變冷，感冒的人很多。我的同學國安也感冒了，今天早上開始發燒、頭痛。他打電話跟我說，他今天不能來上課，請我幫他向老師請假。我很擔心他，請他快去看醫生，也告訴他要聽醫生的話，按時吃藥，不要忘記多喝水、多休息。他說他會去家附近的醫院看醫生，如果身體好了，就會來學校上課。今天下午我要帶一些水果去看他。',
      pinyin: 'Zuìjìn tiānqì biàn lěng, gǎnmào de rén hěn duō. Wǒ de tóngxué Guóān yě gǎnmào le, jīntiān zǎoshang kāishǐ fāshāo, tóutòng. Tā dǎ diànhuà gēn wǒ shuō, tā jīntiān bù néng lái shàngkè, qǐng wǒ bāng tā xiàng lǎoshī qǐngjià. Wǒ hěn dānxīn tā, qǐng tā kuài qù kàn yīshēng, yě gàosù tā yào tīng yīshēng de huà, ànshí chīyào, búyào wàngjì duō hē shuǐ, duō xiūxí. Tā shuō tā huì qù jiā fùjìn de yīyuàn kàn yīshēng, rúguǒ shēntǐ hǎo le, jiù huì lái xuéxiào shàngkè. Jīntiān xiàwǔ wǒ yào dài yìxiē shuǐguǒ qù kàn tā.',
      eng: 'Recently the weather turned cold and many people caught colds. My classmate Guo-an also caught a cold and started having a fever and headache this morning. He called me to ask me to request sick leave from the teacher. I was worried about him and told him to see a doctor, take medicine on time, drink water, and rest. This afternoon I will bring some fruit to visit him.',
    },
    vocab: ['感冒', '請假', '發燒', '醫生', '醫院', '口罩', '洗手', '不舒服', '頭痛', '咳嗽', '吃藥', '休息', '擔心', '健康'],
    words: [
      { char: '感冒', pinyin: 'gǎnmào', pos: 'V / N', eng: 'To catch a cold / Cold', exZh: '最近感冒的人很多。', exPy: 'Zuìjìn gǎnmào de rén hěn duō.', exEn: 'Many people have caught a cold recently.' },
      { char: '請假', pinyin: 'qǐngjià', pos: 'V-sep', eng: 'To ask for leave', exZh: '國安今天生病請假。', exPy: 'Guóān jīntiān shēngbìng qǐngjià.', exEn: 'Guo-an asked for sick leave today.' },
      { char: '發燒', pinyin: 'fāshāo', pos: 'V-sep', eng: 'To have a fever', exZh: '他發燒了，應該去看醫生。', exPy: 'Tā fāshāo le, yīnggāi qù kàn yīshēng.', exEn: 'He has a fever and should see a doctor.' },
      { char: '戴口罩', pinyin: 'dài kǒuzhào', pos: 'Phrase', eng: 'To wear a face mask', exZh: '你們出門要戴口罩，也要常常洗手。', exPy: 'Nǐmen chūmén yào dài kǒuzhào, yě yào chángcháng xǐshǒu.', exEn: 'Wear a mask when going out and wash your hands often.' },
      { char: '休息', pinyin: 'xiūxí', pos: 'V', eng: 'To rest', exZh: '生病的時候要多喝水、多休息。', exPy: 'Shēngbìng de shíhou yào duō hē shuǐ, duō xiūxí.', exEn: 'When sick, drink plenty of water and rest more.' },
    ],
  },

  // =========================================================================
  // LESSON 11: 你們是怎麼認識的？ (How Did You Meet?)
  // =========================================================================
  {
    key: 'B1-L11',
    lesson: 11,
    unitNum: '11',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十一課 你們是怎麼認識的？',
    titleEn: 'How Did You Meet?',
    ref: '時代華語 第一冊 · 第十一課 你們是怎麼認識的？ (Modern Chinese Book 1 · Lesson 11)',
    folderId: '19jc6gOe0AP5SN2YaVO88zKpDK0R2UuYi',
    dialogue1AudioId: '1No3s8xzPXFq3PZ4rNwNiSWOD_IFFg8Jm',
    dialogue2AudioId: '1GVv7re1LnqxKeXRLMHk9P6NrTG2s963E',
    readingAudioId: '1NJeyXTRY7cFl4vWRepUxCVhhY8aFLbdi',
    dialogue1: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，今天的功課寫完了嗎？', py: 'Yǒuměi, jīntiān de gōngkè xiěwán le ma?', en: 'Tomomi, have you finished today’s homework?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我已經寫完了，現在正在寫卡片。', py: 'Wǒ yǐjīng xiěwán le, xiànzài zhèngzài xiě kǎpiàn.', en: 'I have already finished it; right now I am writing a card.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '是給誰的卡片？', py: 'Shì gěi shéi de kǎpiàn?', en: 'Who is the card for?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '是給一位新朋友的。妳看，這是他送給我的卡片。', py: 'Shì gěi yí wèi xīn péngyǒu de. Nǐ kàn, zhè shì tā sòng gěi wǒ de kǎpiàn.', en: 'It is for a new friend. Look, this is the card he gave me.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '他寫的字真漂亮！你們是怎麼認識的？', py: 'Tā xiě de zì zhēn piàoliang! Nǐmen shì zěnme rènshì de?', en: 'His handwriting is really pretty! How did the two of you meet?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們是在網路上認識的。我看到他寫的旅遊文章，就留言問了一個問題，他回答得很有趣。', py: 'Wǒmen shì zài wǎnglù shàng rènshì de. Wǒ kàndào tā xiě de lǚyóu wénzhāng, jiù liúyán wèn le yí gè wèntí, tā huídá de hěn yǒuqù.', en: 'We met online. I saw a travel article he wrote and left a comment asking a question, and he replied very interestingly.' },
    ],
    dialogue2: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '你們常常在網路上聊天嗎？', py: 'Nǐmen chángcháng zài wǎnglù shàng liáotiān ma?', en: 'Do you often chat online?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '是啊，差不多每天晚上都會聊。昨天他說這個週末想約我見面。', py: 'Shì a, chàbuduō měitiān wǎnshang dōu huì liáo. Zuótiān tā shuō zhège zhōumò xiǎng yuē wǒ jiànmiàn.', en: 'Yes, we chat almost every evening. Yesterday he said he wants to meet up this weekend.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '妳呢？妳想見他嗎？', py: 'Nǐ ne? Nǐ xiǎng jiàn tā ma?', en: 'What about you? Do you want to meet him?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我還沒有決定。第一次跟網友見面，我覺得有一點緊張。', py: 'Wǒ hái méiyǒu juédìng. Dì-yī cì gēn wǎngyǒu jiànmiàn, wǒ juéde yǒu yìdiǎn jǐnzhāng.', en: 'I haven’t decided yet. Meeting an online friend for the first time makes me feel a bit nervous.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '沒問題，如果妳決定去，我可以跟妳一起去學校附近的咖啡廳見他！', py: 'Méi wèntí, rúguǒ nǐ juédìng qù, wǒ kěyǐ gēn nǐ yìqǐ qù xuéxiào fùjìn de kāfēitīng jiàn tā!', en: 'No problem! If you decide to go, I can go with you to the café near school to meet him!' },
    ],
    combinedDialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，今天的功課寫完了嗎？', py: 'Yǒuměi, jīntiān de gōngkè xiěwán le ma?', en: 'Tomomi, have you finished today’s homework?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我已經寫完了，現在正在寫卡片給一位新朋友。妳看，這是他送給我的卡片。', py: 'Wǒ yǐjīng xiěwán le, xiànzài zhèngzài xiě kǎpiàn gěi yí wèi xīn péngyǒu. Nǐ kàn, zhè shì tā sòng gěi wǒ de kǎpiàn.', en: 'I already finished it and am writing a card to a new friend. Look, this is the card he gave me.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '他寫的字真漂亮！你們是怎麼認識的？', py: 'Tā xiě de zì zhēn piàoliang! Nǐmen shì zěnme rènshì de?', en: 'His handwriting is really pretty! How did the two of you meet?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們是在網路上認識的。我看到他寫的文章，就留言問了一個問題，他回答得很有趣。', py: 'Wǒmen shì zài wǎnglù shàng rènshì de. Wǒ kàndào tā xiě de wénzhāng, jiù liúyán wèn le yí gè wèntí, tā huídá de hěn yǒuqù.', en: 'We met online. I saw an article he wrote, left a comment with a question, and he replied very interestingly.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '你們常常在網路上聊天嗎？', py: 'Nǐmen chángcháng zài wǎnglù shàng liáotiān ma?', en: 'Do you often chat online?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '差不多每天晚上都會聊。昨天他說想約我見面，可是我還沒有決定。', py: 'Chàbuduō měitiān wǎnshang dōu huì liáo. Zuótiān tā shuō xiǎng yuē wǒ jiànmiàn, kěshì wǒ hái méiyǒu juédìng.', en: 'We chat almost every evening. Yesterday he asked to meet up, but I haven’t decided yet.' },
    ],
    reading: {
      title: '我們是怎麼認識的 (How We Met Each Other)',
      text: '友美三個月以前來臺灣學中文。她在學校認識了很多好朋友，宜文跟中明都是在中文班認識的同學。上個月，友美在網路上看一篇介紹臺灣夜市的旅遊文章，她留言問了作者一個問題，那位作者不但回答得很清楚，而且非常親切。後來他們常常在網路上用中文聊天，也互相寄卡片。雖然他們是在網路上認識的，可是已經成了很好的朋友。',
      pinyin: 'Yǒuměi sān gè yuè yǐqián lái Táiwān xué Zhōngwén. Tā zài xuéxiào rènshì le hěn duō hǎo péngyǒu, Yíwén gēn Zhōngmíng dōu shì zài Zhōngwén bān rènshì de tóngxué. Shàng gè yuè, Yǒuměi zài wǎnglù shàng kàn yì piān jièshào Táiwān yèshì de lǚyóu wénzhāng, tā liúyán wèn le zuòzhě yí gè wèntí, nà wèi zuòzhě búdàn huídá de hěn qīngchǔ, érqiě fēicháng qīnqiè. Hòulái tāmen chángcháng zài wǎnglù shàng yòng Zhōngwén liáotiān, yě hùxiāng jì kǎpiàn. Suīrán tāmen shì zài wǎnglù shàng rènshì de, kěshì yǐjīng chéng le hěn hǎo de péngyǒu.',
      eng: 'Tomomi came to Taiwan three months ago to study Chinese. She met many good friends at school; Yiwen and Zhongming are classmates she met in Chinese class. Last month, Tomomi read a travel article online about Taiwanese night markets and left a comment asking a question. The author replied clearly and kindly, and they became good friends.',
    },
    vocab: ['認識', '卡片', '網路', '文章', '留言', '問題', '回答', '有趣', '聊天', '見面', '決定', '已經', '差不多'],
    words: [
      { char: '認識', pinyin: 'rènshì', pos: 'Vst', eng: 'To know / To meet', exZh: '你們是怎麼認識的？', exPy: 'Nǐmen shì zěnme rènshì de?', exEn: 'How did the two of you meet?' },
      { char: '卡片', pinyin: 'kǎpiàn', pos: 'N', eng: 'Card', exZh: '我現在正在寫卡片。', exPy: 'Wǒ xiànzài zhèngzài xiě kǎpiàn.', exEn: 'I am currently writing a card.' },
      { char: '聊天', pinyin: 'liáotiān', pos: 'V-sep', eng: 'To chat', exZh: '你們常常在網路上聊天嗎？', exPy: 'Nǐmen chángcháng zài wǎnglù shàng liáotiān ma?', exEn: 'Do you often chat online?' },
      { char: '有趣', pinyin: 'yǒuqù', pos: 'Vs', eng: 'Interesting / Fun', exZh: '他回答得很有趣。', exPy: 'Tā huídá de hěn yǒuqù.', exEn: 'He replied very interestingly.' },
      { char: '決定', pinyin: 'juédìng', pos: 'V / N', eng: 'To decide / Decision', exZh: '我還沒有決定。', exPy: 'Wǒ hái méiyǒu juédìng.', exEn: 'I have not decided yet.' },
    ],
  },

  // =========================================================================
  // LESSON 12: 你想做什麼工作？ (What Job Do You Want to Do?)
  // =========================================================================
  {
    key: 'B1-L12',
    lesson: 12,
    unitNum: '12',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十二課 你想做什麼工作？',
    titleEn: 'What Job Do You Want to Do?',
    ref: '時代華語 第一冊 · 第十二課 你想做什麼工作？ (Modern Chinese Book 1 · Lesson 12)',
    folderId: '14F3SdhNNImbD3obn4mFggLeJWWbLk9PK',
    dialogue1AudioId: '1BpiR5e4hJr1l2c-RSIvExdksYjhLk-a-',
    dialogue2AudioId: '1KgeTiFMr6GG_7w28HgwGbm24Yy-vEVyb',
    readingAudioId: '1nJst9oaMOko-AecV8a-sSvyAo0pw1FU7',
    dialogue1: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '今天老師在課堂上問大家以後想做什麼工作，同學們討論得很高興。', py: 'Jīntiān lǎoshī zài kètáng shàng wèn dàjiā yǐhòu xiǎng zuò shénme gōngzuò, tóngxuémen tǎolùn de hěn gāoxìng.', en: 'Today in class the teacher asked everyone what job they want to do in the future, and the classmates discussed it happily.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美說她想當護理師幫助病人，元真想在銀行工作。我希望能用中文和英文工作，所以想當記者。你呢？', py: 'Yǒuměi shuō tā xiǎng dāng hùlǐshī bāngzhù bìngrén, Yuánzhēn xiǎng zài yínháng gōngzuò. Wǒ xīwàng néng yòng Zhōngwén hé Yīngwén gōngzuò, suǒyǐ xiǎng dāng jìzhě. Nǐ ne?', en: 'Tomomi wants to be a nurse, Yuanzhen wants to work at a bank, and I want to be a reporter using Chinese and English. What about you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我以前想當大公司的老闆，可是老闆要做的事情太多了。現在我覺得當醫生比較好。', py: 'Wǒ yǐqián xiǎng dāng dà gōngsī de lǎobǎn, kěshì lǎobǎn yào zuò de shìqing tài duō le. Xiànzài wǒ juéde dāng yīshēng bǐjiào hǎo.', en: 'I used to want to be the boss of a big company, but a boss has too much to do. Now I think being a doctor is better.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '當醫生雖然不錯，可是太忙了！我只希望每天能準時上下班。', py: 'Dāng yīshēng suīrán búcuò, kěshì tài máng le! Wǒ zhǐ xīwàng měitiān néng zhǔnshí shàng-xiàbān.', en: 'Being a doctor is nice, but far too busy! I just hope I can start and finish work on time every day.' },
    ],
    dialogue2: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '家樂，聽說你每天下課以後都去麵包店打工，會不會太累？', py: 'Jiālè, tīngshuō nǐ měitiān xiàkè yǐhòu dōu qù miànbāodiàn dǎgōng, huì bu huì tài lèi?', en: 'Jiale, I heard you work part-time at a bakery every day after class. Isn’t it too tiring?' },
      { speaker: '家樂', cls: 'speaker-zhongming', zh: '有一點累，可是老闆跟同事對我都很好，我還學會了做麵包跟蛋糕！', py: 'Yǒu yìdiǎn lèi, kěshì lǎobǎn gēn tóngshì duì wǒ dōu hěn hǎo, wǒ hái xuéhuì le zuò miànbāo gēn dàngāo!', en: 'A little tiring, but the boss and coworkers treat me very well, and I even learned how to make bread and cakes!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '你畢業以後打算做什麼工作？', py: 'Nǐ bìyè yǐhòu dǎsuàn zuò shénme gōngzuò?', en: 'What job do you plan to do after graduation?' },
      { speaker: '家樂', cls: 'speaker-zhongming', zh: '我打算回國以後去電腦公司工作，因為我大學學的是電腦，而且懂中文對找工作很有幫助。', py: 'Wǒ dǎsuàn huíguó yǐhòu qù diànnǎo gōngsī gōngzuò, yīnwèi wǒ dàxué xué de shì diànnǎo, érqiě dǒng Zhōngwén duì zhǎo gōngzuò hěn yǒu bāngzhù.', en: 'I plan to work at a computer company after returning to my country, because I majored in computers and knowing Chinese helps a lot.' },
    ],
    combinedDialogue: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '今天老師在課堂上問大家以後想做什麼工作，同學們討論得很高興。', py: 'Jīntiān lǎoshī zài kètáng shàng wèn dàjiā yǐhòu xiǎng zuò shénme gōngzuò, tóngxuémen tǎolùn de hěn gāoxìng.', en: 'Today in class the teacher asked everyone what job they want to do in the future, and the classmates discussed it happily.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美想當護理師，元真想在銀行工作。我希望能用中文和英文工作，所以想當記者。你呢？', py: 'Yǒuměi xiǎng dāng hùlǐshī, Yuánzhēn xiǎng zài yínháng gōngzuò. Wǒ xīwàng néng yòng Zhōngwén hé Yīngwén gōngzuò, suǒyǐ xiǎng dāng jìzhě. Nǐ ne?', en: 'Tomomi wants to be a nurse, Yuanzhen wants to work at a bank, and I want to be a reporter. And you?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '我以前想當大公司的老闆，現在覺得當醫生比較好。', py: 'Wǒ yǐqián xiǎng dāng dà gōngsī de lǎobǎn, xiànzài juéde dāng yīshēng bǐjiào hǎo.', en: 'I used to want to be the boss of a big company; now I think being a doctor is better.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '當醫生雖然不錯，可是太忙了！我只希望每天能準時上下班。', py: 'Dāng yīshēng suīrán búcuò, kěshì tài máng le! Wǒ zhǐ xīwàng měitiān néng zhǔnshí shàng-xiàbān.', en: 'Being a doctor is nice, but too busy! I just hope I can start and finish work on time every day.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '家樂，你畢業以後打算做什麼工作？', py: 'Jiālè, nǐ bìyè yǐhòu dǎsuàn zuò shénme gōngzuò?', en: 'Jiale, what job do you plan to do after graduation?' },
      { speaker: '家樂', cls: 'speaker-zhongming', zh: '我打算回國以後去電腦公司工作，懂中文對找工作很有幫助！', py: 'Wǒ dǎsuàn huíguó yǐhòu qù diànnǎo gōngsī gōngzuò, dǒng Zhōngwén duì zhǎo gōngzuò hěn yǒu bāngzhù!', en: 'I plan to work at a computer company after returning home; knowing Chinese is very helpful for finding a job!' },
    ],
    reading: {
      title: '年輕人的理想工作 (Young People’s Ideal Jobs)',
      text: '每個人對理想工作的看法都不一樣。以前很多人希望進大公司或是銀行工作，覺得薪水高就好；現在很多年輕人更重視自己的興趣與生活品質，希望每天能準時上下班，下班以後有時間運動、旅行或跟家人在一起。在臺灣學中文的外國學生，有人畢業以後想當記者、翻譯或老師，也有人想去電腦公司上班。會說流利的中文，讓他們找工作的時候有更多好機會！',
      pinyin: 'Měi gè rén duì lǐxiǎng gōngzuò de kànfǎ dōu bù yíyàng. Yǐqián hěn duō rén xīwàng jìn dà gōngsī huòshì yínháng gōngzuò, juéde xīnshuǐ gāo jiù hǎo; xiànzài hěn duō niánqīngrén gèng zhòngshì zìjǐ de xìngqù yǔ shēnghuó pǐnzhí, xīwàng měitiān néng zhǔnshí shàng-xiàbān, xiàbān yǐhòu yǒu shíjiān yùndòng, lǚxíng huò gēn jiārén zài yìqǐ. Zài Táiwān xué Zhōngwén de wàiguó xuésheng, yǒurén bìyè yǐhòu xiǎng dāng jìzhě, fānyì huò lǎoshī, yě yǒurén xiǎng qù diànnǎo gōngsī shàngbān. Huì shuō liúlì de Zhōngwén, ràng tāmen zhǎo gōngzuò de shíhou yǒu gèng duō hǎo jīhuì!',
      eng: 'Everyone has a different view of an ideal job. In the past many people hoped to work in big corporations or banks; nowadays many young people value their interests and quality of life, hoping to start and finish work on time. Foreign students learning Chinese in Taiwan hope to become reporters, translators, teachers, or work at computer companies after graduation.',
    },
    vocab: ['工作', '護理師', '銀行', '記者', '老闆', '公司', '準時', '上班', '下班', '打工', '畢業', '打算', '希望', '機會'],
    words: [
      { char: '工作', pinyin: 'gōngzuò', pos: 'N / V', eng: 'Job / Work', exZh: '你想做什麼工作？', exPy: 'Nǐ xiǎng zuò shénme gōngzuò?', exEn: 'What job do you want to do?' },
      { char: '記者', pinyin: 'jìzhě', pos: 'N', eng: 'Reporter / Journalist', exZh: '我希望能用中文和英文工作，所以想當記者。', exPy: 'Wǒ xīwàng néng yòng Zhōngwén hé Yīngwén gōngzuò, suǒyǐ xiǎng dāng jìzhě.', exEn: 'I hope to work using Chinese and English, so I want to be a reporter.' },
      { char: '銀行', pinyin: 'yínháng', pos: 'N', eng: 'Bank', exZh: '元真想在銀行工作。', exPy: 'Yuánzhēn xiǎng zài yínháng gōngzuò.', exEn: 'Yuanzhen wants to work at a bank.' },
      { char: '老闆', pinyin: 'lǎobǎn', pos: 'N', eng: 'Boss / Shop owner', exZh: '老闆要做的事情太多了。', exPy: 'Lǎobǎn yào zuò de shìqing tài duō le.', exEn: 'A boss has too many things to do.' },
      { char: '準時', pinyin: 'zhǔnshí', pos: 'Vs', eng: 'On time / Punctual', exZh: '我希望每天能準時上下班。', exPy: 'Wǒ xīwàng měitiān néng zhǔnshí shàng-xiàbān.', exEn: 'I hope to start and finish work on time every day.' },
    ],
  },

  // =========================================================================
  // LESSON 13: 用手機上網 (Going Online with a Smartphone)
  // =========================================================================
  {
    key: 'B1-L13',
    lesson: 13,
    unitNum: '13',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十三課 用手機上網',
    titleEn: 'Going Online with a Smartphone',
    ref: '時代華語 第一冊 · 第十三課 用手機上網 (Modern Chinese Book 1 · Lesson 13)',
    folderId: '1iV4-muH76FqcRh_-zWx2yM0IW8cvGc10',
    dialogue1AudioId: '1w16aVaj9pcp6lDSUq3Y2azHVyL6PIVZ7',
    dialogue2AudioId: '1nDu-F087ggPvGEn7iETx_g_e1pYn4dqo',
    readingAudioId: '16QDnl9JvgjCymDOdtrFl8MIGwM--THDJ',
    dialogue1: [
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '中明，半個小時以前我寄了一封電子郵件給你，你看到了嗎？', py: 'Zhōngmíng, bàn gè xiǎoshí yǐqián wǒ jì le yì fēng diànzǐ yóujiàn gěi nǐ, nǐ kàndào le ma?', en: 'Zhongming, half an hour ago I sent you an email; did you see it?' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '剛剛我的手機網路有一點問題，不能上網看電子郵件。你寄的是什麼？', py: 'Gānggāng wǒ de shǒujī wǎnglù yǒu yìdiǎn wèntí, bù néng shàngwǎng kàn diànzǐ yóujiàn. Nǐ jì de shì shénme?', en: 'Just now my mobile internet had a small issue, so I couldn’t go online to check email. What did you send?' },
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '是博物館的網址。下個星期六老師要帶我們去參觀，你可以先上網看看。', py: 'Shì bówùguǎn de wǎngzhǐ. Xià gè xīngqīliù lǎoshī yào dài wǒmen qù cānguān, nǐ kěyǐ xiān shàngwǎng kànkan.', en: 'It is the museum’s website URL. Next Saturday the teacher will take us to visit, so you can check it online first.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '好，現在手機沒問題了，我看到了！', py: 'Hǎo, xiànzài shǒujī méi wèntí le, wǒ kàndào le!', en: 'Okay, my phone is fine now—I see it!' },
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '網站上有地址，那個地方在我家附近，從我家出去往右轉，走路差不多五分鐘就到了。我們早上九點在博物館門口見，要記得準時到喔！', py: 'Wǎngzhàn shàng yǒu dìzhǐ, nàge dìfāng zài wǒ jiā fùjìn, cóng wǒ jiā chūqù wǎng yòu zhuǎn, zǒulù chàbuduō wǔ fēnzhōng jiù dào le. Wǒmen zǎoshang jiǔ diǎn zài bówùguǎn ménkǒu jiàn, yào jìde zhǔnshí dào ō!', en: 'The address is on the website; it’s near my home—go out of my house, turn right, and walk 5 minutes. We’ll meet at the museum entrance at 9:00 AM; remember to be on time!' },
    ],
    dialogue2: [
      { speaker: '老師', cls: 'speaker-teacher', zh: '同學們，博物館五分鐘以後就要開門了。中明怎麼還沒到？', py: 'Tóngxuémen, bówùguǎn wǔ fēnzhōng yǐhòu jiùyào kāimén le. Zhōngmíng zěnme hái méi dào?', en: 'Classmates, the museum is about to open in five minutes. Why hasn’t Zhongming arrived yet?' },
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '我剛剛打電話給他，他說他快要到了。老師，我昨天先用手機上網看了一些博物館的圖片和文章，裡面的歷史故事真有意思！', py: 'Wǒ gānggāng dǎ diànhuà gěi tā, tā shuō tā kuàiyào dào le. Lǎoshī, wǒ zuótiān xiān yòng shǒujī shàngwǎng kàn le yìxiē bówùguǎn de túpiàn hé wénzhāng, lǐmiàn de lìshǐ gùshi zhēn yǒuyìsi!', en: 'I just called him and he said he is almost here. Teacher, yesterday I used my phone to go online and view some museum pictures and articles; the history stories inside are so interesting!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '很好！等一下進去參觀的時候，大家要保持安靜，不要大聲說話。看，中明來了，我們進去吧！', py: 'Hěn hǎo! Děng yíxià jìnqù cānguān de shíhou, dàjiā yào bǎochí ānjìng, búyào dàshēng shuōhuà. Kàn, Zhōngmíng lái le, wǒmen jìnqù ba!', en: 'Very good! When we go inside to visit in a moment, please stay quiet and do not speak loudly. Look, Zhongming is here—let’s go in!' },
    ],
    combinedDialogue: [
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '中明，半個小時以前我寄了一封電子郵件給你，是博物館的網址。下個星期六老師要帶我們去參觀。', py: 'Zhōngmíng, bàn gè xiǎoshí yǐqián wǒ jì le yì fēng diànzǐ yóujiàn gěi nǐ, shì bówùguǎn de wǎngzhǐ. Xià gè xīngqīliù lǎoshī yào dài wǒmen qù cānguān.', en: 'Zhongming, half an hour ago I sent you an email with the museum’s website. Next Saturday the teacher will take us to visit.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '剛剛我的手機網路有一點問題，現在我看到了！我們應該幾點到？', py: 'Gānggāng wǒ de shǒujī wǎnglù yǒu yìdiǎn wèntí, xiànzài wǒ kàndào le! Wǒmen yīnggāi jǐ diǎn dào?', en: 'Just now my mobile network had a slight issue, but now I see it! What time should we arrive?' },
      { speaker: '家樂', cls: 'speaker-yiwen', zh: '網站上有地址，從我家出去往右轉，走路差不多五分鐘就到了。早上九點在博物館門口見，要記得準時到！', py: 'Wǎngzhàn shàng yǒu dìzhǐ, cóng wǒ jiā chūqù wǎng yòu zhuǎn, zǒulù chàbuduō wǔ fēnzhōng jiù dào le. Zǎoshang jiǔ diǎn zài bówùguǎn ménkǒu jiàn, yào jìde zhǔnshí dào!', en: 'The address is on the website—turn right from my home and walk 5 minutes. Meet at 9:00 AM at the museum entrance, and be on time!' },
      { speaker: '老師', cls: 'speaker-teacher', zh: '博物館五分鐘以後就要開門了。等一下進去參觀的時候，大家要保持安靜，不要大聲說話。', py: 'Bówùguǎn wǔ fēnzhōng yǐhòu jiùyào kāimén le. Děng yíxià jìnqù cānguān de shíhou, dàjiā yào bǎochí ānjìng, búyào dàshēng shuōhuà.', en: 'The museum will open in five minutes. When we enter to tour, please stay quiet and do not talk loudly.' },
    ],
    reading: {
      title: '用手機上網真方便 (Going Online with a Smartphone Is So Convenient)',
      text: '現在幾乎每個人都有智慧型手機。用手機上網非常方便：出門以前可以先上網查地圖、看公車跟捷運幾點到；上課的時候可以用手機查生詞的意思；放假的時候也可以用手機看電影、聽音樂、買火車票，或是寄電子郵件給朋友。不過，如果每天看手機的時間太長，眼睛會很累，所以我們也要讓眼睛多多休息。',
      pinyin: 'Xiànzài jīhū měi gè rén dōu yǒu zhìhuìxíng shǒujī. Yòng shǒujī shàngwǎng fēicháng fāngbiàn: chūmén yǐqián kěyǐ xiān shàngwǎng chá dìtú, kàn gōngchē gēn jiéyùn jǐ diǎn dào; shàngkè de shíhou kěyǐ yòng shǒujī chá shēngcí de yìsi; fàngjià de shíhou yě kěyǐ yòng shǒujī kàn diànyǐng, tīng yīnyuè, mǎi huǒchēpiào, huòshì jì diànzǐ yóujiàn gěi péngyǒu. Búguò, rúguǒ měitiān kàn shǒujī de shíjiān tài cháng, yǎnjīng huì hěn lèi, suǒyǐ wǒmen yě yào ràng yǎnjīng duōduō xiūxí.',
      eng: 'Nowadays almost everyone has a smartphone. Going online with a phone is very convenient: before going out you can check maps and bus/MRT arrival times; in class you can look up vocabulary meanings; on holidays you can watch movies, listen to music, buy train tickets, or send emails. However, looking at a phone for too long tires your eyes, so remember to rest them.',
    },
    vocab: ['手機', '上網', '網路', '電子郵件', '網站', '網址', '地址', '博物館', '參觀', '往', '轉', '圖片', '安靜'],
    words: [
      { char: '上網', pinyin: 'shàngwǎng', pos: 'V-sep', eng: 'To go online / Use the internet', exZh: '用手機上網非常方便。', exPy: 'Yòng shǒujī shàngwǎng fēicháng fāngbiàn.', exEn: 'Going online with a smartphone is very convenient.' },
      { char: '電子郵件', pinyin: 'diànzǐ yóujiàn', pos: 'N', eng: 'Email', exZh: '我寄了一封電子郵件給你。', exPy: 'Wǒ jì le yì fēng diànzǐ yóujiàn gěi nǐ.', exEn: 'I sent an email to you.' },
      { char: '網站', pinyin: 'wǎngzhàn', pos: 'N', eng: 'Website', exZh: '網站上有博物館的地址。', exPy: 'Wǎngzhàn shàng yǒu bówùguǎn de dìzhǐ.', exEn: 'The museum’s address is on the website.' },
      { char: '地址', pinyin: 'dìzhǐ', pos: 'N', eng: 'Address', exZh: '請把你的地址寫在這裡。', exPy: 'Qǐng bǎ nǐ de dìzhǐ xiě zài zhèlǐ.', exEn: 'Please write your address here.' },
      { char: '安靜', pinyin: 'ānjìng', pos: 'Vs', eng: 'Quiet', exZh: '參觀博物館的時候要保持安靜。', exPy: 'Cānguān bówùguǎn de shíhou yào bǎochí ānjìng.', exEn: 'Stay quiet when visiting the museum.' },
    ],
  },

  // =========================================================================
  // LESSON 14: 跨年活動 (New Year's Eve Activities)
  // =========================================================================
  {
    key: 'B1-L14',
    lesson: 14,
    unitNum: '14',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十四課 跨年活動',
    titleEn: "New Year's Eve Activities",
    ref: '時代華語 第一冊 · 第十四課 跨年活動 (Modern Chinese Book 1 · Lesson 14)',
    folderId: '19hiyTrlvIFCi-bFzTzdCSqHGKKavMGS1',
    dialogue1AudioId: '1IBUd1OfZtMtIl8j0d_6mIvIpkLuHgVj8',
    dialogue2AudioId: '1y_r461LBugw7q0GUu5hqcZtPYi3yl4rs',
    readingAudioId: '1L4021sJ25vssDOPiS3VK_vdh8nYfJUX4',
    dialogue1: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，妳在臺灣住了多久了？參加過臺灣的跨年活動嗎？', py: 'Yǒuměi, nǐ zài Táiwān zhù le duōjiǔ le? Cānjiā guò Táiwān de kuànián huódòng ma?', en: 'Tomomi, how long have you lived in Taiwan? Have you ever attended a New Year’s Eve event in Taiwan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我在臺灣住了半年了，這是我第一次在臺灣過新年。臺灣人在一年的最後一天有什麼特別的活動？', py: 'Wǒ zài Táiwān zhù le bàn nián le, zhè shì wǒ dì-yī cì zài Táiwān guò xīnnián. Táiwānrén zài yì nián de zuìhòu yì tiān yǒu shénme tèbié de huódòng?', en: 'I have lived in Taiwan for half a year; this is my first time celebrating New Year here. What special activities do Taiwanese people have on the last day of the year?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '十二月三十一號的晚上，很多城市都有跨年晚會。我最喜歡的是臺北101的跨年演唱會跟煙火表演，又熱鬧又好看！', py: 'Shí’èryuè sānshíyī hào de wǎnshang, hěn duō chéngshì dōu yǒu kuànián wǎnhuì. Wǒ zuì xǐhuān de shì Táiběi Yīlíngyī de kuànián yǎnchànghuì gēn yānhuǒ biǎoyǎn, yòu rènào yòu hǎokàn!', en: 'On the night of December 31st, many cities host New Year’s Eve concerts. My favorite is the Taipei 101 concert and fireworks show—both lively and spectacular!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '聽起來真有意思！跟朋友一起去一定很好玩！', py: 'Tīng qǐlái zhēn yǒuyìsi! Gēn péngyǒu yìqǐ qù yídìng hěn hǎowán!', en: 'That sounds really interesting! Going with friends will surely be lots of fun!' },
    ],
    dialogue2: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '如果大家要去臺北101跨年，一定要多穿一件衣服。去年我在那裡站了一個晚上，因為時間太久，天氣也太冷，回家以後就感冒了。', py: 'Rúguǒ dàjiā yào qù Táiběi Yīlíngyī kuànián, yídìng yào duō chuān yí jiàn yīfu. Qùnián wǒ zài nàlǐ zhàn le yí gè wǎnshang, yīnwèi shíjiān tài jiǔ, tiānqì yě tài lěng, huí jiā yǐhòu jiù gǎnmào le.', en: 'If everyone is going to Taipei 101 for New Year’s Eve, definitely wear an extra layer. Last year I stood there all night, and because it was too cold I caught a cold after getting home.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我家就在臺北101大樓附近，大家可以先來我家，我們一起吃晚飯，再去外面看演唱會和煙火。', py: 'Wǒ jiā jiù zài Táiběi Yīlíngyī dàlóu fùjìn, dàjiā kěyǐ xiān lái wǒ jiā, wǒmen yìqǐ chī wǎnfàn, zài qù wàimiàn kàn yǎnchànghuì hé yānhuǒ.', en: 'My home is right near Taipei 101! Everyone can come to my house first to eat dinner together, and then go outside to watch the concert and fireworks.' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '太好了！那我們每個人都準備一些好吃的東西去妳家吧！', py: 'Tài hǎo le! Nà wǒmen měi gè rén dōu zhǔnbèi yìxiē hǎochī de dōngxi qù nǐ jiā ba!', en: 'Wonderful! Then let’s each prepare some delicious food to bring to your house!' },
    ],
    combinedDialogue: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '友美，妳在臺灣住了多久了？參加過臺灣的跨年活動嗎？', py: 'Yǒuměi, nǐ zài Táiwān zhù le duōjiǔ le? Cānjiā guò Táiwān de kuànián huódòng ma?', en: 'Tomomi, how long have you lived in Taiwan? Have you ever attended a New Year’s Eve event in Taiwan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我在臺灣住了半年了，這是我第一次在臺灣過新年。臺灣人在一年的最後一天有什麼特別的活動？', py: 'Wǒ zài Táiwān zhù le bàn nián le, zhè shì wǒ dì-yī cì zài Táiwān guò xīnnián. Táiwānrén zài yì nián de zuìhòu yì tiān yǒu shénme tèbié de huódòng?', en: 'I have lived in Taiwan for half a year; this is my first time celebrating New Year here. What special activities do Taiwanese people have on the last day of the year?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '十二月三十一號的晚上，很多城市都有跨年晚會。我最喜歡的是臺北101的演唱會跟煙火表演，又熱鬧又好看！', py: 'Shí’èryuè sānshíyī hào de wǎnshang, hěn duō chéngshì dōu yǒu kuànián wǎnhuì. Wǒ zuì xǐhuān de shì Táiběi Yīlíngyī de yǎnchànghuì gēn yānhuǒ biǎoyǎn, yòu rènào yòu hǎokàn!', en: 'On the night of December 31st, many cities have New Year’s Eve concerts. My favorite is the Taipei 101 concert and fireworks—lively and spectacular!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '如果大家要去跨年，要多帶一件衣服。去年我在那裡站了一晚，因為時間太久，天氣也太冷，回家以後就感冒了。', py: 'Rúguǒ dàjiā yào qù kuànián, yào duō dài yí jiàn yīfu. Qùnián wǒ zài nàlǐ zhàn le yì wǎn, yīnwèi shíjiān tài jiǔ, tiānqì yě tài lěng, huí jiā yǐhòu jiù gǎnmào le.', en: 'If everyone goes to celebrate New Year’s Eve, bring an extra jacket. Last year I stood there all night in the cold and caught a cold afterward.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '我家在臺北101大樓附近，大家可以先來我家一起吃晚飯，再去看演唱會！', py: 'Wǒ jiā zài Táiběi Yīlíngyī dàlóu fùjìn, dàjiā kěyǐ xiān lái wǒ jiā yìqǐ chī wǎnfàn, zài qù kàn yǎnchànghuì!', en: 'My home is near Taipei 101; everyone can come to my house for dinner first and then go watch the concert!' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '太好了，我們可以每一個人都準備一些好吃的東西！', py: 'Tài hǎo le, wǒmen kěyǐ měi yí gè rén dōu zhǔnbèi yìxiē hǎochī de dōngxi!', en: 'Awesome, each of us can prepare some delicious food!' },
    ],
    reading: {
      title: '臺北101的跨年晚會 (Taipei 101 New Year’s Eve Celebration)',
      text: '每年十二月三十一號晚上，臺灣很多城市都有熱鬧的跨年活動。最有名的活動在臺北101大樓，那裡有精彩的演唱會，有很多有名的歌手表演唱歌、跳舞。到了晚上十一點五十九分，大家一起大聲倒數：「五、四、三、二、一，新年快樂！」接著就能看到美麗的101煙火。今年友美、中明跟同學們先在宜文家吃火鍋，再去101看煙火，度過了非常難忘的一晚！',
      pinyin: 'Měinián shí’èryuè sānshíyī hào wǎnshang, Táiwān hěn duō chéngshì dōu yǒu rènào de kuànián huódòng. Zuì yǒumíng de huódòng zài Táiběi Yīlíngyī dàlóu, nàlǐ yǒu jīngcǎi de yǎnchànghuì, yǒu hěn duō yǒumíng de gēshǒu biǎoyǎn chànggē, tiàowǔ. Dào le wǎnshang shíyī diǎn wǔshíjiǔ fēn, dàjiā yìqǐ dàshēng dàoshǔ: "Wǔ, sì, sān, èr, yī, xīnnián kuàilè!" Jiēzhe jiù néng kàndào měilì de Yīlíngyī yānhuǒ. Jīnnián Yǒuměi, Zhōngmíng gēn tóngxuémen xiān zài Yíwén jiā chī huǒguō, zài qù Yīlíngyī kàn yānhuǒ, dùguò le fēicháng nánwàng de yì wǎn!',
      eng: 'Every year on the evening of December 31st, many cities in Taiwan hold lively New Year’s Eve events. The most famous is at Taipei 101, featuring an exciting concert and fireworks at midnight as everyone counts down: "5, 4, 3, 2, 1, Happy New Year!"',
    },
    vocab: ['跨年', '活動', '參加', '城市', '演唱會', '表演', '煙火', '熱鬧', '有意思', '新年', '大樓', '準備'],
    words: [
      { char: '跨年', pinyin: 'kuànián', pos: 'V-sep', eng: "To celebrate New Year's Eve", exZh: '參加過臺灣的跨年活動嗎？', exPy: 'Cānjiā guò Táiwān de kuànián huódòng ma?', exEn: 'Have you ever attended a New Year’s Eve event in Taiwan?' },
      { char: '活動', pinyin: 'huódòng', pos: 'N', eng: 'Activity / Event', exZh: '一年的最後一天有什麼特別的活動？', exPy: 'Yì nián de zuìhòu yì tiān yǒu shénme tèbié de huódòng?', exEn: 'What special activities are there on the last day of the year?' },
      { char: '演唱會', pinyin: 'yǎnchànghuì', pos: 'N', eng: 'Concert', exZh: '我最喜歡的是臺北101的演唱會。', exPy: 'Wǒ zuì xǐhuān de shì Táiběi Yīlíngyī de yǎnchànghuì.', exEn: 'My favorite is the Taipei 101 concert.' },
      { char: '表演', pinyin: 'biǎoyǎn', pos: 'N / V', eng: 'Performance / To perform', exZh: '有很多表演，又熱鬧又好看。', exPy: 'Yǒu hěn duō biǎoyǎn, yòu rènào yòu hǎokàn.', exEn: 'There are many performances, both lively and great to watch.' },
      { char: '熱鬧', pinyin: 'rènào', pos: 'Vs', eng: 'Lively / Bustling', exZh: '跨年晚會非常熱鬧。', exPy: 'Kuànián wǎnhuì fēicháng rènào.', exEn: 'The New Year’s Eve party is very lively.' },
    ],
  },

  // =========================================================================
  // LESSON 15: 十二生肖 (The Twelve Chinese Zodiac Animals)
  // =========================================================================
  {
    key: 'B1-L15',
    lesson: 15,
    unitNum: '15',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十五課 十二生肖',
    titleEn: 'The Twelve Chinese Zodiac Animals',
    ref: '時代華語 第一冊 · 第十五課 十二生肖 (Modern Chinese Book 1 · Lesson 15)',
    folderId: '1L175gjHFcn7UmRthVUo_GfnO3x3AvFad',
    dialogue1AudioId: '1FwKO8MQ3EHAfVn37EWAoMAjBz4N2THbF',
    dialogue2AudioId: '1xEeGvys7xglyXOy6qQAZIbH3l1Hfnroq',
    readingAudioId: '1fnOWWIuSTOgf37uwSTy9bVn5FSfMhs5c',
    dialogue1: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文，黑板上這十二種動物是什麼意思？', py: 'Yíwén, hēibǎn shàng zhè shí’èr zhǒng dòngwù shì shénme yìsi?', en: 'Yiwen, what do these twelve animals on the blackboard mean?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '這是華人的「十二生肖」，我們用鼠、牛、虎、兔、龍、蛇、馬、羊、猴、雞、狗、豬十二種動物來代表每一年。', py: 'Zhè shì Huárén de "shí’èr shēngxiào", wǒmen yòng shǔ, niú, hǔ, tù, lóng, shé, mǎ, yáng, hóu, jī, gǒu, zhū shí’èr zhǒng dòngwù lái dàibiǎo měi yì nián.', en: 'This is the Chinese "Twelve Zodiac Animals"; we use rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog, and pig to represent each year.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '我們越南也有十二生肖，可是跟華人的有一點不一樣，我們有「貓年」，沒有「兔年」！', py: 'Wǒmen Yuènán yě yǒu shí’èr shēngxiào, kěshì gēn Huárén de yǒu yìdiǎn bù yíyàng, wǒmen yǒu "māonián", méiyǒu "tùnián"!', en: 'We also have the twelve zodiac animals in Vietnam, but it’s slightly different from the Chinese one—we have the Year of the Cat instead of the Year of the Rabbit!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '真有趣！華人聊天的時候常問「你屬什麼？」，一知道對方的生肖，就能算出他今年幾歲了！', py: 'Zhēn yǒuqù! Huárén liáotiān de shíhou cháng wèn "Nǐ shǔ shénme?", yì zhīdào duìfāng de shēngxiào, jiù néng suànchū tā jīnnián jǐ suì le!', en: 'How interesting! When chatting, Chinese people often ask "What is your zodiac sign?"—once they know it, they can figure out your age!' },
    ],
    dialogue2: [
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '中明，你手裡拿著什麼東西？真可愛！', py: 'Zhōngmíng, nǐ shǒu lǐ názhe shénme dōngxi? Zhēn kě’ài!', en: 'Zhongming, what are you holding in your hand? It’s so cute!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '這是我買的元宵節燈籠，上面畫著一隻小老虎。因為我屬虎，所以我特別喜歡老虎。', py: 'Zhè shì wǒ mǎi de Yuánxiāojié dēnglóng, shàngmiàn huàzhe yì zhī xiǎo lǎohǔ. Yīnwèi wǒ shǔ hǔ, suǒyǐ wǒ tèbié xǐhuān lǎohǔ.', en: 'This is a Lantern Festival lantern I bought with a little tiger painted on it. Because I was born in the Year of the Tiger, I especially like tigers.' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '這個星期天是元宵節，聽說今年的燈會比去年更熱鬧。', py: 'Zhège xīngqītiān shì Yuánxiāojié, tīngshuō jīnnián de dēnghuì bǐ qùnián gèng rènào.', en: 'This Sunday is the Lantern Festival; I heard this year’s lantern exhibition is even livelier than last year’s.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '那我們星期天晚上一起提著燈籠去看燈會，好不好？', py: 'Nà wǒmen xīngqītiān wǎnshang yìqǐ tízhe dēnglóng qù kàn dēnghuì, hǎo bu hǎo?', en: 'Then let’s carry our lanterns and go see the Lantern Festival together this Sunday evening, okay?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '好啊！我們還可以一起吃湯圓、猜燈謎！', py: 'Hǎo a! Wǒmen hái kěyǐ yìqǐ chī tā圆, cāi dēngmí!', en: 'Sure! We can also eat tangyuan (sweet glutinous rice balls) and guess lantern riddles together!' },
    ],
    combinedDialogue: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文，黑板上這十二種動物是什麼意思？', py: 'Yíwén, hēibǎn shàng zhè shí’èr zhǒng dòngwù shì shénme yìsi?', en: 'Yiwen, what do these twelve animals on the blackboard mean?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '這是華人的「十二生肖」，用鼠、牛、虎、兔、龍、蛇、馬、羊、猴、雞、狗、豬十二種動物來代表每一年。', py: 'Zhè shì Huárén de "shí’èr shēngxiào", yòng shǔ, niú, hǔ, tù, lóng, shé, mǎ, yáng, hóu, jī, gǒu, zhū shí’èr zhǒng dòngwù lái dàibiǎo měi yì nián.', en: 'This is the Chinese "Twelve Zodiac Animals", using twelve animals to represent each year.' },
      { speaker: '國安', cls: 'speaker-zhongming', zh: '我們越南也有十二生肖，可是跟華人的有一點不一樣，我們有「貓年」，沒有「兔年」！', py: 'Wǒmen Yuènán yě yǒu shí’èr shēngxiào, kěshì gēn Huárén de yǒu yìdiǎn bù yíyàng, wǒmen yǒu "māonián", méiyǒu "tùnián"!', en: 'Vietnam also has the twelve zodiac animals, but slightly different—we have the Year of the Cat instead of the Rabbit!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '中明，你手裡拿著什麼東西？真可愛！', py: 'Zhōngmíng, nǐ shǒu lǐ názhe shénme dōngxi? Zhēn kě’ài!', en: 'Zhongming, what are you holding in your hand? So cute!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '這是我買的元宵節燈籠，上面畫著一隻小老虎。我們星期天晚上一起去看燈會，好不好？', py: 'Zhè shì wǒ mǎi de Yuánxiāojié dēnglóng, shàngmiàn huàzhe yì zhī xiǎo lǎohǔ. Wǒmen xīngqītiān wǎnshang yìqǐ qù kàn dēnghuì, hǎo bu hǎo?', en: 'This is a Lantern Festival lantern I bought with a little tiger on it. Shall we go see the lantern festival together Sunday night?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '好啊！我們還可以一起吃元宵、看花燈！', py: 'Hǎo a! Wǒmen hái kěyǐ yìqǐ chī yuánxiāo, kàn huādēng!', en: 'Sure! We can also eat yuanxiao and admire the decorative lanterns together!' },
    ],
    reading: {
      title: '有趣的十二生肖故事 (The Interesting Story of the Twelve Zodiac Animals)',
      text: '為什麼十二生肖裡，老鼠排第一，豬排最後呢？傳說很久以前，玉皇大帝舉辦了一場「動物過河比賽」，看誰游得最快，前十二名就能成為生肖。比賽那天，聰明的老鼠坐在努力游泳的老牛頭上，快要到岸邊的時候，老鼠一跳就跳到了最前面，得了第一名，老牛得了第二名，老虎第三名，最後一名是愛吃又愛睡的豬。從此以後，華人就用這十二種動物來代表每一年，每年元宵節的生肖燈籠也特別受大家歡迎！',
      pinyin: 'Wèishénme shí’èr shēngxiào lǐ, lǎoshǔ pái dì-yī, zhū pái zuìhòu ne? Chuánshuō hěn jiǔ yǐqián, Yùhuáng Dàdì jǔbàn le yì chǎng "dòngwù guòhé bǐsài", kàn shéi yóu de zuì kuài, qián shí’èr míng jiù néng chéngwéi shēngxiào. Bǐsài nà tiān, cōngmíng de lǎoshǔ zuò zài nǔlì yóuyǒng de lǎoniú tóu shàng, kuàiyào dào ànbiān de shíhou, lǎoshǔ yí tiào jiù tiàodào le zuì qiánmiàn, dé le dì-yī míng, lǎoniú dé le dì-èr míng, lǎohǔ dì-sān míng, zuìhòu yì míng shì ài chī yòu ài shuì de zhū. Cóngcǐ yǐhòu, Huárén jiù yòng zhè shí’èr zhǒng dòngwù lái dàibiǎo měi yì nián, měinián Yuánxiāojié de shēngxiào dēnglóng yě tèbié shòu dàjiā huānyíng!',
      eng: 'Why is the rat first and the pig last in the twelve zodiac animals? Legend says long ago the Jade Emperor held an animal river-crossing race. The clever rat rode on the hardworking ox’s head and jumped ashore at the last second to win first place, followed by the ox, tiger, and finally the pig in twelfth place. Ever since, Chinese people have used these twelve animals to represent each year.',
    },
    vocab: ['生肖', '動物', '屬', '鼠', '牛', '虎', '兔', '龍', '馬', '羊', '燈籠', '元宵節', '燈會', '一樣', '比賽'],
    words: [
      { char: '生肖', pinyin: 'shēngxiào', pos: 'N', eng: 'Chinese Zodiac sign', exZh: '華人有十二生肖。', exPy: 'Huárén yǒu shí’èr shēngxiào.', exEn: 'Chinese culture has twelve zodiac animals.' },
      { char: '屬', pinyin: 'shǔ', pos: 'V', eng: 'To be born in the year of (zodiac)', exZh: '請問你屬什麼？我屬虎。', exPy: 'Qǐngwèn nǐ shǔ shénme? Wǒ shǔ hǔ.', exEn: 'What is your zodiac animal? I was born in the Year of the Tiger.' },
      { char: '動物', pinyin: 'dòngwù', pos: 'N', eng: 'Animal', exZh: '我們用十二種動物來代表每一年。', exPy: 'Wǒmen yòng shí’èr zhǒng dòngwù lái dàibiǎo měi yì nián.', exEn: 'We use twelve animals to represent each year.' },
      { char: '燈籠', pinyin: 'dēnglóng', pos: 'N', eng: 'Lantern', exZh: '這是我買的元宵節燈籠。', exPy: 'Zhè shì wǒ mǎi de Yuánxiāojié dēnglóng.', exEn: 'This is the Lantern Festival lantern I bought.' },
      { char: '燈會', pinyin: 'dēnghuì', pos: 'N', eng: 'Lantern Festival exhibition', exZh: '我們星期天晚上一起去看燈會。', exPy: 'Wǒmen xīngqītiān wǎnshang yìqǐ qù kàn dēnghuì.', exEn: 'Let’s go see the lantern festival together on Sunday evening.' },
    ],
  },

  // =========================================================================
  // LESSON 16: 在台灣旅行 (Traveling in Taiwan)
  // =========================================================================
  {
    key: 'B1-L16',
    lesson: 16,
    unitNum: '16',
    band: 'Band A',
    level: 'A2',
    titleZh: '第十六課 在台灣旅行',
    titleEn: 'Traveling in Taiwan',
    ref: '時代華語 第一冊 · 第十六課 在台灣旅行 (Modern Chinese Book 1 · Lesson 16)',
    folderId: '180NoISHcrFpfzm_UgCRBPRDCdsxanwgq',
    dialogue1AudioId: '1RABFMz0IGrpR-L3b7Lv6QbvrxOt0Fzan',
    dialogue2AudioId: '1MslALJQadXvZVyunqKIXhmnF4cF_LLDG',
    readingAudioId: '1w3rtM_3tIMgBU8uBPtK0n5FoRmpKOutA',
    dialogue1: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文，下個星期就要放假了，我想在臺灣旅行，可是不知道去哪裡好。妳有什麼好建議嗎？', py: 'Yíwén, xià gè xīngqī jiùyào fàngjià le, wǒ xiǎng zài Táiwān lǚxíng, kěshì bù zhīdào qù nǎlǐ hǎo. Nǐ yǒu shénme hǎo jiànyì ma?', en: 'Yiwen, vacation starts next week and I want to travel in Taiwan, but I don’t know where to go. Do you have any good recommendations?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '妳喜歡看海、看山，還是喜歡看名勝古蹟？', py: 'Nǐ xǐhuān kàn hǎi, kàn shān, háishì xǐhuān kàn míngshèng gǔjī?', en: 'Do you like seeing the ocean, mountains, or historical sites?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '山跟海我都喜歡，我也想吃道地的臺灣小吃！', py: 'Shān gēn hǎi wǒ dōu xǐhuān, wǒ yě xiǎng chī dàodì de Táiwān xiǎochī!', en: 'I like both mountains and the sea, and I also want to eat authentic Taiwanese street snacks!' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '那妳可以去臺南跟花蓮！臺南有很多古老的建築跟好吃的小吃；花蓮的太魯閣跟海邊風景美極了！', py: 'Nà nǐ kěyǐ qù Táinán gēn Huālián! Táinán yǒu hěn duō gǔlǎo de jiànzhú gēn hǎochī de xiǎochī; Huālián de Tàilǔgé gēn hǎibiān fēngjǐng měi jí le!', en: 'Then you can go to Tainan and Hualien! Tainan has many historic buildings and delicious snacks, while Hualien’s Taroko Gorge and ocean scenery are breathtaking!' },
    ],
    dialogue2: [
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，聽說妳上個星期去臺南旅行了，好玩嗎？', py: 'Yǒuměi, tīngshuō nǐ shàng gè xīngqī qù Táinán lǚxíng le, hǎowán ma?', en: 'Tomomi, I heard you traveled to Tainan last week. Was it fun?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '非常好玩！我們本來打算坐火車去，後來決定坐高鐵去，從臺北到臺南只要一個多小時就到了。', py: 'Fēicháng hǎowán! Wǒmen běnlái dǎsuàn zuò huǒchē qù, hòulái juédìng zuò gāotiě qù, cóng Táiběi dào Táinán zhǐ yào yí gè duō xiǎoshí jiù dào le.', en: 'Super fun! We originally planned to take the train, but later decided to take the High-Speed Rail—from Taipei to Tainan took just over an hour!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳們在臺南去了哪些地方？', py: 'Nǐmen zài Táinán qù le nǎxiē dìfāng?', en: 'Which places did you visit in Tainan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們參觀了著名的古蹟，晚上還去逛了花園夜市。臺南人非常熱情，東西又好吃又便宜，我拍了好多照片！下次放假我們再一起去花蓮旅行吧！', py: 'Wǒmen cānguān le zhùmíng de gǔjī, wǎnshang hái qù guàng le Huāyuán Yèshì. Táinánrén fēicháng rèqíng, dōngxi yòu hǎochī yòu piányí, wǒ pāi le hǎo duō zhàopiàn! Xiàcì fàngjià wǒmen zài yìqǐ qù Huālián lǚxíng ba!', en: 'We visited famous historical sites and strolled through Garden Night Market at night. Tainan people are so warmhearted and the food is delicious and cheap. Next holiday let’s travel to Hualien together!' },
    ],
    combinedDialogue: [
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '宜文，下個星期就要放假了，我想在臺灣旅行，可是不知道去哪裡好。妳有什麼好建議嗎？', py: 'Yíwén, xià gè xīngqī jiùyào fàngjià le, wǒ xiǎng zài Táiwān lǚxíng, kěshì bù zhīdào qù nǎlǐ hǎo. Nǐ yǒu shénme hǎo jiànyì ma?', en: 'Yiwen, vacation starts next week and I want to travel in Taiwan, but I don’t know where to go. Do you have any recommendations?' },
      { speaker: '王宜文', cls: 'speaker-yiwen', zh: '妳喜歡看山看海，也想吃小吃，可以去臺南跟花蓮！臺南有古蹟跟小吃，花蓮的太魯閣風景美極了！', py: 'Nǐ xǐhuān kàn shān kàn hǎi, yě xiǎng chī xiǎochī, kěyǐ qù Táinán gēn Huālián! Táinán yǒu gǔjī gēn xiǎochī, Huālián de Tàilǔgé fēngjǐng měi jí le!', en: 'Since you like mountains, the sea, and street snacks, you can visit Tainan and Hualien! Tainan has historic sites and snacks, and Hualien’s Taroko Gorge is gorgeous!' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '友美，聽說妳去臺南旅行了，好玩嗎？', py: 'Yǒuměi, tīngshuō nǐ qù Táinán lǚxíng le, hǎowán ma?', en: 'Tomomi, I heard you traveled to Tainan. Was it fun?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '非常好玩！我們本來打算坐火車去，後來決定坐高鐵去，從臺北到臺南只要一個多小時就到了。', py: 'Fēicháng hǎowán! Wǒmen běnlái dǎsuàn zuò huǒchē qù, hòulái juédìng zuò gāotiě qù, cóng Táiběi dào Táinán zhǐ yào yí gè duō xiǎoshí jiù dào le.', en: 'Super fun! We originally planned to take the train, but later decided to take the High-Speed Rail—taking just over an hour from Taipei to Tainan.' },
      { speaker: '李中明', cls: 'speaker-zhongming', zh: '妳們在臺南去了哪些地方？', py: 'Nǐmen zài Táinán qù le nǎxiē dìfāng?', en: 'Which places did you visit in Tainan?' },
      { speaker: '小林友美', cls: 'speaker-tomomi', zh: '我們參觀了著名的古蹟，晚上還去逛夜市。臺南人非常熱情，我拍了好多照片！下次我們一起去花蓮旅行吧！', py: 'Wǒmen cānguān le zhùmíng de gǔjī, wǎnshang hái qù guàng yèshì. Táinánrén fēicháng rèqíng, wǒ pāi le hǎo duō zhàopiàn! Xiàcì wǒmen yìqǐ qù Huālián lǚxíng ba!', en: 'We visited famous historical sites and strolled through the night market. People in Tainan are so warmhearted, and I took lots of photos! Next time let’s travel to Hualien together!' },
    ],
    reading: {
      title: '在臺灣旅行的美好回憶 (Wonderful Memories of Traveling in Taiwan)',
      text: '在臺灣旅行非常方便。不管是坐高鐵、坐火車，還是坐捷運跟公車，都能很快到達想去的地方。臺灣每一個城市都有不同的特色：臺北有熱鬧的101大樓與故宮博物院；中部的日月潭跟阿里山風景優美；南部的臺南跟高雄有豐富的歷史古蹟、夜市小吃和熱情的人情味；東部的花蓮跟臺東則有壯麗的高山與大海。來臺灣學中文和旅行，真是人生中最美好的回憶！',
      pinyin: 'Zài Táiwān lǚxíng fēicháng fāngbiàn. Bùguǎn shì zuò gāotiě, zuò huǒchē, háishì zuò jiéyùn gēn gōngchē, dōu néng hěn kuài dàodá xiǎng qù de dìfāng. Táiwān měi yí gè chéngshì dōu yǒu bùtóng de tèsè: Táiběi yǒu rènào de Yīlíngyī dàlóu yǔ Gùgōng Bówùyuàn; zhōngbù de Rìyuètán gēn Ālǐshān fēngjǐng yōuměi; nánbù de Táinán gēn Gāoxióng yǒu fēngfù de lìshǐ gǔjī, yèshì xiǎochī hé rèqíng de rénqíngwèi; dōngbù de Huālián gēn Táidōng zé yǒu zhuànglì de gāoshān yǔ dàhǎi. Lái Táiwān xué Zhōngwén hé lǚxíng, zhēn shì rénshēng zhōng zuì měihǎo de huíyì!',
      eng: 'Traveling in Taiwan is very convenient. Whether taking the High-Speed Rail, train, MRT, or bus, you can quickly reach your destination. Every city in Taiwan has its own charm: Taipei has Taipei 101 and the National Palace Museum; central Taiwan has Sun Moon Lake and Alishan; southern Taiwan’s Tainan and Kaohsiung boast historical sites, night markets, and warm hospitality; and eastern Taiwan’s Hualien and Taitung feature majestic mountains and the Pacific Ocean.',
    },
    vocab: ['旅行', '放假', '建議', '古蹟', '小吃', '高鐵', '火車', '本來', '後來', '夜市', '熱情', '拍照', '照片', '風景'],
    words: [
      { char: '旅行', pinyin: 'lǚxíng', pos: 'V / N', eng: 'To travel / Trip', exZh: '我想在臺灣旅行。', exPy: 'Wǒ xiǎng zài Táiwān lǚxíng.', exEn: 'I want to travel in Taiwan.' },
      { char: '放假', pinyin: 'fàngjià', pos: 'V-sep', eng: 'To have a holiday / Vacation', exZh: '下個星期就要放假了。', exPy: 'Xià gè xīngqī jiùyào fàngjià le.', exEn: 'Vacation is starting next week.' },
      { char: '高鐵', pinyin: 'gāotiě', pos: 'N', eng: 'High-Speed Rail (HSR)', exZh: '從臺北坐高鐵到臺南只要一個多小時。', exPy: 'Cóng Táiběi zuò gāotiě dào Táinán zhǐ yào yí gè duō xiǎoshí.', exEn: 'Taking the HSR from Taipei to Tainan takes just over an hour.' },
      { char: '夜市', pinyin: 'yèshì', pos: 'N', eng: 'Night market', exZh: '我們晚上去逛了花園夜市。', exPy: 'Wǒmen wǎnshang qù guàng le Huāyuán Yèshì.', exEn: 'We strolled through Garden Night Market in the evening.' },
      { char: '熱情', pinyin: 'rèqíng', pos: 'Vs', eng: 'Warmhearted / Enthusiastic', exZh: '臺灣人非常熱情。', exPy: 'Táiwānrén fēicháng rèqíng.', exEn: 'Taiwanese people are very warmhearted.' },
    ],
  },
];

export function getBook1LessonDialogue(lessonNumOrKey: number | string): ModernChineseBook1LessonDialogue | undefined {
  if (typeof lessonNumOrKey === 'number') {
    return MODERN_CHINESE_BOOK1_DIALOGUES.find((l) => l.lesson === lessonNumOrKey);
  }
  return MODERN_CHINESE_BOOK1_DIALOGUES.find((l) => l.key === lessonNumOrKey);
}
