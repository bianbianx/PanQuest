/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TutorialStep {
  id: string;
  stepNumber: number;
  badge: string;
  titleEn: string;
  titleZh: string;
  pandaSpeechZh: string;
  pandaSpeechPy: string;
  pandaSpeechEn: string;
  highlights: Array<{
    icon: string;
    label: string;
    desc: string;
  }>;
  tryActionLabel?: string;
  tryActionTarget?: 'roadmap' | 'hanzi' | 'dictionary' | 'flashcards' | 'ai-tutor';
  pandaMood: 'wave' | 'excited' | 'scholar' | 'calligraphy' | 'celebrate';
}

export const ONBOARDING_STORAGE_KEY = 'tocfl_onboarding_completed_v1';

export const PANDA_TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'welcome',
    stepNumber: 1,
    badge: 'STEP 1 OF 5 · WELCOME',
    titleEn: 'Ni Hao! I am Panda Coach, Your Mandarin Companion',
    titleZh: '你好！我是你的專屬「熊貓華語導師」',
    pandaSpeechZh: '歡迎來到台灣華語學習地圖！我會陪你從零基礎一路學到流利級！',
    pandaSpeechPy: 'Huānyíng lái dào Táiwān Huáyǔ Xuéxí Dìtú! Wǒ huì péi nǐ cóng líng jīchǔ yílù xué dào Liúlìjí!',
    pandaSpeechEn:
      'Welcome to the TOCFL Chinese Learning Roadmap! I will guide you step by step from complete beginner all the way to C1 fluency!',
    pandaMood: 'wave',
    highlights: [
      {
        icon: '🐼',
        label: 'Interactive Talking Panda',
        desc: 'Click me anytime to hear native Mandarin pronunciation, encouragement, and study tips.',
      },
      {
        icon: '拼',
        label: 'One-Click Pinyin & Audio',
        desc: 'Toggle Pinyin tone marks on or off in the top bar and tap any speaker icon to listen.',
      },
      {
        icon: '🔥',
        label: 'Daily Streaks & XP Goals',
        desc: 'Complete daily quests to earn bonus XP, build your learning streak, and master TOCFL vocabulary!',
      },
    ],
  },
  {
    id: 'worlds',
    stepNumber: 2,
    badge: 'STEP 2 OF 5 · 3 LEARNING WORLDS',
    titleEn: 'Explore 3 Progressive Worlds (Novice to C1)',
    titleZh: '三大主題冒險世界：由淺入深掌握繁體字',
    pandaSpeechZh: '我們把課程分成三個世界：校園文具、糖果王國，還有冰糖雪國巔峰！',
    pandaSpeechPy: 'Wǒmen bǎ kèchéng fēnchéng sān gè shìjiè: Xiàoyuán Wénjù, Tángguǒ Wángguó, háiyǒu Bīngtáng Xuěguó Diānfēng!',
    pandaSpeechEn:
      'Our curriculum is organized into three themed worlds where Traditional Chinese characters grow progressively richer and more advanced!',
    pandaMood: 'excited',
    highlights: [
      {
        icon: '🏫',
        label: 'School World (Novice – Level A1)',
        desc: 'Master Pinyin tones, basic strokes (4–12 strokes), greetings, numbers, and campus life.',
      },
      {
        icon: '🍬',
        label: 'Candy World (Level A2 – Level B1)',
        desc: 'Advance to 14–25 stroke Traditional characters (展覽、環境、餐廳、體諒) & cultural topics.',
      },
      {
        icon: '❄️',
        label: 'Winter World (Level B1 – Level C1)',
        desc: 'Conquer high-level idioms (融會貫通、鬱鬱蔥蔥), media literacy, and academic rhetoric.',
      },
    ],
  },
  {
    id: 'quizzes',
    stepNumber: 3,
    badge: 'STEP 3 OF 5 · LISTENING & READING QUIZZES',
    titleEn: '10-Question Stage Quizzes with Listening & Reading',
    titleZh: '每關 10 題綜合測驗：包含聽力與閱讀理解',
    pandaSpeechZh: '每一課都有情境對話、短文故事，以及十題聽力與閱讀闖關測驗喔！',
    pandaSpeechPy: 'Měi yí kè dōu yǒu qíngjìng duìhuà, duǎnwén gùshì, yǐjí shí tí tīnglì yǔ yuèdú chuǎngguān cèyàn ō!',
    pandaSpeechEn:
      'Every stage features native dialogues, reading stories, and a 10-question mastery quiz testing both Listening and Reading comprehension!',
    pandaMood: 'scholar',
    highlights: [
      {
        icon: '🎧',
        label: '3 Listening Comprehension Questions',
        desc: 'Listen to spoken Mandarin sentences (normal or slow 0.65x speed) and pick the right meaning.',
      },
      {
        icon: '📖',
        label: '3 Reading Comprehension Passages',
        desc: 'Read authentic Taiwan Mandarin passages and answer comprehension questions.',
      },
      {
        icon: '🧩',
        label: '4 Vocabulary & Sentence Builders',
        desc: 'Reinforce word order, high-stroke characters, and contextual fill-in-the-blanks.',
      },
    ],
  },
  {
    id: 'dictionary-hanzi',
    stepNumber: 4,
    badge: 'STEP 4 OF 5 · 8,160 WORDS & CALLIGRAPHY',
    titleEn: '8,160 Traditional Words & Mi-Zi-Ge Stroke Canvas',
    titleZh: '8,160 繁體詞彙大辭典與米字格練字畫布',
    pandaSpeechZh: '想查任何單字或練習寫繁體字嗎？打開八千詞典或米字格畫布就對了！',
    pandaSpeechPy: 'Xiǎng chá rènhé dānzì huò liànxí xiě Fántǐzì ma? Dǎkāi bāqiān cídiǎn huò Mǐzìgé huàbù jiù duì le!',
    pandaSpeechEn:
      'Need to look up any word or practice writing Traditional characters? Open our 8,160-word dictionary or interactive Mi-Zi-Ge drawing canvas!',
    pandaMood: 'calligraphy',
    highlights: [
      {
        icon: '📚',
        label: '8,160 Official Traditional Words',
        desc: 'Search by Hanzi, Pinyin, English, or Radical and filter by TOCFL Level (Novice–C1) or Domain.',
      },
      {
        icon: '🖌️',
        label: 'Interactive Mi-Zi-Ge Drawing Grid',
        desc: 'Practice writing Traditional Chinese characters stroke-by-stroke with instant feedback.',
      },
      {
        icon: '🗂️',
        label: '3D Flip Flashcards',
        desc: 'Review vocabulary cards with audio pronunciation and star your favorite words.',
      },
    ],
  },
  {
    id: 'ai-tutor',
    stepNumber: 5,
    badge: 'STEP 5 OF 5 · LIVE AI PANDA TUTOR',
    titleEn: 'Have a Real Conversation with Me Anytime!',
    titleZh: '隨時跟 AI 熊貓導師進行中英雙語對話',
    pandaSpeechZh: '不管是問「汽車的中文怎麼說？」還是練習買珍珠奶茶，隨時點我聊天吧！',
    pandaSpeechPy: 'Bùguǎn shì wèn "Qìchē de Zhōngwén zěnme shuō?" háishì liànxí mǎi zhēnzhū nǎichá, suíshí diǎn wǒ liáotiān ba!',
    pandaSpeechEn:
      'Whether you ask "What is car in Chinese?" or want to roleplay ordering bubble tea in Taipei, open the AI Tutor drawer to chat with me anytime!',
    pandaMood: 'celebrate',
    highlights: [
      {
        icon: '💬',
        label: 'Ask Any Vocabulary or Grammar Question',
        desc: 'Ask "What is car in Chinese?" or "How do I use 是…的?" for instant Traditional Chinese breakdowns.',
      },
      {
        icon: '🧋',
        label: 'Taiwanese Roleplay Scenarios',
        desc: 'Practice ordering bubble tea, exploring night markets, or asking for MRT directions.',
      },
      {
        icon: '🔊',
        label: 'Auto-Speak Voice Replies',
        desc: 'Hear my responses spoken aloud in Mandarin while my avatar animates!',
      },
    ],
  },
];

export function shouldShowFirstTimeTutorial(
  searchParams: string,
  storageValue: string | null
): boolean {
  const params = new URLSearchParams(searchParams);
  if (params.get('autostart') === '1') {
    return false;
  }
  if (params.get('tutorial') === '1') {
    return true;
  }
  return storageValue !== 'true';
}

export function getNextTutorialStepIndex(currentIndex: number, totalSteps: number): number {
  if (totalSteps <= 0) return 0;
  return Math.min(currentIndex + 1, totalSteps - 1);
}

export function getPrevTutorialStepIndex(currentIndex: number): number {
  return Math.max(currentIndex - 1, 0);
}
