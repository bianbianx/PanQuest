export interface WordItem {
  char: string;
  pinyin: string;
  pos: string;
  eng: string;
  exZh: string;
  exPy?: string;
  exEn: string;
  context?: string;
}

export interface DialogueLine {
  speaker: string;
  cls?: string;
  zh: string;
  py: string;
  en: string;
}

export interface StoryData {
  title: string;
  text: string;
  pinyin: string;
  eng: string;
}

export type QuestionType =
  | 'mc-picture'
  | 'mc-char-to-eng'
  | 'mc-eng-to-char'
  | 'mc-pinyin'
  | 'fill-blank'
  | 'word-bank'
  | 'mc-listening'
  | 'mc-reading';

export interface QuizQuestion {
  type: QuestionType;
  category?: 'listening' | 'reading' | 'vocabulary' | 'grammar';
  q: string;
  image?: string;
  imageAlt?: string;
  options?: string[];
  correct?: string;
  storyHintZh?: string;
  tiles?: string[];
  correctOrder?: string[];
  audioText?: string;
  audioSlowHint?: string;
  readingPassage?: {
    title?: string;
    speaker?: string;
    zh: string;
    py?: string;
    en?: string;
  };
}

export interface LevelStage {
  id: string;
  world?: 'school' | 'candy' | 'winter';
  difficultyLabel?: string;
  section: string;
  sectionBadge?: string;
  sectionSub?: string;
  name: string;
  title: string;
  ref: string;
  icon: string;
  isCheckpoint?: boolean;
  isFinalExam?: boolean;
  officialAudio?: string;
  dialogue?: DialogueLine[];
  story?: StoryData;
  words: WordItem[];
  questions: QuizQuestion[];
}

export interface HanziCharInfo {
  pinyin: string;
  meaning: string;
  radical: string;
  strokeCount: number;
  strokes: string[];
}

export interface DictionaryItem {
  id: number;
  hanzi: string;
  pinyin: string;
  meaning: string;
  stage: string;
  stageId: string;
  pos: string;
  radical: string;
  radicalName: string;
  strokeCount: number;
  example: {
    hanzi: string;
    pinyin: string;
    english: string;
  };
  context?: string;
}

export interface UserProfile {
  username: string;
  level: string;
  xp: number;
  streak: number;
  practicedChars: string[];
  bookmarkedWords: number[];
  completedStages?: string[];
  currentStageId?: string;
  name?: string;
}

export interface AccessibilitySettings {
  textScale: number;
  pinyinVisible: boolean;
  showPinyin?: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  theme: 'light' | 'dark';
  speechRate: number;
  accentColor?: string;
  soundEffects: boolean;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  sender?: 'user' | 'ai';
  role?: 'user' | 'assistant';
  text: string;
  timestamp: number;
  sources?: GroundingSource[];
}

