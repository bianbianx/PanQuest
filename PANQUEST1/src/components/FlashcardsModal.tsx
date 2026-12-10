/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  X, Volume2, RotateCcw, ChevronLeft, ChevronRight, Bookmark, 
  BookmarkCheck, Sparkles, Shuffle, Keyboard, Filter 
} from 'lucide-react';
import { WordItem, AccessibilitySettings } from '../types';
import { speakText, soundEffects } from '../utils/audio';
import { TOCFL_CONTEXTS } from '../data/tocflOfficialVocab';

interface FlashcardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  words: WordItem[];
  bookmarkedWords: number[];
  onToggleBookmark: (wordIndex: number) => void;
  settings: AccessibilitySettings;
}

export const FlashcardsModal: React.FC<FlashcardsModalProps> = ({
  isOpen,
  onClose,
  words,
  bookmarkedWords,
  onToggleBookmark,
  settings,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [deck, setDeck] = useState<WordItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterBookmarkedOnly, setFilterBookmarkedOnly] = useState(false);

  // Initialize deck based on domain and bookmarks
  useEffect(() => {
    let list = [...words];
    if (selectedDomain !== 'all') {
      list = list.filter((w) => w.context && w.context.includes(selectedDomain));
    }
    if (filterBookmarkedOnly) {
      list = list.filter((w, idx) => bookmarkedWords.includes(idx));
    }
    setDeck(list.length > 0 ? list : words);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [words, selectedDomain, filterBookmarkedOnly, bookmarkedWords]);

  const currentWord = deck[currentIndex];

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
    soundEffects.playPandaChirp();
  }, []);

  const handleNext = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const handlePrev = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentWord) {
      speakText(currentWord.char, settings.speechRate);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight' || e.key === 'KeyD') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'KeyA') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'KeyP' && currentWord) {
        e.preventDefault();
        speakText(currentWord.char, settings.speechRate);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleFlip, handleNext, handlePrev, currentWord, settings.speechRate, onClose]);

  if (!isOpen || !currentWord) return null;

  const isBookmarked = bookmarkedWords.includes(currentIndex);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="flashcard-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="flashcard-title" className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  TOCFL Interactive Flashcards
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                  {deck.length.toLocaleString()} Cards
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Card {(currentIndex + 1).toLocaleString()} of {deck.length.toLocaleString()} • Space to flip, Arrows to navigate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterBookmarkedOnly(!filterBookmarkedOnly)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                filterBookmarkedOnly
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
              title="Show only bookmarked cards"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Starred ({bookmarkedWords.length})</span>
            </button>
            <button
              onClick={handleShuffle}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Shuffle Deck"
              aria-label="Shuffle Deck"
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Close Flashcards"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Domain Filter Chips */}
        <div className="px-6 py-2.5 bg-slate-50/80 dark:bg-slate-800/80 border-b border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
          <span className="text-slate-400 flex items-center gap-1 mr-1 shrink-0 font-medium">
            <Filter className="w-3.5 h-3.5" />
            Topic:
          </span>
          {TOCFL_CONTEXTS.map((ctx) => (
            <button
              key={ctx.id}
              onClick={() => setSelectedDomain(ctx.id)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition flex items-center gap-1 shrink-0 ${
                selectedDomain === ctx.id
                  ? 'bg-amber-500 text-white shadow-sm font-semibold'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{ctx.icon}</span>
              <span>{ctx.label.split('(')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* Card Stage with 3D Flip */}
        <div className="p-6 flex flex-col items-center">
          <div
            onClick={handleFlip}
            className="w-full h-80 relative cursor-pointer select-none group perspective"
            tabIndex={0}
            role="button"
            aria-label={`Flashcard: ${currentWord.char}. Press space or click to flip`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleFlip();
              }
            }}
          >
            <div
              className={`w-full h-full duration-500 transform-style-3d transition-transform ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front of Card */}
              <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/40 dark:from-slate-800 dark:to-slate-900 border-2 border-amber-200 dark:border-slate-700 p-6 flex flex-col justify-between shadow-lg">
                <div className="flex justify-between items-center text-xs text-amber-700 dark:text-amber-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-900 font-mono">
                      {currentWord.pos}
                    </span>
                    {currentWord.context && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-200/60 dark:bg-amber-900/60 border border-amber-300/60 dark:border-amber-800 text-[11px] font-semibold">
                        {currentWord.context}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(currentIndex);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-amber-100/50 dark:hover:bg-slate-700"
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark card'}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-5 h-5 text-amber-500 fill-amber-500" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <div className="flex flex-col items-center justify-center my-auto text-center">
                  <span className="text-6xl font-twkai font-black tracking-wide text-slate-900 dark:text-slate-50 mb-2">
                    {currentWord.char}
                  </span>
                  {settings.pinyinVisible && (
                    <span className="text-xl font-medium text-amber-600 dark:text-amber-400 tracking-wider">
                      {currentWord.pinyin}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-amber-200/60 dark:border-slate-700/60">
                  <button
                    onClick={handlePlayAudio}
                    className="p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center gap-1.5 text-xs font-semibold transition"
                    aria-label={`Listen to pronunciation for ${currentWord.char}`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Pronounce [P]</span>
                  </button>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5" />
                    Click or Space to reveal
                  </span>
                </div>
              </div>

              {/* Back of Card */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-indigo-50 to-emerald-50/40 dark:from-slate-800 dark:to-slate-900 border-2 border-indigo-200 dark:border-indigo-900 p-6 flex flex-col justify-between shadow-lg">
                <div className="flex justify-between items-center text-xs text-indigo-700 dark:text-indigo-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-900">
                      Meaning & Usage
                    </span>
                    {currentWord.context && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-200/60 dark:bg-indigo-900/60 text-xs">
                        {currentWord.context}
                      </span>
                    )}
                  </div>
                  <span className="text-xl font-twkai text-slate-800 dark:text-slate-200">
                    {currentWord.char}
                  </span>
                </div>

                <div className="my-auto text-center space-y-3">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                    {currentWord.eng}
                  </h3>
                  <div className="p-3 bg-white/70 dark:bg-slate-900/60 rounded-xl border border-indigo-100 dark:border-slate-700/80 text-left">
                    <p className="text-xs font-semibold text-slate-400 mb-1">Example in context:</p>
                    <p className="text-base font-twkai text-slate-800 dark:text-slate-100">
                      {currentWord.exZh}
                    </p>
                    {settings.pinyinVisible && currentWord.exPy && (
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-0.5">
                        {currentWord.exPy}
                      </p>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 italic">
                      {currentWord.exEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-indigo-200/60 dark:border-slate-700/60">
                  <button
                    onClick={handlePlayAudio}
                    className="p-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 text-xs font-semibold transition"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Pronounce</span>
                  </button>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5" />
                    Click to flip back
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="w-full flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={deck.length <= 1}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm flex items-center gap-1.5 transition disabled:opacity-40"
              aria-label="Previous flashcard"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {/* Quick dots */}
            <div className="hidden sm:flex items-center gap-1">
              {deck.slice(0, Math.min(10, deck.length)).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-6 bg-amber-500'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to card ${idx + 1}`}
                />
              ))}
              {deck.length > 10 && (
                <span className="text-xs text-slate-400 ml-1">+{deck.length - 10}</span>
              )}
            </div>

            <button
              onClick={handleNext}
              disabled={deck.length <= 1}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition disabled:opacity-40"
              aria-label="Next flashcard"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Accessibility Hint */}
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <Keyboard className="w-3.5 h-3.5" />
            <span>Shortcuts: Space (flip) • Arrows (prev/next) • P (pronounce) • Esc (exit)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
