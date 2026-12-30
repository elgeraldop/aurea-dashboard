import { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  Linkedin,
  MessageCircle,
  Mail,
  FileText,
  Newspaper,
  Globe,
  Video,
  Instagram,
  ShoppingBag,
  AlertCircle,
  Settings,
} from 'lucide-react';
import { GENERATOR_TEMPLATES } from '../data/templates';
import { useGemini } from '../hooks/useGemini';
import { MarkdownRenderer } from './MarkdownRenderer';
import type { AureaState, ViewId } from '../types/aurea';

interface GeneradorProps {
  state: AureaState;
  onNavigate: (view: ViewId) => void;
}

const ICON_MAP: Record<string, typeof Sparkles> = {
  Linkedin,
  MessageCircle,
  Mail,
  FileText,
  Newspaper,
  Globe,
  Video,
  Instagram,
  ShoppingBag,
};

export function Generador({ state, onNavigate }: GeneradorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(GENERATOR_TEMPLATES[0]?.id ?? null);
  const [extraInstructions, setExtraInstructions] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const { sendMessage, isLoading, error } = useGemini(state);

  const selectedTemplate = GENERATOR_TEMPLATES.find((t) => t.id === selectedId) ?? null;

  const handleGenerate = async () => {
    if (!selectedTemplate && !extraInstructions.trim()) return;
    setOutput('');

    const fullPrompt = selectedTemplate
      ? extraInstructions.trim()
        ? `${selectedTemplate.prompt}\n\nInstrucciones adicionales: ${extraInstructions.trim()}`
        : selectedTemplate.prompt
      : extraInstructions.trim();

    const result = await sendMessage(fullPrompt, {
      onChunk: (chunk) => setOutput((prev) => prev + chunk),
    });

    if (result) {
      setOutput(result);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={22} color="var(--gold-bright)" />
            Generador de Contenido AUREA
          </h1>
          <p className="page-subtitle">
            8 plantillas ejecutivas listas para Atlántico Growth, MADY, GLACE, LATAM SOUL y WO! Press.
          </p>
        </div>
      </header>

      {!state.apiKey && (
        <div
          className="card"
          style={{
            marginBottom: 18,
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
            <span>Agrega tu Gemini API key en Configuración para generar contenido en tiempo real.</span>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('config')}>
            <Settings size={13} />
            Configurar API Key
          </button>
        </div>
      )}

      <div className="generator-layout">
        {/* Template Selector */}
        <div className="card" style={{ padding: 12 }}>
          <div className="nav-group-label" style={{ paddingTop: 4 }}>
            Plantillas ({GENERATOR_TEMPLATES.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <button
              type="button"
              className={`nav-item ${selectedId === null ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(null);
                setOutput('');
              }}
            >
              <Sparkles size={16} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Prompt libre</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Escribe cualquier solicitud</div>
              </div>
            </button>

            {GENERATOR_TEMPLATES.map((tpl) => {
              const Icon = ICON_MAP[tpl.icon] || FileText;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  className={`nav-item ${selectedId === tpl.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedId(tpl.id);
                    setOutput('');
                  }}
                >
                  <Icon size={16} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{tpl.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'normal', lineHeight: 1.3 }}>
                      {tpl.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="section-header" style={{ marginBottom: 10 }}>
              <h2 className="section-title">
                {selectedTemplate ? selectedTemplate.label : 'Prompt personalizado'}
              </h2>
              {selectedTemplate && <span className="tag tag-gold">Contexto AUREA activo</span>}
            </div>

            {selectedTemplate && (
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                {selectedTemplate.description}
              </p>
            )}

            <textarea
              className="textarea"
              placeholder={
                selectedTemplate
                  ? 'Instrucciones adicionales (ej. enfocado en sector fintech español, tono más directo, incluir CTA)...'
                  : 'Describe exactamente qué contenido quieres generar...'
              }
              value={extraInstructions}
              onChange={(e) => setExtraInstructions(e.target.value)}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={isLoading || (!selectedTemplate && !extraInstructions.trim())}
                onClick={handleGenerate}
              >
                <Sparkles size={15} />
                {isLoading ? 'Generando...' : 'Generar contenido'}
              </button>
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: '12px 14px',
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

          {output && (
            <div className="card">
              <div className="section-header">
                <h3 className="section-title">Resultado generado</h3>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
                  {copied ? <Check size={13} color="var(--emerald)" /> : <Copy size={13} />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <MarkdownRenderer content={output} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
