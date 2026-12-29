import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Mic,
  Square,
  Volume2,
  X,
  Car,
  Sparkles,
  HelpCircle,
  Loader2,
  Radio,
  Send,
} from 'lucide-react';
import { useGemini } from '../hooks/useGemini';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import { executeLocalVoiceCommand } from '../services/voiceCommands';
import type { AureaState, CustomTask, ViewId } from '../types/aurea';

interface VoiceAssistantModalProps {
  open: boolean;
  onClose: () => void;
  state: AureaState;
  onNavigate: (view: ViewId) => void;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (task: Omit<CustomTask, 'id' | 'createdAt'>) => void;
  onNoteChange: (empresaId: string, note: string) => void;
  onAddChatMessage: (role: 'user' | 'assistant', content: string) => void;
}

const QUICK_VOICE_ACTIONS = [
  { label: '¿Qué tengo hoy?', command: '¿Qué tengo hoy?' },
  { label: 'Resumen Holding', command: 'Resumen del holding' },
  { label: 'Hora Madrid', command: '¿Qué hora es en Madrid?' },
  {
    label: 'Foco semanal (IA)',
    command: 'Dime en máximo 3 frases cuál debe ser mi foco principal esta semana en AUREA.',
  },
];

const EXAMPLE_COMMANDS = [
  '"Abre Atlántico Growth" · "Abre Calendario" · "Abre Kanban"',
  '"Crea tarea en MADY: llamar a propietario de Chamberí"',
  '"Anota en GLACE: cotizar distribuidor de agua en Salamanca"',
  '"Completa la tarea LinkedIn"',
  '"¿Qué tengo hoy?" · "Resumen del holding" · "Hora en Madrid"',
  'Cualquier pregunta abierta → responde el Agente AUREA IA en voz alta',
];

