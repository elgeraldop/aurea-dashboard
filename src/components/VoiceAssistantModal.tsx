import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [handsFree, setHandsFree] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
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

  const handleCommand = useCallback(
    async (transcript: string) => {
      setLastHeard(transcript);
      setActionBadge(null);

      // 1. Try instant local command (navigation, create task, voice note, complete task, briefing, Madrid clock)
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
          // If navigated to a specific view, stay open only if handsFree is on & user didn't close
          if (handsFreeRef.current && open) {
            window.setTimeout(() => {
              if (handsFreeRef.current) voice.startListening();
            }, 650);
          }
        });
        return;
      }

      // 2. Otherwise ask Agente AUREA IA (Gemini 3) in driving-friendly spoken mode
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

  // Stop speech/mic whenever modal closes
  useEffect(() => {
    if (!open) {
      voice.stopAll();
    }
  }, [open]);

  if (!open) return null;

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
    voice.unlockAudio();
    voice.stopAll();
    handleCommand(cmd);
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

  return (
    <div
      className="voice-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="AUREA Voz — Modo Conducción"
    >
      {/* Top Bar */}
      <div className="voice-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="aurea-logo.png"
            alt="AUREA"
            className="mobile-brand-logo"
            width={32}
            height={32}
          />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>AUREA Voz</div>
            <div style={{ fontSize: 11, color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Car size={12} />
              Modo Conducción
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${handsFree ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setHandsFree((h) => !h)}
            title="Volver a escuchar automáticamente tras cada respuesta"
          >
            <Radio size={13} />
            {handsFree ? 'Manos libres ON' : 'Manual'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={cycleRate}
            title="Velocidad de voz"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {voice.speechRate.toFixed(2).replace(/\.00$/, '')}x
          </button>

          <button
            type="button"
            className="icon-btn"
            style={{ width: 38, height: 38, background: 'rgba(255,255,255,0.06)' }}
            onClick={() => {
              voice.stopAll();
              onClose();
            }}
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
              <Square size={36} fill="currentColor" />
            ) : voice.phase === 'thinking' ? (
              <Loader2 size={42} className="spin" />
            ) : voice.phase === 'speaking' ? (
              <Volume2 size={42} />
            ) : (
              <Mic size={44} />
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

      {/* Bottom Driving-Friendly Quick Controls */}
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

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ marginTop: 10, width: '100%' }}
          onClick={() => setShowHelp((p) => !p)}
        >
          <HelpCircle size={14} />
          {showHelp ? 'Ocultar comandos de voz' : 'Ver comandos de voz disponibles'}
        </button>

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
    </div>
  );
}
