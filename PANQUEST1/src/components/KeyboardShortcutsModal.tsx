/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Keyboard, Command } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUT_GROUPS = [
  {
    title: 'Global Navigation',
    shortcuts: [
      { key: '?', description: 'Open this keyboard shortcuts cheatsheet' },
      { key: 'A', description: 'Toggle AI Mandarin Tutor drawer' },
      { key: 'F', description: 'Open Flashcards vocabulary deck' },
      { key: 'D', description: 'Open Chinese Character Dictionary' },
      { key: 'M', description: 'Open Modern Chinese Books 1–5 Official Audio Library' },
      { key: 'S', description: 'Open Accessibility & Display settings' },
      { key: 'Esc', description: 'Close any active modal, dialog, or drawer' },
    ],
  },
  {
    title: 'Quiz & Practice Mode',
    shortcuts: [
      { key: '1, 2, 3, 4', description: 'Select corresponding answer option' },
      { key: 'Enter / Space', description: 'Confirm answer & advance to next question' },
      { key: 'P / L', description: 'Pronounce question prompt or character audio' },
    ],
  },
  {
    title: 'Flashcard Controls',
    shortcuts: [
      { key: 'Space', description: 'Flip current flashcard to reveal meaning' },
      { key: '← / →', description: 'Navigate to previous / next card in deck' },
      { key: 'P', description: 'Pronounce Chinese character in Mandarin' },
    ],
  },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h2 id="shortcuts-title" className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Keyboard Shortcuts
              </h2>
              <p className="text-xs text-slate-500">
                Fast accessible navigation without requiring a mouse
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Close Shortcuts"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts list */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[70vh]">
          {SHORTCUT_GROUPS.map((group, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {group.title}
              </h3>
              <div className="bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                {group.shortcuts.map((sc, sIdx) => (
                  <div key={sIdx} className="px-4 py-3 flex items-center justify-between text-sm">
                    <span className="text-slate-700 dark:text-slate-200">{sc.description}</span>
                    <kbd className="px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-bold shadow-xs">
                      {sc.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Command className="w-3.5 h-3.5" />
            Press <kbd className="font-mono text-xs font-semibold">?</kbd> anywhere to reopen
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
