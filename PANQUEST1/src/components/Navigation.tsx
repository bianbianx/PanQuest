import React from 'react';
import { 
  Compass, PenTool, Layers, Bot, BookOpen, Headphones, Trophy, Keyboard, Settings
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
        className="hidden md:flex w-60 flex-col justify-between py-6 px-4 bg-white dark:bg-slate-900 border-r-2 border-slate-200 dark:border-slate-800 z-30 shrink-0 font-feather select-none overflow-y-auto"
        aria-label="Main Application Navigation"
      >
        <div className="flex flex-col gap-2 w-full">
          {/* 1. Learn (Roadmap) */}
          <button
            type="button"
            onClick={onGoHome}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 ${
              activeView === 'roadmap'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-600 dark:text-emerald-400 border-b-4'
                : 'border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Compass className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>LEARN</span>
          </button>

          {/* 2. Hanzi Writing */}
          <button
            type="button"
            onClick={onOpenHanzi}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 ${
              activeView === 'hanzi'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-600 dark:text-emerald-400 border-b-4'
                : 'border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <PenTool className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>PRACTICE</span>
          </button>

          {/* 3. Daily Quests / Leaderboard */}
          <button
            type="button"
            onClick={onOpenQuests}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 ${
              activeView === 'quests'
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-600 dark:text-amber-400 border-b-4'
                : 'border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Trophy className="w-5 h-5 shrink-0 text-amber-500" />
            <span>QUESTS</span>
          </button>

          {/* 4. Flashcards */}
          <button
            type="button"
            onClick={onOpenFlashcards}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Layers className="w-5 h-5 shrink-0 text-blue-500" />
            <span>FLASHCARDS</span>
          </button>

          {/* 5. AI Coach */}
          <button
            type="button"
            onClick={onOpenAiTutor}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Bot className="w-5 h-5 shrink-0 text-purple-500" />
            <span>AI TUTOR</span>
          </button>

          {/* 6. Dictionary */}
          <button
            type="button"
            onClick={onOpenDictionary}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="w-5 h-5 shrink-0 text-teal-500" />
            <span>DICTIONARY</span>
          </button>

          {/* 7. Textbook Audio Library */}
          <button
            type="button"
            onClick={onOpenAudioLibrary}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Headphones className="w-5 h-5 shrink-0 text-rose-500" />
            <span>AUDIO LAB</span>
          </button>
        </div>

        {/* Bottom Utility Tools */}
        <div className="w-full border-t-2 border-slate-100 dark:border-slate-800 pt-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={onOpenShortcuts}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl font-bold text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all cursor-pointer"
          >
            <Keyboard className="w-4 h-4" />
            <span>Shortcuts</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl font-bold text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t-2 border-slate-200 dark:border-slate-800 flex items-center justify-around py-2 px-1 shadow-lg"
        aria-label="Mobile Navigation"
      >
        <button
          type="button"
          onClick={onGoHome}
          className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-black ${
            activeView === 'roadmap' ? 'text-emerald-500' : 'text-slate-400'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">LEARN</span>
        </button>

        <button
          type="button"
          onClick={onOpenHanzi}
          className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-black ${
            activeView === 'hanzi' ? 'text-emerald-500' : 'text-slate-400'
          }`}
        >
          <PenTool className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">PRACTICE</span>
        </button>

        <button
          type="button"
          onClick={onOpenQuests}
          className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-black ${
            activeView === 'quests' ? 'text-amber-500' : 'text-slate-400'
          }`}
        >
          <Trophy className="w-5 h-5 text-amber-500" />
          <span className="text-[10px] mt-0.5">QUESTS</span>
        </button>

        <button
          type="button"
          onClick={onOpenFlashcards}
          className="flex flex-col items-center justify-center p-2 rounded-xl text-xs font-black text-slate-400"
        >
          <Layers className="w-5 h-5 text-blue-500" />
          <span className="text-[10px] mt-0.5">CARDS</span>
        </button>

        <button
          type="button"
          onClick={onOpenAiTutor}
          className="flex flex-col items-center justify-center p-2 rounded-xl text-xs font-black text-slate-400"
        >
          <Bot className="w-5 h-5 text-purple-500" />
          <span className="text-[10px] mt-0.5">AI</span>
        </button>
      </nav>
    </>
  );
}
