import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeTutorInput,
  buildTutorSystemInstruction,
  generateSmartFallbackReply,
} from './tutorEngine';

test('normalizeTutorInput accepts both message and prompt fields', () => {
  const fromPrompt = normalizeTutorInput({
    prompt: 'How do I say Nice to meet you?',
    context: 'TOCFL Novice 1',
  });
  assert.equal(fromPrompt.query, 'How do I say Nice to meet you?');
  assert.equal(fromPrompt.stage, 'TOCFL Novice 1');
  assert.equal(fromPrompt.mode, 'chat');

  const fromMessage = normalizeTutorInput({
    message: 'Explain 你 and 您',
    stageName: 'Stage 1',
    mode: 'correct',
  });
  assert.equal(fromMessage.query, 'Explain 你 and 您');
  assert.equal(fromMessage.stage, 'Stage 1');
  assert.equal(fromMessage.mode, 'correct');
});

test('generateSmartFallbackReply returns tailored responses for common learner queries and modes', () => {
  const politeReply = generateSmartFallbackReply(
    'How do I say "Nice to meet you" politely?',
    'Novice 1',
    '你好, 認識',
    'chat'
  );
  assert.ok(politeReply.includes('很高興認識你'));

  const bobaReply = generateSmartFallbackReply(
    'Give me a mini dialogue for ordering bubble tea',
    'Stage 4',
    '珍珠奶茶',
    'roleplay'
  );
  assert.ok(bobaReply.includes('珍珠奶茶'));

  const quizReply = generateSmartFallbackReply(
    'Quiz me',
    'Novice 1',
    '你好, 謝謝',
    'quiz'
  );
  assert.ok(quizReply.includes('A)'));
  assert.ok(quizReply.includes('B)'));
});

test('buildTutorSystemInstruction includes Traditional Chinese and stage context', () => {
  const instruction = buildTutorSystemInstruction('Level A2', '傳統, 藝術, 展覽', 'chat');
  assert.ok(instruction.includes('Traditional Chinese'));
  assert.ok(instruction.includes('Level A2'));
  assert.ok(instruction.includes('傳統, 藝術, 展覽'));
});
