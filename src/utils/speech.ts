// Utilitário de Áudio Nativo em Japonês (Web Speech API) + Reconhecimento de Voz opcional

let cachedJpVoice: SpeechSynthesisVoice | null = null;
let sequenceCancelled = false;

function selectBestJpVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jpVoices.length === 0) return null;

  const preferredKeywords = ['Nanami', 'Google 日本語', 'Kyoko', 'O-Ren', 'Haruka', 'Ayumi', 'Keita'];
  for (const kw of preferredKeywords) {
    const found = jpVoices.find((v) => v.name.includes(kw));
    if (found) return found;
  }
  return jpVoices[0];
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  cachedJpVoice = selectBestJpVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedJpVoice = selectBestJpVoice();
  };
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  sequenceCancelled = true;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\[|\]|【|】|「|」/g, '')
    .replace(/……|\.\.\./g, '、')
    .replace(/〜|～/g, '')
    .trim();
}

export function speakJp(
  text: string,
  options?: { rate?: number; onEnd?: () => void; onStart?: () => void }
): void {
  if (!isSpeechSupported()) {
    options?.onEnd?.();
    return;
  }
  stopSpeaking();
  sequenceCancelled = false;

  const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(text));
  utterance.lang = 'ja-JP';
  utterance.rate = options?.rate ?? 0.92;
  utterance.pitch = 1.0;

  if (!cachedJpVoice) {
    cachedJpVoice = selectBestJpVoice();
  }
  if (cachedJpVoice) {
    utterance.voice = cachedJpVoice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function speakSequence(
  texts: string[],
  rate: number,
  onIndexChange: (index: number) => void,
  onDone: () => void,
  pauseMs = 600
): void {
  if (!isSpeechSupported() || texts.length === 0) {
    onDone();
    return;
  }
  stopSpeaking();
  sequenceCancelled = false;

  let current = 0;

  const speakNext = () => {
    if (sequenceCancelled || current >= texts.length) {
      onIndexChange(-1);
      onDone();
      return;
    }

    onIndexChange(current);
    const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(texts[current]));
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    if (!cachedJpVoice) cachedJpVoice = selectBestJpVoice();
    if (cachedJpVoice) utterance.voice = cachedJpVoice;

    utterance.onend = () => {
      if (sequenceCancelled) return;
      current += 1;
      window.setTimeout(speakNext, pauseMs);
    };
    utterance.onerror = () => {
      onIndexChange(-1);
      onDone();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNext();
}

// Reconhecimento de voz opcional (Chrome / Edge) para praticar fala
interface SpeechRecEvent {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function isRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function createJapaneseRecognition(
  onResult: (transcript: string) => void,
  onError: (msg: string) => void,
  onEnd: () => void
): SpeechRecInstance | null {
  if (!isRecognitionSupported()) return null;
  const w = window as unknown as Record<string, new () => SpeechRecInstance>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec = new Ctor();
  rec.lang = 'ja-JP';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (event) => {
    const text = event.results?.[0]?.[0]?.transcript ?? '';
    if (text) onResult(text);
  };
  rec.onerror = (event) => {
    onError(event.error || 'erro-microfone');
  };
  rec.onend = onEnd;
  return rec;
}
