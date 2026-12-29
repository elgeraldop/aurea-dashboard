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
  const startedRef = useRef(false);
  const startWatchdogRef = useRef<number | null>(null);
  const speakWatchdogRef = useRef<number | null>(null);
  const speakTokenRef = useRef(0);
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

  const clearWatchdogs = useCallback(() => {
    if (startWatchdogRef.current !== null) {
      window.clearTimeout(startWatchdogRef.current);
      startWatchdogRef.current = null;
    }
    if (speakWatchdogRef.current !== null) {
      window.clearTimeout(speakWatchdogRef.current);
      speakWatchdogRef.current = null;
    }
  }, []);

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
        // Ignore if unsupported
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

  const stopSpeaking = useCallback(() => {
    speakTokenRef.current += 1;
    if (speakWatchdogRef.current !== null) {
      window.clearTimeout(speakWatchdogRef.current);
      speakWatchdogRef.current = null;
    }
    if (isTtsSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setPhase((prev) => (prev === 'speaking' ? 'idle' : prev));
  }, [isTtsSupported]);

  const stopListening = useCallback(() => {
    isManualStopRef.current = true;
    if (startWatchdogRef.current !== null) {
      window.clearTimeout(startWatchdogRef.current);
      startWatchdogRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
  }, []);

  const stopAll = useCallback(() => {
    isManualStopRef.current = true;
    speakTokenRef.current += 1;
    clearWatchdogs();
    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore
    }
    if (isTtsSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setInterimText('');
    setPhase('idle');
  }, [clearWatchdogs, isTtsSupported]);

  const speak = useCallback(
    (text: string, onDone?: () => void) => {
      const clean = cleanTextForSpeech(text);
      if (!clean || !isTtsSupported) {
        setPhase('idle');
        onDone?.();
        return;
      }

      const myToken = ++speakTokenRef.current;
      if (speakWatchdogRef.current !== null) {
        window.clearTimeout(speakWatchdogRef.current);
        speakWatchdogRef.current = null;
      }

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }

      setPhase('speaking');

      // Small delay after cancel()/rec.onend avoids iOS Safari silent-drop race condition
      window.setTimeout(() => {
        if (speakTokenRef.current !== myToken) return;

        const chunks = clean.match(/[^.!?]+[.!?]*\s*/g)?.filter((c) => c.trim()) ?? [clean];
        const voice = pickBestSpanishVoice(
          voicesRef.current.length ? voicesRef.current : window.speechSynthesis.getVoices()
        );

        let index = 0;
        const finishAll = () => {
          if (speakTokenRef.current !== myToken) return;
          if (speakWatchdogRef.current !== null) {
            window.clearTimeout(speakWatchdogRef.current);
            speakWatchdogRef.current = null;
          }
          setPhase('idle');
          onDone?.();
        };

        const speakNext = () => {
          if (speakTokenRef.current !== myToken) return;
          if (index >= chunks.length) {
            finishAll();
            return;
          }

          const chunkText = chunks[index].trim();
          const utterance = new SpeechSynthesisUtterance(chunkText);
          utterance.lang = voice?.lang || 'es-ES';
          if (voice) utterance.voice = voice;
          utterance.rate = speechRate;
          utterance.pitch = 1;

          // Safety watchdog in case iOS Safari skips onend event
          const maxMs = Math.max(4500, Math.min(22000, chunkText.length * 110));
          if (speakWatchdogRef.current !== null) {
            window.clearTimeout(speakWatchdogRef.current);
          }
          speakWatchdogRef.current = window.setTimeout(() => {
            if (speakTokenRef.current !== myToken) return;
            index += 1;
            speakNext();
          }, maxMs);

          utterance.onend = () => {
            if (speakTokenRef.current !== myToken) return;
            if (speakWatchdogRef.current !== null) {
              window.clearTimeout(speakWatchdogRef.current);
              speakWatchdogRef.current = null;
            }
            index += 1;
            speakNext();
          };

          utterance.onerror = () => {
            finishAll();
          };

          try {
            window.speechSynthesis.speak(utterance);
          } catch {
            finishAll();
          }
        };

        speakNext();
      }, 90);
    },
    [isTtsSupported, speechRate]
  );

  const startListening = useCallback(() => {
    setErrorMsg(null);
    clearWatchdogs();

    // Stop any playing speech FIRST (never call speechSynthesis.speak() before rec.start() on iOS!)
    speakTokenRef.current += 1;
    if (isTtsSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }

    if (!SpeechCtor) {
      setErrorMsg(
        'Este navegador no soporta micrófono directo. Usa los botones rápidos o el campo de dictado de abajo.'
      );
      setPhase('idle');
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
    startedRef.current = false;
    setInterimText('');
    setPhase('listening');

    // Watchdog: if iOS standalone PWA silently blocks SpeechRecognition without firing onstart
    startWatchdogRef.current = window.setTimeout(() => {
      if (!startedRef.current) {
        try {
          rec.abort();
        } catch {
          // Ignore
        }
        setPhase('idle');
        setErrorMsg(
          'iOS bloqueó el micrófono directo en modo acceso directo. Usa los botones rápidos, abre AUREA en Safari, o usa el dictado del teclado abajo.'
        );
      }
    }, 2600);

    rec.onstart = () => {
      startedRef.current = true;
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      setPhase('listening');
    };

    rec.onresult = (event: SpeechRecognitionEventLike) => {
      startedRef.current = true;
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
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      if (ev.error === 'aborted') {
        setPhase('idle');
        return;
      }
      if (ev.error === 'no-speech') {
        setErrorMsg('No te escuché. Toca el botón dorado e inténtalo de nuevo.');
        setPhase('idle');
        return;
      }
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        setErrorMsg(
          'Permiso de micrófono bloqueado en iOS. Ábrelo en Safari o usa los botones rápidos / dictado de teclado abajo.'
        );
        setPhase('idle');
        return;
      }
      setErrorMsg(`Micrófono no disponible (${ev.error}). Puedes usar los botones rápidos o dictado abajo.`);
      setPhase('idle');
    };

    rec.onend = () => {
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      const captured = finalBufferRef.current.trim();
      if (captured) {
        setPhase('thinking');
        onFinalRef.current(captured);
      } else {
        setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
      }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch {
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      setErrorMsg('No se pudo activar el micrófono. Prueba en Safari o usa los botones de abajo.');
      setPhase('idle');
    }
  }, [SpeechCtor, clearWatchdogs, isTtsSupported]);

  useEffect(() => {
    return () => {
      clearWatchdogs();
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore
      }
      if (isTtsSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [clearWatchdogs, isTtsSupported]);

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
  };
}
