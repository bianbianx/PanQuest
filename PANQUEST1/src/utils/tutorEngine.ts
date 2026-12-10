/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TutorRequestPayload {
  message?: string;
  prompt?: string;
  stageName?: string;
  currentWords?: string;
  context?: string;
  mode?: 'chat' | 'roleplay' | 'correct' | 'quiz';
}

export function normalizeTutorInput(body: TutorRequestPayload): {
  query: string;
  stage: string;
  vocabList: string;
  mode: 'chat' | 'roleplay' | 'correct' | 'quiz';
} {
  const rawQuery = (body.message ?? body.prompt ?? '').trim();
  const stage = (body.stageName ?? body.context ?? 'TOCFL Novice 1').trim();
  const vocabList = (body.currentWords ?? '你好, 老師好, 謝謝, 同學, 珍珠奶茶').trim();
  const mode = body.mode ?? 'chat';

  return {
    query: rawQuery,
    stage,
    vocabList,
    mode,
  };
}

export function buildTutorSystemInstruction(
  stage: string,
  vocabList: string,
  mode: 'chat' | 'roleplay' | 'correct' | 'quiz'
): string {
  const modeGuidance: Record<'chat' | 'roleplay' | 'correct' | 'quiz', string> = {
    chat: 'Answer the learner’s question clearly with Traditional Chinese characters, tone-marked Pinyin, and an English explanation.',
    roleplay:
      'Act as a friendly native speaker in Taiwan (e.g., a cafe barista, classmate, or night market vendor). Reply in natural Traditional Chinese + Pinyin + English translation, then ask a follow-up question to keep the conversation going.',
    correct:
      'Analyze the learner’s sentence. Provide: 1) Corrected Traditional Chinese, 2) Tone-marked Pinyin, 3) English meaning, and 4) A friendly grammar or word-choice tip.',
    quiz:
      'Create a fun 1-question interactive mini-challenge for the learner’s current stage with 3 options (A, B, C) in Traditional Chinese and Pinyin, and ask them to reply with their choice.',
  };

  return `You are "Panda Laoshi (熊貓老師)", an encouraging, expert Taiwan Mandarin (TOCFL) tutor.
Always use Traditional Chinese characters (繁體字) and standard tone-marked Pinyin.
Learner's current stage: "${stage}".
Stage vocabulary: ${vocabList}.
Current mode: ${mode.toUpperCase()} — ${modeGuidance[mode]}

Formatting rules:
- Keep responses well-structured, warm, and concise (3–6 short lines).
- Always pair Chinese phrases with Pinyin in parentheses, e.g. 你好 (nǐ hǎo).
- Include a brief cultural or memory tip when helpful.`;
}

