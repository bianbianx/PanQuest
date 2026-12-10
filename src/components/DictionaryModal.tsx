/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  Search,
  Volume2,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Layers,
  Filter,
  GraduationCap,
  ChevronDown,
} from 'lucide-react';
import { DictionaryItem, AccessibilitySettings } from '../types';
import { INITIAL_DICTIONARY } from '../data/curriculum';
import { TOCFL_CONTEXTS } from '../data/tocflOfficialVocab';
import { speakText } from '../utils/audio';
import { parseTocflXlsxInBrowser } from '../utils/tocflXlsxLoader';

interface DictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedWords: number[];
  onToggleBookmark: (wordId: number) => void;
  settings: AccessibilitySettings;
  dictionaryItems?: DictionaryItem[];
}

const TOCFL_LEVEL_FILTERS = [
  { id: 'all', label: 'All Levels (全等級)' },
  { id: 'Novice 1', label: '🌱 Novice 1 (準備一級)' },
  { id: 'Novice 2', label: '🌱 Novice 2 (準備二級)' },
  { id: 'Level A1', label: '🏫 A1 (入門級)' },
  { id: 'Level A2', label: '🍬 A2 (基礎級)' },
  { id: 'Level B1', label: '🍬 B1 (進階級)' },
  { id: 'Level B2', label: '❄️ B2 (高階級)' },
  { id: 'Level C1', label: '🏔️ C1 (流利級)' },
];

const PAGE_BATCH_SIZE = 80;

