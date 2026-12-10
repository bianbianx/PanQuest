/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { 
  UserProfile, AccessibilitySettings, LevelStage, WordItem 
} from './types';
import { TOCFL_LEVELS } from './data/curriculum';
import { FULL_TOCFL_FLASHCARDS_DECK } from './data/tocfl8000Lexicon';
import { 
  playFanfare, playEvolutionFanfare, playPandaChirp, speakText 
} from './utils/audio';

import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Roadmap } from './components/Roadmap';
import { StudyHub } from './components/StudyHub';
import { LevelModal } from './components/LevelModal';
import { QuizOverlay } from './components/QuizOverlay';
import { HanziPractice } from './components/HanziPractice';
import { FlashcardsModal } from './components/FlashcardsModal';
import { DictionaryModal } from './components/DictionaryModal';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { SettingsModal } from './components/SettingsModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { AuthModal } from './components/AuthModal';
import { FirstTimeTutorialModal } from './components/FirstTimeTutorialModal';
import { ModernChineseAudioModal } from './components/ModernChineseAudioModal';
import {
  HardwareSyncModal,
  BLE_SERVICE_UUID,
  BLE_RX_CHAR_UUID,
  BLE_TX_CHAR_UUID,
  type TabletTelemetry,
} from './components/HardwareSyncModal';
import {
  ONBOARDING_STORAGE_KEY,
  PANDA_TUTORIAL_STEPS,
  shouldShowFirstTimeTutorial,
} from './utils/tutorialSteps';

const DEFAULT_PROFILE: UserProfile = {
  username: 'Learner (學員)',
  level: 'Intro',
  xp: 150,
  streak: 3,
  practicedChars: ['你', '好', '謝'],
  bookmarkedWords: [1, 2],
  completedStages: ['Intro'],
};

const DEFAULT_SETTINGS: AccessibilitySettings = {
  textScale: 1.0,
  pinyinVisible: true,
  showPinyin: true,
  highContrast: false,
  reducedMotion: false,
  speechRate: 0.9,
  soundEffects: true,
  theme: 'light',
};

