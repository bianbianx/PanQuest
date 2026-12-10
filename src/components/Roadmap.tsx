/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Check, ArrowRight, Flame, Volume2, Star, PenTool, Bot, Layers, Trophy 
} from 'lucide-react';
import { LevelStage, UserProfile } from '../types';
import { soundEffects, speakText } from '../utils/audio';
import taiwanSceneryBanner from '../assets/images/taiwan_scenery_banner_1793890269302.jpg';

interface RoadmapProps {
  levels: LevelStage[];
  user: UserProfile;
  onSelectStage: (stage: LevelStage) => void;
  onWorldChange?: (world: 'school' | 'candy' | 'winter') => void;
  onOpenHanziPractice?: (char?: string) => void;
  onOpenAiTutor?: () => void;
  onOpenFlashcards?: () => void;
  onOpenQuestsView?: () => void;
}

export function Roadmap({
  levels,
  user,
  onSelectStage,
  onWorldChange,
  onOpenHanziPractice,
  onOpenAiTutor,
  onOpenFlashcards,
  onOpenQuestsView,
}: RoadmapProps) {
  const [bandFilter, setBandFilter] = useState<'all' | 'school' | 'candy' | 'winter'>('all');

  // Find index of current user level
  const userLevelIndex = Math.max(
    0,
    levels.findIndex((l) => l.id === user.level)
  );

  const handleStageClick = (stage: LevelStage) => {
    soundEffects.playPandaChirp();
    onSelectStage(stage);
  };

  const handleFilterChange = (filter: 'all' | 'school' | 'candy' | 'winter') => {
    setBandFilter(filter);
    soundEffects.playPandaChirp();
    if (filter !== 'all' && onWorldChange) {
      onWorldChange(filter);
    }
  };

  const filteredLevels = useMemo(() => {
    if (bandFilter === 'all') return levels;
    return levels.filter((lvl) => (lvl.world || 'school') === bandFilter);
  }, [levels, bandFilter]);

  const totalEarnedStars = useMemo(() => {
    return levels.reduce((acc, _, idx) => {
      if (idx < userLevelIndex) return acc + 3;
      if (idx === userLevelIndex) return acc + 1;
      return acc;
    }, 0);
  }, [levels, userLevelIndex]);

  const maxStars = levels.length * 3;

  // Track unit numbers for section headers
  let unitCounter = 0;

  return (
    <div
      id="roadmapContent"
      className="flex-1 w-full h-full overflow-y-auto overflow-x-hidden px-3 sm:px-6 md:px-8 py-5 sm:py-8 flex flex-col items-center select-none"
    >
      {/* Skip link for screen reader users */}
      <a
        href="#roadmapNodes"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold shadow-lg"
      >
        Skip to Learning Path Nodes
      </a>

      <div
        id="roadmapNodes"
        className="w-full max-w-2xl relative flex flex-col items-center pb-24 md:pb-16"
      >
        {/* Continuous Vertical Emerald Timeline Track */}
        <div
          className="absolute top-12 bottom-6 left-1/2 -translate-x-1/2 w-2.5 bg-emerald-200/80 dark:bg-emerald-900/40 rounded-full pointer-events-none z-0"
          aria-hidden="true"
        />

        {/* =================================================================== */}
        {/* HERO BANNER: UNIT 0 · FOUNDATIONS (竹林學堂 · Pinyin, Tones & Strokes) */}
        {/* =================================================================== */}
        <div className="w-full rounded-3xl overflow-hidden shadow-xl relative min-h-[195px] sm:min-h-[225px] flex flex-col justify-end p-5 sm:p-8 border border-slate-200/60 dark:border-slate-800 z-10 roadmap-card-pop-in">
          <img
            src={taiwanSceneryBanner}
            alt="Bamboo Forest Pavilion - Unit 0 Foundations"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/15" />

          <div className="relative z-10 flex flex-col items-start gap-2">
            <div className="flex items-center justify-between w-full gap-2 flex-wrap">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-black uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <span>🌱</span>
                  <span>UNIT 0 · FOUNDATIONS</span>
                </span>
                <span className="text-xs font-semibold text-slate-200 tracking-wide">
                  TOCFL Novice → C1
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 tabular-nums bg-slate-900/60 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/15">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{totalEarnedStars} / {maxStars}</span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
              <span className="font-twkai font-black mr-2">竹林學堂</span>
              <span>· Pinyin, Tones &amp; Strokes</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-200/95 max-w-xl leading-relaxed">
              Master the 4 Mandarin tones, basic character strokes (橫豎撇捺), and classroom etiquette.
            </p>
          </div>
        </div>

        {/* =================================================================== */}
        {/* INTERACTIVE BAND FILTER & MOBILE/TABLET QUICK LAUNCHERS             */}
        {/* =================================================================== */}
        <div className="w-full z-10 mt-4 flex flex-col gap-2.5">
          {/* Segmented TOCFL Level-Band Filter */}
          <div
            className="w-full p-1 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-4 gap-1"
            role="tablist"
            aria-label="Filter roadmap by TOCFL band"
          >
            <button
              type="button"
              role="tab"
              aria-selected={bandFilter === 'all'}
              onClick={() => handleFilterChange('all')}
              className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                bandFilter === 'all'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="sm:hidden">全部 ({levels.length})</span>
              <span className="hidden sm:inline">All Units ({levels.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={bandFilter === 'school'}
              onClick={() => handleFilterChange('school')}
              className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                bandFilter === 'school'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="sm:hidden">✏️ Nov–A1</span>
              <span className="hidden sm:inline">✏️ Novice–A1 (基礎)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={bandFilter === 'candy'}
              onClick={() => handleFilterChange('candy')}
              className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                bandFilter === 'candy'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="sm:hidden">🍬 A2–B1</span>
              <span className="hidden sm:inline">🍬 A2–B1 (進階難字)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={bandFilter === 'winter'}
              onClick={() => handleFilterChange('winter')}
              className={`min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                bandFilter === 'winter'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="sm:hidden">❄️ B1–C1</span>
              <span className="hidden sm:inline">❄️ B1–C1 (高階成語)</span>
            </button>
          </div>

          {/* Mobile & Tablet Quick Study Strip (Visible on < lg viewports where right sidebar is hidden) */}
          <div className="grid grid-cols-4 gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onOpenHanziPractice && onOpenHanziPractice('友')}
              className="min-h-[44px] px-2 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 transition cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="sm:hidden">練字</span>
              <span className="hidden sm:inline">練字 Write</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAiTutor && onOpenAiTutor()}
              className="min-h-[44px] px-2 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 transition cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>AI 導師</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenFlashcards && onOpenFlashcards()}
              className="min-h-[44px] px-2 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 transition cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="sm:hidden">字卡</span>
              <span className="hidden sm:inline">字卡 Cards</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenQuestsView && onOpenQuestsView()}
              aria-label="Open Daily Quests and Scholar League"
              className="min-h-[44px] px-2 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 transition cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="sm:hidden">任務榜</span>
              <span className="hidden sm:inline">任務 Quests</span>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* SEQUENTIAL TIMELINE OF UNITS & STAGES                               */}
        {/* =================================================================== */}
        <div className="w-full flex flex-col items-center gap-6 sm:gap-7 mt-6 relative z-10">
          {filteredLevels.map((stage, idx) => {
            const globalIdx = levels.findIndex((g) => g.id === stage.id);
            const isCompleted = globalIdx < userLevelIndex;
            const isActive = globalIdx === userLevelIndex;
            const isLocked = globalIdx > userLevelIndex;

            const prevStage = idx > 0 ? filteredLevels[idx - 1] : null;
            const isNewSection =
              (bandFilter === 'all' && idx > 0 && stage.section !== prevStage?.section) ||
              (bandFilter !== 'all' && (idx === 0 || stage.section !== prevStage?.section));

            if (isNewSection) {
              unitCounter += 1;
            }

            const previewWords = stage.words.slice(0, 3);
            const remainingWordsCount = Math.max(0, stage.words.length - 3) + 7;

            return (
              <React.Fragment key={stage.id}>
                {/* Section / Unit Header Banner */}
                {isNewSection && (
                  <div
                    className="w-full rounded-2xl bg-gradient-to-r from-[#0d4a3e] via-[#0f3d36] to-[#0f292a] text-white px-4 py-3.5 sm:px-6 sm:py-5 flex items-center justify-between gap-3 shadow-lg border border-emerald-700/40 relative overflow-hidden roadmap-card-pop-in"
                    style={{ animationDelay: `${Math.min(idx * 40, 400)}ms` }}
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 relative z-10 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-800/80 border border-emerald-500/40 flex items-center justify-center font-bold text-xs sm:text-sm text-emerald-100 shrink-0 shadow-inner tabular-nums">
                        {unitCounter}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block">
                          {stage.section}
                        </span>
                        <h3 className="text-xs sm:text-base font-bold text-white truncate mt-0.5">
                          {(() => {
                            const raw = stage.sectionSub || stage.ref;
                            const match = raw.match(/^(.*?)\s*(\(.*?\))$/);
                            if (match) {
                              return (
                                <>
                                  <span className="font-twkai font-black mr-1.5">{match[1]}</span>
                                  <span className="text-emerald-200/90 font-bold">{match[2]}</span>
                                </>
                              );
                            }
                            return <span>{raw}</span>;
                          })()}
                        </h3>
                      </div>
                    </div>

                    <div className="relative z-10 shrink-0">
                      <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-emerald-950/90 border border-emerald-600/50 text-emerald-300 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-xs whitespace-nowrap">
                        <span>Lesson Trail</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                )}

                {/* Stage Node + Stage Card Row */}
                <div
                  className="w-full max-w-xl flex items-center gap-3.5 sm:gap-6 relative z-10 roadmap-card-pop-in"
                  style={{ animationDelay: `${Math.min((idx + 1) * 45, 450)}ms` }}
                >
                  {/* Left: Tactile 3D Rounded Square Node */}
                  <div className="relative shrink-0 flex flex-col items-center">
                    {isActive && (
                      <span className="absolute -top-3 z-20 px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm border border-amber-200 whitespace-nowrap">
                        START
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleStageClick(stage)}
                      aria-label={`${stage.name}: ${stage.title}`}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-[22px] sm:rounded-[24px] flex items-center justify-center text-2xl sm:text-3xl transition-transform duration-150 cursor-pointer active:translate-y-1 ${
                        isActive
                          ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-4 border-amber-200/90 shadow-[0_6px_0_#d97706] hover:scale-105'
                          : isCompleted
                          ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-4 border-emerald-200 shadow-[0_6px_0_#047857] text-white hover:scale-105'
                          : 'bg-white dark:bg-slate-800 border-4 border-slate-200 dark:border-slate-700 shadow-[0_6px_0_#cbd5e1] dark:shadow-[0_6px_0_#1e293b] hover:border-emerald-300 hover:scale-105'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3] text-white" />
                      ) : (
                        <span>{stage.icon}</span>
                      )}
                    </button>

                    {/* 3-Star Progress Crown Below Node */}
                    <div className="flex items-center gap-0.5 mt-2">
                      <Star
                        className={`w-3 h-3 ${
                          isCompleted || isActive
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                      <Star
                        className={`w-3.5 h-3.5 -mt-0.5 ${
                          isCompleted
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                      <Star
                        className={`w-3 h-3 ${
                          isCompleted
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Right: Stage Detail Card */}
                  <div
                    onClick={() => handleStageClick(stage)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleStageClick(stage);
                      }
                    }}
                    className={`flex-1 min-w-0 rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer text-left ${
                      isActive
                        ? 'bg-amber-50/80 dark:bg-slate-900 border-amber-300 dark:border-amber-500/70 shadow-sm hover:shadow-md'
                        : isCompleted
                        ? 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-800/60 shadow-xs hover:shadow-md'
                        : 'bg-white/95 dark:bg-slate-900/95 border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md'
                    }`}
                  >
                    {/* Card Top Metadata Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap min-w-0">
                        <span
                          className={`text-[11px] font-black uppercase tracking-wider ${
                            isActive
                              ? 'text-amber-800 dark:text-amber-400'
                              : isCompleted
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {stage.name}
                        </span>

                        {stage.difficultyLabel && (
                          <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                            <span aria-hidden="true">·</span>
                            <Flame className="w-3 h-3 text-rose-500 shrink-0" />
                            <span className="truncate">{stage.difficultyLabel}</span>
                          </span>
                        )}
                      </div>

                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0 tabular-nums">
                        +100 XP
                      </span>
                    </div>

                    {/* Stage Title */}
                    <h4 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                      {stage.title}
                    </h4>

                    {/* Interactive Click-to-Pronounce Vocabulary Chips Row */}
                    <div className="flex items-center flex-wrap gap-1.5 mt-2.5">
                      {previewWords.map((w) => (
                        <button
                          key={w.char}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(w.char);
                          }}
                          title={`Pronounce ${w.char} (${w.pinyin} - ${w.eng})`}
                          className="px-2.5 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs font-twkai font-semibold text-slate-700 dark:text-slate-200 shadow-2xs transition cursor-pointer flex items-center gap-1"
                        >
                          <span>{w.char}</span>
                        </button>
                      ))}
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-medium ml-1 tabular-nums">
                        +{remainingWordsCount} more
                      </span>
                    </div>

                    {/* Card Footer Action Row */}
                    <div
                      className={`mt-3.5 pt-2.5 border-t flex items-center justify-between text-xs font-bold ${
                        isActive
                          ? 'border-amber-200/60 dark:border-amber-800/40 text-amber-700 dark:text-amber-400'
                          : isCompleted
                          ? 'border-slate-100 dark:border-slate-800 text-emerald-600 dark:text-emerald-400'
                          : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span>
                        {isActive
                          ? 'Start Lesson Now'
                          : isCompleted
                          ? 'Review Completed Lesson'
                          : isLocked
                          ? 'Preview & Study Lesson'
                          : 'Start Lesson Now'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
