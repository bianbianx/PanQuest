/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Send, Bot, Volume2, VolumeX, Sparkles, Trash2, Copy, Check, 
  Mic, MicOff, ExternalLink
} from 'lucide-react';
import { ChatMessage, AccessibilitySettings } from '../types';
import { speakText, soundEffects } from '../utils/audio';

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentStageTitle?: string;
  currentStageWords?: string;
  settings: AccessibilitySettings;
}

type TutorMode = 'coach' | 'roleplay' | 'correct' | 'quiz';

const MODE_CONFIG: Record<
  TutorMode,
  {
    label: string;
    zhLabel: string;
    placeholder: string;
    prompts: string[];
  }
> = {
  coach: {
    label: 'Converse & Ask',
    zhLabel: '自由問答',
    placeholder: 'Ask anything or chat in Chinese / English...',
    prompts: [
      '你好！How are you today?',
      'What does 謝謝 mean and how do I use it?',
      'How do I order food in Taiwan?',
      'Explain the difference between 你 and 您',
    ],
  },
  roleplay: {
    label: 'Roleplay',
    zhLabel: '情境對話',
    placeholder: 'Reply in Chinese or pick a scenario below...',
    prompts: [
      'Order bubble tea at a Taipei shop (點珍珠奶茶)',
      '我要一杯珍珠奶茶，半糖少冰，謝謝！',
      'Ask for directions to Taipei 101 MRT station',
      'Stroll through Raohe Night Market (饒河夜市)',
    ],
  },
  correct: {
    label: 'Check',
    zhLabel: '句子批改',
    placeholder: 'Paste a Chinese sentence to check grammar...',
    prompts: [
      'Check my sentence: 我昨天去台灣買珍珠奶茶',
      'How to say "Nice to meet you" politely?',
      'What is the grammar pattern for "是...的"?',
      'How do I remember the strokes for 觀 and 廳?',
    ],
  },
  quiz: {
    label: 'Quiz Me',
    zhLabel: 'AI 隨堂考',
    placeholder: 'Type A, B, or C, or ask for a new question...',
    prompts: [
      'Give me a vocabulary quiz for this stage',
      'A',
      'Test me on a 4-character idiom (成語)',
      'How do I count 1 to 10 in Chinese?',
    ],
  },
};

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  isOpen,
  onClose,
  currentStageTitle = 'TOCFL Novice 1',
  currentStageWords = '你好, 謝謝, 老師, 同學, 珍珠奶茶',
  settings,
}) => {
  const [mode, setMode] = useState<TutorMode>('coach');
  const [autoSpeak, setAutoSpeak] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `你好！我是你的熊貓華語導師 (Hello! I'm your Panda Mandarin Coach).\n\nYou can **have a real conversation** with me in Chinese or English, ask what any word means, or switch between **Converse & Ask**, **Roleplay**, **Check**, and **Quiz Me** above!`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleModeSwitch = (newMode: TutorMode) => {
    setMode(newMode);
    soundEffects.playPandaChirp();
  };

  const handleSpeakChineseFromMessage = (text: string) => {
    // Extract Chinese characters and punctuation for natural Mandarin TTS
    const chineseMatches = text.match(/[\u4e00-\u9fa5，。！？、；：「」]+/g);
    if (chineseMatches && chineseMatches.length > 0) {
      speakText(chineseMatches.slice(0, 6).join('，'), settings.speechRate);
    } else {
      speakText(text, settings.speechRate);
    }
  };

  const handleToggleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setInput((prev) => prev || '你好！請問這課的重點是什麼？');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'zh-TW';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSend = async (textToSend?: string, overrideMode?: TutorMode) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    const activeMode = overrideMode || mode;
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMessage].slice(-8).map((m) => ({
      role: m.role || 'assistant',
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          prompt: text,
          stageName: currentStageTitle,
          currentWords: currentStageWords,
          mode: activeMode,
          history: nextHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const replyText = data.reply || '抱歉，我現在無法回答。請再試一次。';
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        timestamp: Date.now(),
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      setMessages((prev) => [...prev, assistantMessage]);

      if (autoSpeak) {
        handleSpeakChineseFromMessage(replyText);
      }
    } catch {
      const fallbackMessage: ChatMessage = {
        id: `assistant-fallback-${Date.now()}`,
        role: 'assistant',
        text: `🌟 **${currentStageTitle} 導師解析**\n\n針對「${text}」：\n• **繁體中文：** 很高興能跟你一起練習中文！我們可以從本課詞彙（${currentStageWords}）開始造句。\n• **Pinyin:** *Hěn gāoxìng néng gēn nǐ yìqǐ liànxí Zhōngwén!*`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        text: `你好！對話已重置 (Conversation reset). Pick a mode or ask a question about **${currentStageTitle}**!`,
        timestamp: Date.now(),
      },
    ]);
  };

  // Format simple **bold** segments cleanly
  const renderFormattedText = (raw: string) => {
    const parts = raw.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-bold text-emerald-900 dark:text-emerald-300">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  if (!isOpen) return null;

  const activeModeConfig = MODE_CONFIG[mode];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutor-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-900">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="tutor-title" className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                Panda AI Mandarin Coach (熊貓導師)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Focus: {currentStageTitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setAutoSpeak((prev) => !prev)}
              className={`px-2.5 min-h-[36px] flex items-center gap-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                autoSpeak
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Toggle Auto-Speak AI Mandarin Replies"
              aria-label="Toggle Auto-Speak AI Mandarin Replies"
            >
              {autoSpeak ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{autoSpeak ? 'Voice ON' : 'Voice OFF'}</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              aria-label="Close AI Tutor Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4 Interactive Tutoring Mode Tabs */}
        <div className="px-3 py-2 bg-slate-100/80 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 grid grid-cols-4 gap-1">
          {(Object.keys(MODE_CONFIG) as TutorMode[]).map((mKey) => {
            const cfg = MODE_CONFIG[mKey];
            const isSelected = mode === mKey;
            return (
              <button
                key={mKey}
                type="button"
                onClick={() => handleModeSwitch(mKey)}
                className={`py-1.5 px-2 rounded-xl text-center transition cursor-pointer flex flex-col items-center justify-center ${
                  isSelected
                    ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-xs font-bold border border-emerald-200 dark:border-emerald-800/60'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span className="text-xs whitespace-nowrap">{cfg.label}</span>
                <span className="text-[10px] opacity-75 whitespace-nowrap">{cfg.zhLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-emerald-600 text-white rounded-br-xs shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-xs border border-slate-200/70 dark:border-slate-700/70'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{renderFormattedText(msg.text)}</div>

                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5">
                      {msg.sources.map((src, sIdx) => (
                        <a
                          key={sIdx}
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span className="truncate max-w-[180px]">{src.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {!isUser && (
                  <div className="flex items-center gap-3 mt-1.5 px-1">
                    <button
                      type="button"
                      onClick={() => handleSpeakChineseFromMessage(msg.text)}
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 transition cursor-pointer"
                      aria-label="Listen to Chinese pronunciation"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Pronounce Chinese</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.text, msg.id)}
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 flex items-center gap-1 transition cursor-pointer"
                      aria-label="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-300 text-xs py-2.5 px-3.5 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit border border-slate-200 dark:border-slate-700">
              <Bot className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Panda Coach is crafting your explanation...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Mode-Specific Quick Suggestions */}
        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Try asking ({activeModeConfig.zhLabel}):</span>
            </span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            {activeModeConfig.prompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={isLoading}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 text-left transition disabled:opacity-50 cursor-pointer font-medium"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form with Voice Input & Send */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2 pb-safe"
        >
          <button
            type="button"
            onClick={handleToggleVoiceInput}
            className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center transition cursor-pointer border ${
              isListening
                ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
            }`}
            title={isListening ? 'Stop voice input' : 'Speak Mandarin or English'}
            aria-label={isListening ? 'Stop voice input' : 'Voice input'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={activeModeConfig.placeholder}
            disabled={isLoading}
            className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
            aria-label="Message AI tutor"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white transition flex items-center justify-center disabled:text-slate-400 cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
