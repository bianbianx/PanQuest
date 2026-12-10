import React, { useState } from 'react';
import { Flame, Trophy, Accessibility, BookOpen, Moon, Sun, Compass, Globe, Check, Download } from 'lucide-react';
import { UserProfile, AccessibilitySettings } from '../types';

interface HeaderProps {
  user: UserProfile;
  settings: AccessibilitySettings;
  activeStageTitle: string;
  activeStageSub: string;
  onOpenSettings: () => void;
  onTogglePinyin: () => void;
  onToggleTheme?: () => void;
  onOpenAuth: () => void;
  onOpenDictionary?: () => void;
  onOpenTutorial?: () => void;
}

export function Header({
  user,
  settings,
  activeStageSub,
  onOpenSettings,
  onTogglePinyin,
  onToggleTheme,
  onOpenAuth,
  onOpenDictionary,
  onOpenTutorial,
}: HeaderProps) {
  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [downloadedZip, setDownloadedZip] = useState(false);

  const handleDownloadZip = async () => {
    if (downloadingZip) return;
    setDownloadingZip(true);
    try {
      const res = await fetch('/api/export-project');
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tocfl-learning-app.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setDownloadedZip(true);
      setTimeout(() => setDownloadedZip(false), 3000);
    } catch {
      const a = document.createElement('a');
      a.href = '/tocfl-learning-app.zip';
      a.download = 'tocfl-learning-app.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleCopyWebsiteUrl = async () => {
    try {
      const liveUrl = window.location.origin.includes('localhost')
        ? 'https://ais-pre-kemm2ruoio3xuybsdkuteg-386590883684.asia-east1.run.app'
        : window.location.href;
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(liveUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <header
      className="w-full flex items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/90 backdrop-blur-md z-20 shrink-0"
      role="banner"
    >
      {/* Title & Curriculum reference */}
      <div className="min-w-0 flex-1">
        <h1 className="text-sm sm:text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5 sm:gap-2 font-display truncate">
          <span className="sm:hidden truncate">TOCFL 華語學堂</span>
          <span className="hidden sm:inline truncate">Chinese Learning Roadmap</span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 shrink-0">
            TOCFL
          </span>
        </h1>
        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate" id="curriculumDescription">
          {activeStageSub || 'Modern Chinese Book 1: Lesson 1 New Classmate'}
        </p>
      </div>

      {/* Gamification Stats & User profile & Accessibility fast-toggles */}
      <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
        {/* Live Website Link / Share Button */}
        <button
          type="button"
          onClick={handleCopyWebsiteUrl}
          className={`min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer whitespace-nowrap shadow-xs ${
            copied
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/80'
          }`}
          title="Copy the public website link to open on any device without installing anything"
          aria-label="Share public website link"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">Website Link</span>
              <span className="sm:hidden">Share</span>
            </>
          )}
        </button>

        {/* Download Project ZIP Button */}
        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={downloadingZip}
          className={`min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer whitespace-nowrap shadow-xs ${
            downloadedZip
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:border-emerald-600'
          }`}
          title="Download the entire app as tocfl-learning-app.zip"
          aria-label="Download app as ZIP file"
        >
          {downloadedZip ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ZIP Ready!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{downloadingZip ? 'Zipping...' : 'Download ZIP'}</span>
              <span className="sm:hidden">ZIP</span>
            </>
          )}
        </button>

        {/* Pinyin Fast Toggle Button */}
        <button
          type="button"
          onClick={onTogglePinyin}
          className={`min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-xl text-xs font-semibold transition-all border cursor-pointer whitespace-nowrap ${
            settings.pinyinVisible
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700'
              : 'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
          }`}
          title={`Click to ${settings.pinyinVisible ? 'hide' : 'show'} Pinyin pronunciation guides`}
          aria-label={`Toggle Pinyin display. Currently ${settings.pinyinVisible ? 'visible' : 'hidden'}`}
          aria-pressed={settings.pinyinVisible}
        >
          <span className="font-twkai font-bold">拼</span>
          <span className="hidden sm:inline">Pinyin {settings.pinyinVisible ? 'ON' : 'OFF'}</span>
        </button>

        {/* Interactive Panda Tutorial Guide Trigger */}
        {onOpenTutorial && (
          <button
            type="button"
            onClick={onOpenTutorial}
            className="min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800 transition-all cursor-pointer whitespace-nowrap"
            title="Start Interactive Panda Tutorial Guide (新手導覽)"
            aria-label="Open Interactive Panda Tutorial"
          >
            <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="hidden md:inline">Tutorial (導覽)</span>
          </button>
        )}

        {/* Streak Counter */}
        <div
          className="min-h-[36px] sm:min-h-[38px] flex items-center gap-1 px-2 sm:px-3 py-1 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 text-orange-600 dark:text-orange-400 text-xs font-bold shadow-2xs tabular-nums whitespace-nowrap"
          title={`${user.streak} day streak! Keep learning daily to build momentum.`}
          aria-label={`Learning streak: ${user.streak} days`}
        >
          <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-orange-500 text-orange-500 shrink-0" />
          <span>{user.streak}</span>
        </div>

        {/* XP Points */}
        <div
          className="min-h-[36px] sm:min-h-[38px] flex items-center gap-1 px-2 sm:px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-400 text-xs font-bold shadow-2xs tabular-nums whitespace-nowrap"
          title={`Total Experience Points: ${user.xp} XP`}
          aria-label={`Total experience points: ${user.xp} XP`}
        >
          <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
          <span>{user.xp}</span>
          <span className="hidden sm:inline">XP</span>
        </div>

        {/* Mobile Quick Dictionary Trigger */}
        {onOpenDictionary && (
          <button
            type="button"
            onClick={onOpenDictionary}
            className="md:hidden min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            title="TOCFL Dictionary"
            aria-label="Open TOCFL Dictionary"
          >
            <BookOpen className="w-4 h-4" />
          </button>
        )}

        {/* Quick Dark / Light Theme Toggle */}
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-[36px] min-w-[36px] sm:min-h-[38px] sm:min-w-[38px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 transition-colors cursor-pointer"
            title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Theme`}
            aria-label={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Theme`}
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>
        )}

        {/* Accessibility Panel Quick Trigger */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="min-h-[36px] min-w-[36px] sm:min-h-[38px] sm:min-w-[38px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500"
          title="Accessibility options (Font size, High Contrast, Theme)"
          aria-label="Open accessibility options"
        >
          <Accessibility className="w-4 h-4" />
        </button>

        {/* User Account / Profile Button */}
        <button
          type="button"
          onClick={onOpenAuth}
          className="min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 sm:gap-2 px-1.5 sm:pl-2 sm:pr-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-all text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer whitespace-nowrap"
          title={`Signed in as ${user.username} (${user.level})`}
          aria-label={`User profile for ${user.username}, level ${user.level}`}
        >
          <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <span className="hidden md:inline max-w-[90px] truncate">{user.username}</span>
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 uppercase">
            {user.level}
          </span>
        </button>
      </div>
    </header>
  );
}
