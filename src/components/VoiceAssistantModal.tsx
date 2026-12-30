import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Mic,
  Square,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  HelpCircle,
  Loader2,
  Radio,
  Send,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { useGemini } from '../hooks/useGemini';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import { executeLocalVoiceCommand } from '../services/voiceCommands';
import { MarkdownRenderer } from './MarkdownRenderer';
import type { AureaAppActions, ExecutedToolLog } from '../services/aureaTools';
import type { AureaState } from '../types/aurea';

interface VoiceAssistantModalProps {
  open: boolean;
  onClose: () => void;
  state: AureaState;
  actions: AureaAppActions;
  onAddChatMessage: (role: 'user' | 'assistant', content: string) => void;
}

const QUICK_ACTIONS = [
  { label: '¿Qué tengo hoy?', command: '¿Qué tareas prioritarias tengo pendientes hoy en AUREA?' },
  { label: 'Resumen Holding', command: 'Dame un resumen ejecutivo del estado actual del holding AUREA.' },
  { label: 'Revisar Atlántico Growth', command: 'Revisa qué tengo pendiente en Atlántico Growth y cuál es el siguiente paso.' },
  { label: 'Foco semanal', command: '¿Cuál debe ser mi foco principal esta semana según el cronograma 2027?' },
];

const EXAMPLE_COMMANDS = [
  '"Crea una tarea urgente en MADY para contactar 5 operadores de coliving"',
  '"Actualiza el KPI de Atlántico Growth Año 1 a EUR 3,000"',
  '"Marca como completada la tarea del dominio de Atlántico Growth"',
  '"Anota en GLACE: cotizar distribuidor de agua en Barrio de Salamanca"',
  '"Abre Calendario" · "Abre MADY" · "Abre Kanban" · "Sincroniza con la nube"',
  '"Escríbeme un post de LinkedIn para Atlántico Growth" o cualquier consulta estratégica',
];

