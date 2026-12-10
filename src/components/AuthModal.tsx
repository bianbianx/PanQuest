/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, User, ShieldCheck, Award, Zap, Flame, RotateCcw, CheckCircle2 
} from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onResetProgress: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  onResetProgress,
}) => {
  const [nameInput, setNameInput] = useState(profile.username);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateProfile({ username: nameInput.trim() });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    }
  };

  const handleExecuteReset = () => {
    onResetProgress();
    setConfirmReset(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 id="profile-title" className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Learner Profile & Progress
              </h2>
              <p className="text-xs text-slate-500">
                Manage your learner identity and achievements
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Close Profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center">
            <div className="p-2">
              <div className="flex items-center justify-center gap-1 text-amber-500 text-xs font-semibold mb-0.5">
                <Zap className="w-3.5 h-3.5" />
                <span>Total XP</span>
              </div>
              <span className="text-lg font-black text-slate-800 dark:text-slate-100">
                {profile.xp}
              </span>
            </div>

            <div className="p-2 border-x border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-center gap-1 text-orange-500 text-xs font-semibold mb-0.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Streak</span>
              </div>
              <span className="text-lg font-black text-slate-800 dark:text-slate-100">
                {profile.streak} Days
              </span>
            </div>

            <div className="p-2">
              <div className="flex items-center justify-center gap-1 text-emerald-500 text-xs font-semibold mb-0.5">
                <Award className="w-3.5 h-3.5" />
                <span>Level</span>
              </div>
              <span className="text-lg font-black text-slate-800 dark:text-slate-100">
                {profile.level}
              </span>
            </div>
          </div>

          {/* Edit Display Name Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="learner-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Learner Display Name
              </label>
              <div className="flex gap-2">
                <input
                  id="learner-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your name..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-sm"
                >
                  Save
                </button>
              </div>
              {savedSuccess && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Name updated successfully!
                </p>
              )}
            </div>
          </form>

          {/* Learning Progress Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Completed Milestones
            </h3>
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Stages Mastered:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {profile.completedStages?.length || 1} stages
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Characters Practiced:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {profile.practicedChars?.length || 0} characters
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Saved Vocabulary:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {profile.bookmarkedWords?.length || 0} words
                </span>
              </div>
            </div>
          </div>

          {/* Danger zone / Reset */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            {confirmReset ? (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-2xl border border-rose-200 dark:border-rose-900 space-y-2">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  Are you sure? This will reset all your XP, completed stages, and saved bookmarks back to the beginning.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleExecuteReset}
                    className="px-3 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-lg hover:bg-rose-700 transition"
                  >
                    Yes, reset all progress
                  </button>
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setConfirmReset(true)}
                className="text-xs text-rose-500 hover:text-rose-600 flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset learner progress</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Saved locally in browser
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white text-xs font-bold transition shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
