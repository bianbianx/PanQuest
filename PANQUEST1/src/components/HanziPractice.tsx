import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  Volume2,
  RotateCcw,
  Eye,
  EyeOff,
  Check,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Undo2,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Play,
  BookOpen,
  Compass,
  SkipForward,
} from 'lucide-react';
import { LevelStage, HanziCharInfo } from '../types';
import { HANZI_INFO_MAP } from '../data/curriculum';
import { speakText, soundEffects } from '../utils/audio';
import {
  Point2D,
  classifyStrokeLabel,
  evaluateDrawnStroke,
  getCharacterStrokePaths,
  getResolvedStrokeList,
  getHanziWriterData,
  registerHanziWriterData,
  computeTargetStrokeOverlapRatio,
  interpolatePointOnPolyline,
  HANZI_DRAWING_TUTORIAL_STEPS,
} from '../utils/hanziStrokeValidator';
import { AnimatedTalkingPanda } from './AnimatedTalkingPanda';

interface HanziPracticeProps {
  currentStage: LevelStage;
  initialChar?: string;
  onCharacterMastered?: (char: string) => void;
}

const CANVAS_SIZE = 288;

export function HanziPractice({
  currentStage,
  initialChar,
  onCharacterMastered,
}: HanziPracticeProps) {
  // Extract all distinct Chinese characters from stage vocabulary + featured harder A2-C1 characters
  const stageCharacters = Array.from(
    new Set([
      ...(initialChar ? [initialChar] : []),
      ...currentStage.words.flatMap((w) =>
        Array.from(w.char).filter((ch) => /[\u4e00-\u9fa5]/.test(ch))
      ),
      '觀',
      '廳',
      '響',
      '競',
      '巔',
      '鬱',
    ])
  );

  const [selectedChar, setSelectedChar] = useState<string>(
    initialChar || stageCharacters[0] || '友'
  );
  const [practiceMode, setPracticeMode] = useState<'guided' | 'freehand'>('guided');
  const [showGuideOutline, setShowGuideOutline] = useState<boolean>(true);
  const [showStrokeArrowHint, setShowStrokeArrowHint] = useState<boolean>(true);
  const [showTutorialGuide, setShowTutorialGuide] = useState<boolean>(true);
  const [customInput, setCustomInput] = useState<string>('');

  // Stroke-by-stroke validation states
  const [completedStrokes, setCompletedStrokes] = useState<Point2D[][]>([]);
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'correct' | 'wrong' | 'completed'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  const [lastAccuracy, setLastAccuracy] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Animated Stroke Demo Tutorial states
  const [isDemoPlaying, setIsDemoPlaying] = useState<boolean>(false);
  const [demoStrokeIndex, setDemoStrokeIndex] = useState<number>(0);
  const [demoProgress, setDemoProgress] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const guideCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const activeStrokePointsRef = useRef<Point2D[]>([]);
  const errorFlashTimerRef = useRef<number | null>(null);
  const demoRafRef = useRef<number | null>(null);

  const [hanziDataVersion, setHanziDataVersion] = useState<number>(0);

  const charInfo: HanziCharInfo = HANZI_INFO_MAP[selectedChar] || {
    pinyin: currentStage.words.find((w) => w.char.includes(selectedChar))?.pinyin || '',
    meaning:
      currentStage.words.find((w) => w.char.includes(selectedChar))?.eng ||
      'Traditional Chinese Character',
    radical: 'Character (字)',
    strokeCount: 5,
    strokes: ['橫 (héng)', '豎 (shù)', '撇 (piě)', '捺 (nà)', '點 (diǎn)'],
  };

  // Fetch authentic Kaiti SVG stroke data on demand for any custom character not pre-bundled
  useEffect(() => {
    if (!selectedChar || getHanziWriterData(selectedChar)) return;
    let cancelled = false;
    fetch(`/api/hanzi/${encodeURIComponent(selectedChar)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.strokes) && Array.isArray(data.medians)) {
          registerHanziWriterData(selectedChar, data);
          setHanziDataVersion((v) => v + 1);
        }
      })
      .catch(() => {
        // Ignore network errors; fallback trajectories will be used
      });
    return () => {
      cancelled = true;
    };
  }, [selectedChar]);

  const requiredStrokesList = useMemo(
    () => getResolvedStrokeList(selectedChar, charInfo.strokes, CANVAS_SIZE),
    [selectedChar, charInfo.strokes, hanziDataVersion]
  );

  const strokeTrajectories = useMemo(
    () => getCharacterStrokePaths(selectedChar, requiredStrokesList, CANVAS_SIZE),
    [selectedChar, requiredStrokesList, hanziDataVersion]
  );

  const hasVectorStrokes = useMemo(
    () => strokeTrajectories.length > 0 && strokeTrajectories.every((st) => Boolean(st.svgPath)),
    [strokeTrajectories]
  );

  const currentStrokeIdx = isDemoPlaying
    ? Math.min(demoStrokeIndex, requiredStrokesList.length - 1)
    : Math.min(completedStrokes.length, requiredStrokesList.length - 1);
  const expectedStrokeLabel = requiredStrokesList[currentStrokeIdx] || '橫 (héng)';
  const currentDirectionInfo = classifyStrokeLabel(expectedStrokeLabel);
  const activeTrajectory = strokeTrajectories[currentStrokeIdx] || strokeTrajectories[0];

  useEffect(() => {
    if (initialChar && initialChar !== selectedChar) {
      setSelectedChar(initialChar);
    }
  }, [initialChar]);

  const stopDemoAnimation = useCallback(() => {
    if (demoRafRef.current) {
      window.cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
    setIsDemoPlaying(false);
    setDemoProgress(0);
  }, []);

  // Renders fallback font ghost template only when per-stroke SVG vector outlines are unavailable
  const renderGuideTemplate = useCallback(() => {
    if (typeof document === 'undefined') return;
    const canvas = guideCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    if (!showGuideOutline || hasVectorStrokes) return;

    const isDark = document.documentElement.classList.contains('dark');
    ctx.save();
    ctx.font = '900 195px "TW-Kai", "BiauKai", "DFKai-SB", "標楷體", "Kaiti TC", "STKaiti", "AR PL UKai TW", "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.32)' : 'rgba(100, 116, 139, 0.28)';
    ctx.fillText(selectedChar, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 8);
    ctx.restore();
  }, [selectedChar, showGuideOutline, hasVectorStrokes]);

  // Build offscreen character guide mask for pixel-accurate hit testing (exact same font, metrics & origin)
  const buildTemplateMask = useCallback((char: string) => {
    if (typeof document === 'undefined') return;
    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement('canvas');
      maskCanvasRef.current.width = CANVAS_SIZE;
      maskCanvasRef.current.height = CANVAS_SIZE;
    }
    const maskCtx = maskCanvasRef.current.getContext('2d', { willReadFrequently: true });
    if (!maskCtx) return;

    maskCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    maskCtx.save();
    maskCtx.font = '900 195px "TW-Kai", "BiauKai", "DFKai-SB", "標楷體", "Kaiti TC", "STKaiti", "AR PL UKai TW", "Noto Serif TC", serif';
    maskCtx.textAlign = 'center';
    maskCtx.textBaseline = 'middle';
    maskCtx.lineJoin = 'round';
    maskCtx.lineCap = 'round';
    // Generous stroke tolerance corridor (36px halo around the character strokes)
    maskCtx.lineWidth = 36;
    maskCtx.strokeStyle = '#000000';
    maskCtx.fillStyle = '#000000';
    maskCtx.strokeText(char, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 8);
    maskCtx.fillText(char, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 8);
    maskCtx.restore();
  }, []);

  // Redraw validated strokes on the visible canvas (in Guided mode with Kaiti vector strokes, completed strokes snap to crisp SVG calligraphy)
  const redrawValidatedStrokes = useCallback(
    (strokes: Point2D[][], temporaryStroke?: { points: Point2D[]; color: string }) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      const validColor =
        practiceMode === 'guided'
          ? isDark
            ? '#34d399'
            : '#047857'
          : isDark
          ? '#f8fafc'
          : '#0f172a';

      const drawPolyline = (pts: Point2D[], strokeColor: string) => {
        if (pts.length < 2) return;
        ctx.save();
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = strokeColor;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
        ctx.restore();
      };

      // When per-stroke Kaiti SVG vectors exist in Guided mode, completed strokes snap cleanly to the SVG calligraphy layer
      if (!hasVectorStrokes || practiceMode === 'freehand') {
        for (const s of strokes) {
          drawPolyline(s, validColor);
        }
      }

      if (temporaryStroke && temporaryStroke.points.length >= 2) {
        drawPolyline(temporaryStroke.points, temporaryStroke.color);
      }
    },
    [practiceMode, hasVectorStrokes]
  );

  const resetPracticeState = useCallback(() => {
    stopDemoAnimation();
    if (errorFlashTimerRef.current) {
      window.clearTimeout(errorFlashTimerRef.current);
      errorFlashTimerRef.current = null;
    }
    setCompletedStrokes([]);
    setFeedbackStatus('idle');
    setFeedbackMsg('');
    setMistakeCount(0);
    setLastAccuracy(null);
    setIsCompleted(false);
    activeStrokePointsRef.current = [];
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [stopDemoAnimation]);

  const handleSkipStroke = useCallback(() => {
    if (isCompleted || !activeTrajectory) return;
    const autoPoints = activeTrajectory.points;
    const nextStrokes = [...completedStrokes, autoPoints];
    setCompletedStrokes(nextStrokes);
    redrawValidatedStrokes(nextStrokes);
    soundEffects.playCorrect();

    if (nextStrokes.length >= requiredStrokesList.length) {
      setIsCompleted(true);
      setFeedbackStatus('completed');
      setFeedbackMsg(`🎉 Mastered 「${selectedChar}」! All strokes completed! (+25 XP)`);
      soundEffects.playVictory();
      onCharacterMastered?.(selectedChar);
    } else {
      setFeedbackStatus('correct');
      const nextIdx = currentStrokeIdx + 1;
      setFeedbackMsg(
        `⏭️ Skipped Stroke #${nextIdx}. Now draw Stroke #${nextIdx + 1}: ${
          requiredStrokesList[nextIdx] || ''
        }`
      );
    }
  }, [
    activeTrajectory,
    completedStrokes,
    currentStrokeIdx,
    isCompleted,
    onCharacterMastered,
    redrawValidatedStrokes,
    requiredStrokesList,
    selectedChar,
  ]);

  useEffect(() => {
    buildTemplateMask(selectedChar);
    renderGuideTemplate();
    resetPracticeState();
  }, [selectedChar, practiceMode, buildTemplateMask, renderGuideTemplate, resetPracticeState]);

  useEffect(() => {
    renderGuideTemplate();
  }, [renderGuideTemplate]);

  /**
   * Plays an interactive step-by-step animated tutorial showing how to draw
   * either the entire character or a specific stroke on the Mi-Zi-Ge grid.
   */
  const startStrokeTutorialDemo = useCallback(
    (singleStrokeIdx?: number) => {
      stopDemoAnimation();
      redrawValidatedStrokes(completedStrokes);

      const startIdx = typeof singleStrokeIdx === 'number' ? singleStrokeIdx : 0;
      const endIdx =
        typeof singleStrokeIdx === 'number'
          ? singleStrokeIdx
          : strokeTrajectories.length - 1;

      setIsDemoPlaying(true);
      setDemoStrokeIndex(startIdx);
      setDemoProgress(0);
      soundEffects.playBrushStroke(startIdx);

      if (typeof singleStrokeIdx !== 'number') {
        speakText(`${selectedChar}`);
      }

      let currentIdx = startIdx;
      let startTime = performance.now();
      const strokeDurationMs = 720;

      const stepFrame = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / strokeDurationMs);
        setDemoProgress(t);

        if (t < 1) {
          demoRafRef.current = window.requestAnimationFrame(stepFrame);
        } else if (currentIdx < endIdx) {
          currentIdx += 1;
          setDemoStrokeIndex(currentIdx);
          setDemoProgress(0);
          soundEffects.playBrushStroke(currentIdx);
          startTime = performance.now();
          demoRafRef.current = window.requestAnimationFrame(stepFrame);
        } else {
          // Finished tutorial demo
          window.setTimeout(() => {
            setIsDemoPlaying(false);
            setDemoProgress(0);
            setFeedbackStatus('idle');
            setFeedbackMsg(
              `🖌️ Tutorial Demo complete! Now start at Circle ① and trace Stroke #${
                completedStrokes.length + 1
              }: ${requiredStrokesList[completedStrokes.length] || requiredStrokesList[0]}`
            );
          }, 350);
        }
      };

      demoRafRef.current = window.requestAnimationFrame(stepFrame);
    },
    [
      completedStrokes,
      redrawValidatedStrokes,
      requiredStrokesList,
      selectedChar,
      stopDemoAnimation,
      strokeTrajectories.length,
    ]
  );

  // Compute what fraction (0..1) of the user's stroke points lie inside the offscreen character template mask
  const computeGuideOverlapRatio = (points: Point2D[]): number => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas || points.length === 0) return 1;
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
    if (!maskCtx) return 1;

    // Interpolate along segments so fast mouse movements still sample densely
    const sampled: Point2D[] = [];
    for (let i = 0; i < points.length; i++) {
      sampled.push(points[i]);
      if (i > 0) {
        const prev = points[i - 1];
        const curr = points[i];
        const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        const steps = Math.floor(dist / 6);
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          sampled.push({
            x: prev.x + (curr.x - prev.x) * t,
            y: prev.y + (curr.y - prev.y) * t,
          });
        }
      }
    }

    let hits = 0;
    for (const pt of sampled) {
      const px = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.round(pt.x)));
      const py = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.round(pt.y)));
      const alpha = maskCtx.getImageData(px, py, 1, 1).data[3];
      if (alpha > 20) {
        hits++;
      }
    }

    return sampled.length > 0 ? hits / sampled.length : 0;
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point2D => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isCompleted) return;
    if (isDemoPlaying) {
      stopDemoAnimation();
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (errorFlashTimerRef.current) {
      window.clearTimeout(errorFlashTimerRef.current);
      errorFlashTimerRef.current = null;
      redrawValidatedStrokes(completedStrokes);
    }

    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    activeStrokePointsRef.current = [pt];

    const isDark = document.documentElement.classList.contains('dark');
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle =
      practiceMode === 'guided'
        ? isDark
          ? '#34d399'
          : '#047857'
        : isDark
        ? '#f8fafc'
        : '#0f172a';

    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = getCanvasPoint(e);
    activeStrokePointsRef.current.push(pt);

    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    const drawnPoints = [...activeStrokePointsRef.current];
    activeStrokePointsRef.current = [];

    const targetOverlap = activeTrajectory
      ? computeTargetStrokeOverlapRatio(drawnPoints, activeTrajectory.points, 44)
      : 1;
    const maskOverlap = computeGuideOverlapRatio(drawnPoints);
    const overlapRatio = hasVectorStrokes
      ? targetOverlap
      : Math.max(targetOverlap, maskOverlap);

    const validation = evaluateDrawnStroke({
      points: drawnPoints,
      overlapRatio,
      expectedStrokeLabel,
      strokeIndex: currentStrokeIdx,
      totalStrokes: requiredStrokesList.length,
      char: selectedChar,
      strictGuide: practiceMode === 'guided' && showGuideOutline,
    });

    setLastAccuracy(validation.accuracyPercent);

    if (!validation.isValid) {
      // Stroke did not follow the guide or had wrong stroke direction!
      soundEffects.playIncorrect();
      setMistakeCount((prev) => prev + 1);
      setFeedbackStatus('wrong');
      setFeedbackMsg(validation.feedbackMessage);

      // Flash the wrong stroke in red, then erase it while preserving valid strokes
      redrawValidatedStrokes(completedStrokes, {
        points: drawnPoints,
        color: '#ef4444',
      });

      errorFlashTimerRef.current = window.setTimeout(() => {
        redrawValidatedStrokes(completedStrokes);
      }, 650);
      return;
    }

    // Valid stroke!
    const nextStrokes = [...completedStrokes, drawnPoints];
    setCompletedStrokes(nextStrokes);
    redrawValidatedStrokes(nextStrokes);

    if (nextStrokes.length >= requiredStrokesList.length) {
      setIsCompleted(true);
      setFeedbackStatus('completed');
      setFeedbackMsg(
        `🎉 Mastered 「${selectedChar}」! All ${requiredStrokesList.length} strokes written in correct order & on-guide! (+25 XP)`
      );
      soundEffects.playFanfare();
      if (onCharacterMastered) {
        onCharacterMastered(selectedChar);
      }
    } else {
      soundEffects.playCorrect();
      setFeedbackStatus('correct');
      const nextLabel = requiredStrokesList[nextStrokes.length];
      const nextHint = classifyStrokeLabel(nextLabel).directionHint;
      setFeedbackMsg(
        `${validation.feedbackMessage} → Next: Stroke #${nextStrokes.length + 1} ${nextLabel} (${nextHint})`
      );
    }
  };

  const handleUndoStroke = () => {
    if (completedStrokes.length === 0) return;
    const updated = completedStrokes.slice(0, -1);
    setCompletedStrokes(updated);
    setIsCompleted(false);
    setFeedbackStatus('idle');
    setFeedbackMsg(`Undid Stroke #${completedStrokes.length}. Ready to redraw!`);
    redrawValidatedStrokes(updated);
  };

  const handleSpeak = () => {
    speakText(selectedChar, 0.9, { playInstantChime: true });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInput.trim();
    if (clean && /[\u4e00-\u9fa5]/.test(clean)) {
      setSelectedChar(clean.charAt(0));
      setCustomInput('');
    }
  };

  const handleNextChar = () => {
    const currentIndex = stageCharacters.indexOf(selectedChar);
    const nextIndex = (currentIndex + 1) % stageCharacters.length;
    setSelectedChar(stageCharacters[nextIndex]);
  };

  const handlePrevChar = () => {
    const currentIndex = stageCharacters.indexOf(selectedChar);
    const prevIndex = (currentIndex - 1 + stageCharacters.length) % stageCharacters.length;
    setSelectedChar(stageCharacters[prevIndex]);
  };

  const handleRandomChar = () => {
    const random = stageCharacters[Math.floor(Math.random() * stageCharacters.length)];
    setSelectedChar(random);
  };

  // Animated brush position during tutorial demo
  const animatedBrushPos = useMemo(() => {
    if (!activeTrajectory) return { x: 144, y: 144 };
    return interpolatePointOnPolyline(activeTrajectory.points, isDemoPlaying ? demoProgress : 0);
  }, [activeTrajectory, isDemoPlaying, demoProgress]);

  const activeSvgPointsAttr = useMemo(() => {
    if (!activeTrajectory) return '';
    return activeTrajectory.points.map((p) => `${p.x},${p.y}`).join(' ');
  }, [activeTrajectory]);

  return (
    <div
      className="flex flex-col h-full w-full gap-4 overflow-y-auto pr-1"
      role="region"
      aria-label="Hanzi Character Handwriting Practice"
    >
      {/* Top Character Carousel Selector Bar */}
      <div className="flex items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <button
            type="button"
            onClick={handlePrevChar}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer shrink-0"
            title="Previous character (Left Arrow)"
            aria-label="Previous character"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Carousel Pills */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 px-1"
            role="tablist"
            aria-label="Characters in this stage"
          >
            {stageCharacters.map((char) => (
              <button
                key={char}
                type="button"
                role="tab"
                aria-selected={char === selectedChar}
                onClick={() => setSelectedChar(char)}
                className={`px-3 py-1 rounded-xl font-twkai text-lg font-bold transition-all cursor-pointer shrink-0 ${
                  char === selectedChar
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105'
                    : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-emerald-400'
                }`}
                aria-label={`Practice character ${char}`}
              >
                {char}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNextChar}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer shrink-0"
            title="Next character (Right Arrow)"
            aria-label="Next character"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Action buttons: Tutorial Toggle, Random & Custom Input */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setShowTutorialGuide((prev) => !prev);
              soundEffects.playPandaChirp();
            }}
            aria-pressed={showTutorialGuide}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showTutorialGuide
                ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:border-amber-400'
            }`}
            aria-label="Toggle How to Draw Hanzi Tutorial"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>How to Draw (筆順教學)</span>
          </button>

          <button
            type="button"
            onClick={handleRandomChar}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500 transition-colors cursor-pointer"
            title="Practice a random character from this stage"
            aria-label="Practice random character"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random</span>
          </button>

          <form onSubmit={handleCustomSubmit} className="flex items-center gap-1">
            <input
              type="text"
              maxLength={1}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Char"
              className="w-12 text-center py-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-twkai font-bold focus:outline-none focus:border-emerald-500"
              title="Type any single Chinese character to practice"
              aria-label="Input custom Chinese character to practice"
            />
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
              aria-label="Practice typed character"
            >
              ✍️
            </button>
          </form>
        </div>
      </div>

      {/* First-Time / Interactive Hanzi Stroke Drawing Tutorial Card */}
      {showTutorialGuide && (
        <div
          className="rounded-2xl bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-amber-50/70 dark:from-slate-800/95 dark:via-slate-800/90 dark:to-slate-800/95 border border-emerald-200 dark:border-slate-700 p-4 shadow-xs animate-fadeIn"
          role="region"
          aria-label="How to draw Chinese character tutorial"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <AnimatedTalkingPanda
                isTalking={isDemoPlaying}
                mood="calligraphy"
                size="md"
                onClick={() => startStrokeTutorialDemo()}
              />
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <span>PANDA CALLIGRAPHY TUTORIAL</span>
                  <span>·</span>
                  <span>漢字筆順入門教學</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  How to Draw 「{selectedChar}」 ({charInfo.pinyin} — {charInfo.meaning}) in{' '}
                  {requiredStrokesList.length} Strokes
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Watch the animated brush demo first, then place your pen on the numbered circle{' '}
                  <strong className="text-amber-700 dark:text-amber-400">
                    {['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'][currentStrokeIdx] || `(${currentStrokeIdx + 1})`} (Stroke #{currentStrokeIdx + 1}: {expectedStrokeLabel})
                  </strong>{' '}
                  and trace along the dashed arrow!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startStrokeTutorialDemo()}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                aria-label={`Watch animated stroke order demo for ${selectedChar}`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {isDemoPlaying ? 'Playing Demo... (示範中)' : `Watch Stroke Demo (播放「${selectedChar}」筆順)`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowTutorialGuide(false)}
                className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer whitespace-nowrap"
              >
                Hide Tutorial
              </button>
            </div>
          </div>

          {/* 3 Step-by-Step Writing Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-3.5 pt-3 border-t border-emerald-200/60 dark:border-slate-700">
            {HANZI_DRAWING_TUTORIAL_STEPS.map((rule) => (
              <div
                key={rule.step}
                className="p-2.5 rounded-xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/80 text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    {rule.step}
                  </span>
                  <span>{rule.titleEn}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {rule.ruleSummary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Practice Workspace: Left Info + Right Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Side: Character Details & Interactive Stroke-by-Stroke Guide */}
        <div className="md:col-span-5 flex flex-col gap-3.5 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Radical: {charInfo.radical}
              </span>
              <h2 className="text-4xl font-twkai font-black text-slate-900 dark:text-slate-100 mt-1">
                {selectedChar}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  {charInfo.pinyin}
                </span>
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-emerald-100 text-slate-600 dark:text-slate-200 hover:text-emerald-700 transition-colors cursor-pointer"
                  title="Listen pronunciation (Mandarin)"
                  aria-label={`Pronounce ${selectedChar}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Stroke Progress
              </span>
              <span className="text-2xl font-black text-slate-800 dark:text-slate-100 tabular-nums">
                {completedStrokes.length} / {requiredStrokesList.length}
              </span>
              {lastAccuracy !== null && (
                <span
                  className={`block text-[11px] font-bold mt-0.5 tabular-nums ${
                    lastAccuracy >= 45
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  Guide Match: {lastAccuracy}%
                </span>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-700 pt-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Meaning
            </h3>
            <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
              {charInfo.meaning}
            </p>
          </div>

          {/* Interactive Stroke Sequence Chips (Click any chip to preview that stroke's animation!) */}
          <div className="border-t border-slate-100 dark:border-slate-700 pt-3">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Stroke Order Guide (點選筆畫可看示範)
              </h3>
              {mistakeCount > 0 && (
                <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 tabular-nums whitespace-nowrap shrink-0 px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800">
                  Mistakes: {mistakeCount}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5" aria-label="Stroke order list">
              {requiredStrokesList.map((stroke, idx) => {
                const isDone = idx < completedStrokes.length;
                const isCurrent = !isCompleted && idx === currentStrokeIdx;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => startStrokeTutorialDemo(idx)}
                    title={`Click to preview how to draw Stroke #${idx + 1}: ${stroke}`}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all flex items-center gap-1 cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                        : isCurrent
                        ? 'bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-400 dark:border-amber-600 ring-2 ring-amber-400/30 font-bold'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                    }`}
                  >
                    <span className="font-bold">{isDone ? '✓' : `${idx + 1}.`}</span>
                    <span>{stroke}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Stroke Direction & Rule Prompt */}
            {!isCompleted && activeTrajectory && (
              <div className="mt-3 p-2.5 rounded-xl bg-amber-50/80 dark:bg-slate-900/90 border border-amber-200 dark:border-slate-700 text-xs">
                <div className="font-bold text-amber-900 dark:text-amber-300 flex items-center justify-between gap-1.5">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>
                      Current Target — Stroke #{currentStrokeIdx + 1}: {expectedStrokeLabel}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => startStrokeTutorialDemo(currentStrokeIdx)}
                    className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    ▶ Preview Stroke
                  </button>
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-200 mt-1 font-medium">
                  {currentDirectionInfo.directionHint}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {activeTrajectory.ruleTip}
                </p>
              </div>
            )}
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 mt-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setPracticeMode('guided')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                practiceMode === 'guided'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
              aria-pressed={practiceMode === 'guided'}
            >
              🎯 Strict Guide Check
            </button>
            <button
              type="button"
              onClick={() => setPracticeMode('freehand')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                practiceMode === 'freehand'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
              aria-pressed={practiceMode === 'freehand'}
            >
              ✏️ Freehand Practice
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Mi-Zi-Ge Practice Canvas + Animated Stroke Tutorial Overlay */}
        <div className="md:col-span-7 flex flex-col items-center min-w-0">
          {/* Next Stroke Banner Above Box */}
          <div className="mb-2.5 max-w-full overflow-hidden px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs flex items-center gap-2">
            {isCompleted ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Character 「{selectedChar}」 Complete!
              </span>
            ) : (
              <>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold whitespace-nowrap shrink-0">
                  {isDemoPlaying ? 'Demo Stroke' : 'Write Stroke'} {currentStrokeIdx + 1}/
                  {requiredStrokesList.length}:
                </span>
                <span className="font-bold whitespace-nowrap shrink-0">{expectedStrokeLabel}</span>
                <span className="hidden sm:inline text-slate-400">·</span>
                <span className="hidden sm:inline text-slate-500 dark:text-slate-400 truncate">
                  {currentDirectionInfo.directionHint}
                </span>
              </>
            )}
          </div>

          <div
            className={`relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden mizige-grid border-4 transition-colors shadow-inner flex items-center justify-center ${
              feedbackStatus === 'wrong'
                ? 'border-rose-500 dark:border-rose-500'
                : feedbackStatus === 'completed'
                ? 'border-emerald-500 dark:border-emerald-500'
                : isDemoPlaying
                ? 'border-amber-500 dark:border-amber-500'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {/* Fallback Background Canvas Ghost Template (used only when SVG stroke outlines are unavailable) */}
            <canvas
              ref={guideCanvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              aria-hidden="true"
            />

            {/* Authentic Per-Stroke Kaiti (楷書) Calligraphy Vector Layer & Directional Guide Overlay */}
            <svg
              viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="hanzi-stroke-arrow"
                  markerWidth="7"
                  markerHeight="7"
                  refX="5"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 7 3.5, 0 7" fill="#f59e0b" />
                </marker>
              </defs>

              {/* 1. Authentic Kaiti Vector Outlines per Stroke (1024x1024 -> 288x288 transform) */}
              {hasVectorStrokes && (
                <g
                  transform={`scale(${CANVAS_SIZE / 1024}, -${CANVAS_SIZE / 1024}) translate(0, -900)`}
                >
                  {strokeTrajectories.map((st, idx) => {
                    if (!st.svgPath) return null;
                    const isStrokeDone = isDemoPlaying
                      ? idx < demoStrokeIndex
                      : idx < completedStrokes.length;
                    const isTargetStroke = !isCompleted && idx === currentStrokeIdx;

                    if (isStrokeDone && practiceMode === 'guided') {
                      return (
                        <path
                          key={st.strokeNumber}
                          d={st.svgPath}
                          fill="#047857"
                          className="dark:fill-emerald-400 transition-colors duration-200"
                        />
                      );
                    }

                    if (!showGuideOutline) return null;

                    if (isTargetStroke) {
                      return (
                        <path
                          key={st.strokeNumber}
                          d={st.svgPath}
                          fill="rgba(245, 158, 11, 0.28)"
                          stroke="rgba(217, 119, 6, 0.45)"
                          strokeWidth="10"
                        />
                      );
                    }

                    return (
                      <path
                        key={st.strokeNumber}
                        d={st.svgPath}
                        fill="rgba(100, 116, 139, 0.24)"
                        className="dark:fill-slate-600/40"
                      />
                    );
                  })}
                </g>
              )}

              {/* 2. Directional Stroke Guide & Animated Brush Tutorial Overlay */}
              {(showStrokeArrowHint || isDemoPlaying) && !isCompleted && activeTrajectory && (
                <>
                  {/* In Demo Mode without vector paths, show previous demo strokes in soft emerald */}
                  {isDemoPlaying &&
                    !hasVectorStrokes &&
                    strokeTrajectories.slice(0, demoStrokeIndex).map((st) => (
                      <polyline
                        key={st.strokeNumber}
                        points={st.points.map((p) => `${p.x},${p.y}`).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.55"
                      />
                    ))}

                  {/* Dashed Directional Guide Arrow for Current Target Stroke */}
                  <polyline
                    points={activeSvgPointsAttr}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="4"
                    strokeDasharray="7 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd="url(#hanzi-stroke-arrow)"
                    opacity="0.95"
                  />

                  {/* Numbered Start Circle (①, ②, ③...) with glowing beacon showing where to begin */}
                  <g
                    transform={`translate(${activeTrajectory.startPoint.x}, ${activeTrajectory.startPoint.y})`}
                  >
                    <circle
                      r="18"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                      className="animate-spin origin-center opacity-75"
                    />
                    <circle
                      r="12.5"
                      fill="#f59e0b"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      className="drop-shadow-md"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#ffffff"
                      fontSize="11.5"
                      fontWeight="bold"
                    >
                      {currentStrokeIdx + 1}
                    </text>
                  </g>

                  {/* Animated Brush Tip during Tutorial Demo Playback */}
                  {isDemoPlaying && (
                    <g transform={`translate(${animatedBrushPos.x}, ${animatedBrushPos.y})`}>
                      <circle r="14" fill="#10b981" fillOpacity="0.28" />
                      <circle r="8" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
                    </g>
                  )}
                </>
              )}
            </svg>

            {/* Interactive Drawing Canvas */}
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute inset-0 w-full h-full cursor-crosshair touch-none z-10"
              aria-label={`Drawing surface for character ${selectedChar}. Draw stroke by stroke following the guide.`}
            />
          </div>

          {/* Canvas Action Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <button
              type="button"
              onClick={() => startStrokeTutorialDemo()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-700 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
              title="Watch animated step-by-step stroke tutorial"
              aria-label="Watch animated stroke tutorial"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch Demo (筆順動畫)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowStrokeArrowHint(!showStrokeArrowHint)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                showStrokeArrowHint
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
              aria-pressed={showStrokeArrowHint}
              aria-label="Toggle stroke direction arrow hint"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{showStrokeArrowHint ? 'Arrow Guide ON' : 'Arrow Guide OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGuideOutline(!showGuideOutline)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition-colors cursor-pointer whitespace-nowrap"
              title="Show or hide underlying character guide"
              aria-label={showGuideOutline ? 'Hide guide outline' : 'Show guide outline'}
              aria-pressed={showGuideOutline}
            >
              {showGuideOutline ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
              <span>{showGuideOutline ? 'Hide Guide' : 'Show Guide'}</span>
            </button>

            <button
              type="button"
              onClick={handleUndoStroke}
              disabled={completedStrokes.length === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-amber-500 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
              title="Undo last stroke"
              aria-label="Undo last stroke"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Undo (復原)</span>
            </button>

            <button
              type="button"
              onClick={handleSkipStroke}
              disabled={isCompleted || !activeTrajectory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
              title="Skip this stroke if you have difficulty drawing it"
              aria-label="Skip this stroke"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>Skip (跳過)</span>
            </button>

            <button
              type="button"
              onClick={resetPracticeState}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600 hover:border-red-400 transition-colors cursor-pointer whitespace-nowrap"
              title="Clear canvas"
              aria-label="Clear drawing canvas"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsCompleted(true);
                setFeedbackStatus('completed');
                soundEffects.playFanfare();
                if (onCharacterMastered) onCharacterMastered(selectedChar);
                setFeedbackMsg(`✓ Marked "${selectedChar}" as practiced! (+25 XP)`);
              }}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap"
              aria-label="Mark character as practiced"
            >
              <Check className="w-4 h-4" />
              <span>I practiced it ✓</span>
            </button>
          </div>

          {/* Live Validation Feedback Banner (Correct / Wrong / Completed) */}
          {feedbackMsg && (
            <div
              className={`mt-3 w-full max-w-md px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 animate-fadeIn ${
                feedbackStatus === 'wrong'
                  ? 'bg-rose-50 dark:bg-rose-950/70 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              }`}
              role="status"
              aria-live="polite"
            >
              {feedbackStatus === 'wrong' ? (
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              <span className="flex-1">{feedbackMsg}</span>
              {isCompleted && (
                <button
                  type="button"
                  onClick={handleNextChar}
                  className="ml-auto underline font-bold hover:text-emerald-900 dark:hover:text-emerald-100 shrink-0 cursor-pointer"
                >
                  Next Char →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
