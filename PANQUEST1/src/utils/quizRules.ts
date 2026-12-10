import { QuizQuestion, DictionaryItem, LevelStage } from '../types';

/**
 * Validates a quiz answer based on question type
 */
export function validateAnswer(
  q: QuizQuestion,
  selectedAnswer: string | null,
  wordBankSelection: string[]
): boolean {
  if (!q) return false;

  if (q.type.startsWith('mc-') || q.type === 'fill-blank') {
    if (!selectedAnswer || !q.correct) return false;
    return selectedAnswer.trim() === q.correct.trim();
  }

  if (q.type === 'word-bank') {
    if (!q.correctOrder || !wordBankSelection) return false;
    if (wordBankSelection.length !== q.correctOrder.length) return false;
    return JSON.stringify(wordBankSelection) === JSON.stringify(q.correctOrder);
  }

  return false;
}

/**
 * Calculates the next stage to unlock upon quiz completion
 */
export function calculateNextLevel(
  currentStageId: string,
  allLevels: LevelStage[]
): string | null {
  const stageIds = allLevels.map((lvl) => lvl.id);
  const currentIndex = stageIds.indexOf(currentStageId);

  if (currentIndex === -1) return null;
  if (currentIndex + 1 < stageIds.length) {
    return stageIds[currentIndex + 1];
  }
  return null;
}

/**
 * Calculates XP reward with streak bonuses and milestone multipliers
 */
export function calculateXpGain(isMilestone: boolean, streak: number): number {
  const base = isMilestone ? 100 : 50;
  const streakBonus = Math.min(streak * 5, 25);
  return base + streakBonus;
}

/**
 * Filters dictionary items by search query, stage, and bookmarks
 */
export function filterDictionary(
  items: DictionaryItem[],
  query: string,
  stageFilter: string,
  showBookmarkedOnly: boolean,
  savedIds: Set<number>
): DictionaryItem[] {
  const q = query.toLowerCase().trim();

  return items.filter((item) => {
    // Stage check
    const matchesStage =
      stageFilter === 'All' ||
      item.stage.toLowerCase() === stageFilter.toLowerCase() ||
      (item.stageId && item.stageId.toLowerCase() === stageFilter.toLowerCase());

    if (!matchesStage) return false;

    // Bookmarked check
    if (showBookmarkedOnly && !savedIds.has(item.id)) {
      return false;
    }

    // Query check
    if (!q) return true;

    return (
      item.hanzi.toLowerCase().includes(q) ||
      item.pinyin.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q)
    );
  });
}

/**
 * Extracts clean spoken text from option strings like "你好 (nǐ hǎo)"
 */
