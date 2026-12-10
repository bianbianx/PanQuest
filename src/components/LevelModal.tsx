import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Volume2,
  BookOpen,
  Layers,
  Award,
  PenTool,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Pause,
  Headphones,
} from 'lucide-react';
import { LevelStage, WordItem } from '../types';
import { HanziPractice } from './HanziPractice';
import { speakText } from '../utils/audio';
import {
  getStageMatchedAudio,
  getAudioProxyUrl,
  getDriveFileViewUrl,
  ModernChineseTrack,
} from '../data/modernChineseAudio';
import { getBook1LessonDialogue } from '../data/modernChineseBook1Dialogues';

interface LevelModalProps {
  stage: LevelStage;
  isOpen: boolean;
  onClose: () => void;
  onStartQuiz: () => void;
  onPrevStage?: () => void;
  onNextStage?: () => void;
  onCharacterMastered?: (char: string) => void;
  onOpenAudioLibrary?: (book: 1 | 2 | 3 | 4 | 5, lessonKey?: string) => void;
}

export function LevelModal({
  stage,
  isOpen,
  onClose,
  onStartQuiz,
  onPrevStage,
  onNextStage,
  onCharacterMastered,
  onOpenAudioLibrary,
}: LevelModalProps) {
  const [activeTab, setActiveTab] = useState<'dialogue' | 'vocab' | 'quiz' | 'hanzi'>('dialogue');
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(stage.words[0] || null);
  const [targetHanziChar, setTargetHanziChar] = useState<string>('');
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isPlayingTrack, setIsPlayingTrack] = useState<boolean>(false);
  const [trackGroup, setTrackGroup] = useState<'featured' | 'dialogue' | 'vocab' | 'other'>('featured');
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [selectedBook1LessonKey, setSelectedBook1LessonKey] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const matchedAudio = useMemo(() => getStageMatchedAudio(stage.id), [stage.id]);
  const matchedBook1Dialogues = useMemo(() => {
    if (!matchedAudio) return [];
    const allLessons = [matchedAudio.primaryLesson, ...matchedAudio.relatedLessons];
    const seen = new Set<string>();
    const list = [];
    for (const l of allLessons) {
      if (l.book === 1 && !seen.has(l.key)) {
        seen.add(l.key);
        const found = getBook1LessonDialogue(l.key);
        if (found) list.push(found);
      }
    }
    return list;
  }, [matchedAudio]);

  useEffect(() => {
    setSelectedBook1LessonKey(matchedBook1Dialogues[0]?.key || null);
  }, [matchedBook1Dialogues]);

  useEffect(() => {
    setSelectedWord(stage.words[0] || null);
    if ((stage.dialogue && stage.dialogue.length > 0) || stage.story) {
      setActiveTab('dialogue');
    } else {
      setActiveTab('vocab');
    }
    setTrackGroup('featured');
    setIsPlayingTrack(false);
    if (matchedAudio) {
      const initialTrack =
        matchedAudio.featuredTracks[0] ||
        matchedAudio.dialogueTracks[0] ||
        matchedAudio.vocabTracks[0] ||
        null;
      setActiveTrackId(initialTrack?.id || null);
    } else {
      setActiveTrackId(null);
    }
  }, [stage, matchedAudio]);

  useEffect(() => {
    if (!isOpen && audioRef.current) {
      audioRef.current.pause();
      setIsPlayingTrack(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeTrackId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allStageTracks = matchedAudio
    ? [
        ...matchedAudio.featuredTracks,
        ...matchedAudio.dialogueTracks,
        ...matchedAudio.vocabTracks,
        ...matchedAudio.otherTracks,
      ]
    : [];
  const activeTrackObj = allStageTracks.find((t) => t.id === activeTrackId) || null;

  const displayedTracks = matchedAudio
    ? trackGroup === 'featured'
      ? matchedAudio.featuredTracks
      : trackGroup === 'dialogue'
      ? matchedAudio.dialogueTracks
      : trackGroup === 'vocab'
      ? matchedAudio.vocabTracks
      : matchedAudio.otherTracks
    : [];

  const handleSelectTrack = (track: ModernChineseTrack) => {
    if (activeTrackId === track.id && audioRef.current) {
      if (isPlayingTrack) {
        audioRef.current.pause();
        setIsPlayingTrack(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlayingTrack(true);
      }
      return;
    }

    setActiveTrackId(track.id);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.playbackRate = playbackRate;
        audioRef.current.play().catch(() => {});
        setIsPlayingTrack(true);
      }
    }, 30);
  };

  const handlePlayAll = () => {
    let fullText = '';
    if (stage.dialogue && stage.dialogue.length > 0) {
      fullText = stage.dialogue.map((d) => `${d.speaker}說：${d.zh}`).join('。 ');
    }
    if (stage.story) {
      fullText += ' ' + stage.story.text;
    }
    if (!fullText && stage.words.length > 0) {
      fullText = stage.words.map((w) => w.char).join('，');
    }
    speakText(fullText);
  };

  const jumpToHanziChar = (char: string) => {
    setTargetHanziChar(char);
    setActiveTab('hanzi');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalLevelTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Floating Left Stage Navigation Arrow */}
      {onPrevStage && (
        <button
          type="button"
          onClick={onPrevStage}
          className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-slate-800/95 border-2 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-50 focus-visible:ring-4 focus-visible:ring-emerald-500"
          title="Previous Stage (Left Arrow)"
          aria-label="Navigate to previous stage"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Floating Right Stage Navigation Arrow */}
      {onNextStage && (
        <button
          type="button"
          onClick={onNextStage}
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-slate-800/95 border-2 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-50 focus-visible:ring-4 focus-visible:ring-emerald-500"
          title="Next Stage (Right Arrow)"
          aria-label="Navigate to next stage"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Main Modal Card */}
      <div
        className="w-full max-w-4xl h-[90vh] max-h-[720px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{stage.icon}</span>
              <h2 id="modalLevelTitle" className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-display">
                {stage.name}: {stage.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {stage.ref}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="Close modal (Esc)"
            aria-label="Close stage portal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 flex-shrink-0" role="tablist">
          {((stage.dialogue && stage.dialogue.length > 0) || stage.story) && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'dialogue'}
              onClick={() => setActiveTab('dialogue')}
              className={`flex items-center gap-2 py-3 px-3 text-sm font-bold border-b-2 transition-all ${
                activeTab === 'dialogue'
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Dialogue & Story</span>
            </button>
          )}

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vocab'}
            onClick={() => setActiveTab('vocab')}
            className={`flex items-center gap-2 py-3 px-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'vocab'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Vocabulary ({stage.words.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 py-3 px-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'quiz'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Practice Quiz</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hanzi'}
            onClick={() => setActiveTab('hanzi')}
            className={`flex items-center gap-2 py-3 px-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'hanzi'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Hanzi Writing</span>
          </button>
        </div>

        {/* Tab Body Contents */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* TAB 1: DIALOGUE & STORY */}
          {activeTab === 'dialogue' && (
            <div className="flex flex-col gap-6" role="tabpanel" aria-label="Dialogue and Story">
              {/* Matched Official Audio Listening Center */}
              <div className="flex flex-col gap-3.5 p-4 bg-emerald-50/70 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          Matched Audio ·{' '}
                          {matchedAudio
                            ? `Book ${matchedAudio.primaryLesson.book} Lesson ${matchedAudio.primaryLesson.lesson}`
                            : 'Audio Listening Center'}
                        </h3>
                        {matchedAudio && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 text-[11px] font-twkai font-bold">
                            {matchedAudio.primaryLesson.titleZh}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {matchedAudio?.matchNote ||
                          'Authentic Mandarin pronunciation for dialogues & readings'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <button
                      type="button"
                      onClick={handlePlayAll}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                      aria-label="Read dialogue and story aloud"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Read Aloud</span>
                    </button>

                    <a
                      href={matchedAudio?.folderUrl || stage.officialAudio || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                      aria-label="Open official audio recordings in Google Drive"
                    >
                      <span>Drive Folder</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {onOpenAudioLibrary && matchedAudio && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAudioLibrary(
                            matchedAudio.primaryLesson.book,
                            matchedAudio.primaryLesson.key
                          )
                        }
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 hover:bg-amber-100 text-xs font-bold text-amber-800 dark:text-amber-300 transition-colors cursor-pointer"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>Books 1–5</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Matched Official TKU Track Switcher & Player */}
                {matchedAudio && (
                  <div className="pt-3 border-t border-emerald-200/70 dark:border-emerald-800/50 space-y-2.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(
                        [
                          {
                            id: 'featured',
                            label: `Matched Tracks (${matchedAudio.featuredTracks.length})`,
                          },
                          {
                            id: 'dialogue',
                            label: `Dialogues & Readings (${matchedAudio.dialogueTracks.length})`,
                          },
                          {
                            id: 'vocab',
                            label: `Vocabularies (${matchedAudio.vocabTracks.length})`,
                          },
                          {
                            id: 'other',
                            label: `Workbook & Reviews (${matchedAudio.otherTracks.length})`,
                          },
                        ] as const
                      )
                        .filter((g) => {
                          if (g.id === 'featured') return matchedAudio.featuredTracks.length > 0;
                          if (g.id === 'dialogue') return matchedAudio.dialogueTracks.length > 0;
                          if (g.id === 'vocab') return matchedAudio.vocabTracks.length > 0;
                          return matchedAudio.otherTracks.length > 0;
                        })
                        .map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setTrackGroup(g.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                              trackGroup === g.id
                                ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {displayedTracks.map((t) => {
                        const isSelected = activeTrackId === t.id;
                        return (
                          <div
                            key={`${trackGroup}-${t.id}`}
                            className={`flex items-center rounded-xl border text-xs font-bold transition ${
                              isSelected
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectTrack(t)}
                              className="flex items-center gap-1.5 px-2.5 py-1.5 cursor-pointer"
                            >
                              {isSelected && isPlayingTrack ? (
                                <Pause className="w-3.5 h-3.5" />
                              ) : (
                                <Play className="w-3.5 h-3.5" />
                              )}
                              <span>{t.label}</span>
                              <span
                                className={`text-[10px] ${
                                  isSelected ? 'text-emerald-100' : 'text-slate-400'
                                }`}
                              >
                                ({t.filename.replace('.mp3', '')})
                              </span>
                            </button>
                            <a
                              href={getDriveFileViewUrl(t.id)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Open ${t.filename} in Google Drive`}
                              className={`pr-2 pl-1 py-1.5 ${
                                isSelected
                                  ? 'text-emerald-100 hover:text-white'
                                  : 'text-slate-400 hover:text-emerald-600'
                              }`}
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        );
                      })}
                    </div>

                    {activeTrackObj && (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700">
                        <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 shrink-0 px-1">
                          Now Playing: {activeTrackObj.filename}
                        </div>
                        <audio
                          ref={audioRef}
                          key={activeTrackObj.id}
                          controls
                          src={getAudioProxyUrl(activeTrackObj.id)}
                          onPlay={() => setIsPlayingTrack(true)}
                          onPause={() => setIsPlayingTrack(false)}
                          onEnded={() => setIsPlayingTrack(false)}
                          className="flex-1 h-8 w-full"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setPlaybackRate((prev) =>
                              prev === 1 ? 0.75 : prev === 0.75 ? 1.25 : 1
                            )
                          }
                          className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
                          title="Playback speed"
                        >
                          {playbackRate}x
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dialogue Lines */}
              {stage.dialogue && stage.dialogue.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Lesson Dialogue (對話)
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    {stage.dialogue.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-300 transition-colors"
                      >
                        <div className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold whitespace-nowrap">
                          {line.speaker}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-bold text-slate-900 dark:text-slate-100 font-twkai">
                            {line.zh}
                          </p>
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                            {line.py}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {line.en}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(line.zh)}
                          className="p-1.5 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-950/80 text-slate-400 hover:text-emerald-600 transition-colors"
                          title={`Listen to ${line.speaker}'s line`}
                          aria-label={`Pronounce: ${line.zh}`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Story / Reading */}
              {stage.story && (
                <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-amber-900 dark:text-amber-200 font-display">
                      📖 {stage.story.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakText(stage.story!.text)}
                      className="flex items-center gap-1 px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-xs font-bold text-amber-800 dark:text-amber-300 shadow-sm"
                      aria-label="Listen to story reading"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <p className="text-lg font-twkai font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {stage.story.text}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {stage.story.pinyin}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                    {stage.story.eng}
                  </p>
                </div>
              )}

              {/* Official Modern Chinese Book 1 Dialogues (對話一 & 對話二 & 短文) */}
              {matchedBook1Dialogues.length > 0 && (
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-emerald-200 dark:border-emerald-800/60 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                        <span>📚 《時代華語 第一冊》官方課文對話 (Modern Chinese Book 1 Dialogues)</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Complete Dialogue 1 (對話一), Dialogue 2 (對話二), and Short Reading (短文) from TKU Modern Chinese Book 1
                      </p>
                    </div>
                    {matchedBook1Dialogues.length > 1 && (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {matchedBook1Dialogues.map((b1) => (
                          <button
                            key={b1.key}
                            type="button"
                            onClick={() => setSelectedBook1LessonKey(b1.key)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                              selectedBook1LessonKey === b1.key
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            L{b1.lesson} · {b1.titleZh.replace(/^第.*?課\s*/, '')}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {(() => {
                    const activeB1 =
                      matchedBook1Dialogues.find((d) => d.key === selectedBook1LessonKey) ||
                      matchedBook1Dialogues[0];
                    if (!activeB1) return null;
                    return (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {/* Dialogue 1 */}
                          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                {activeB1.titleZh} · 對話一 (Dialogue 1)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  speakText(activeB1.dialogue1.map((l) => l.zh).join(' '))
                                }
                                className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Play All</span>
                              </button>
                            </div>
                            {activeB1.dialogue1.map((line, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0"
                              >
                                <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold shrink-0">
                                  {line.speaker}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-twkai font-bold text-slate-900 dark:text-slate-100">
                                    {line.zh}
                                  </p>
                                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                                    {line.py}
                                  </p>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                    {line.en}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakText(line.zh)}
                                  className="p-1 text-slate-400 hover:text-emerald-600 cursor-pointer"
                                  title="Listen"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Dialogue 2 */}
                          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                {activeB1.titleZh} · 對話二 (Dialogue 2)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  speakText(activeB1.dialogue2.map((l) => l.zh).join(' '))
                                }
                                className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Play All</span>
                              </button>
                            </div>
                            {activeB1.dialogue2.map((line, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0"
                              >
                                <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold shrink-0">
                                  {line.speaker}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-twkai font-bold text-slate-900 dark:text-slate-100">
                                    {line.zh}
                                  </p>
                                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                                    {line.py}
                                  </p>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                    {line.en}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakText(line.zh)}
                                  className="p-1 text-slate-400 hover:text-emerald-600 cursor-pointer"
                                  title="Listen"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Short Reading Passage */}
                        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/60 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                              📖 短文 (Short Reading): {activeB1.reading.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakText(activeB1.reading.text)}
                              className="text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Read Aloud</span>
                            </button>
                          </div>
                          <p className="text-sm font-twkai font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                            {activeB1.reading.text}
                          </p>
                          <p className="text-xs text-emerald-700 dark:text-emerald-400">
                            {activeB1.reading.pinyin}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                            {activeB1.reading.eng}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VOCABULARY LIST & DETAILS */}
          {activeTab === 'vocab' && (
            <div className="flex flex-col gap-4 h-full" role="tabpanel" aria-label="Vocabulary list and details">
              {matchedAudio && matchedAudio.vocabTracks.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 shrink-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                      Official Vocabulary Audio (生詞錄音):
                    </span>
                    {matchedAudio.vocabTracks.map((vt) => {
                      const isSel = activeTrackId === vt.id;
                      return (
                        <button
                          key={vt.id}
                          type="button"
                          onClick={() => handleSelectTrack(vt)}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                            isSel
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-amber-200 dark:border-slate-700 hover:border-emerald-400'
                          }`}
                        >
                          {isSel && isPlayingTrack ? (
                            <Pause className="w-3 h-3" />
                          ) : (
                            <Play className="w-3 h-3" />
                          )}
                          <span>{vt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {activeTrackObj && (
                    <audio
                      ref={audioRef}
                      key={`vocab-${activeTrackObj.id}`}
                      controls
                      src={getAudioProxyUrl(activeTrackObj.id)}
                      onPlay={() => setIsPlayingTrack(true)}
                      onPause={() => setIsPlayingTrack(false)}
                      onEnded={() => setIsPlayingTrack(false)}
                      className="h-8 sm:w-64"
                    />
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 min-h-0">
              {/* Left word list */}
              <div className="md:col-span-5 flex flex-col gap-1.5 overflow-y-auto max-h-[420px] pr-1">
                {stage.words.map((w, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedWord(w)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      selectedWord?.char === w.char
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 shadow-sm'
                        : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-emerald-300'
                    }`}
                  >
                    <div>
                      <span className="font-twkai font-bold text-lg text-slate-900 dark:text-slate-100">
                        {w.char}
                      </span>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {w.pinyin}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {w.pos}
                    </span>
                  </button>
                ))}
              </div>

              {/* Right details card */}
              <div className="md:col-span-7 flex flex-col gap-4 bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/80">
                {selectedWord ? (
                  <>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-3xl font-twkai font-black text-slate-900 dark:text-slate-100">
                          {selectedWord.char}
                        </h3>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                          {selectedWord.pinyin}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(selectedWord.char)}
                        className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                        title="Listen pronunciation"
                        aria-label={`Pronounce ${selectedWord.char}`}
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        English Definition
                      </span>
                      <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                        {selectedWord.eng}
                      </p>
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                        Example Sentence
                      </span>
                      <div className="p-3 bg-white dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-1">
                        <p className="text-base font-twkai font-bold text-slate-900 dark:text-slate-100">
                          {selectedWord.exZh}
                        </p>
                        {selectedWord.exPy && (
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            {selectedWord.exPy}
                          </p>
                        )}
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {selectedWord.exEn}
                        </p>
                      </div>
                    </div>

                    {/* Quick jump to Hanzi Practice */}
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        Practice Character Strokes
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(selectedWord.char)
                          .filter((ch) => /[\u4e00-\u9fa5]/.test(ch))
                          .map((ch, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => jumpToHanziChar(ch)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-600 hover:text-white text-emerald-800 dark:text-emerald-200 text-xs font-bold transition-all"
                              aria-label={`Practice writing stroke order for character ${ch}`}
                            >
                              ✍️ Practice "{ch}"
                            </button>
                          ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-400">
                    <p>Select a vocabulary item from the list to view its details.</p>
                  </div>
                )}
              </div>
              </div>
            </div>
          )}

          {/* TAB 3: QUIZ LAUNCHER */}
          {activeTab === 'quiz' && (
            <div className="flex flex-col items-center justify-center text-center py-8 px-4 max-w-md mx-auto" role="tabpanel" aria-label="Practice quiz launcher">
              <div className="w-20 h-20 rounded-3xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-4xl mb-4 shadow-lg shadow-emerald-500/10">
                🎮
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-display">
                Level Quiz Challenge
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Test your comprehension of the characters, pinyin, and sentences for <strong>{stage.name}</strong>.
                Pass this challenge to unlock the next stage on your path!
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 my-6">
                <div className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  📋 10 Questions (🎧 Listening & 📖 Reading)
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/50 text-xs font-bold text-red-600 dark:text-red-400">
                  ❤️ 3 Lives
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-xs font-bold text-amber-700 dark:text-amber-400">
                  🔥 +50 XP
                </div>
              </div>

              <button
                type="button"
                onClick={onStartQuiz}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-base shadow-lg shadow-emerald-600/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                aria-label={`Start ${stage.name} Level Quiz`}
              >
                Launch Stage Quiz
              </button>
            </div>
          )}

          {/* TAB 4: HANZI PRACTICE */}
          {activeTab === 'hanzi' && (
            <div role="tabpanel" aria-label="Hanzi handwriting practice tab" className="h-full">
              <HanziPractice
                currentStage={stage}
                initialChar={targetHanziChar}
                onCharacterMastered={onCharacterMastered}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