export default function App() {
  // Load state from localStorage with safe fallbacks
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('tocfl_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_PROFILE;
  });

  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('tocfl_accessibility_settings');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  });

  // Navigation view: 'roadmap' | 'hanzi' | 'quests'
  const [activeView, setActiveView] = useState<'roadmap' | 'hanzi' | 'quests'>('roadmap');
  const [targetPracticeChar, setTargetPracticeChar] = useState<string>('友');
  const [activeWorld, setActiveWorld] = useState<'school' | 'candy' | 'winter'>('school');

  // Active modals
  const [selectedStage, setSelectedStage] = useState<LevelStage | null>(null);
  const [quizStage, setQuizStage] = useState<LevelStage | null>(null);
  const [isFlashcardsOpen, setIsFlashcardsOpen] = useState(false);
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAudioLibraryOpen, setIsAudioLibraryOpen] = useState(false);
  const [isHardwareSyncOpen, setIsHardwareSyncOpen] = useState(false);
  const [audioLibraryBook, setAudioLibraryBook] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Dual Wi-Fi + Bluetooth (BLE) Hardware Tablet Sync state
  const [wifiDeviceOnline, setWifiDeviceOnline] = useState(false);
  const [wifiDeviceIp, setWifiDeviceIp] = useState<string | null>(null);
  const [lastWifiSyncAt, setLastWifiSyncAt] = useState<number | null>(null);
  const [bleConnected, setBleConnected] = useState(false);
  const [bleDeviceName, setBleDeviceName] = useState<string | null>(null);
  const [bleStatusText, setBleStatusText] = useState('Tap "Pair PanQuest-Tablet" to connect over Bluetooth.');
  const bleDeviceRef = useRef<any>(null);
  const bleRxCharRef = useRef<any>(null);
  const isApplyingRemoteRef = useRef(false);
  const [audioLibraryLessonKey, setAudioLibraryLessonKey] = useState<string | undefined>(undefined);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      return shouldShowFirstTimeTutorial(window.location.search, saved);
    } catch {
      return true;
    }
  });

  // Sync profile to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tocfl_user_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  // Apply incoming XP / streak / practiced character updates from ESP-32S (Wi-Fi or BLE)
  const applyTabletTelemetry = useCallback((data: TabletTelemetry & { practicedChars?: string[] }) => {
    setProfile((prev) => {
      const nextXp = typeof data.xp === 'number' ? Math.max(prev.xp, data.xp) : prev.xp;
      const nextStreak =
        typeof data.streak === 'number' ? Math.max(prev.streak, data.streak) : prev.streak;
      const mergedChars = new Set<string>(prev.practicedChars || []);
      if (Array.isArray(data.practicedChars)) {
        for (const ch of data.practicedChars) {
          if (typeof ch === 'string' && ch.trim()) mergedChars.add(ch.trim());
        }
      }
      if (typeof data.char === 'string' && data.char.trim()) {
        mergedChars.add(data.char.trim());
      }
      const nextChars = Array.from(mergedChars);
      const changed =
        nextXp !== prev.xp ||
        nextStreak !== prev.streak ||
        nextChars.length !== prev.practicedChars.length;
      if (!changed) return prev;
      isApplyingRemoteRef.current = true;
      return {
        ...prev,
        xp: nextXp,
        streak: nextStreak,
        practicedChars: nextChars,
      };
    });
  }, []);

  // Send text command over BLE RX characteristic (chunked safely for BLE MTU)
  const sendBleText = useCallback(async (payload: string): Promise<boolean> => {
    const rxChar = bleRxCharRef.current;
    if (!rxChar) return false;
    try {
      const encoded = new TextEncoder().encode(payload + '\n');
      const chunkSize = 180;
      for (let offset = 0; offset < encoded.length; offset += chunkSize) {
        const chunk = encoded.slice(offset, offset + chunkSize);
        if (rxChar.writeValueWithResponse) {
          await rxChar.writeValueWithResponse(chunk);
        } else {
          await rxChar.writeValue(chunk);
        }
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  // Push website profile to server (Wi-Fi sync) and BLE (if paired)
  const pushProfileToHardware = useCallback(
    async (prof: UserProfile) => {
      try {
        const res = await fetch('/api/device/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'web',
            xp: prof.xp,
            streak: prof.streak,
            practicedChars: prof.practicedChars,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setLastWifiSyncAt(Date.now());
          applyTabletTelemetry(data);
        }
      } catch {
        // server offline or unreachable
      }

      if (bleRxCharRef.current) {
        await sendBleText(`SYNC:${JSON.stringify({ xp: prof.xp, streak: prof.streak })}`);
      }
    },
    [applyTabletTelemetry, sendBleText]
  );

  // Push whenever local profile XP/streak/practicedChars change
  useEffect(() => {
    if (isApplyingRemoteRef.current) {
      isApplyingRemoteRef.current = false;
      return;
    }
    pushProfileToHardware(profile);
  }, [profile.xp, profile.streak, profile.practicedChars.length, pushProfileToHardware]);

  // Background Wi-Fi poll from server.ts every 4s to pick up ESP-32S updates live
  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const res = await fetch('/api/device/sync?source=web');
        if (!res.ok || !active) return;
        const data = await res.json();
        setWifiDeviceOnline(Boolean(data.deviceOnline));
        setWifiDeviceIp(data.deviceIp || null);
        if (data.deviceOnline) {
          setLastWifiSyncAt(Date.now());
        }
        applyTabletTelemetry(data);
      } catch {
        // ignore transient errors
      }
    };
    poll();
    const timer = window.setInterval(poll, 4000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [applyTabletTelemetry]);

  // Web Bluetooth (BLE) Pair & Live Notifications
  const handleConnectBle = useCallback(async () => {
    const bt = (navigator as any).bluetooth;
    if (!bt) {
      setBleStatusText('Web Bluetooth is not supported in this browser. Use Chrome or Edge.');
      return;
    }
    try {
      setBleStatusText('Scanning for PanQuest-Tablet...');
      const device = await bt.requestDevice({
        filters: [{ namePrefix: 'PanQuest' }, { services: [BLE_SERVICE_UUID] }],
        optionalServices: [BLE_SERVICE_UUID],
      });
      bleDeviceRef.current = device;

      device.addEventListener('gattserverdisconnected', () => {
        setBleConnected(false);
        bleRxCharRef.current = null;
        setBleStatusText('Bluetooth disconnected. Tap Pair to reconnect.');
      });

      const server = await device.gatt.connect();
      const service = await server.getPrimaryService(BLE_SERVICE_UUID);
      const rxChar = await service.getCharacteristic(BLE_RX_CHAR_UUID);
      const txChar = await service.getCharacteristic(BLE_TX_CHAR_UUID);
      bleRxCharRef.current = rxChar;

      await txChar.startNotifications();
      txChar.addEventListener('characteristicvaluechanged', (event: any) => {
        try {
          const text = new TextDecoder().decode(event.target.value).trim();
          if (text.startsWith('{')) {
            const parsed: TabletTelemetry = JSON.parse(text);
            applyTabletTelemetry(parsed);
            if (parsed.ip && parsed.wifi) {
              setWifiDeviceIp(parsed.ip);
              setWifiDeviceOnline(true);
            }
          }
        } catch {
          // ignore malformed partial packet
        }
      });

      setBleDeviceName(device.name || 'PanQuest-Tablet');
      setBleConnected(true);
      setBleStatusText('Paired! Live XP, streak, and mode sync active.');

      // Immediately exchange current state
      await sendBleText(`SYNC:${JSON.stringify({ xp: profile.xp, streak: profile.streak })}`);
    } catch (err: any) {
      setBleStatusText(err?.message || 'Bluetooth pairing cancelled.');
    }
  }, [applyTabletTelemetry, profile.xp, profile.streak, sendBleText]);

  const handleDisconnectBle = useCallback(() => {
    try {
      if (bleDeviceRef.current?.gatt?.connected) {
        bleDeviceRef.current.gatt.disconnect();
      }
    } catch {
      // ignore
    }
    bleRxCharRef.current = null;
    setBleConnected(false);
    setBleStatusText('Disconnected from PanQuest-Tablet.');
  }, []);

  const handleSendRemoteCommand = useCallback(
    async (cmd: string) => {
      // Prefer immediate BLE delivery if paired
      if (bleRxCharRef.current) {
        await sendBleText(`CMD:${cmd}`);
      }
      // Also queue on Wi-Fi server so standalone tablet picks it up
      await fetch('/api/device/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmd }),
      });
    },
    [sendBleText]
  );

  // Sync settings to localStorage and apply DOM accessibility classes
  useEffect(() => {
    try {
      localStorage.setItem('tocfl_accessibility_settings', JSON.stringify(settings));
    } catch {
      // ignore
    }

    document.documentElement.style.setProperty('--app-text-scale', settings.textScale.toString());
    document.documentElement.style.fontSize = `${16 * settings.textScale}px`;

    if (settings.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    if (settings.reducedMotion) {
      document.body.classList.add('reduced-motion');
    } else {
      document.body.classList.remove('reduced-motion');
    }

    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // Global Keyboard shortcuts listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if (e.key === 'Escape') {
        if (isAudioLibraryOpen) {
          setIsAudioLibraryOpen(false);
        } else if (quizStage) {
          setQuizStage(null);
        } else if (selectedStage) {
          setSelectedStage(null);
        } else if (isShortcutsOpen) {
          setIsShortcutsOpen(false);
        } else if (isSettingsOpen) {
          setIsSettingsOpen(false);
        } else if (isFlashcardsOpen) {
          setIsFlashcardsOpen(false);
        } else if (isDictionaryOpen) {
          setIsDictionaryOpen(false);
        } else if (isAiTutorOpen) {
          setIsAiTutorOpen(false);
        } else if (isAuthOpen) {
          setIsAuthOpen(false);
        }
        return;
      }

      if (quizStage) return;

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setIsAiTutorOpen((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setIsFlashcardsOpen((prev) => !prev);
      } else if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setIsDictionaryOpen((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setIsAudioLibraryOpen((prev) => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setIsSettingsOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [
    isAudioLibraryOpen,
    quizStage,
    selectedStage,
    isShortcutsOpen,
    isSettingsOpen,
    isFlashcardsOpen,
    isDictionaryOpen,
    isAiTutorOpen,
    isAuthOpen,
  ]);

  // Find active stage
  const currentStage = useMemo(() => {
    return TOCFL_LEVELS.find((l) => l.id === profile.level) || TOCFL_LEVELS[0];
  }, [profile.level]);

  const currentStageWordsString = useMemo(() => {
    return currentStage.words.map((w) => `${w.char} (${w.pinyin})`).join(', ');
  }, [currentStage]);

  // Aggregate all 8,160+ words across TOCFL 8,000 lexicon and curriculum for Flashcards
  const allCurriculumWords = useMemo<WordItem[]>(() => {
    const seen = new Set<string>();
    const words: WordItem[] = [];
    for (const w of FULL_TOCFL_FLASHCARDS_DECK) {
      if (!seen.has(w.char)) {
        seen.add(w.char);
        words.push(w);
      }
    }
    for (const stage of TOCFL_LEVELS) {
      for (const w of stage.words) {
        if (!seen.has(w.char)) {
          seen.add(w.char);
          words.push(w);
        }
      }
    }
    return words;
  }, []);

  // Stage selection handler
  const handleSelectStage = useCallback((stage: LevelStage) => {
    setSelectedStage(stage);
    if (settings.soundEffects) {
      playPandaChirp();
    }
  }, [settings.soundEffects]);

  // Complete Quiz handler
  const handleCompleteQuiz = useCallback((stageId: string) => {
    if (settings.soundEffects) {
      playFanfare();
    }

    const currentIndex = TOCFL_LEVELS.findIndex((s) => s.id === stageId);
    let nextLevelId = profile.level;
    if (currentIndex !== -1 && currentIndex + 1 < TOCFL_LEVELS.length) {
      nextLevelId = TOCFL_LEVELS[currentIndex + 1].id;
    }

    const isNewCompletion = !profile.completedStages?.includes(stageId);
    const updatedCompleted = isNewCompletion
      ? [...(profile.completedStages || []), stageId]
      : (profile.completedStages || []);

    const newXp = profile.xp + (isNewCompletion ? 100 : 30);

    setProfile((prev) => ({
      ...prev,
      xp: newXp,
      level: nextLevelId,
      streak: prev.streak + (isNewCompletion ? 1 : 0),
      completedStages: updatedCompleted,
    }));
  }, [profile, settings.soundEffects]);

  const handleProceedNextLevel = useCallback((nextStageId: string) => {
    setQuizStage(null);
    const nextStage = TOCFL_LEVELS.find((s) => s.id === nextStageId);
    if (nextStage) {
      setSelectedStage(nextStage);
    }
  }, []);

  // Bookmark toggle for dictionary and flashcards
  const handleToggleBookmark = useCallback((wordId: number) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedWords.includes(wordId);
      const updated = exists
        ? prev.bookmarkedWords.filter((id) => id !== wordId)
        : [...prev.bookmarkedWords, wordId];
      return { ...prev, bookmarkedWords: updated };
    });
  }, []);

  // Character mastered
  const handleCharacterMastered = useCallback((char: string) => {
    setProfile((prev) => {
      if (prev.practicedChars.includes(char)) return prev;
      return {
        ...prev,
        xp: prev.xp + 25,
        practicedChars: [...prev.practicedChars, char],
      };
    });
    if (settings.soundEffects) {
      playEvolutionFanfare();
    }
  }, [settings.soundEffects]);

  // Claim Daily Bonus XP
  const handleClaimBonusXp = useCallback((bonusXp: number) => {
    setProfile((prev) => ({
      ...prev,
      xp: prev.xp + bonusXp,
    }));
  }, []);

  // Complete or close First-Time Tutorial
  const handleCloseTutorial = useCallback(() => {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // ignore
    }
    setIsTutorialOpen(false);
  }, []);

  const handleCompleteTutorial = useCallback(() => {
    try {
      const alreadyDone = localStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true';
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
      if (!alreadyDone) {
        setProfile((prev) => ({
          ...prev,
          xp: prev.xp + 50,
        }));
      }
    } catch {
      // ignore
    }
    if (settings.soundEffects) {
      playFanfare();
    }
    setIsTutorialOpen(false);
  }, [settings.soundEffects]);

  // Open Hanzi Practice directly with a target char
  const handleOpenHanziPractice = useCallback((char?: string) => {
    if (char) {
      setTargetPracticeChar(char);
    }
    setActiveView('hanzi');
  }, []);

  const handleOpenAudioLibrary = useCallback((book: 1 | 2 | 3 | 4 | 5 = 1, lessonKey?: string) => {
    setAudioLibraryBook(book);
    setAudioLibraryLessonKey(lessonKey);
    setIsAudioLibraryOpen(true);
  }, []);

  // Update Settings
  const handleUpdateSettings = useCallback((newSettings: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  // Reset Settings
  const handleResetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  // Reset Progress
  const handleResetProgress = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    if (settings.soundEffects) {
      playPandaChirp();
    }
  }, [settings.soundEffects]);

  // Stage navigation inside LevelModal
  const currentStageIndex = selectedStage ? TOCFL_LEVELS.findIndex((s) => s.id === selectedStage.id) : -1;
  const prevStage = currentStageIndex > 0 ? TOCFL_LEVELS[currentStageIndex - 1] : undefined;
  const nextStage = currentStageIndex >= 0 && currentStageIndex + 1 < TOCFL_LEVELS.length ? TOCFL_LEVELS[currentStageIndex + 1] : undefined;

  return (
    <div className="h-[100dvh] w-screen overflow-hidden bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Skip to Content accessible link for screen readers */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-600 focus:text-white focus:rounded-xl focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Clean Top Application Header */}
      <Header
        user={profile}
        settings={settings}
        activeStageTitle={currentStage.title}
        activeStageSub={currentStage.sectionSub || currentStage.ref}
        onTogglePinyin={() => handleUpdateSettings({ 
          pinyinVisible: !settings.pinyinVisible, 
          showPinyin: !settings.pinyinVisible 
        })}
        onToggleTheme={() =>
          handleUpdateSettings({
            theme: settings.theme === 'dark' ? 'light' : 'dark',
          })
        }
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenDictionary={() => setIsDictionaryOpen(true)}
        onOpenHardwareSync={() => setIsHardwareSyncOpen(true)}
        isTabletConnected={wifiDeviceOnline || bleConnected}
        onOpenTutorial={() => {
          if (settings.soundEffects) {
            playPandaChirp();
          }
          speakText(PANDA_TUTORIAL_STEPS[0].pandaSpeechZh, settings.speechRate);
          setIsTutorialOpen(true);
        }}
      />

      {/* Main Workspace Stage - Clean Duolingo Layout */}
      <div className="flex-1 flex w-full overflow-hidden relative">
        {/* Navigation Sidebar Dock */}
        <Navigation
          activeView={activeView}
          onOpenAiTutor={() => setIsAiTutorOpen(true)}
          onOpenFlashcards={() => setIsFlashcardsOpen(true)}
          onOpenDictionary={() => setIsDictionaryOpen(true)}
          onOpenAudioLibrary={() => handleOpenAudioLibrary(1)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          onGoHome={() => setActiveView('roadmap')}
          onOpenHanzi={() => setActiveView('hanzi')}
          onOpenQuests={() => setActiveView('quests')}
        />

        {/* Center Main Stage (Roadmap / Canvas) */}
        <main id="main-content" className="flex-1 h-full overflow-hidden flex flex-col min-w-0 bg-slate-50/60 dark:bg-slate-900/40">
          {activeView === 'roadmap' && (
            <Roadmap
              levels={TOCFL_LEVELS}
              user={profile}
              onSelectStage={handleSelectStage}
              onWorldChange={setActiveWorld}
              onOpenHanziPractice={handleOpenHanziPractice}
              onOpenAiTutor={() => setIsAiTutorOpen(true)}
              onOpenFlashcards={() => setIsFlashcardsOpen(true)}
              onOpenQuestsView={() => setActiveView('quests')}
            />
          )}

          {activeView === 'hanzi' && (
            <div className="flex-1 h-full overflow-y-auto p-4 sm:p-6 pb-24 md:pb-8">
              <div className="max-w-3xl mx-auto">
                <button
                  type="button"
                  onClick={() => setActiveView('roadmap')}
                  className="mb-4 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  ← Back to Learning Roadmap
                </button>
                <HanziPractice
                  currentStage={selectedStage || currentStage}
                  initialChar={targetPracticeChar}
                  onCharacterMastered={handleCharacterMastered}
                />
              </div>
            </div>
          )}

          {activeView === 'quests' && (
            <div className="flex-1 h-full overflow-y-auto p-4 sm:p-6 pb-24 md:pb-8">
              <div className="max-w-xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => setActiveView('roadmap')}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    ← Back to Learning Roadmap
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    Daily Quests
                  </span>
                </div>
                <StudyHub
                  user={profile}
                  settings={settings}
                  activeWorld={activeWorld}
                  onOpenFlashcards={() => setIsFlashcardsOpen(true)}
                  onOpenAiTutor={() => setIsAiTutorOpen(true)}
                  onOpenAudioLibrary={() => handleOpenAudioLibrary(1)}
                  onOpenHanziPractice={handleOpenHanziPractice}
                  onClaimBonusXp={handleClaimBonusXp}
                  onOpenTutorial={() => setIsTutorialOpen(true)}
                />
              </div>
            </div>
          )}
        </main>

        {/* Clean Duolingo Right Sidebar - Uncluttered Daily Goal & Companion */}
        {activeView === 'roadmap' && (
          <aside className="w-80 shrink-0 border-l-2 border-slate-200 dark:border-slate-800 p-6 overflow-y-auto hidden xl:flex flex-col bg-white dark:bg-slate-900">
            <StudyHub
              user={profile}
              settings={settings}
              activeWorld={activeWorld}
              onOpenFlashcards={() => setIsFlashcardsOpen(true)}
              onOpenAiTutor={() => setIsAiTutorOpen(true)}
              onOpenAudioLibrary={() => handleOpenAudioLibrary(1)}
              onOpenHanziPractice={handleOpenHanziPractice}
              onClaimBonusXp={handleClaimBonusXp}
              onOpenTutorial={() => setIsTutorialOpen(true)}
            />
          </aside>
        )}
      </div>

      {/* Modals & Overlays */}
      {selectedStage && (
        <LevelModal
          isOpen={Boolean(selectedStage)}
          stage={selectedStage}
          onClose={() => setSelectedStage(null)}
          onStartQuiz={() => {
            const stageToQuiz = selectedStage;
            setSelectedStage(null);
            setQuizStage(stageToQuiz);
          }}
          onPrevStage={prevStage ? () => setSelectedStage(prevStage) : undefined}
          onNextStage={nextStage ? () => setSelectedStage(nextStage) : undefined}
          onCharacterMastered={handleCharacterMastered}
          onOpenAudioLibrary={handleOpenAudioLibrary}
        />
      )}

      {quizStage && (
        <QuizOverlay
          isOpen={Boolean(quizStage)}
          stage={quizStage}
          onClose={() => setQuizStage(null)}
          onCompleteQuiz={handleCompleteQuiz}
          onProceedNextLevel={handleProceedNextLevel}
        />
      )}

      <FlashcardsModal
        isOpen={isFlashcardsOpen}
        onClose={() => setIsFlashcardsOpen(false)}
        words={allCurriculumWords}
        bookmarkedWords={profile.bookmarkedWords}
        onToggleBookmark={handleToggleBookmark}
        settings={settings}
      />

      <DictionaryModal
        isOpen={isDictionaryOpen}
        onClose={() => setIsDictionaryOpen(false)}
        bookmarkedWords={profile.bookmarkedWords}
        onToggleBookmark={handleToggleBookmark}
        settings={settings}
      />

      <AiTutorDrawer
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        currentStageTitle={currentStage.title}
        currentStageWords={currentStageWordsString}
        settings={settings}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onResetSettings={handleResetSettings}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        profile={profile}
        onUpdateProfile={(updated) => setProfile((prev) => ({ ...prev, ...updated }))}
        onResetProgress={handleResetProgress}
      />

      <FirstTimeTutorialModal
        isOpen={isTutorialOpen}
        onClose={handleCloseTutorial}
        onCompleteTutorial={handleCompleteTutorial}
        settings={settings}
      />

      <ModernChineseAudioModal
        isOpen={isAudioLibraryOpen}
        onClose={() => setIsAudioLibraryOpen(false)}
        initialBook={audioLibraryBook}
        initialLessonKey={audioLibraryLessonKey}
      />

      <HardwareSyncModal
        isOpen={isHardwareSyncOpen}
        onClose={() => setIsHardwareSyncOpen(false)}
        profile={profile}
        wifiDeviceOnline={wifiDeviceOnline}
        wifiDeviceIp={wifiDeviceIp}
        lastWifiSyncAt={lastWifiSyncAt}
        bleConnected={bleConnected}
        bleDeviceName={bleDeviceName}
        bleStatusText={bleStatusText}
        onConnectBle={handleConnectBle}
        onDisconnectBle={handleDisconnectBle}
        onSendBleText={sendBleText}
        onManualWifiSync={() => pushProfileToHardware(profile)}
        onSendRemoteCommand={handleSendRemoteCommand}
      />
    </div>
  );
}
