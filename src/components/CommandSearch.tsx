import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, CheckCircle2, Circle, X } from 'lucide-react';
import { EMPRESAS } from '../data/empresas';
import type { CustomTask, ViewId } from '../types/aurea';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: ViewId) => void;
  tasksCompleted: string[];
  customTasks: CustomTask[];
  onToggleTask: (taskId: string) => void;
}

export function CommandSearch({
  open,
  onClose,
  onNavigate,
  tasksCompleted,
  customTasks,
  onToggleTask,
}: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedEmpresas = EMPRESAS.filter(
      (e) =>
        !q ||
        e.nombre.toLowerCase().includes(q) ||
        e.tagline.toLowerCase().includes(q) ||
        e.tag.toLowerCase().includes(q)
    );

    const allTasks = [
      ...EMPRESAS.flatMap((e) =>
        e.fases.flatMap((f) =>
          f.tasks.map((t) => ({
            id: t.id,
            text: t.text,
            notes: t.notes || '',
            empresaId: e.id,
            empresaNombre: e.nombre,
            empresaColor: e.color,
            period: f.period,
          }))
        )
      ),
      ...customTasks.map((ct) => {
        const emp = EMPRESAS.find((e) => e.id === ct.empresaId);
        return {
          id: ct.id,
          text: ct.text,
          notes: ct.notes,
          empresaId: ct.empresaId,
          empresaNombre: emp?.nombre ?? ct.empresaId,
          empresaColor: emp?.color ?? '#C49A1A',
          period: ct.dueDateLabel || 'Personalizada',
        };
      }),
    ];

    const matchedTasks = q
      ? allTasks
          .filter(
            (t) =>
              t.text.toLowerCase().includes(q) ||
              t.notes.toLowerCase().includes(q) ||
              t.empresaNombre.toLowerCase().includes(q) ||
              t.period.toLowerCase().includes(q)
          )
          .slice(0, 8)
      : [];

    return { matchedEmpresas, matchedTasks };
  }, [query, customTasks]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Búsqueda rápida AUREA"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={17} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar empresas, tareas, guías o fechas..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: 14.5,
              color: 'var(--text-primary)',
            }}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar búsqueda">
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: 420, overflowY: 'auto', padding: 12 }}>
          {results.matchedEmpresas.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div className="nav-group-label">Empresas del Holding</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {results.matchedEmpresas.map((emp) => (
                  <button
                    key={emp.id}
                    type="button"
                    className="nav-item"
                    onClick={() => {
                      onNavigate(emp.id);
                      onClose();
                    }}
                  >
                    <span className="company-dot" style={{ backgroundColor: emp.color }} />
                    <span className="nav-item-label" style={{ color: 'var(--text-primary)' }}>
                      {emp.nombre}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{emp.tag}</span>
                    <ArrowRight size={14} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedTasks.length > 0 && (
            <div>
              <div className="nav-group-label">Tareas encontradas</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {results.matchedTasks.map((t) => {
                  const done = tasksCompleted.includes(t.id);
                  return (
                    <div
                      key={t.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 10px',
                        borderRadius: 8,
                        background: 'rgba(255,255,255,0.03)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTask(t.id)}
                        title={done ? 'Marcar pendiente' : 'Completar tarea'}
                      >
                        {done ? (
                          <CheckCircle2 size={16} color="var(--gold)" />
                        ) : (
                          <Circle size={16} color="var(--text-muted)" />
                        )}
                      </button>
                      <button
                        type="button"
                        style={{ flex: 1, textAlign: 'left', minWidth: 0 }}
                        onClick={() => {
                          onNavigate(t.empresaId);
                          onClose();
                        }}
                      >
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: done ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: done ? 'line-through' : 'none',
                          }}
                        >
                          {t.text}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          <span style={{ color: t.empresaColor }}>{t.empresaNombre}</span> ·{' '}
                          {t.period}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {query.trim() &&
            results.matchedEmpresas.length === 0 &&
            results.matchedTasks.length === 0 && (
              <div
                style={{
                  padding: '28px 16px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: 13.5,
                }}
              >
                No se encontraron resultados para “{query}”.
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
