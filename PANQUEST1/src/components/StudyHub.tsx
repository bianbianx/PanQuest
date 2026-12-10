/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Trophy, Sparkles, Volume2, PenTool, Layers, Bot, 
  CheckCircle2, Gift, Flame, Compass, MessageCircle, Headphones
} from 'lucide-react';
import { UserProfile, AccessibilitySettings } from '../types';
import { AnimatedTalkingPanda } from './AnimatedTalkingPanda';
import { speakText, soundEffects } from '../utils/audio';

interface StudyHubProps {
  user: UserProfile;
  settings: AccessibilitySettings;
  activeWorld?: 'school' | 'candy' | 'winter';
  onOpenFlashcards: () => void;
  onOpenAiTutor: () => void;
  onOpenAudioLibrary?: () => void;
  onOpenHanziPractice: (char?: string) => void;
  onClaimBonusXp?: (bonusXp: number) => void;
  onOpenTutorial?: () => void;
}

const PANDA_QUOTES = [
  { zh: '加油！每天練習，進步看得見！', py: 'Jiāyóu! Měitiān liànxí, jìnbù kàn de jiàn!', en: 'Keep going! Practice daily to see real progress!' },
  { zh: '學而時習之，不亦說乎！', py: 'Xué ér shí xí zhī, bú yì yuè hū!', en: 'To learn and practice often, is that not a pleasure!' },
  { zh: '喝一杯珍珠奶茶，繼續加油！', py: 'Hē yì bēi zhēnzhū nǎichá, jìxù jiāyóu!', en: 'Have a cup of boba tea and keep up the great study!' },
  { zh: '你今天練習漢字了嗎？', py: 'Nǐ jīntiān liànxí hànzì le ma?', en: 'Have you practiced writing characters today?' },
];

const DAILY_CHARS = [
  {
    char: '友',
    pinyin: 'yǒu',
    meaning: 'Friend / Companion',
    radical: '又 (Again)',
    strokes: 4,
    level: 'Novice',
  },
  {
    char: '觀',
    pinyin: 'guān',
    meaning: 'Observe / Visit (參觀)',
    radical: '見 (See)',
    strokes: 25,
    level: 'A2',
  },
  {
    char: '廳',
    pinyin: 'tīng',
    meaning: 'Hall / Restaurant (餐廳)',
    radical: '广 (Shelter)',
    strokes: 25,
    level: 'B1',
  },
  {
    char: '響',
    pinyin: 'xiǎng',
    meaning: 'Echo / Influence (影響)',
    radical: '音 (Sound)',
    strokes: 21,
    level: 'B1',
  },
  {
    char: '競',
    pinyin: 'jìng',
    meaning: 'Compete / Competition (競爭)',
    radical: '立 (Stand)',
    strokes: 20,
    level: 'B2',
  },
  {
    char: '鬱',
    pinyin: 'yù',
    meaning: 'Lush / Dense (鬱鬱蔥蔥)',
    radical: '鬯 (Herb Wine)',
    strokes: 29,
    level: 'C1',
  },
];