export function VoiceAssistantModal({
  open,
  onClose,
  state,
  onNavigate,
  onToggleTask,
  onAddCustomTask,
  onNoteChange,
  onAddChatMessage,
}: VoiceAssistantModalProps) {
  const [handsFree, setHandsFree] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [lastHeard, setLastHeard] = useState('');
  const [lastReply, setLastReply] = useState(
    'Toca el botón dorado y dime qué necesitas: consultar pendientes, crear una tarea, dictar una nota o hablar con tu asesor AUREA.'
  );
  const [actionBadge, setActionBadge] = useState<string | null>(null);

  const handsFreeRef = useRef(handsFree);
  handsFreeRef.current = handsFree;

  const { sendMessage } = useGemini(state);
  const handleCommandRef = useRef<(transcript: string) => Promise<void>>(async () => {});

  const voice = useVoiceAssistant({
    keepAwake: open,
    onFinalTranscript: async (transcript) => {
      await handleCommandRef.current(transcript);
    },
  });

  // Lock background scroll & support Escape key while overlay is open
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

  const handleCommand = useCallback(
    async (transcript: string) => {
      setLastHeard(transcript);
      setActionBadge(null);

      // 1. Instant local commands
      const localResult = executeLocalVoiceCommand(transcript, {
        state,
        onNavigate,
        onToggleTask,
        onAddCustomTask,
        onNoteChange,
      });

      if (localResult.handled && localResult.spokenReply) {
        setActionBadge(localResult.actionBadge ?? 'Acción ejecutada');
        setLastReply(localResult.spokenReply);

        voice.speak(localResult.spokenReply, () => {
          if (localResult.navigatedTo) {
            // Reveal the newly opened module immediately after confirming aloud
            onClose();
            return;
          }
          if (handsFreeRef.current && open) {
            window.setTimeout(() => {
              if (handsFreeRef.current) voice.startListening();
            }, 650);
          }
        });
        return;
      }

      // 2. Fallback to Agente AUREA IA (Gemini 3) in spoken driving mode
      if (!state.apiKey.trim()) {
        const noKeyMsg =
          'Para preguntas abiertas con IA necesito tu Gemini API key en Configuración. Mientras tanto puedes usar comandos locales como resumen, qué tengo hoy, crear tarea o anotar.';
        setActionBadge('API Key requerida');
        setLastReply(noKeyMsg);
        voice.speak(noKeyMsg);
        return;
      }

      voice.setPhase('thinking');
      setActionBadge(`AUREA IA · ${state.apiModel}`);
      onAddChatMessage('user', `[Voz] ${transcript}`);

      const voicePrompt = `${transcript}\n\n[MODO VOZ / CONDUCCIÓN: Responde en español hablado natural, máximo 3 a 4 frases breves y directas, sin usar asteriscos, listas largas ni tablas, para ser leído en voz alta mientras conduzco.]`;

      const aiReply = await sendMessage(voicePrompt, {
        history: state.chatHistory,
      });

      if (aiReply) {
        onAddChatMessage('assistant', aiReply);
        setLastReply(aiReply);
        voice.speak(aiReply, () => {
          if (handsFreeRef.current && open) {
            window.setTimeout(() => {
              if (handsFreeRef.current) voice.startListening();
            }, 650);
          }
        });
      } else {
        const failMsg = 'No pude obtener respuesta del agente IA en este momento. Inténtalo de nuevo.';
        setLastReply(failMsg);
        voice.speak(failMsg);
      }
    },
    [
      state,
      onNavigate,
      onToggleTask,
      onAddCustomTask,
      onNoteChange,
      onAddChatMessage,
      sendMessage,
      voice,
      open,
    ]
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
      ? 'Escuchando...'
      : voice.phase === 'thinking'
        ? 'Consultando a AUREA...'
        : voice.phase === 'speaking'
          ? 'Hablando · toca para detener'
          : 'Toca para hablar';

  const cycleRate = () => {
    voice.setSpeechRate((prev) => (prev < 1 ? 1.05 : prev < 1.2 ? 1.25 : 0.92));
  };

  return createPortal(
    <div
      className="voice-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="AUREA Voz — Modo Conducción"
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
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.03em', lineHeight: 1.15 }}>
              AUREA Voz
            </div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--gold-bright)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Car size={12} />
              Conducción
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            className={`btn btn-sm ${handsFree ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setHandsFree((h) => !h)}
            title="Volver a escuchar automáticamente tras cada respuesta"
            style={{ minHeight: 36, padding: '0 10px' }}
          >
            <Radio size={13} />
            {handsFree ? 'Auto ON' : 'Manual'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={cycleRate}
            title="Velocidad de voz"
            style={{ fontFamily: 'var(--font-mono)', minHeight: 36, padding: '0 9px' }}
          >
            {voice.speechRate.toFixed(2).replace(/\.00$/, '')}x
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
            aria-label="Cerrar AUREA Voz"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="voice-stage">
        {actionBadge && (
          <div className="tag tag-gold" style={{ fontSize: 12, padding: '4px 12px' }}>
            <Sparkles size={12} />
            {actionBadge}
          </div>
        )}

        {/* Giant Central Voice Orb */}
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

        {/* Live transcript or last conversation */}
        <div className="voice-transcript-box">
          {voice.phase === 'listening' && voice.interimText ? (
            <p className="voice-live-text">“{voice.interimText}”</p>
          ) : (
            <>
              {lastHeard && (
                <p className="voice-heard-line">
                  <span>Tú:</span> “{lastHeard}”
                </p>
              )}
              <p className="voice-reply-line">{lastReply}</p>
            </>
          )}

          {voice.errorMsg && <p className="voice-error-line">{voice.errorMsg}</p>}
        </div>
      </div>

      {/* Bottom Driving-Friendly Controls + Keyboard Dictation Fallback */}
      <div className="voice-footer">
        <div className="voice-shortcuts-grid">
          {QUICK_VOICE_ACTIONS.map((item) => (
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

        {/* Fallback input: works with iPhone's native keyboard dictation mic even if iOS blocks PWA Web Speech */}
        <form
          onSubmit={handleManualSubmit}
          style={{ display: 'flex', gap: 8, marginTop: 10, width: '100%' }}
        >
          <input
            type="text"
            className="input"
            style={{ flex: 1, minWidth: 0, background: '#111622' }}
            placeholder="O dicta con el micrófono del teclado..."
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '0 14px', flexShrink: 0 }}
            disabled={!manualInput.trim()}
            aria-label="Enviar comando"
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
            {showHelp ? 'Ocultar comandos' : 'Comandos de voz'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleClose}
          >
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
