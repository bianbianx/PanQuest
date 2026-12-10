import React, { useState, useEffect, useRef } from 'react';
import { X, Heart, Volume2, ArrowRight, RotateCcw, Check, Sparkles, BookOpen, Headphones } from 'lucide-react';
import { LevelStage, QuizQuestion } from '../types';
import { validateAnswer, extractSpeechText, buildComprehensiveStageQuiz } from '../utils/quizRules';
import { soundEffects, speakText } from '../utils/audio';
import { Illustration } from '../utils/illustrations';

interface QuizOverlayProps {
  stage: LevelStage;
  isOpen: boolean;
  onClose: () => void;
  onCompleteQuiz: (stageId: string) => void;
  onProceedNextLevel?: (nextStageId: string) => void;
}

export function QuizOverlay({
  stage,
  isOpen,
  onClose,
  onCompleteQuiz,
  onProceedNextLevel,
}: QuizOverlayProps) {
  const [allStageQuestions, setAllStageQuestions] = useState<QuizQuestion[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [skillFilter, setSkillFilter] = useState<'all' | 'listening' | 'reading' | 'vocabulary'>('all');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [hearts, setHearts] = useState<number>(3);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wordBankTiles, setWordBankTiles] = useState<string[]>([]);
  const [wordBankSelection, setWordBankSelection] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  const [showStoryContext, setShowStoryContext] = useState<boolean>(false);
  const [showPassagePinyin, setShowPassagePinyin] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize comprehensive 10-question quiz (Listening + Reading + Vocabulary/Grammar) upon opening
  useEffect(() => {
    if (isOpen && stage) {
      const comprehensive = buildComprehensiveStageQuiz(stage);
      const cloned = JSON.parse(JSON.stringify(comprehensive)) as QuizQuestion[];

      // Shuffle options ensuring correct answer is NOT always top option
      cloned.forEach((q) => {
        if (q.options && q.options.length > 1) {
          const opts = [...q.options];
          for (let i = opts.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [opts[i], opts[j]] = [opts[j], opts[i]];
          }
          if (opts[0] === q.correct && opts.length > 1) {
            const swapIdx = Math.floor(Math.random() * (opts.length - 1)) + 1;
            [opts[0], opts[swapIdx]] = [opts[swapIdx], opts[0]];
          }
          q.options = opts;
        }

        if (q.tiles && q.tiles.length > 1) {
          const tiles = [...q.tiles];
          for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
          }
          q.tiles = tiles;
        }
      });

      setAllStageQuestions(cloned);
      setQuestions(cloned);
      setSkillFilter('all');
      setCurrentIdx(0);
      setHearts(3);
      setSelectedAnswer(null);
      setFeedback(null);
      setIsGameOver(false);
      setIsQuizComplete(false);
      setShowStoryContext(false);
      setShowPassagePinyin(false);
    }
  }, [isOpen, stage]);

  const handleFilterChange = (nextFilter: 'all' | 'listening' | 'reading' | 'vocabulary') => {
    setSkillFilter(nextFilter);
    const filtered =
      nextFilter === 'all'
        ? allStageQuestions
        : nextFilter === 'vocabulary'
        ? allStageQuestions.filter((item) => item.category === 'vocabulary' || item.category === 'grammar')
        : allStageQuestions.filter((item) => item.category === nextFilter);

    setQuestions(filtered.length > 0 ? filtered : allStageQuestions);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setShowPassagePinyin(false);
  };

  // Setup word bank tiles and auto-speak listening questions
  useEffect(() => {
    const activeQ = questions[currentIdx];
    if (!activeQ) return;

    if (activeQ.type === 'word-bank') {
      setWordBankTiles(activeQ.tiles || []);
      setWordBankSelection([]);
    } else {
      setSelectedAnswer(null);
    }
    setFeedback(null);
    setShowPassagePinyin(false);

    if (activeQ.type === 'mc-listening' && activeQ.audioText && isOpen) {
      const timer = setTimeout(() => {
        speakText(activeQ.audioText!, 0.92);
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [currentIdx, questions, isOpen]);

  // Keyboard accessibility: 1, 2, 3, 4 to select options; Enter to continue
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (feedback !== null) {
        if (e.key === 'Enter') {
          handleContinue();
        }
        return;
      }

      const q = questions[currentIdx];
      if (!q) return;

      if ((q.type.startsWith('mc-') || q.type === 'fill-blank') && q.options) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const optIdx = parseInt(e.key, 10) - 1;
          if (q.options[optIdx]) {
            handleSelectOption(q.options[optIdx]);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, feedback, currentIdx, questions]);

  // Confetti effect on completion
  useEffect(() => {
    if (!isQuizComplete) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 4 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let stillActive = false;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y < canvas.height) {
          stillActive = true;
          ctx.save();
          ctx.translate(p.x + p.size / 2, p.y + p.size / 2);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      if (stillActive) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, [isQuizComplete]);

  if (!isOpen || questions.length === 0) return null;

  const q = questions[currentIdx];
  const progressPercent = Math.round((currentIdx / questions.length) * 100);

  const handleSelectOption = (opt: string) => {
    setSelectedAnswer(opt);
    speakText(extractSpeechText(opt));

    const isCorrect = validateAnswer(q, opt, []);
    checkResult(isCorrect);
  };

  const handleSelectTile = (tile: string, tileIndex: number) => {
    speakText(extractSpeechText(tile));
    const newSelection = [...wordBankSelection, tile];
    setWordBankSelection(newSelection);

    if (newSelection.length === (q.correctOrder?.length || 0)) {
      const isCorrect = validateAnswer(q, null, newSelection);
      checkResult(isCorrect);
    }
  };

  const handleResetWordBank = () => {
    setWordBankSelection([]);
  };

  const checkResult = (isCorrect: boolean) => {
    if (isCorrect) {
      soundEffects.playCorrect();
      setFeedback('correct');
    } else {
      soundEffects.playIncorrect();
      const updatedHearts = hearts - 1;
      setHearts(updatedHearts);
      setFeedback('incorrect');

      if (updatedHearts <= 0) {
        setIsGameOver(true);
      }
    }
  };

  const handleContinue = () => {
    if (isGameOver) return;

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setFeedback(null);
      setShowStoryContext(false);
    } else {
      // Quiz complete!
      soundEffects.playFanfare();
      setIsQuizComplete(true);
      onCompleteQuiz(stage.id);
    }
  };

  const handleExit = () => {
    onClose();
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setHearts(3);
    setSelectedAnswer(null);
    setFeedback(null);
    setIsGameOver(false);
    setIsQuizComplete(false);
  };

  const categoryBadgeLabel =
    q?.type === 'mc-listening' || q?.category === 'listening'
      ? '🎧 聽力測驗 Listening Comprehension'
      : q?.type === 'mc-reading' || q?.category === 'reading'
      ? '📖 閱讀理解 Reading Comprehension'
      : '📝 詞彙與語法 Vocabulary & Grammar';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-white dark:bg-slate-900 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`${stage.name} Quiz Challenge`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-40" />

      {/* Top Quiz Header: Exit Button, Progress Bar, Hearts & Skill Mode Filter */}
      <div className="w-full max-w-2xl px-4 sm:px-6 pt-3 pb-2.5 flex flex-col gap-2 border-b border-slate-100 dark:border-slate-800 z-30">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleExit}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
            title="Exit Quiz"
            aria-label="Exit Quiz and return to map"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Accessible Progress Bar */}
          <div
            className="flex-1 h-3.5 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Quiz progress: ${progressPercent}%`}
          >
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Hearts Indicator */}
          <div className="flex items-center gap-1" aria-label={`${hearts} lives remaining out of 3`}>
            {[1, 2, 3].map((num) => (
              <span
                key={num}
                className={`text-xl transition-transform ${
                  num <= hearts ? 'scale-100 opacity-100' : 'scale-75 opacity-20 grayscale'
                }`}
              >
                ❤️
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Skill Filter Bar: All (10) | Listening | Reading | Vocab */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {([
            { id: 'all', label: `All Questions (${allStageQuestions.length})` },
            { id: 'listening', label: '🎧 Listening (聽力)' },
            { id: 'reading', label: '📖 Reading (閱讀)' },
            { id: 'vocabulary', label: '📝 Vocab & Grammar' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                skillFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Question Surface or Result Slides */}
      <div className="flex-1 w-full max-w-2xl px-4 sm:px-6 py-4 flex flex-col justify-center items-center overflow-y-auto z-20">
        {!isGameOver && !isQuizComplete && q && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            {/* Question Counter & Skill Category Pill */}
            <div className="flex items-center gap-2 flex-wrap justify-center mb-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                {categoryBadgeLabel}
              </span>
            </div>

            {/* Question Prompt */}
            <h2
              className="text-lg sm:text-xl font-bold text-center text-slate-900 dark:text-slate-100 leading-snug mb-3.5"
              dangerouslySetInnerHTML={{ __html: q.q }}
            />

            {/* LISTENING COMPREHENSION AUDIO PLAYER CARD */}
            {q.type === 'mc-listening' && q.audioText && (
              <div className="w-full mb-4 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-800 dark:via-slate-850 dark:to-slate-800 border-2 border-emerald-300 dark:border-emerald-700/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shrink-0">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      TOCFL Listening Audio Clip (華語聽力播放)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {showPassagePinyin && q.audioSlowHint
                        ? `Phonetic Hint: ${q.audioSlowHint}`
                        : 'Listen carefully and choose the matching answer below'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={() => speakText(q.audioText!, 0.92)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>🔊 Play Audio (播放語音)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(q.audioText!, 0.6)}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:border-emerald-500 transition cursor-pointer"
                  >
                    🐢 Slow (0.6x)
                  </button>
                  {q.audioSlowHint && (
                    <button
                      type="button"
                      onClick={() => setShowPassagePinyin((prev) => !prev)}
                      className="px-2.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:border-emerald-500 transition cursor-pointer"
                    >
                      {showPassagePinyin ? 'Hide Hint' : '拼 Hint'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* READING COMPREHENSION PASSAGE CARD */}
            {q.type === 'mc-reading' && q.readingPassage && (
              <div className="w-full mb-4 p-4 rounded-2xl bg-amber-50/70 dark:bg-slate-800/90 border-2 border-amber-200 dark:border-slate-700 shadow-xs text-left">
                <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-amber-200/60 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                      {q.readingPassage.title || 'Reading Comprehension Passage'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {q.readingPassage.py && (
                      <button
                        type="button"
                        onClick={() => setShowPassagePinyin((prev) => !prev)}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-600 text-[11px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer"
                      >
                        {showPassagePinyin ? 'Hide Pinyin' : '拼 Show Pinyin'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => speakText(q.readingPassage!.zh, 0.9)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Read Aloud</span>
                    </button>
                  </div>
                </div>
                <p className="text-base sm:text-lg font-twkai font-bold text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {q.readingPassage.zh}
                </p>
                {showPassagePinyin && q.readingPassage.py && (
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1.5">
                    {q.readingPassage.py}
                  </p>
                )}
              </div>
            )}

            {/* Context Story Drawer Toggle (For general questions) */}
            {q.type !== 'mc-reading' && (q.storyHintZh || stage.story) && (
              <div className="w-full mb-3">
                <button
                  type="button"
                  onClick={() => setShowStoryContext(!showStoryContext)}
                  className="mx-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{showStoryContext ? 'Hide Story Context' : 'View Story Context'}</span>
                </button>

                {showStoryContext && (
                  <div className="mt-2 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1 animate-fade-in text-left">
                    {q.storyHintZh && (
                      <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                        Key line: <span className="font-twkai">{q.storyHintZh}</span>
                      </div>
                    )}
                    {stage.story && (
                      <div className="text-slate-600 dark:text-slate-300">
                        {stage.story.text}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* SVG Illustration if question has one */}
            {q.image && (
              <div className="mb-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm">
                <Illustration name={q.image} alt={q.imageAlt || 'Question visual hint'} className="w-24 h-24 sm:w-32 sm:h-32" />
              </div>
            )}


            {/* MULTIPLE CHOICE / FILL IN BLANK OPTIONS */}
            {(q.type.startsWith('mc-') || q.type === 'fill-blank') && q.options && (
              <div className="w-full flex flex-col gap-3" role="radiogroup" aria-label="Answer options">
                {q.options.map((opt, idx) => {
                  const isSelected = selectedAnswer === opt;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(opt)}
                      disabled={feedback !== null}
                      className={`w-full p-4 rounded-2xl text-left border-2 font-bold text-base sm:text-lg flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 shadow-md scale-[1.01]'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span>{opt}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(extractSpeechText(opt));
                        }}
                        className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-emerald-600 transition-colors"
                        title="Listen to option pronunciation"
                        aria-label={`Pronounce option ${idx + 1}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </button>
                  );
                })}
              </div>
            )}

            {/* WORD BANK SENTENCE BUILDER */}
            {q.type === 'word-bank' && (
              <div className="w-full flex flex-col gap-4">
                {/* Answers Slot */}
                <div
                  className="min-h-[70px] p-3 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 flex flex-wrap items-center gap-2 cursor-pointer"
                  onClick={handleResetWordBank}
                  title="Click to reset tile order"
                  aria-label="Sentence builder answer zone. Click to reset."
                >
                  {wordBankSelection.length === 0 ? (
                    <span className="text-slate-400 text-sm italic mx-auto">
                      Click the tiles below in the correct sentence order...
                    </span>
                  ) : (
                    wordBankSelection.map((tile, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold text-sm shadow-sm animate-pop-in"
                      >
                        {tile}
                      </span>
                    ))
                  )}
                </div>

                {/* Available Tiles */}
                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  {wordBankTiles.map((tile, idx) => {
                    const isUsed = wordBankSelection.includes(tile);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => !isUsed && handleSelectTile(tile, idx)}
                        disabled={isUsed || feedback !== null}
                        className={`px-4 py-2.5 rounded-2xl font-bold text-sm border-2 transition-all ${
                          isUsed
                            ? 'opacity-20 border-slate-200 dark:border-slate-700 cursor-not-allowed'
                            : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-slate-800 dark:text-slate-200 shadow-sm active:scale-95'
                        }`}
                      >
                        {tile}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* GAME OVER STATE */}
        {isGameOver && (
          <div className="flex flex-col items-center text-center animate-fade-in p-6" role="alert">
            <span className="text-6xl mb-3">💔</span>
            <h2 className="text-3xl font-black text-red-600 dark:text-red-400 font-display">
              No Hearts Left!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-sm">
              You ran out of lives on this challenge. Review the vocabulary list and try again!
            </p>

            <div className="flex items-center gap-3 mt-6">
              <button
                type="button"
                onClick={handleRetry}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry Quiz</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm transition-all"
              >
                Return to Map
              </button>
            </div>
          </div>
        )}

        {/* CELEBRATION / QUIZ COMPLETE STATE */}
        {isQuizComplete && (
          <div className="flex flex-col items-center text-center animate-fade-in p-6" role="status" aria-live="assertive">
            <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-5xl mb-4 shadow-xl shadow-emerald-500/20">
              🏆
            </div>
            <h2 className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-display">
              Stage Passed!
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-300 mt-2 max-w-md">
              Congratulations! You successfully mastered all challenges for <strong>{stage.name}</strong>!
            </p>

            <div className="flex items-center gap-3 my-6">
              <div className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold text-sm">
                ✨ +50 XP Earned
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                ⭐ Stage Completed
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-all"
              >
                Return to Roadmap
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sliding Feedback Drawer from bottom */}
      {feedback !== null && !isGameOver && !isQuizComplete && (
        <div
          className={`w-full p-6 border-t-2 flex items-center justify-between gap-4 z-40 transition-transform ${
            feedback === 'correct'
              ? 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-400 text-emerald-900 dark:text-emerald-100'
              : 'bg-red-50 dark:bg-red-950/90 border-red-400 text-red-900 dark:text-red-100'
          }`}
          role="status"
          aria-live="assertive"
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md ${
                feedback === 'correct' ? 'bg-emerald-600' : 'bg-red-600'
              }`}
            >
              {feedback === 'correct' ? '✓' : '✗'}
            </div>
            <div>
              <h3 className="font-black text-lg">
                {feedback === 'correct' ? 'Correct!' : 'Incorrect'}
              </h3>
              <p className="text-xs sm:text-sm font-semibold opacity-90">
                {feedback === 'correct'
                  ? 'Great job! Keep the momentum going.'
                  : `Correct answer: "${
                      q.type === 'word-bank' ? q.correctOrder?.join(' ') : q.correct
                    }"`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className={`px-6 py-3 rounded-2xl font-black text-sm text-white shadow-md hover:scale-105 active:scale-95 transition-all ${
              feedback === 'correct' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            Continue (Enter ➔)
          </button>
        </div>
      )}
    </div>
  );
}