export const StudyHub: React.FC<StudyHubProps> = ({
  user,
  settings,
  onOpenFlashcards,
  onOpenAiTutor,
  onOpenAudioLibrary,
  onOpenHanziPractice,
  onClaimBonusXp,
  onOpenTutorial,
}) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [pandaCheer, setPandaCheer] = useState(false);
  const [isPandaTalking, setIsPandaTalking] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [claimedDailyBonus, setClaimedDailyBonus] = useState(false);
  const [selectedCharIndex, setSelectedCharIndex] = useState(0);

  const activeQuote = PANDA_QUOTES[quoteIndex];
  const dailyChar = DAILY_CHARS[selectedCharIndex] || DAILY_CHARS[0];

  const triggerPandaTalk = (nextQuoteIdx: number, speakAloud = true) => {
    const targetQuote = PANDA_QUOTES[nextQuoteIdx] || PANDA_QUOTES[0];
    setQuoteIndex(nextQuoteIdx);
    setPandaCheer(true);
    setIsPandaTalking(true);
    if (speakAloud) {
      speakText(targetQuote.zh, settings.speechRate);
    } else if (settings.soundEffects) {
      soundEffects.playPandaChirp();
    }
    setTimeout(() => setPandaCheer(false), 800);
    setTimeout(() => setIsPandaTalking(false), 2800);
  };

  const handlePandaCheer = (e: React.MouseEvent) => {
    const nextIdx = (quoteIndex + 1) % PANDA_QUOTES.length;
    triggerPandaTalk(nextIdx, true);

    const rect = e.currentTarget.getBoundingClientRect();
    const newHeart = {
      id: Date.now() + Math.random(),
      x: (e.clientX ? e.clientX - rect.left : 30) + (Math.random() * 30 - 15),
      y: (e.clientY ? e.clientY - rect.top : 20) - 20,
    };
    setFloatingHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1200);
  };

  // Quests calculation
  const charsPracticedCount = user.practicedChars?.length || 3;

  return (
    <div 
      className="w-full flex flex-col gap-4 pb-20 lg:pb-6"
      aria-label="Daily Study Companion and Goals"
    >
      {/* 1. Interactive Mascot & Daily Quote Card */}
      <div className="relative rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-amber-500/10 dark:from-emerald-950/40 dark:via-slate-900/60 dark:to-slate-900/80 border border-emerald-500/20 dark:border-emerald-500/20 p-5 shadow-sm overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="flex items-start gap-4 relative z-10">
          {/* Clickable Animated Talking Panda Avatar */}
          <div
            onClick={handlePandaCheer}
            role="button"
            tabIndex={0}
            aria-label="Panda Mascot. Click to make Panda talk and hear encouragement"
            className="shrink-0 relative cursor-pointer select-none group"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePandaCheer(e as any);
              }
            }}
          >
            <div className={`transition-transform duration-300 ${
              pandaCheer ? 'scale-110 -translate-y-1' : 'group-hover:scale-105'
            }`}>
              <AnimatedTalkingPanda
                isTalking={isPandaTalking}
                mood={isPandaTalking ? 'celebrate' : 'wave'}
                size="md"
              />
            </div>

            <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-black uppercase tracking-wider shadow-xs">
              {isPandaTalking ? 'Talking!' : 'Talk!'}
            </span>

            {floatingHearts.map((h) => (
              <div
                key={h.id}
                className="absolute pointer-events-none text-base animate-float-up text-pink-500 font-bold"
                style={{ left: h.x, top: h.y }}
              >
                ❤️
              </div>
            ))}
          </div>

          {/* Speech Bubble */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Panda Coach (熊貓學伴)
              </span>
              <button
                type="button"
                onClick={() => triggerPandaTalk(quoteIndex, true)}
                className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 p-1 rounded-md transition cursor-pointer"
                title="Pronounce quote in Mandarin"
                aria-label="Listen to quote"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="font-twkai font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">
              {activeQuote.zh}
            </p>
            {settings.pinyinVisible && (
              <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                {activeQuote.py}
              </p>
            )}
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 italic line-clamp-2">
              "{activeQuote.en}"
            </p>
          </div>
        </div>

        {/* Interactive Panda Action Strip */}
        <div className="mt-3.5 pt-3 border-t border-emerald-500/15 dark:border-slate-800 flex items-center gap-1.5 relative z-10">
          <button
            type="button"
            onClick={() => triggerPandaTalk((quoteIndex + 1) % PANDA_QUOTES.length, true)}
            className="flex-1 py-1.5 px-2.5 rounded-xl bg-white/90 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Talk to Me (說話)</span>
          </button>
          {onOpenTutorial && (
            <button
              type="button"
              onClick={onOpenTutorial}
              className="py-1.5 px-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800 text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer shrink-0"
              title="Open First-Time Interactive Tutorial"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Tutorial (導覽)</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Character of the Day (今日一字) Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-xs">
              字
            </div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Character of the Day
              </h3>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                今日漢字精選
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakText(dailyChar.char, settings.speechRate)}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            aria-label={`Pronounce ${dailyChar.char}`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Character Calligraphy Block */}
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-850/80 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-750">
          <div className="w-16 h-16 rounded-xl bg-white dark:bg-slate-900 border border-amber-300/60 dark:border-amber-700/60 mizige-grid flex items-center justify-center shadow-xs shrink-0">
            <span className="text-4xl font-twkai font-black text-slate-900 dark:text-slate-50">
              {dailyChar.char}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                {dailyChar.pinyin}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium tabular-nums">
                {dailyChar.strokes} 畫
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate mt-0.5">
              {dailyChar.meaning}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              Radical: {dailyChar.radical}
            </p>
          </div>
        </div>

        {/* Interactive Level-Band Character Switcher (Novice -> C1) */}
        <div className="grid grid-cols-6 gap-1">
          {DAILY_CHARS.map((item, idx) => (
            <button
              key={item.char}
              type="button"
              onClick={() => setSelectedCharIndex(idx)}
              className={`py-1.5 px-1 rounded-lg text-xs font-twkai font-bold transition cursor-pointer flex flex-col items-center justify-center border ${
                selectedCharIndex === idx
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
              }`}
              title={`${item.char} (${item.level} · ${item.strokes} strokes)`}
            >
              <span className="text-sm leading-none">{item.char}</span>
              <span className={`mt-0.5 text-[8px] font-sans font-extrabold leading-none ${selectedCharIndex === idx ? 'text-emerald-100' : 'text-slate-400'}`}>
                {item.level === 'Novice' ? 'Nov' : item.level}
              </span>
            </button>
          ))}
        </div>

        {/* Action Button: Draw in Mi-Zi-Ge */}
        <button
          type="button"
          onClick={() => onOpenHanziPractice(dailyChar.char)}
          className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-xs cursor-pointer"
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>Practice Drawing 「{dailyChar.char}」</span>
        </button>
      </div>

      {/* 3. Daily Learning Quests Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold text-xs">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Daily Study Quests
              </h3>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                今日學習任務
              </p>
            </div>
          </div>

          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-lg border border-amber-200 dark:border-amber-900 tabular-nums">
            {claimedDailyBonus ? 'Bonus Claimed! 🎉' : '+75 XP Bonus'}
          </span>
        </div>

        {/* Quest Items */}
        <div className="space-y-2.5 text-xs">
          {/* Quest 1 */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 flex items-center justify-between border border-slate-200/60 dark:border-slate-750">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Complete 1 Stage Quiz
                </p>
                <p className="text-[10px] text-slate-400">1 of 1 completed</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              +50 XP
            </span>
          </div>

          {/* Quest 2 */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 flex items-center justify-between border border-slate-200/60 dark:border-slate-750">
            <div className="flex items-center gap-2.5">
              <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 shrink-0" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Practice 2 Characters
                </p>
                <p className="text-[10px] text-slate-400">{charsPracticedCount} practiced</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-slate-500 tabular-nums">
              +25 XP
            </span>
          </div>

          {/* Quest 3 */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 flex items-center justify-between border border-slate-200/60 dark:border-slate-750">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Review 5 Flashcards
                </p>
                <p className="text-[10px] text-slate-400">Deck refreshed</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              +20 XP
            </span>
          </div>
        </div>

        {/* Claim Reward Button */}
        {!claimedDailyBonus ? (
          <button
            type="button"
            onClick={() => {
              setClaimedDailyBonus(true);
              soundEffects.playFanfare();
              if (onClaimBonusXp) {
                onClaimBonusXp(75);
              }
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Claim Daily Quest Reward (+75 XP)</span>
          </button>
        ) : (
          <div className="py-2 text-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800">
            ✓ Daily bonus collected for today! (+75 XP)
          </div>
        )}
      </div>

      {/* 4. Quick Practice Launchers */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onOpenFlashcards}
          className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 transition flex flex-col items-start gap-1 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-bold text-xs text-slate-800 dark:text-slate-100 mt-1">
            Flashcards
          </span>
          <span className="text-[10px] text-slate-400">
            Quick 5-min review
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenAiTutor}
          className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700 transition flex flex-col items-start gap-1 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Bot className="w-4 h-4" />
          </div>
          <span className="font-bold text-xs text-slate-800 dark:text-slate-100 mt-1">
            AI Tutor
          </span>
          <span className="text-[10px] text-slate-400">
            Ask grammar &amp; tones
          </span>
        </button>

        {onOpenAudioLibrary && (
          <button
            type="button"
            onClick={onOpenAudioLibrary}
            className="col-span-2 p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50/70 dark:from-emerald-950/50 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-800/60 hover:border-emerald-400 transition flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
              <Headphones className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                Books 1–5 Official Audio
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                <span className="font-twkai">時代華語 1–5</span> Dialogues &amp; Vocab (568 MP3s)
              </div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};
