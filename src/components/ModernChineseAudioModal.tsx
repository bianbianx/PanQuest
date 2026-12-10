import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  X,
  Headphones,
  Search,
  Play,
  Pause,
  ExternalLink,
  Volume2,
  BookOpen,
  Layers,
  ClipboardCheck,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  MODERN_CHINESE_BOOKS,
  MODERN_CHINESE_AUDIO_CATALOG,
  TKU_OFFICIAL_AUDIO_PAGE_URL,
  ModernChineseTrack,
  ModernChineseLessonAudio,
  getAudioProxyUrl,
  getDriveFileViewUrl,
  getDriveFolderUrl,
  getStagesForLessonKey,
} from '../data/modernChineseAudio';
import { getBook1LessonDialogue } from '../data/modernChineseBook1Dialogues';
import { TOCFL_LEVELS } from '../data/curriculum';
import { speakText } from '../utils/audio';

interface ModernChineseAudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBook?: 1 | 2 | 3 | 4 | 5;
  initialLessonKey?: string;
}

type CategoryFilter = 'all' | 'dialogue' | 'vocabulary' | 'workbook';

export function ModernChineseAudioModal({
  isOpen,
  onClose,
  initialBook = 1,
  initialLessonKey,
}: ModernChineseAudioModalProps) {
  const [selectedBook, setSelectedBook] = useState<1 | 2 | 3 | 4 | 5>(initialBook);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<{
    track: ModernChineseTrack;
    lesson: ModernChineseLessonAudio;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [expandedLessonKeys, setExpandedLessonKeys] = useState<Record<string, boolean>>({});
  const [activeScriptTab, setActiveScriptTab] = useState<Record<string, 'd1' | 'd2' | 'reading'>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleLessonScript = (lessonKey: string) => {
    setExpandedLessonKeys((prev) => ({
      ...prev,
      [lessonKey]: prev[lessonKey] === undefined ? false : !prev[lessonKey],
    }));
  };

  useEffect(() => {
    if (isOpen && initialLessonKey) {
      const found = MODERN_CHINESE_AUDIO_CATALOG.find((l) => l.key === initialLessonKey);
      if (found) {
        setSelectedBook(found.book);
      }
    } else if (isOpen && initialBook) {
      setSelectedBook(initialBook);
    }
  }, [isOpen, initialBook, initialLessonKey]);

  useEffect(() => {
    if (!isOpen) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeTrack]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [isOpen, onClose]);

  const stageNameMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const s of TOCFL_LEVELS) {
      m.set(s.id, s.name);
    }
    return m;
  }, []);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MODERN_CHINESE_AUDIO_CATALOG.filter((lesson) => {
      if (!q && lesson.book !== selectedBook) return false;

      if (q) {
        const matchedStages = getStagesForLessonKey(lesson.key)
          .map((id) => `${id} ${stageNameMap.get(id) || ''}`.toLowerCase())
          .join(' ');
        const haystack = `${lesson.key} book ${lesson.book} lesson ${lesson.lesson} ${lesson.titleZh} ${lesson.titleEn} ${matchedStages} ${lesson.tracks
          .map((t) => `${t.filename} ${t.label}`)
          .join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return lesson.tracks.some((t) => {
        if (categoryFilter === 'all') return true;
        if (categoryFilter === 'dialogue') {
          return t.category === 'dialogue' || t.category === 'reading' || t.category === 'phonetics';
        }
        if (categoryFilter === 'vocabulary') {
          return t.category === 'vocabulary' || t.category === 'grammar';
        }
        return t.category === 'workbook' || t.category === 'mock';
      });
    });
  }, [selectedBook, categoryFilter, searchQuery, stageNameMap]);

  if (!isOpen) return null;

  const activeBookMeta = MODERN_CHINESE_BOOKS.find((b) => b.book === selectedBook)!;

  const filterTracks = (tracks: ModernChineseTrack[]) => {
    if (categoryFilter === 'all') return tracks;
    if (categoryFilter === 'dialogue') {
      return tracks.filter(
        (t) => t.category === 'dialogue' || t.category === 'reading' || t.category === 'phonetics'
      );
    }
    if (categoryFilter === 'vocabulary') {
      return tracks.filter((t) => t.category === 'vocabulary' || t.category === 'grammar');
    }
    return tracks.filter((t) => t.category === 'workbook' || t.category === 'mock');
  };

  const handlePlayTrack = (lesson: ModernChineseLessonAudio, track: ModernChineseTrack) => {
    if (activeTrack?.track.id === track.id && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => { });
        setIsPlaying(true);
      }
      return;
    }

    setActiveTrack({ lesson, track });
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.playbackRate = playbackRate;
        audioRef.current.play().catch(() => { });
        setIsPlaying(true);
      }
    }, 30);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Modern Chinese Books 1 to 5 Official Audio Library"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-5xl h-[92vh] max-h-[820px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 sm:p-6 pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-display">
                Modern Chinese Books 1–5 Audio Library
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="font-twkai font-bold">《時代華語》第一至五冊官方音檔</span> · 568 official dialogues, vocabularies &amp; listening tracks from TKU CLC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={TKU_OFFICIAL_AUDIO_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs font-bold text-slate-700 dark:text-slate-300 transition"
            >
              <span>TKU Official Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
              aria-label="Close audio library"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Book Tabs + Search + Category Filter */}
        <div className="px-5 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col gap-3 shrink-0">
          {/* Books 1-5 Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {MODERN_CHINESE_BOOKS.map((book) => {
              const active = selectedBook === book.book && !searchQuery.trim();
              return (
                <button
                  key={book.book}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedBook(book.book);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-left border transition shrink-0 cursor-pointer ${active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                >
                  <div className="text-xs font-bold">
                    Book {book.book} · <span className="font-twkai">第{book.book}冊</span>
                  </div>
                  <div
                    className={`text-[10px] mt-0.5 ${active ? 'text-emerald-100' : 'text-slate-400'
                      }`}
                  >
                    {book.cefr}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search & Category Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any book, lesson title, track (e.g. 新同學, B3-09, Stage 1, tea)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'all', label: 'All Tracks' },
                  { id: 'dialogue', label: 'Dialogues & Readings', icon: BookOpen },
                  { id: 'vocabulary', label: 'Vocabularies', icon: Layers },
                  { id: 'workbook', label: 'Workbook', icon: ClipboardCheck },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${categoryFilter === tab.id
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Book Header Strip */}
        {!searchQuery.trim() && (
          <div className="px-5 sm:px-6 py-2.5 bg-emerald-50/60 dark:bg-emerald-950/30 border-b border-emerald-100 dark:border-emerald-900/50 flex items-center justify-between gap-3 shrink-0">
            <div className="text-xs text-emerald-900 dark:text-emerald-200 font-bold">
              <span className="font-twkai text-sm mr-1.5">{activeBookMeta.titleZh}</span>
              · {activeBookMeta.titleEn} ({activeBookMeta.cefr})
            </div>
            <a
              href={getDriveFolderUrl(activeBookMeta.folderId)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline shrink-0"
            >
              <span>Open Book {activeBookMeta.book} Folder</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Lesson Cards List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
          {filteredLessons.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-400">
              No lessons matched "{searchQuery}". Try another keyword like "B2", "夜市", or "Stage 1".
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const tracks = filterTracks(lesson.tracks);
              const linkedStages = getStagesForLessonKey(lesson.key);
              const book1Dialogue = lesson.book === 1 ? getBook1LessonDialogue(lesson.key) : undefined;
              const isScriptExpanded = expandedLessonKeys[lesson.key] ?? (lesson.book === 1);
              const scriptTab = activeScriptTab[lesson.key] || 'd1';

              return (
                <div
                  key={lesson.key}
                  className={`p-4 rounded-2xl border transition ${initialLessonKey === lesson.key
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-400'
                      : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80'
                    }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                          {lesson.lesson === 99
                            ? `Book ${lesson.book} Review`
                            : `Book ${lesson.book} · L${lesson.lesson}`}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                          <span className="font-twkai mr-1.5">{lesson.titleZh}</span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {lesson.titleEn}
                          </span>
                        </h3>
                        {book1Dialogue && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                            {book1Dialogue.level} · 對話一 &amp; 對話二 &amp; 短文
                          </span>
                        )}
                      </div>

                      {linkedStages.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                          <span className="text-[11px] text-slate-400">Matched Levels:</span>
                          {linkedStages.map((sid) => (
                            <span
                              key={sid}
                              className="px-2 py-0.5 rounded-md bg-amber-100/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold"
                            >
                              {stageNameMap.get(sid) || sid}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {book1Dialogue && (
                        <button
                          type="button"
                          onClick={() => toggleLessonScript(lesson.key)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/70 hover:bg-emerald-200/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{isScriptExpanded ? 'Hide Script' : 'Show Script (課文對話)'}</span>
                          {isScriptExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      <a
                        href={getDriveFolderUrl(lesson.folderId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 shrink-0"
                      >
                        <span>Drive Folder</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Tracks Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {tracks.map((track) => {
                      const isCurrent = activeTrack?.track.id === track.id;
                      const isCatVocab =
                        track.category === 'vocabulary' || track.category === 'grammar';
                      const isCatDialogue =
                        track.category === 'dialogue' ||
                        track.category === 'reading' ||
                        track.category === 'phonetics';

                      return (
                        <div
                          key={track.id}
                          className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition ${isCurrent
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => handlePlayTrack(lesson, track)}
                            className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isCurrent
                                  ? 'bg-white/20 text-white'
                                  : isCatVocab
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                                    : isCatDialogue
                                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}
                            >
                              {isCurrent && isPlaying ? (
                                <Pause className="w-3.5 h-3.5" />
                              ) : (
                                <Play className="w-3.5 h-3.5 ml-0.5" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{track.label}</div>
                              <div
                                className={`text-[10px] truncate ${isCurrent ? 'text-emerald-100' : 'text-slate-400'
                                  }`}
                              >
                                {track.filename}
                              </div>
                            </div>
                          </button>

                          <a
                            href={getDriveFileViewUrl(track.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Open ${track.filename} in Google Drive`}
                            className={`p-1.5 rounded-lg shrink-0 transition ${isCurrent
                                ? 'text-emerald-100 hover:text-white hover:bg-white/15'
                                : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Book 1 Dialogue 1, Dialogue 2 & Short Reading Transcript */}
                  {book1Dialogue && isScriptExpanded && (
                    <div className="mt-3.5 pt-3.5 border-t border-slate-200/80 dark:border-slate-700/80">
                      <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveScriptTab((prev) => ({ ...prev, [lesson.key]: 'd1' }))
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${scriptTab === 'd1'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                              }`}
                          >
                            對話一 (Dialogue 1)
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveScriptTab((prev) => ({ ...prev, [lesson.key]: 'd2' }))
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${scriptTab === 'd2'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                              }`}
                          >
                            對話二 (Dialogue 2)
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveScriptTab((prev) => ({ ...prev, [lesson.key]: 'reading' }))
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${scriptTab === 'reading'
                                ? 'bg-amber-600 text-white border-amber-600'
                                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                              }`}
                          >
                            短文 (Reading Passage)
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap">
                          {book1Dialogue.vocab.slice(0, 8).map((v) => (
                            <span
                              key={v}
                              className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-twkai font-bold text-slate-700 dark:text-slate-300"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>

                      {scriptTab === 'reading' ? (
                        <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                              📖 {book1Dialogue.reading.title}
                            </h4>
                            <button
                              type="button"
                              onClick={() => speakText(book1Dialogue.reading.text)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-[11px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Read Aloud</span>
                            </button>
                          </div>
                          <p className="text-sm font-twkai font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                            {book1Dialogue.reading.text}
                          </p>
                          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            {book1Dialogue.reading.pinyin}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                            {book1Dialogue.reading.eng}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          {(scriptTab === 'd1'
                            ? book1Dialogue.dialogue1
                            : book1Dialogue.dialogue2
                          ).map((line, lIdx) => (
                            <div
                              key={lIdx}
                              className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80"
                            >
                              <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold shrink-0">
                                {line.speaker}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-twkai font-bold text-slate-900 dark:text-slate-100">
                                  {line.zh}
                                </p>
                                <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  {line.py}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {line.en}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => speakText(line.zh)}
                                className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-400 hover:text-emerald-600 transition cursor-pointer shrink-0"
                                title="Read line aloud"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Sticky In-App Audio Player */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          {activeTrack ? (
            <>
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Volume2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                    B{activeTrack.lesson.book}·L{activeTrack.lesson.lesson}{' '}
                    <span className="font-twkai">{activeTrack.lesson.titleZh}</span> —{' '}
                    {activeTrack.track.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {activeTrack.track.filename}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-1 max-w-md">
                <audio
                  ref={audioRef}
                  key={activeTrack.track.id}
                  controls
                  src={getAudioProxyUrl(activeTrack.track.id)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-9"
                />
                <button
                  type="button"
                  onClick={() =>
                    setPlaybackRate((prev) => (prev === 1 ? 0.75 : prev === 0.75 ? 1.25 : 1))
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
                  title="Cycle playback speed"
                >
                  {playbackRate}x
                </button>
              </div>
            </>
          ) : (
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Headphones className="w-4 h-4 text-emerald-600" />
              <span>Select any Dialogue, Vocabulary, or Workbook MP3 track above to play it directly here.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
