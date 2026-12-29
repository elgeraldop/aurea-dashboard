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
  const latestTranscriptRef = useRef('');
  const submittedRef = useRef(false);
  const startedRef = useRef(false);
  const startWatchdogRef = useRef<number | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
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

  const clearTimers = useCallback(() => {
    if (startWatchdogRef.current !== null) {
      window.clearTimeout(startWatchdogRef.current);
      startWatchdogRef.current = null;
    }
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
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

  const submitCapturedTranscript = useCallback(() => {
    if (submittedRef.current) return;
    const captured = latestTranscriptRef.current.trim();
    if (!captured) {
      setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
      return;
    }
    submittedRef.current = true;
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    setInterimText('');
    setPhase('thinking');
    onFinalRef.current(captured);
  }, []);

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

  // Tapping the red Stop button submits whatever was heard so far (or returns to idle if nothing heard)
  const stopListening = useCallback(() => {
    if (startWatchdogRef.current !== null) {
      window.clearTimeout(startWatchdogRef.current);
      startWatchdogRef.current = null;
    }
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (latestTranscriptRef.current.trim()) {
      submitCapturedTranscript();
      return;
    }
    submittedRef.current = true;
    try {
      recognitionRef.current?.abort();
    } catch {
      // Ignore
    }
    setInterimText('');
    setPhase('idle');
  }, [submitCapturedTranscript]);

  const stopAll = useCallback(() => {
    submittedRef.current = true;
    latestTranscriptRef.current = '';
    speakTokenRef.current += 1;
    clearTimers();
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
  }, [clearTimers, isTtsSupported]);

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
    clearTimers();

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

    latestTranscriptRef.current = '';
    submittedRef.current = false;
    startedRef.current = false;
    setInterimText('');
    setPhase('listening');

    startWatchdogRef.current = window.setTimeout(() => {
      if (!startedRef.current) {
        try {
          rec.abort();
        } catch {
          // Ignore
        }
        setPhase('idle');
        setErrorMsg(
          'No se pudo iniciar el micrófono en este modo. Abre en Safari o usa los botones rápidos / dictado abajo.'
        );
      }
    }, 3000);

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
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }

      // Rebuild full transcript from ALL results (works reliably on both iOS Safari and Chrome)
      const parts: string[] = [];
      let allFinal = true;
      for (let i = 0; i < event.results.length; i += 1) {
        const res = event.results[i];
        const txt = (res[0]?.transcript ?? '').trim();
        if (txt) parts.push(txt);
        if (!res.isFinal) allFinal = false;
      }

      const full = parts.join(' ').trim();
      if (!full) return;

      latestTranscriptRef.current = full;
      setInterimText(full);

      // Reset silence auto-submit timer: 1.4s after user stops talking, execute automatically like Siri!
      if (silenceTimerRef.current !== null) {
        window.clearTimeout(silenceTimerRef.current);
      }
      const delayMs = allFinal ? 500 : 1450;
      silenceTimerRef.current = window.setTimeout(() => {
        submitCapturedTranscript();
      }, delayMs);
    };

    rec.onerror = (ev: SpeechRecognitionErrorLike) => {
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      // If we already heard something before an error/abort, still execute it!
      if (latestTranscriptRef.current.trim() && !submittedRef.current) {
        submitCapturedTranscript();
        return;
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
          'Permiso de micrófono bloqueado. Actívalo en Safari o usa los botones rápidos / dictado abajo.'
        );
        setPhase('idle');
        return;
      }
      setErrorMsg(`Micrófono no disponible (${ev.error}). Usa los botones rápidos o dictado abajo.`);
      setPhase('idle');
    };

    rec.onend = () => {
      if (startWatchdogRef.current !== null) {
        window.clearTimeout(startWatchdogRef.current);
        startWatchdogRef.current = null;
      }
      if (!submittedRef.current) {
        submitCapturedTranscript();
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
  }, [SpeechCtor, clearTimers, isTtsSupported, submitCapturedTranscript]);

  useEffect(() => {
    return () => {
      clearTimers();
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
  }, [clearTimers, isTtsSupported]);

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