function stripToneMarks(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export const DictionaryModal: React.FC<DictionaryModalProps> = ({
  isOpen,
  onClose,
  bookmarkedWords,
  onToggleBookmark,
  settings,
  dictionaryItems,
}) => {
  const [localLoadedDict, setLocalLoadedDict] = useState<DictionaryItem[] | null>(null);
  const activeDictionary = dictionaryItems || localLoadedDict || INITIAL_DICTIONARY;

  useEffect(() => {
    if (dictionaryItems || localLoadedDict) return;
    let cancelled = false;
    (async () => {
      try {
        const apiRes = await fetch('/api/tocfl-vocab');
        if (apiRes.ok) {
          const data = await apiRes.json();
          if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
            setLocalLoadedDict(data.items);
            return;
          }
        }
      } catch {}
      try {
        const xlsxRes = await fetch('/tocfl_vocab.xlsx');
        if (xlsxRes.ok) {
          const ab = await xlsxRes.arrayBuffer();
          const parsed = await parseTocflXlsxInBrowser(ab, INITIAL_DICTIONARY);
          if (!cancelled && parsed.length > 0) {
            setLocalLoadedDict(parsed);
          }
        }
      } catch {}
    })();
    return () => {
      cancelled = true;
    };
  }, [dictionaryItems, localLoadedDict]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContext, setSelectedContext] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_BATCH_SIZE);
  const [selectedItem, setSelectedItem] = useState<DictionaryItem | null>(
    activeDictionary[0] || null
  );

  // Reset pagination whenever filters or search term change
  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [searchTerm, selectedContext, selectedLevel, showBookmarkedOnly]);

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const termToneFree = term ? stripToneMarks(term) : '';
    return activeDictionary.filter((item) => {
      // Filter by TOCFL level
      if (selectedLevel !== 'all') {
        if (!item.stage) return false;
        if (selectedLevel === 'Novice') {
          if (!item.stage.includes('Novice')) return false;
        } else if (item.stage !== selectedLevel && !item.stage.includes(selectedLevel)) {
          return false;
        }
      }

      // Filter by context/topic
      if (selectedContext !== 'all') {
        if (!item.context || !item.context.includes(selectedContext)) {
          return false;
        }
      }

      // Filter by bookmarked
      if (showBookmarkedOnly && !bookmarkedWords.includes(item.id)) {
        return false;
      }

      if (!term) return true;
      return (
        item.hanzi.toLowerCase().includes(term) ||
        item.pinyin.toLowerCase().includes(term) ||
        (termToneFree.length > 1 && stripToneMarks(item.pinyin).includes(termToneFree)) ||
        item.meaning.toLowerCase().includes(term) ||
        (item.pos && item.pos.toLowerCase().includes(term)) ||
        (item.context && item.context.toLowerCase().includes(term)) ||
        (item.radical && item.radical.includes(term))
      );
    });
  }, [activeDictionary, searchTerm, selectedContext, selectedLevel, showBookmarkedOnly, bookmarkedWords]);

  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dict-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/75 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  id="dict-title"
                  className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100"
                >
                  TOCFL Official Lexicon &amp; Character Dictionary
                </h2>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/90 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {activeDictionary.length.toLocaleString()} Official Words (繁體中文)
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Official Taiwan Ministry of Education TOCFL 8,000+ Traditional Chinese vocabulary standards across 8 task domains
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                showBookmarkedOnly
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Show only bookmarked words"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Starred ({bookmarkedWords.length})</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              aria-label="Close Dictionary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="px-5 sm:px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 flex flex-col gap-2.5">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search across ${activeDictionary.length.toLocaleString()} Traditional Chinese words by Hanzi (汽車), Pinyin (qìchē), English (car), or Radical (亻)...`}
              className="w-full pl-10 pr-16 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Search vocabulary"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-1 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* TOCFL Level Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none text-xs">
            <span className="text-slate-400 flex items-center gap-1 mr-1 shrink-0 font-medium">
              <GraduationCap className="w-3.5 h-3.5" />
              Levels:
            </span>
            {TOCFL_LEVEL_FILTERS.map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition flex items-center gap-1 shrink-0 cursor-pointer ${
                  selectedLevel === lvl.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span>{lvl.label}</span>
              </button>
            ))}
          </div>

          {/* Topic Domain Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none text-xs">
            <span className="text-slate-400 flex items-center gap-1 mr-1 shrink-0 font-medium">
              <Filter className="w-3.5 h-3.5" />
              Domains:
            </span>
            {TOCFL_CONTEXTS.map((ctx) => (
              <button
                key={ctx.id}
                onClick={() => setSelectedContext(ctx.id)}
                className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  selectedContext === ctx.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span>{ctx.icon}</span>
                <span>{ctx.label.split('(')[0].trim()}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Showing{' '}
              <strong className="text-slate-800 dark:text-slate-100">
                {Math.min(visibleCount, filteredItems.length).toLocaleString()}
              </strong>{' '}
              of{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">
                {filteredItems.length.toLocaleString()}
              </strong>{' '}
              matching words (Total Lexicon: {activeDictionary.length.toLocaleString()} words)
            </span>
            {(selectedContext !== 'all' || selectedLevel !== 'all') && (
              <button
                onClick={() => {
                  setSelectedContext('all');
                  setSelectedLevel('all');
                }}
                className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Content Layout: List + Detail Pane */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* List column */}
          <div className="w-full md:w-1/2 flex-1 overflow-y-auto p-4 space-y-2 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Search className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p className="font-medium text-slate-600 dark:text-slate-300">No vocabulary found</p>
                <p className="text-xs mt-1">Try a different search query or reset level/domain filters</p>
              </div>
            ) : (
              <>
                {visibleItems.map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  const isBookmarked = bookmarkedWords.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className={`p-3.5 rounded-2xl cursor-pointer border transition flex items-center justify-between group ${
                        isSelected
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-600 shadow-sm'
                          : 'bg-white dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex flex-col items-center justify-center shrink-0 min-w-[3.25rem] px-1">
                          <span className="text-xl sm:text-2xl font-twkai font-bold text-slate-800 dark:text-slate-100">
                            {item.hanzi}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-400 font-mono">
                            #{item.id}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {settings.pinyinVisible && (
                              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                                {item.pinyin}
                              </span>
                            )}
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium font-mono">
                              {item.pos}
                            </span>
                            {item.stage && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800">
                                {item.stage}
                              </span>
                            )}
                            {item.context && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
                                {item.context}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 truncate max-w-[240px] sm:max-w-[280px] mt-0.5">
                            {item.meaning}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(item.hanzi, settings.speechRate);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                          aria-label={`Listen to ${item.hanzi}`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(item.id);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark word'}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {visibleCount < filteredItems.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 100)}
                    className="w-full py-3 mt-2 rounded-2xl bg-indigo-50 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-bold text-xs border border-indigo-200 dark:border-slate-700 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                    <span>
                      Load More Traditional Words (+100 more •{' '}
                      {(filteredItems.length - visibleCount).toLocaleString()} remaining)
                    </span>
                  </button>
                )}
              </>
            )}
          </div>

          {/* Detail Pane */}
          <div className="w-full md:w-1/2 flex flex-col overflow-y-auto p-5 sm:p-6 bg-slate-50/60 dark:bg-slate-900/60 max-h-[38vh] md:max-h-none">
            {selectedItem ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        Item #{selectedItem.id}
                      </span>
                      {selectedItem.context && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          Domain: {selectedItem.context}
                        </span>
                      )}
                    </div>
                    <h3 className="text-4xl sm:text-5xl font-twkai font-black text-slate-900 dark:text-slate-50">
                      {selectedItem.hanzi}
                    </h3>
                    <p className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                      {selectedItem.pinyin}
                    </p>
                  </div>
                  <button
                    onClick={() => speakText(selectedItem.hanzi, settings.speechRate)}
                    className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 transition flex items-center gap-2 text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Pronounce</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      POS (詞類)
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 font-mono">
                      {selectedItem.pos}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Stage
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {selectedItem.stage}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Radical
                    </span>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-twkai">
                      {selectedItem.radical || '—'}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Strokes
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {selectedItem.strokeCount ? `${selectedItem.strokeCount} 畫` : '—'}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    English Meaning
                  </h4>
                  <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                    {selectedItem.meaning}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Contextual Example Sentence
                    </span>
                    <button
                      onClick={() => speakText(selectedItem.example.hanzi, settings.speechRate)}
                      className="text-xs text-indigo-600 dark:text-indigo-400 flex items-center gap-1 font-medium hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Listen
                    </button>
                  </div>
                  <p className="text-lg font-twkai text-slate-800 dark:text-slate-100">
                    {selectedItem.example.hanzi}
                  </p>
                  {settings.pinyinVisible && (
                    <p className="text-xs text-indigo-600 dark:text-indigo-400">
                      {selectedItem.example.pinyin}
                    </p>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic pt-1 border-t border-slate-100 dark:border-slate-700">
                    &ldquo;{selectedItem.example.english}&rdquo;
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
                <Layers className="w-12 h-12 opacity-30 mb-2" />
                <p className="font-medium text-slate-600 dark:text-slate-300">
                  Select a vocabulary item
                </p>
                <p className="text-xs">
                  Click any entry on the left to see full details, radical breakdown, and stroke guide
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