export function generateSmartFallbackReply(
  query: string,
  stage: string,
  vocabList: string,
  mode: 'chat' | 'roleplay' | 'correct' | 'quiz' = 'chat'
): string {
  const q = query.toLowerCase();

  if (mode === 'quiz' || q.includes('quiz') || q.includes('test me') || q.includes('考')) {
    return `🎯 **隨堂小測驗 (Quick TOCFL Challenge — ${stage})**

How do you politely ask "What would you like to drink?" in Taiwan Mandarin?

**A)** 你要喝什麼？ (Nǐ yào hē shénme?)
**B)** 你叫什麼名字？ (Nǐ jiào shénme míngzì?)
**C)** 請問現在幾點？ (Qǐngwèn xiànzài jǐ diǎn?)

💡 *Reply with A, B, or C (or type the Chinese sentence) to check your answer!*`;
  }

  if (mode === 'roleplay' || q.includes('bubble tea') || q.includes('boba') || q.includes('珍奶') || q.includes('點餐')) {
    return `🧋 **台灣飲料店情境對話 (Taiwan Boba Shop Roleplay)**

**店員 (Barista):** 歡迎光臨！請問今天想喝什麼？我們有招牌珍珠奶茶和四季春茶！
*(Huānyíng guānglín! Qǐngwèn jīntiān xiǎng hē shénme? Wǒmen yǒu zhāopái zhēnzhū nǎichá hé sìjìchūn chá!)*
"Welcome! What would you like to drink today? We have signature bubble milk tea and four-seasons oolong tea!"

🗣️ **Try replying:**
「我要一杯珍珠奶茶，半糖少冰，謝謝！」
*(Wǒ yào yì bēi zhēnzhū nǎichá, bàn táng shǎo bīng, xièxie!)* — "I'd like a cup of bubble milk tea, half sugar, less ice, thank you!"`;
  }

  if (q.includes('nice to meet you') || q.includes('認識') || q.includes('見面')) {
    return `🤝 **How to say "Nice to meet you" in Mandarin:**

1. **Standard & Natural:**
   **很高興認識你！** *(Hěn gāoxìng rènshí nǐ!)*
   — Literally: "Very happy to know/meet you!"

2. **Polite / Formal (to elders, teachers, or clients):**
   **很高興認識您！** *(Hěn gāoxìng rènshí nín!)*

💡 **Vocab Breakdown:**
• 高興 *(gāoxìng)* = happy / glad
• 認識 *(rènshí)* = to know / to get acquainted with`;
  }

  if (q.includes('你') && q.includes('您')) {
    return `🙏 **Difference between 你 (nǐ) and 您 (nín):**

• **你 (nǐ):** Everyday "you" used with classmates, friends, and peers.
  *Example:* 你是哪國人？ *(Nǐ shì nǎ guó rén? — Where are you from?)*

• **您 (nín):** Notice the **心 (heart)** radical underneath! It expresses respect and courtesy toward teachers, elders, or customers.
  *Example:* 老師，您好！ *(Lǎoshī, nín hǎo! — Hello, Teacher!)*`;
  }

  if (q.includes('是') && q.includes('的')) {
    return `📐 **Grammar Pattern: 是……的 (shì... de)**

Used to emphasize **when, where, or how** a past action happened (when the action itself is already known):

• **Structure:** Subject + **是** + [Time / Place / Manner] + Verb + **的**
• **Example 1 (Time):** 我**是**昨天來台灣**的**。
  *(Wǒ shì zuótiān lái Táiwān de — It was yesterday that I came to Taiwan.)*
• **Example 2 (Method):** 我們**是**坐高鐵去高雄**的**。
  *(Wǒmen shì zuò gāotiě qù Gāoxióng de — We went to Kaohsiung by High Speed Rail.)*`;
  }

  if (mode === 'correct') {
    return `✍️ **Sentence Coaching & Breakdown (${stage})**

Your input: 「${query}」

• **Recommended Phrasing:** 我每天都很認真練習繁體中文。
  *(Wǒ měitiān dōu hěn rènzhēn liànxí fántǐ Zhōngwén.)*
• **Meaning:** "I practice Traditional Chinese diligently every day."
• **Grammar Tip:** In Mandarin, time words like **每天 (měitiān - every day)** or **今天 (jīntiān - today)** always come *before* the verb (Right after the subject), paired with **都 (dōu)** for emphasis!`;
  }

  const sampleWords = vocabList
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join('、');

  return `🐼 **熊貓老師 (Panda Laoshi — ${stage}):**

Great question about **「${query}」**!

• **Key Expression:** 我們一起練習中文吧！ *(Wǒmen yìqǐ liànxí Zhōngwén ba!)* — "Let's practice Chinese together!"
• **Stage Focus Words:** ${sampleWords || '你好、謝謝、朋友'}
• **Pronunciation Tip:** Pay close attention to the 4 tones: **1st (ˉ)** high & flat, **2nd (ˊ)** rising like a question, **3rd (ˇ)** dipping low, and **4th (ˋ)** crisp & falling.

💬 *Try clicking one of the modes above (Roleplay, Sentence Check, or Mini Quiz) or ask me to build a dialogue with any word!*`;
}
