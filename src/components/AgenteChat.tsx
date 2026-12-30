import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, Copy, Check, Bot, AlertCircle, Settings, CheckCircle2 } from 'lucide-react';
import { QUICK_PROMPTS } from '../data/templates';
import { useGemini } from '../hooks/useGemini';
import { MarkdownRenderer } from './MarkdownRenderer';
import type { AureaAppActions, ExecutedToolLog } from '../services/aureaTools';
import type { AureaState, ViewId } from '../types/aurea';

interface AgenteChatProps {
  state: AureaState;
  actions: AureaAppActions;
  onAddMessage: (role: 'user' | 'assistant', content: string) => void;
  onClearChat: () => void;
  onNavigate: (view: ViewId) => void;
}

export function AgenteChat({ state, actions, onAddMessage, onClearChat, onNavigate }: AgenteChatProps) {
  const [input, setInput] = useState('');
  const [recentTools, setRecentTools] = useState<ExecutedToolLog[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { sendMessage, isLoading, error } = useGemini(state, actions);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatHistory, recentTools, isLoading]);

  const handleSend = async (customPrompt?: string) => {
    const text = (customPrompt ?? input).trim();
    if (!text || isLoading) return;

    const historyBefore = state.chatHistory;
    setInput('');
    setRecentTools([]);
    onAddMessage('user', text);

    const logs: ExecutedToolLog[] = [];
    const reply = await sendMessage(text, {
      history: historyBefore,
      enableTools: true,
      onToolExecuted: (log) => {
        logs.push(log);
        setRecentTools([...logs]);
      },
    });

    if (reply) {
      onAddMessage('assistant', reply);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 1800);
  };

  return (
    <div className="chat-shell">
      <header className="page-header" style={{ marginBottom: 14 }}>
        <div>
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Bot size={22} color="var(--gold-bright)" />
            AUREA · Asistente Ejecutivo
          </h1>
          <p className="page-subtitle">
            Control total sobre tareas, KPIs, notas, vistas y estrategia · Modelo:{' '}
            <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-bright)' }}>{state.apiModel}</code>
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={onClearChat}>
          <Trash2 size={14} />
          Limpiar chat
        </button>
      </header>

      {!state.apiKey && (
        <div
          className="card"
          style={{
            marginBottom: 14,
            padding: '12px 16px',
            borderColor: 'var(--gold-border)',
            background: 'var(--gold-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <AlertCircle size={16} color="var(--gold-bright)" />
            <span>Configura tu Gemini API key local para activar al Agente AUREA IA.</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onNavigate('config')}
          >
            <Settings size={13} />
            Ir a Configuración
          </button>
        </div>
      )}

      {/* Quick Prompts */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 10, marginBottom: 8 }}>
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.label}
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
            disabled={isLoading}
            onClick={() => handleSend(qp.prompt)}
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {state.chatHistory.map((msg, idx) => (
          <div key={`${msg.timestamp}-${idx}`} className={`chat-bubble ${msg.role}`}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: msg.role === 'assistant' ? 'var(--gold-bright)' : 'var(--text-secondary)',
                }}
              >
                {msg.role === 'assistant' ? 'Agente AUREA' : 'Geraldo'}
              </span>
              {msg.role === 'assistant' && (
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 24, height: 24 }}
                  onClick={() => handleCopy(msg.content, idx)}
                  title="Copiar respuesta"
                >
                  {copiedIdx === idx ? <Check size={12} color="var(--emerald)" /> : <Copy size={12} />}
                </button>
              )}
            </div>
            {msg.role === 'assistant' ? (
              <MarkdownRenderer content={msg.content} />
            ) : (
              <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
            )}
          </div>
        ))}

        {recentTools.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {recentTools.map((t, i) => (
              <span key={i} className="tag tag-emerald">
                <CheckCircle2 size={12} />
                {t.summary}
              </span>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="chat-bubble assistant">
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--gold-bright)' }}>
              AUREA está analizando y ejecutando...
            </div>
          </div>
        )}

        {error && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              background: 'var(--crimson-soft)',
              border: '1px solid rgba(239,68,68,0.28)',
              color: '#fca5a5',
              fontSize: 13,
            }}
          >
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{ display: 'flex', gap: 8, alignItems: 'flex-end', width: '100%', maxWidth: '100%' }}
      >
        <textarea
          className="textarea"
          style={{ minHeight: 48, maxHeight: 140, flex: 1, minWidth: 0 }}
          placeholder="Pregúntale al Agente AUREA..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="btn btn-primary"
          style={{ height: 48, padding: '0 14px', flexShrink: 0 }}
          disabled={isLoading || !input.trim()}
        >
          <Send size={15} />
          Enviar
        </button>
      </form>
    </div>
  );
}
