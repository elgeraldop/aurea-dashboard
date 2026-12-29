import { useCallback, useEffect, useRef, useState } from 'react';

export type VoicePhase = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionErrorLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((ev: SpeechRecognitionErrorLike) => void) | null;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
}

interface WindowWithSpeech extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

/**
 * Strip markdown formatting so TTS reads natural Spanish speech
 * without pronouncing asterisks, backticks, or hashes.
 */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' bloque de código ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[-*•]\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickBestSpanishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const spanish = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (!spanish.length) return null;

  // Prefer natural / enhanced / Siri / Google / Paulina / Monica / Jorge voices
  const preferredPatterns = [
    /siri/i,
    /enhanced/i,
    /premium/i,
    /paulina/i,
    /m[oó]nica/i,
    /jorge/i,
    /google español/i,
    /es-419|es-ve|es-mx|es-es/i,
  ];
  for (const pat of preferredPatterns) {
    const match = spanish.find((v) => pat.test(v.name) || pat.test(v.lang));
    if (match) return match;
  }
  return spanish[0];
}

export function useVoiceAssistant(options: {
  onFinalTranscript: (transcript: string) => Promise<void>;
  keepAwake: boolean;
}) {
  const { onFinalTranscript, keepAwake } = options;

  const [phase, setPhase] = useState<VoicePhase>('idle');
  const [interimText, setInterimText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.05);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalBufferRef = useRef('');
  const isManualStopRef = useRef(false);
  const onFinalRef = useRef(onFinalTranscript);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);

  onFinalRef.current = onFinalTranscript;

  const SpeechCtor =
    typeof window !== 'undefined'
      ? (window as WindowWithSpeech).SpeechRecognition ||
        (window as WindowWithSpeech).webkitSpeechRecognition
      : undefined;

  const isSttSupported = Boolean(SpeechCtor);
  const isTtsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Load TTS voices (Chrome & Safari populate asynchronously)
  useEffect(() => {
    if (!isTtsSupported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isTtsSupported]);

  // Screen Wake Lock while Driving Mode overlay is open
  useEffect(() => {
    if (!keepAwake) {
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
      return;
    }

    let cancelled = false;
    const requestLock = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
        };
        if (nav.wakeLock && !cancelled) {
          wakeLockRef.current = await nav.wakeLock.request('screen');
        }
      } catch {
        // Wake Lock not supported or denied (e.g., low power mode) — safe to ignore
      }
    };
    requestLock();

    const onVisChange = () => {
      if (document.visibilityState === 'visible' && keepAwake) {
        requestLock();
      }
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisChange);
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
    };
  }, [keepAwake]);

  // Unlock iOS speechSynthesis inside direct tap gesture
  const unlockAudio = useCallback(() => {
    if (!isTtsSupported) return;
    try {
      window.speechSynthesis.cancel();
      const primer = new SpeechSynthesisUtterance(' ');
      primer.volume = 0;
      primer.rate = 10;
      window.speechSynthesis.speak(primer);
    } catch {
      // Ignore primer errors
    }
  }, [isTtsSupported]);

  const stopSpeaking = useCallback(() => {
    if (isTtsSupported) {
      window.speechSynthesis.cancel();
    }
    setPhase((prev) => (prev === 'speaking' ? 'idle' : prev));
  }, [isTtsSupported]);

  const stopListening = useCallback(() => {
    isManualStopRef.current = true;
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
  }, []);

  const stopAll = useCallback(() => {
    isManualStopRef.current = true;
    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore
    }
    if (isTtsSupported) {
      window.speechSynthesis.cancel();
    }
    setInterimText('');
    setPhase('idle');
  }, [isTtsSupported]);

  const speak = useCallback(
    (text: string, onDone?: () => void) => {
      const clean = cleanTextForSpeech(text);
      if (!clean || !isTtsSupported) {
        setPhase('idle');
        onDone?.();
        return;
      }

      window.speechSynthesis.cancel();
      setPhase('speaking');

      // Split long responses into sentence chunks so iOS Safari TTS never cuts off after ~15s
      const chunks = clean.match(/[^.!?]+[.!?]*\s*/g)?.filter((c) => c.trim()) ?? [clean];
      const voice = pickBestSpanishVoice(
        voicesRef.current.length ? voicesRef.current : window.speechSynthesis.getVoices()
      );

      let index = 0;
      const speakNext = () => {
        if (index >= chunks.length) {
          setPhase('idle');
          onDone?.();
          return;
        }
        const utterance = new SpeechSynthesisUtterance(chunks[index].trim());
        utterance.lang = voice?.lang || 'es-ES';
        if (voice) utterance.voice = voice;
        utterance.rate = speechRate;
        utterance.pitch = 1;

        utterance.onend = () => {
          index += 1;
          speakNext();
        };
        utterance.onerror = () => {
          setPhase('idle');
          onDone?.();
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    },
    [isTtsSupported, speechRate]
  );

  const startListening = useCallback(() => {
    setErrorMsg(null);
    unlockAudio();

    if (!SpeechCtor) {
      setErrorMsg(
        'Tu navegador no permite reconocimiento de voz integrado. Usa los botones rápidos de abajo o abre AUREA en Safari / Chrome.'
      );
      setPhase('error');
      return;
    }

    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore
    }

    const rec = new SpeechCtor();
    rec.lang = 'es-ES';
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    finalBufferRef.current = '';
    isManualStopRef.current = false;
    setInterimText('');

    rec.onstart = () => {
      setPhase('listening');
    };

    rec.onresult = (event: SpeechRecognitionEventLike) => {
      let interim = '';
      let finalChunk = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        const txt = res[0]?.transcript ?? '';
        if (res.isFinal) {
          finalChunk += txt;
        } else {
          interim += txt;
        }
      }
      if (finalChunk) {
        finalBufferRef.current = `${finalBufferRef.current} ${finalChunk}`.trim();
      }
      setInterimText(`${finalBufferRef.current} ${interim}`.trim());
    };

    rec.onerror = (ev: SpeechRecognitionErrorLike) => {
      if (ev.error === 'aborted') {
        setPhase('idle');
        return;
      }
      if (ev.error === 'no-speech') {
        setErrorMsg('No te escuché. Toca el micrófono e inténtalo de nuevo.');
        setPhase('idle');
        return;
      }
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        setErrorMsg(
          'Permiso de micrófono denegado. Actívalo en Ajustes de Safari/iPhone para usar AUREA Voz.'
        );
        setPhase('error');
        return;
      }
      setErrorMsg(`Error de micrófono: ${ev.error}`);
      setPhase('error');
    };

    rec.onend = () => {
      const captured = finalBufferRef.current.trim();
      if (captured) {
        setPhase('thinking');
        onFinalRef.current(captured);
      } else if (!isManualStopRef.current) {
        setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
      }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch {
      setErrorMsg('No se pudo activar el micrófono. Toca de nuevo para reintentar.');
      setPhase('error');
    }
  }, [SpeechCtor, unlockAudio]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore
      }
      if (isTtsSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isTtsSupported]);

  return {
    phase,
    setPhase,
    interimText,
    errorMsg,
    isSttSupported,
    isTtsSupported,
    speechRate,
    setSpeechRate,
    startListening,
    stopListening,
    stopSpeaking,
    stopAll,
    speak,
    unlockAudio,
  };
}
