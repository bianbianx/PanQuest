import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PANDA_TUTORIAL_STEPS,
  shouldShowFirstTimeTutorial,
  getNextTutorialStepIndex,
  getPrevTutorialStepIndex,
} from './tutorialSteps';

test('PANDA_TUTORIAL_STEPS has 5 complete bilingual steps with Traditional Chinese and Pinyin', () => {
  assert.equal(PANDA_TUTORIAL_STEPS.length, 5);
  for (const [idx, step] of PANDA_TUTORIAL_STEPS.entries()) {
    assert.equal(step.stepNumber, idx + 1);
    assert.ok(step.pandaSpeechZh.length > 5);
    assert.ok(step.pandaSpeechPy.length > 5);
    assert.ok(step.pandaSpeechEn.length > 10);
    assert.equal(step.highlights.length, 3);
  }
});

test('shouldShowFirstTimeTutorial respects autostart=1 and localStorage state', () => {
  assert.equal(shouldShowFirstTimeTutorial('', null), true);
  assert.equal(shouldShowFirstTimeTutorial('', 'false'), true);
  assert.equal(shouldShowFirstTimeTutorial('', 'true'), false);
  assert.equal(shouldShowFirstTimeTutorial('?autostart=1', null), false);
  assert.equal(shouldShowFirstTimeTutorial('?tutorial=1', 'true'), true);
});

test('step navigation helpers clamp within valid bounds', () => {
  assert.equal(getNextTutorialStepIndex(0, 5), 1);
  assert.equal(getNextTutorialStepIndex(4, 5), 4);
  assert.equal(getPrevTutorialStepIndex(0), 0);
  assert.equal(getPrevTutorialStepIndex(3), 2);
});
