/**
 * Web Audio API procedural synthesizer for instant, zero-latency (<5ms) audio feedback
 * + Pre-warmed native SpeechSynthesis API for Mandarin (zh-TW) pronunciation.
 */
class SoundEffectsSynthesizer {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlockAudio = () => {
        this.initContext();
      };
      window.addEventListener('pointerdown', unlockAudio, { passive: true, once: true });
      window.addEventListener('keydown', unlockAudio, { passive: true, once: true });
    }
  }

  public initContext(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx({ latencyHint: 'interactive' });
        } catch {
          this.ctx = new AudioCtx();
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playCorrect() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.playTone(523.25, 'sine', now, 0.09); // C5
    this.playTone(659.25, 'sine', now + 0.065, 0.09); // E5
    this.playTone(783.99, 'sine', now + 0.13, 0.2); // G5
  }

  playIncorrect() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.playTone(180, 'sawtooth', now, 0.11, 0.15);
    this.playTone(145, 'sawtooth', now + 0.075, 0.2, 0.15);
  }

  playFanfare() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.playTone(261.63, 'triangle', now, 0.09);
    this.playTone(329.63, 'triangle', now + 0.07, 0.09);
    this.playTone(392.0, 'triangle', now + 0.14, 0.09);
    this.playTone(523.25, 'sine', now + 0.21, 0.11);
    this.playTone(659.25, 'sine', now + 0.28, 0.13);
    this.playTone(783.99, 'sine', now + 0.35, 0.16);
    this.playTone(1046.5, 'sine', now + 0.42, 0.36);
  }

  playVictory() {
    this.playFanfare();
  }

  /**
   * Instant cheerful Panda voice greeting (0ms latency via Web Audio API)
   */
  playPandaChirp() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.playTone(783.99, 'sine', now, 0.065, 0.11); // G5
    this.playTone(987.77, 'sine', now + 0.05, 0.075, 0.12); // B5
    this.playTone(1174.66, 'sine', now + 0.1, 0.12, 0.13); // D6
  }

  /**
   * Short, gentle syllable blip synced with the Panda's animated mouth during tutorial speech
   */
  playPandaSyllable(stepIndex: number = 0) {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const pentatonic = [587.33, 659.25, 783.99, 880.0, 1046.5, 987.77];
    const freq = pentatonic[Math.abs(stepIndex) % pentatonic.length];
    const now = this.ctx.currentTime;
    this.playTone(freq, 'sine', now, 0.045, 0.055);
  }

  /**
   * Soft calligraphy brush swoosh sound for Hanzi stroke tutorial animation
   */
  playBrushStroke(strokeIdx: number = 0) {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [440.0, 493.88, 523.25, 587.33, 659.25, 783.99];
    const freq = notes[Math.abs(strokeIdx) % notes.length];
    const now = this.ctx.currentTime;
    this.playTone(freq, 'triangle', now, 0.08, 0.08);
  }

  playEvolutionFanfare() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.playTone(392.0, 'triangle', now, 0.1);
    this.playTone(523.25, 'triangle', now + 0.09, 0.1);
    this.playTone(659.25, 'triangle', now + 0.18, 0.12);
    this.playTone(783.99, 'sine', now + 0.28, 0.15);
    this.playTone(1046.5, 'sine', now + 0.4, 0.2);
    this.playTone(1318.51, 'sine', now + 0.55, 0.45);
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    maxGain: number = 0.12
  ) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(maxGain, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {
      // Audio autoplay policy fallback
    }
  }
}

export const soundEffects = new SoundEffectsSynthesizer();

export const playCorrect = () => soundEffects.playCorrect();
export const playIncorrect = () => soundEffects.playIncorrect();
export const playFanfare = () => soundEffects.playFanfare();
export const playPandaChirp = () => soundEffects.playPandaChirp();
export const playEvolutionFanfare = () => soundEffects.playEvolutionFanfare();

// Pre-warm and cache Mandarin voices to eliminate first-utterance SpeechSynthesis delay
let cachedZhVoice: SpeechSynthesisVoice | null = null;

function resolveBestZhVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  if (cachedZhVoice) return cachedZhVoice;

  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  cachedZhVoice =
    voices.find((v) => v.lang === 'zh-TW' || v.lang === 'cmn-Hant-TW') ||
    voices.find((v) => v.lang === 'zh-HK' || v.lang === 'zh-CN') ||
    voices.find((v) => v.lang.startsWith('zh') || v.lang.startsWith('cmn')) ||
    null;

  return cachedZhVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    resolveBestZhVoice();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      cachedZhVoice = null;
      resolveBestZhVoice();
    });
  } catch {
    // Ignore in restricted environments
  }
}

/**
 * Stop any ongoing speech synthesis immediately
 */
export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

/**
 * Zero-latency Text-to-Speech using pre-warmed SpeechSynthesis API + immediate Web Audio chime
 */
export function speakText(
  text: string,
  rate: number = 0.92,
  options?: { playInstantChime?: boolean; onStart?: () => void; onEnd?: () => void }
): Promise<void> {
  return new Promise((resolve) => {
    if (options?.playInstantChime) {
      soundEffects.playPandaChirp();
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      options?.onStart?.();
      options?.onEnd?.();
      resolve();
      return;
    }

    try {
      const synth = window.speechSynthesis;
      // Only call cancel() if currently speaking or pending to avoid Chrome's 400ms cancel->speak stall
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      const zhVoice = resolveBestZhVoice();
      if (zhVoice) {
        utterance.voice = zhVoice;
      }

      const hasChinese = /[\u4e00-\u9fa5]/.test(text);
      utterance.lang = hasChinese ? 'zh-TW' : 'en-US';
      utterance.rate = rate;

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        options?.onEnd?.();
        resolve();
      };

      utterance.onstart = () => {
        options?.onStart?.();
      };
      utterance.onend = finish;
      utterance.onerror = finish;

      synth.speak(utterance);
      // Trigger onStart immediately for visual lip-sync responsiveness
      options?.onStart?.();
    } catch {
      options?.onEnd?.();
      resolve();
    }
  });
}
