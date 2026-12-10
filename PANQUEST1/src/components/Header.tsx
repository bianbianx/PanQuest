import React, { useState } from 'react';
import { Flame, Trophy, Settings, Globe, Check, Compass, User, Smartphone } from 'lucide-react';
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
  onOpenHardwareSync?: () => void;
  isTabletConnected?: boolean;
}

export function Header({
  user,
  settings,
  activeStageTitle,
  activeStageSub,
  onOpenSettings,
  onTogglePinyin,
  onOpenAuth,
  onOpenTutorial,
  onOpenHardwareSync,
  isTabletConnected = false,
}: HeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyWebsiteUrl = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <header
      className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 bg-white dark:bg-slate-900 border-b-2 border-slate-200 dark:border-slate-800 z-20 shrink-0 font-feather"
      role="banner"
    >
      {/* Brand Logo & Active Stage - Duolingo Clean Style */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-2xl bg-emerald-500 border-b-4 border-emerald-600 flex items-center justify-center text-white text-xl shadow-xs shrink-0">
          🐼
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-wide text-emerald-500 dark:text-emerald-400">
              PANQUEST
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              TOCFL
            </span>
          </div>
          <p className="text-xs text-slate-400 truncate max-w-[200px] sm:max-w-xs">
            {activeStageTitle}: {activeStageSub}
          </p>
        </div>
      </div>

      {/* Gamification Stats & Quick Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* PanQuest Hardware Tablet Sync Button */}
        {onOpenHardwareSync && (
          <button
            type="button"
            onClick={onOpenHardwareSync}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl border-2 font-extrabold text-xs transition-all cursor-pointer ${
              isTabletConnected
                ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300 hover:bg-sky-100'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
            }`}
            title="Sync with PanQuest ESP-32S Tablet (Wi-Fi / Bluetooth)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet</span>
            <span
              className={`w-2 h-2 rounded-full ${
                isTabletConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            />
          </button>
        )}

        {/* Tutorial Button */}
        {onOpenTutorial && (
          <button
            type="button"
            onClick={onOpenTutorial}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-800/80 text-amber-700 dark:text-amber-400 font-extrabold text-xs hover:bg-amber-100 transition-all cursor-pointer"
            title="Open Tutorial"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Guide</span>
          </button>
        )}

        {/* Share Link Button */}
        <button
          type="button"
          onClick={handleCopyWebsiteUrl}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-extrabold text-xs hover:bg-slate-100 transition-all cursor-pointer"
          title="Copy link"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Globe className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied!' : 'Share'}</span>
        </button>

        {/* Streak Pill */}
        <div
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border-2 border-orange-200 dark:border-orange-800/80 text-orange-600 dark:text-orange-400 font-extrabold text-xs sm:text-sm shadow-xs cursor-default"
          title={`${user.streak} day streak!`}
        >
          <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
          <span>{user.streak}</span>
        </div>

        {/* XP Pill */}
        <div
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-800/80 text-amber-600 dark:text-amber-400 font-extrabold text-xs sm:text-sm shadow-xs cursor-default"
          title={`${user.xp} XP Earned`}
        >
          <Trophy className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>{user.xp}</span>
          <span className="hidden sm:inline text-xs opacity-75">XP</span>
        </div>

        {/* Pinyin Toggle */}
        <button
          type="button"
          onClick={onTogglePinyin}
          className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-2xl border-2 text-xs font-black transition-all cursor-pointer ${
            settings.pinyinVisible
              ? 'bg-emerald-500 border-b-4 border-emerald-700 text-white active:translate-y-0.5'
              : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500 hover:bg-slate-200'
          }`}
          title="Toggle Pinyin guides"
        >
          <span>拼</span>
          <span className="hidden sm:inline">{settings.pinyinVisible ? 'ON' : 'OFF'}</span>
        </button>

        {/* Profile / Account Button */}
        <button
          type="button"
          onClick={onOpenAuth}
          className="w-9 h-9 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 hover:border-emerald-500 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
          title="User Account"
        >
          <User className="w-4 h-4" />
        </button>

        {/* Settings Gear */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="w-9 h-9 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 hover:border-slate-400 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
