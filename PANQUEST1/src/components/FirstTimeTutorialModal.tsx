/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  Volume2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { AccessibilitySettings } from '../types';
import {
  PANDA_TUTORIAL_STEPS,
  getNextTutorialStepIndex,
  getPrevTutorialStepIndex,
} from '../utils/tutorialSteps';
import { AnimatedTalkingPanda } from './AnimatedTalkingPanda';
import { speakText, stopSpeaking, soundEffects } from '../utils/audio';

interface FirstTimeTutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteTutorial: () => void;
  settings: AccessibilitySettings;
}

export const FirstTimeTutorialModal: React.FC<FirstTimeTutorialModalProps> = ({
  isOpen,
  onClose,
  onCompleteTutorial,
  settings,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPandaTalking, setIsPandaTalking] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const hasInteractedRef = useRef<boolean>(false);
  const talkTimerRef = useRef<number | null>(null);

  const currentStep = PANDA_TUTORIAL_STEPS[stepIndex] || PANDA_TUTORIAL_STEPS[0];
  const isLastStep = stepIndex === PANDA_TUTORIAL_STEPS.length - 1;

  const clearTalkTimer = () => {
    if (talkTimerRef.current) {
      window.clearTimeout(talkTimerRef.current);
      talkTimerRef.current = null;
    }
  };

  /**
   * Fires Panda speech immediately (0ms latency) inside user click handlers
   * so both Web Audio chime and Mandarin TTS start with zero delay.
   */
  const speakStepImmediately = useCallback(
    (targetStepIndex: number, playVoiceTts: boolean) => {
      const step = PANDA_TUTORIAL_STEPS[targetStepIndex] || PANDA_TUTORIAL_STEPS[0];
      clearTalkTimer();
      setIsPandaTalking(true);

      if (settings.soundEffects) {
        soundEffects.playPandaChirp();
      }

      if (playVoiceTts) {
        speakText(step.pandaSpeechZh, settings.speechRate, {
          onEnd: () => {
            setIsPandaTalking(false);
          },
        });
      }

      talkTimerRef.current = window.setTimeout(() => {
        setIsPandaTalking(false);
      }, 3000);
    },
    [settings.soundEffects, settings.speechRate]
  );

  // Typewriter text reveal when step changes or modal opens
  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      clearTalkTimer();
      setIsPandaTalking(false);
      return;
    }

    setTypedLength(0);
    setIsPandaTalking(true);
    const fullText = currentStep.pandaSpeechZh;

    let charIdx = 0;
    const interval = window.setInterval(() => {
      charIdx += 1;
      setTypedLength(charIdx);

      // Play ultra-fast zero-latency syllable blips synced with mouth movement once user has interacted
      if (
        hasInteractedRef.current &&
        settings.soundEffects &&
        charIdx % 4 === 1 &&
        charIdx < fullText.length
      ) {
        soundEffects.playPandaSyllable(charIdx);
      }

      if (charIdx >= fullText.length) {
        window.clearInterval(interval);
      }
    }, 24);

    const finishTimer = window.setTimeout(() => {
      setIsPandaTalking(false);
    }, Math.max(1800, fullText.length * 28));

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(finishTimer);
    };
  }, [isOpen, stepIndex, currentStep.pandaSpeechZh, settings.soundEffects]);

  if (!isOpen) return null;

  const displayedZh = settings.reducedMotion
    ? currentStep.pandaSpeechZh
    : currentStep.pandaSpeechZh.slice(0, Math.max(typedLength, 1));

  const handleClose = () => {
    stopSpeaking();
    clearTalkTimer();
    onClose();
  };

  const handleNext = () => {
    hasInteractedRef.current = true;
    if (isLastStep) {
      stopSpeaking();
      clearTalkTimer();
      onCompleteTutorial();
    } else {
      const nextIdx = getNextTutorialStepIndex(stepIndex, PANDA_TUTORIAL_STEPS.length);
      // Trigger audio synchronously inside click event for 0ms latency!
      speakStepImmediately(nextIdx, true);
      setStepIndex(nextIdx);
    }
  };

  const handlePrev = () => {
    hasInteractedRef.current = true;
    const prevIdx = getPrevTutorialStepIndex(stepIndex);
    speakStepImmediately(prevIdx, true);
    setStepIndex(prevIdx);
  };

  const handleSelectStep = (idx: number) => {
    hasInteractedRef.current = true;
    speakStepImmediately(idx, true);
    setStepIndex(idx);
  };

  const handleHearPandaNow = () => {
    hasInteractedRef.current = true;
    setTypedLength(currentStep.pandaSpeechZh.length);
    speakStepImmediately(stepIndex, true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/75 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Top Progress Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 bg-gradient-to-r from-emerald-50/80 via-teal-50/40 to-amber-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {currentStep.badge}
                </span>
                <span className="text-[11px] text-slate-400">·</span>
                <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  新手互動導覽
                </span>
              </div>
              <h2
                id="tutorial-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100"
              >
                {currentStep.titleEn}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1 cursor-pointer shrink-0"
            aria-label="Skip Tutorial"
          >
            <span>Skip Tour</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Interactive Stage */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Talking Panda + Speech Bubble Stage */}
          <div className="rounded-3xl bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-amber-50/60 dark:from-emerald-950/40 dark:via-slate-800/90 dark:to-slate-800 border border-emerald-200/80 dark:border-emerald-800/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 shadow-xs">
            <div className="flex flex-col items-center shrink-0">
              <AnimatedTalkingPanda
                isTalking={isPandaTalking}
                mood={currentStep.pandaMood}
                size="lg"
                onClick={handleHearPandaNow}
              />
              <button
                type="button"
                onClick={handleHearPandaNow}
                className="mt-2 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer whitespace-nowrap"
                aria-label="Make Panda speak this greeting aloud in Mandarin"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isPandaTalking ? 'Speaking... (說話中)' : 'Hear Panda Speak (聽發音)'}</span>
              </button>
            </div>

            {/* Speech Bubble */}
            <div className="flex-1 min-w-0 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-emerald-200/70 dark:border-slate-700 shadow-xs relative">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Panda Coach (熊貓導師) · {currentStep.titleZh}</span>
                </span>
              </div>

              <p className="text-base sm:text-lg font-twkai font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                「{displayedZh}」
              </p>

              {settings.pinyinVisible && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1.5">
                  {currentStep.pandaSpeechPy}
                </p>
              )}

              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                &ldquo;{currentStep.pandaSpeechEn}&rdquo;
              </p>
            </div>
          </div>

          {/* 3 Feature Highlight Cards for Current Step */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {currentStep.highlights.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 flex flex-col gap-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-sm font-bold shrink-0">
                    {item.icon}
                  </span>
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                    {item.label}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Step Dots + Controls */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={stepIndex === 0}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {/* Step Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Tutorial steps">
            {PANDA_TUTORIAL_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === stepIndex}
                aria-label={`Step ${idx + 1}: ${s.titleEn}`}
                onClick={() => handleSelectStep(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex
                    ? 'w-7 bg-emerald-600'
                    : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {isLastStep ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Start Learning! (+50 XP)</span>
              </>
            ) : (
              <>
                <span>Next Step</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
