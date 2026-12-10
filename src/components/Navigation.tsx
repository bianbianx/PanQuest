import React from 'react';
import { 
  BookOpen, Bot, Layers, Settings, BookMarked, HelpCircle, PenTool, Trophy, Headphones 
} from 'lucide-react';

interface NavigationProps {
  activeView: 'roadmap' | 'hanzi' | 'quests';
  onOpenAiTutor: () => void;
  onOpenFlashcards: () => void;
  onOpenDictionary: () => void;
  onOpenAudioLibrary: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
  onGoHome: () => void;
  onOpenHanzi: () => void;
  onOpenQuests: () => void;
}

export function Navigation({
  activeView,
  onOpenAiTutor,
  onOpenFlashcards,
  onOpenDictionary,
  onOpenAudioLibrary,
  onOpenSettings,
  onOpenShortcuts,
  onGoHome,
  onOpenHanzi,
  onOpenQuests,
}: NavigationProps) {
  return (
    <>
      {/* Desktop & Tablet Left Sidebar Dock */}
      <aside
        className="hidden md:flex w-20 flex-col items-center justify-between py-5 px-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-r border-slate-200 dark:border-slate-800 z-30 shadow-xs shrink-0"
        aria-label="Main Application Navigation"
      >
        {/* Brand Logo / Home */}
        <div className="flex flex-col items-center gap-4 w-full">
          <button
            type="button"
            onClick={onGoHome}
            className={`w-12 h-12 rounded-2xl font-twkai font-black text-2xl flex items-center justify-center shadow-md transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              activeView === 'roadmap'
                ? 'bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-emerald-500/25 scale-105'
                : 'bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50'
            }`}
            title="TOCFL Learning Map - Return to Roadmap"
            aria-label="TOCFL Learning Map Home"
          >
            華
          </button>
        </div>

        {/* Center Primary Tools Navigation */}
        <nav className="flex flex-col items-center gap-2.5 w-full" aria-label="Learning Tools">
          {/* Hanzi Writing Practice */}
          <button
            type="button"
            onClick={onOpenHanzi}
            className={`group flex flex-col items-center justify-center w-15 h-14 rounded-2xl transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              activeView === 'hanzi'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
            title="Hanzi Stroke Practice"
            aria-label="Open Hanzi Writing Practice"
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
              activeView === 'hanzi'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-500/10 group-hover:bg-emerald-500 group-hover:text-white'
            }`}>
              <PenTool className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">Hanzi</span>
          </button>

          {/* Quests & League (Visible on Tablet md..lg where right sidebar is hidden) */}
          <button
            type="button"
            onClick={onOpenQuests}
            className={`lg:hidden group flex flex-col items-center justify-center w-15 h-14 rounded-2xl transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              activeView === 'quests'
                ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-amber-600 hover:bg-amber-50'
            }`}
            title="Daily Quests & Leaderboard"
            aria-label="Open Daily Quests and Leaderboard"
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
              activeView === 'quests'
                ? 'bg-amber-500 text-white'
                : 'bg-amber-500/10 group-hover:bg-amber-500 group-hover:text-white'
            }`}>
              <Trophy className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">Quests</span>
          </button>

          {/* AI Tutor */}
          <button
            type="button"
            onClick={onOpenAiTutor}
            className="group flex flex-col items-center justify-center w-15 h-14 rounded-2xl text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="AI Study Tutor (Press A)"
            aria-label="Open AI Study Tutor"
          >
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <Bot className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">AI Tutor</span>
          </button>

          {/* Flashcards */}
          <button
            type="button"
            onClick={onOpenFlashcards}
            className="group flex flex-col items-center justify-center w-15 h-14 rounded-2xl text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="Vocabulary Flashcards (Press F)"
            aria-label="Open Vocabulary Flashcards"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">Flashcards</span>
          </button>

          {/* Dictionary */}
          <button
            type="button"
            onClick={onOpenDictionary}
            className="group flex flex-col items-center justify-center w-15 h-14 rounded-2xl text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="TOCFL Dictionary (Press D)"
            aria-label="Open TOCFL Chinese Dictionary"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">Dictionary</span>
          </button>

          {/* Official Books 1-5 Audio Library */}
          <button
            type="button"
            onClick={onOpenAudioLibrary}
            className="group flex flex-col items-center justify-center w-15 h-14 rounded-2xl text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="Modern Chinese Books 1–5 Official Audio (Press M)"
            aria-label="Open Modern Chinese Books 1 to 5 Official Audio Library"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <Headphones className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">Audio</span>
          </button>
        </nav>

        {/* Bottom Utility Navigation */}
        <div className="flex flex-col items-center gap-2 w-full pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onOpenShortcuts}
            className="p-2.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="Keyboard Shortcuts & Accessibility Guide (Press ?)"
            aria-label="Keyboard Shortcuts and Accessibility Guide"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="p-2.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
            title="Settings & Accessibility Options (Press S)"
            aria-label="Settings and Accessibility Options"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (5 Ergonomic Thumb-Zone Tabs >= 48px) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-30 grid grid-cols-5 items-center px-1 shadow-lg"
        aria-label="Mobile Navigation Bar"
      >
        <button
          type="button"
          onClick={onGoHome}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition cursor-pointer ${
            activeView === 'roadmap'
              ? 'text-emerald-600 dark:text-emerald-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
          }`}
          aria-label="Roadmap Home"
        >
          <BookMarked className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 whitespace-nowrap">Map 路線</span>
        </button>

        <button
          type="button"
          onClick={onOpenHanzi}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition cursor-pointer ${
            activeView === 'hanzi'
              ? 'text-emerald-600 dark:text-emerald-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
          }`}
          aria-label="Hanzi Practice"
        >
          <PenTool className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 whitespace-nowrap">Write 練字</span>
        </button>

        <button
          type="button"
          onClick={onOpenAiTutor}
          className="min-h-[48px] flex flex-col items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition cursor-pointer"
          aria-label="AI Tutor"
        >
          <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 whitespace-nowrap">
            AI 導師
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenQuests}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition cursor-pointer ${
            activeView === 'quests'
              ? 'text-amber-600 dark:text-amber-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-amber-600'
          }`}
          aria-label="Daily Quests and Leaderboard"
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 whitespace-nowrap">Quests 任務</span>
        </button>

        <button
          type="button"
          onClick={onOpenFlashcards}
          className="min-h-[48px] flex flex-col items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-emerald-600 transition cursor-pointer"
          aria-label="Flashcards"
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 whitespace-nowrap">Cards 字卡</span>
        </button>
      </nav>
    </>
  );
}