export function extractSpeechText(str: string): string {
  if (!str) return '';
  const match = str.match(/^([^\(]+)\s*\((.+)\)$/);
  if (match) {
    return match[1].trim();
  }
  const zhMatch = str.match(/[\u4e00-\u9fa5]+/g);
  if (zhMatch && zhMatch.length > 0) {
    return zhMatch.join('');
  }
  return str.trim();
}

/**
 * Builds a comprehensive 10-question stage quiz combining:
 * - 3 Listening Comprehension (mc-listening) questions
 * - 3 Reading Comprehension (mc-reading) questions
 * - 4 Vocabulary, Pinyin & Grammar questions from stage.questions
 */
export function buildComprehensiveStageQuiz(stage: LevelStage): QuizQuestion[] {
  const words = stage.words || [];
  const fallbackPool = [
    {
      char: '你好',
      pinyin: 'nǐ hǎo',
      pos: 'Phrase',
      eng: 'Hello / How are you',
      exZh: '你好！很高興認識你。',
      exPy: 'Nǐ hǎo! Hěn gāoxìng rènshì nǐ.',
      exEn: 'Hello! Nice to meet you.',
    },
    {
      char: '謝謝',
      pinyin: 'xièxie',
      pos: 'V',
      eng: 'Thank you',
      exZh: '謝謝你的幫忙！',
      exPy: 'Xièxie nǐ de bāngmáng!',
      exEn: 'Thank you for your help!',
    },
    {
      char: '朋友',
      pinyin: 'péngyǒu',
      pos: 'N',
      eng: 'Friend',
      exZh: '他是我的好朋友。',
      exPy: 'Tā shì wǒ de hǎo péngyǒu.',
      exEn: 'He is my good friend.',
    },
    {
      char: '學習',
      pinyin: 'xuéxí',
      pos: 'V',
      eng: 'To study / learn',
      exZh: '我們一起學習繁體中文。',
      exPy: 'Wǒmen yìqǐ xuéxí fántǐ Zhōngwén.',
      exEn: 'We study Traditional Chinese together.',
    },
  ];

  const pool = words.length >= 4 ? words : [...words, ...fallbackPool];
  const w0 = pool[0];
  const w1 = pool[1 % pool.length];
  const w2 = pool[2 % pool.length];
  const w3 = pool[3 % pool.length];
  const w4 = pool[4 % pool.length];
  const w5 = pool[5 % pool.length];

  const listeningQuestions: QuizQuestion[] = [
    {
      type: 'mc-listening',
      category: 'listening',
      q: `🎧 <strong>聽力測驗 1 (Listening):</strong> Click <em>Play Audio</em> and choose the vocabulary word and meaning you hear:`,
      audioText: w0.char,
      audioSlowHint: `${w0.pinyin} (${w0.pos})`,
      options: [
        `${w0.char} (${w0.pinyin}) — ${w0.eng}`,
        `${w1.char} (${w1.pinyin}) — ${w1.eng}`,
        `${w2.char} (${w2.pinyin}) — ${w2.eng}`,
        `${w3.char} (${w3.pinyin}) — ${w3.eng}`,
      ],
      correct: `${w0.char} (${w0.pinyin}) — ${w0.eng}`,
    },
    {
      type: 'mc-listening',
      category: 'listening',
      q: `🎧 <strong>聽力測驗 2 (Sentence Listening):</strong> Listen to the spoken Mandarin sentence. What is the speaker saying in English?`,
      audioText: w1.exZh || w1.char,
      audioSlowHint: w1.exPy || w1.pinyin,
      options: [
        w1.exEn || w1.eng,
        w0.exEn || w0.eng,
        w2.exEn || w2.eng,
        w3.exEn || w3.eng,
      ],
      correct: w1.exEn || w1.eng,
    },
    {
      type: 'mc-listening',
      category: 'listening',
      q: `🎧 <strong>聽力測驗 3 (Dictation Recognition):</strong> Listen carefully to the spoken phrase and select the exact Traditional Chinese characters you heard:`,
      audioText:
        stage.dialogue && stage.dialogue.length > 0
          ? stage.dialogue[0].zh
          : w2.exZh || w2.char,
      audioSlowHint:
        stage.dialogue && stage.dialogue.length > 0
          ? stage.dialogue[0].py
          : w2.exPy || w2.pinyin,
      options: [
        stage.dialogue && stage.dialogue.length > 0
          ? `${stage.dialogue[0].zh} (${stage.dialogue[0].py})`
          : `${w2.exZh} (${w2.exPy || w2.pinyin})`,
        `${w0.exZh} (${w0.exPy || w0.pinyin})`,
        `${w3.exZh} (${w3.exPy || w3.pinyin})`,
        `${w4.exZh} (${w4.exPy || w4.pinyin})`,
      ],
      correct:
        stage.dialogue && stage.dialogue.length > 0
          ? `${stage.dialogue[0].zh} (${stage.dialogue[0].py})`
          : `${w2.exZh} (${w2.exPy || w2.pinyin})`,
    },
  ];

  const readingQuestions: QuizQuestion[] = [
    {
      type: 'mc-reading',
      category: 'reading',
      readingPassage: stage.story
        ? {
            title: stage.story.title,
            zh: stage.story.text,
            py: stage.story.pinyin,
            en: stage.story.eng,
          }
        : {
            title: `${stage.name} 短文閱讀 (${stage.title})`,
            zh: `${w0.exZh} ${w1.exZh}`,
            py: `${w0.exPy || w0.pinyin} ${w1.exPy || w1.pinyin}`,
            en: `${w0.exEn} ${w1.exEn}`,
          },
      q: stage.story
        ? `📖 <strong>閱讀理解 1 (Reading Passage):</strong> Read the passage above. Which English summary accurately reflects a key detail from the text?`
        : `📖 <strong>閱讀理解 1 (Reading Passage):</strong> Read the sentences above. What is the main meaning of the first sentence?`,
      options: [
        w0.exEn || (stage.story ? stage.story.eng.split('.')[0] + '.' : w0.eng),
        `The speaker refuses to study ${w2.eng.toLowerCase()} today.`,
        `They are looking for a train ticket to Kaohsiung Airport.`,
        `Nobody in the classroom understood the teacher's homework.`,
      ],
      correct: w0.exEn || (stage.story ? stage.story.eng.split('.')[0] + '.' : w0.eng),
    },
    {
      type: 'mc-reading',
      category: 'reading',
      readingPassage:
        stage.dialogue && stage.dialogue.length >= 2
          ? {
              title: '情境對話閱讀 (Dialogue Excerpt)',
              speaker: `${stage.dialogue[0].speaker} & ${stage.dialogue[1].speaker}`,
              zh: `${stage.dialogue[0].speaker}：「${stage.dialogue[0].zh}」\n${stage.dialogue[1].speaker}：「${stage.dialogue[1].zh}」`,
              py: `${stage.dialogue[0].py} / ${stage.dialogue[1].py}`,
              en: `${stage.dialogue[0].en} / ${stage.dialogue[1].en}`,
            }
          : {
              title: '核心句型閱讀 (Contextual Sentence)',
              zh: w2.exZh,
              py: w2.exPy || w2.pinyin,
              en: w2.exEn,
            },
      q:
        stage.dialogue && stage.dialogue.length >= 2
          ? `📖 <strong>閱讀理解 2 (Dialogue Comprehension):</strong> Based on the dialogue above, what does <strong>${stage.dialogue[1].speaker}</strong> say in response?`
          : `📖 <strong>閱讀理解 2 (Contextual Reading):</strong> In the sentence above, what does the key term <strong>「${w2.char}」</strong> mean?`,
      options:
        stage.dialogue && stage.dialogue.length >= 2
          ? [
              `${stage.dialogue[1].en} (${stage.dialogue[1].zh})`,
              `${w3.exEn} (${w3.exZh})`,
              `${w4.exEn} (${w4.exZh})`,
              `I forgot my textbook at home today.`,
            ]
          : [
              `${w2.eng} (${w2.pinyin})`,
              `${w0.eng} (${w0.pinyin})`,
              `${w1.eng} (${w1.pinyin})`,
              `${w5.eng} (${w5.pinyin})`,
            ],
      correct:
        stage.dialogue && stage.dialogue.length >= 2
          ? `${stage.dialogue[1].en} (${stage.dialogue[1].zh})`
          : `${w2.eng} (${w2.pinyin})`,
    },
    {
      type: 'mc-reading',
      category: 'reading',
      readingPassage: {
        title: `詞彙語境分析 (Vocabulary in Context: ${w3.char})`,
        zh: w3.exZh,
        py: w3.exPy || w3.pinyin,
        en: w3.exEn,
      },
      q: `📖 <strong>閱讀理解 3 (Sentence Analysis):</strong> Read the Traditional Chinese sentence above. Which English translation best matches the full sentence?`,
      options: [
        w3.exEn,
        w0.exEn,
        w1.exEn,
        w4.exEn !== w3.exEn ? w4.exEn : `We will meet at the library next Monday.`,
      ],
      correct: w3.exEn,
    },
  ];

  // Tag existing stage questions as vocabulary/grammar and take up to 4
  const baseQuestions: QuizQuestion[] = (stage.questions || []).slice(0, 4).map((q) => ({
    ...q,
    category: q.type === 'word-bank' || q.type === 'fill-blank' ? 'grammar' : 'vocabulary',
  }));

  // Ensure deterministic option shuffling per question index so the correct answer isn't always first
  const allQuestions = [...listeningQuestions, ...readingQuestions, ...baseQuestions].slice(0, 10);

  return allQuestions.map((question, qIdx) => {
    if (!question.options || question.options.length <= 1) {
      return question;
    }
    // Deduplicate options while keeping at least 3-4 choices
    const uniqueOpts = Array.from(new Set(question.options));
    const shift = (qIdx + 1) % uniqueOpts.length;
    const rotated = [
      ...uniqueOpts.slice(shift),
      ...uniqueOpts.slice(0, shift),
    ];
    return {
      ...question,
      options: rotated,
    };
  });
}