export function VoiceAssistantModal({
  open,
  onClose,
  state,
  actions,
  onAddChatMessage,
}: VoiceAssistantModalProps) {
  const [autoListen, setAutoListen] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [lastHeard, setLastHeard] = useState('');
  const [lastReply, setLastReply] = useState(
    'Hola, soy **AUREA**, tu asistente virtual con control total sobre la app. Pídeme lo que necesites por voz o escrito: gestionar tareas, actualizar KPIs, guardar notas, abrir módulos o diseñar estrategia.'
  );
  const [executedLogs, setExecutedLogs] = useState<ExecutedToolLog[]>([]);
  const [copiedReply, setCopiedReply] = useState(false);

  const autoListenRef = useRef(autoListen);
  autoListenRef.current = autoListen;
  const speakRepliesRef = useRef(speakReplies);
  speakRepliesRef.current = speakReplies;

  const { sendMessage, error: geminiError } = useGemini(state, actions);
  const handleCommandRef = useRef<(transcript: string) => Promise<void>>(async () => {});

  const voice = useVoiceAssistant({
    keepAwake: open,
    onFinalTranscript: async (transcript) => {
      await handleCommandRef.current(transcript);
    },
  });

  useEffect(() => {
    if (!open) {
      voice.stopAll();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        voice.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const finishReply = useCallback(
    (replyText: string, navigated: boolean) => {
      setLastReply(replyText);

      if (speakRepliesRef.current) {
        voice.speak(replyText, () => {
          if (navigated) {
            onClose();
            return;
          }
          if (autoListenRef.current && open) {
            window.setTimeout(() => {
              if (autoListenRef.current) voice.startListening();
            }, 650);
          }
        });
      } else {
        voice.setPhase('idle');
        if (navigated) {
          window.setTimeout(() => onClose(), 800);
        }
      }
    },
    [voice, onClose, open]
  );

  const handleCommand = useCallback(
    async (transcript: string) => {
      setLastHeard(transcript);
      setExecutedLogs([]);

      // When Gemini API key is configured, let AUREA (Gemini 3 + Full Function Calling) handle EVERYTHING naturally
      if (state.apiKey.trim()) {
        voice.setPhase('thinking');
        onAddChatMessage('user', transcript);

        let didNavigate = false;
        const stepLogs: ExecutedToolLog[] = [];

        const aiReply = await sendMessage(transcript, {
          history: state.chatHistory,
          enableTools: true,
          spokenMode: speakRepliesRef.current,
          onToolExecuted: (log) => {
            stepLogs.push(log);
            setExecutedLogs([...stepLogs]);
            if (log.name === 'navigate_to_view') {
              didNavigate = true;
            }
          },
        });

        if (aiReply) {
          onAddChatMessage('assistant', aiReply);
          finishReply(aiReply, didNavigate);
          return;
        }

        // If Gemini errored, fall back to local instant commands if applicable
        const fallbackLocal = executeLocalVoiceCommand(transcript, {
          state,
          onNavigate: actions.onNavigate,
          onToggleTask: actions.onToggleTask,
          onAddCustomTask: actions.onAddCustomTask,
          onNoteChange: actions.onNoteChange,
        });
        if (fallbackLocal.handled && fallbackLocal.spokenReply) {
          if (fallbackLocal.actionBadge) {
            setExecutedLogs([{ name: 'local', summary: fallbackLocal.actionBadge }]);
          }
          finishReply(fallbackLocal.spokenReply, Boolean(fallbackLocal.navigatedTo));
          return;
        }

        const errText =
          geminiError ||
          'No pude conectar con Gemini en este momento. Verifica tu API key y el modelo en Configuración.';
        finishReply(errText, false);
        return;
      }

      // Offline / No API Key mode: execute local commands natively
      const localResult = executeLocalVoiceCommand(transcript, {
        state,
        onNavigate: actions.onNavigate,
        onToggleTask: actions.onToggleTask,
        onAddCustomTask: actions.onAddCustomTask,
        onNoteChange: actions.onNoteChange,
      });

      if (localResult.handled && localResult.spokenReply) {
        if (localResult.actionBadge) {
          setExecutedLogs([{ name: 'local', summary: localResult.actionBadge }]);
        }
        finishReply(localResult.spokenReply, Boolean(localResult.navigatedTo));
        return;
      }

      const noKeyMsg =
        'Para activar mi inteligencia completa y ejecutar cualquier orden natural, guarda tu Gemini API key (`AQ.`) en **Configuración**. Sin clave puedo ejecutar comandos directos como abrir módulos, crear tareas, anotar o darte el resumen del holding.';
      finishReply(noKeyMsg, false);
    },
    [state, actions, onAddChatMessage, sendMessage, finishReply, voice, geminiError]
  );

  handleCommandRef.current = handleCommand;

  if (!open) return null;

  const handleClose = () => {
    voice.stopAll();
    onClose();
  };

  const handleOrbTap = () => {
    if (voice.phase === 'listening') {
      voice.stopListening();
      return;
    }
    if (voice.phase === 'speaking') {
      voice.stopSpeaking();
      return;
    }
    if (voice.phase === 'thinking') {
      return;
    }
    voice.startListening();
  };

  const handleQuickAction = (cmd: string) => {
    voice.stopAll();
    handleCommand(cmd);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = manualInput.trim();
    if (!txt) return;
    setManualInput('');
    voice.stopAll();
    handleCommand(txt);
  };

  const phaseTitle =
    voice.phase === 'listening'
      ? 'AUREA te escucha...'
      : voice.phase === 'thinking'
        ? 'AUREA está ejecutando...'
        : voice.phase === 'speaking'
          ? 'AUREA hablando · toca para silenciar'
          : 'Toca para hablar con AUREA';

  return createPortal(
    <div
      className="voice-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="AUREA — Asistente Virtual"
    >
      {/* Top Bar */}
      <div className="voice-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <img
            src="aurea-logo.png"
            alt="AUREA"
            className="mobile-brand-logo"
            width={34}
            height={34}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15.5, fontWeight: 800, letterSpacing: '0.05em', lineHeight: 1.15 }}>
              AUREA
            </div>
            <div
              style={{
                fontSize: 11,
                color: state.apiKey.trim() ? '#6ee7b7' : 'var(--gold-bright)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Sparkles size={11} />
              {state.apiKey.trim() ? `IA activa · ${state.apiModel}` : 'Modo local (sin API key)'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            className={`btn btn-sm ${speakReplies ? 'btn-secondary' : 'btn-ghost'}`}
            onClick={() => {
              if (speakReplies) voice.stopSpeaking();
              setSpeakReplies((s) => !s);
            }}
            title={speakReplies ? 'Silenciar respuestas habladas' : 'Activar respuestas habladas'}
            style={{ minHeight: 36, padding: '0 9px' }}
          >
            {speakReplies ? <Volume2 size={14} color="var(--gold-bright)" /> : <VolumeX size={14} />}
          </button>

          <button
            type="button"
            className={`btn btn-sm ${autoListen ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setAutoListen((h) => !h)}
            title="Seguir escuchando automáticamente tras cada respuesta"
            style={{ minHeight: 36, padding: '0 10px' }}
          >
            <Radio size={13} />
            {autoListen ? 'Continuo' : 'Manual'}
          </button>

          <button
            type="button"
            id="close-voice-modal-btn"
            className="icon-btn"
            style={{
              width: 38,
              height: 38,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#fff',
            }}
            onClick={handleClose}
            aria-label="Cerrar AUREA"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="voice-stage">
        {/* Executed Actions Chips */}
        {executedLogs.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
            {executedLogs.map((log, i) => (
              <span key={i} className="tag tag-emerald" style={{ fontSize: 12, padding: '4px 10px' }}>
                <CheckCircle2 size={12} />
                {log.summary}
              </span>
            ))}
          </div>
        )}

        {/* Central Voice Orb */}
        <button
          type="button"
          id="aurea-voice-orb"
          className={`voice-orb voice-orb--${voice.phase}`}
          onClick={handleOrbTap}
          aria-label={phaseTitle}
        >
          <span className="voice-orb-ring" aria-hidden="true" />
          <span className="voice-orb-ring voice-orb-ring-2" aria-hidden="true" />
          <span className="voice-orb-core">
            {voice.phase === 'listening' ? (
              <Square size={34} fill="currentColor" />
            ) : voice.phase === 'thinking' ? (
              <Loader2 size={40} className="spin" />
            ) : voice.phase === 'speaking' ? (
              <Volume2 size={40} />
            ) : (
              <Mic size={42} />
            )}
          </span>
        </button>

        <div className="voice-phase-label">{phaseTitle}</div>

        {/* Live transcript or conversation output */}
        <div className="voice-transcript-box" style={{ textAlign: 'left' }}>
          {voice.phase === 'listening' && voice.interimText ? (
            <p className="voice-live-text" style={{ textAlign: 'center' }}>
              “{voice.interimText}”
            </p>
          ) : (
            <>
              {lastHeard && (
                <p className="voice-heard-line">
                  <span>Tú:</span> “{lastHeard}”
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div className="voice-reply-line" style={{ flex: 1 }}>
                  <MarkdownRenderer content={lastReply} />
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 28, height: 28 }}
                  onClick={() => {
                    navigator.clipboard.writeText(lastReply);
                    setCopiedReply(true);
                    window.setTimeout(() => setCopiedReply(false), 1600);
                  }}
                  title="Copiar respuesta"
                >
                  {copiedReply ? <Check size={13} color="var(--emerald)" /> : <Copy size={13} />}
                </button>
              </div>
            </>
          )}

          {voice.errorMsg && <p className="voice-error-line">{voice.errorMsg}</p>}
        </div>
      </div>

      {/* Bottom Controls + Direct Command Input */}
      <div className="voice-footer">
        <div className="voice-shortcuts-grid">
          {QUICK_ACTIONS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="voice-shortcut-btn"
              onClick={() => handleQuickAction(item.command)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleManualSubmit}
          style={{ display: 'flex', gap: 8, marginTop: 10, width: '100%' }}
        >
          <input
            type="text"
            className="input"
            style={{ flex: 1, minWidth: 0, background: '#111622' }}
            placeholder="Pídele cualquier cosa a AUREA por texto o dictado..."
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '0 14px', flexShrink: 0 }}
            disabled={!manualInput.trim()}
            aria-label="Enviar orden a AUREA"
          >
            <Send size={15} />
          </button>
        </form>

        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ flex: 1 }}
            onClick={() => setShowHelp((p) => !p)}
          >
            <HelpCircle size={14} />
            {showHelp ? 'Ocultar ejemplos' : 'Qué puede hacer AUREA'}
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={handleClose}>
            Salir
          </button>
        </div>

        {showHelp && (
          <div className="voice-help-card">
            {EXAMPLE_COMMANDS.map((cmd, idx) => (
              <div key={idx} className="voice-help-row">
                {cmd}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
