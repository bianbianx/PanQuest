import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateAnswer,
  calculateNextLevel,
  calculateXpGain,
  filterDictionary,
  extractSpeechText,
} from './quizRules';
import { QuizQuestion, DictionaryItem, LevelStage } from '../types';

test('validateAnswer correctly checks multiple choice and fill-in-the-blank', () => {
  const mcQuestion: QuizQuestion = {
    type: 'mc-char-to-eng',
    q: 'Translate 你好',
    options: ['Hello', 'Goodbye'],
    correct: 'Hello',
  };

  assert.equal(validateAnswer(mcQuestion, 'Hello', []), true);
  assert.equal(validateAnswer(mcQuestion, 'Goodbye', []), false);
  assert.equal(validateAnswer(mcQuestion, null, []), false);
});

test('validateAnswer correctly checks word bank tile sequences', () => {
  const wordBankQuestion: QuizQuestion = {
    type: 'word-bank',
    q: 'Sentence builder',
    tiles: ['我', '喜歡', '喝茶'],
    correctOrder: ['我', '喜歡', '喝茶'],
  };

  assert.equal(
    validateAnswer(wordBankQuestion, null, ['我', '喜歡', '喝茶']),
    true
  );
  assert.equal(
    validateAnswer(wordBankQuestion, null, ['喝茶', '我', '喜歡']),
    false
  );
  assert.equal(validateAnswer(wordBankQuestion, null, ['我', '喜歡']), false);
});

test('calculateNextLevel finds the subsequent stage correctly', () => {
  const mockStages = [
    { id: 'Intro', name: 'Intro' },
    { id: 'Stage1', name: 'Stage 1' },
    { id: 'Stage2', name: 'Stage 2' },
  ] as LevelStage[];

  assert.equal(calculateNextLevel('Intro', mockStages), 'Stage1');
  assert.equal(calculateNextLevel('Stage1', mockStages), 'Stage2');
  assert.equal(calculateNextLevel('Stage2', mockStages), null);
  assert.equal(calculateNextLevel('NonExistent', mockStages), null);
});

test('calculateXpGain awards base points and streak bonuses', () => {
  assert.equal(calculateXpGain(false, 0), 50);
  assert.equal(calculateXpGain(false, 3), 65); // 50 + 15
  assert.equal(calculateXpGain(true, 5), 125); // 100 + 25 (capped)
});

test('filterDictionary filters by search query and bookmarks accurately', () => {
  const mockItems: DictionaryItem[] = [
    {
      id: 1,
      hanzi: '你好',
      pinyin: 'nǐ hǎo',
      meaning: 'Hello',
      stage: 'Novice',
      stageId: 'Intro',
      pos: 'Greeting',
      radical: '亻',
      radicalName: 'Person',
      strokeCount: 7,
      example: { hanzi: '你好！', pinyin: 'Nǐ hǎo!', english: 'Hello!' },
    },
    {
      id: 2,
      hanzi: '謝謝',
      pinyin: 'xièxie',
      meaning: 'Thank you',
      stage: 'Stage 1',
      stageId: 'Stage1',
      pos: 'Expression',
      radical: '言',
      radicalName: 'Speech',
      strokeCount: 17,
      example: { hanzi: '謝謝老師！', pinyin: 'Xièxie lǎoshī!', english: 'Thank you teacher!' },
    },
  ];

  const savedSet = new Set([1]);

  // Query search
  const resultQuery = filterDictionary(mockItems, 'thank', 'All', false, savedSet);
  assert.equal(resultQuery.length, 1);
  assert.equal(resultQuery[0].hanzi, '謝謝');

  // Stage filter
  const resultStage = filterDictionary(mockItems, '', 'Novice', false, savedSet);
  assert.equal(resultStage.length, 1);
  assert.equal(resultStage[0].id, 1);

  // Bookmarks only
  const resultBookmarks = filterDictionary(mockItems, '', 'All', true, savedSet);
  assert.equal(resultBookmarks.length, 1);
  assert.equal(resultBookmarks[0].id, 1);
});

test('extractSpeechText extracts Chinese characters from option strings', () => {
  assert.equal(extractSpeechText('你好 (nǐ hǎo)'), '你好');
  assert.equal(extractSpeechText('謝謝 (xièxie)'), '謝謝');
  assert.equal(extractSpeechText('Hello'), 'Hello');
});
