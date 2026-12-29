import { useMemo, useState } from 'react';
import { Check, RotateCcw, Plus, Trash2, Search } from 'lucide-react';
import { EMPRESAS } from '../data/empresas';
import type { CustomTask, EmpresaId, ViewId } from '../types/aurea';

interface KanbanProps {
  tasksCompleted: string[];
  customTasks: CustomTask[];
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (task: Omit<CustomTask, 'id' | 'createdAt'>) => void;
  onDeleteCustomTask: (taskId: string) => void;
  onNavigate: (view: ViewId) => void;
}

export function Kanban({
  tasksCompleted,
  customTasks,
  onToggleTask,
  onAddCustomTask,
  onDeleteCustomTask,
  onNavigate,
}: KanbanProps) {
  const [selectedEmpresa, setSelectedEmpresa] = useState<'all' | EmpresaId>('all');
  const [searchText, setSearchText] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);

  // Quick task state
  const [draftEmpresa, setDraftEmpresa] = useState<EmpresaId>('ag');
  const [draftText, setDraftText] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftUrgent, setDraftUrgent] = useState(true);

  const allTasks = useMemo(() => {
    const base = EMPRESAS.flatMap((emp) =>
      emp.fases.flatMap((fase) =>
        fase.tasks.map((t) => ({
          id: t.id,
          text: t.text,
          notes: t.notes || '',
          urgent: Boolean(t.urgent),
          hoy: Boolean(t.hoy),
          period: fase.period,
          empresaId: emp.id,
          empresaNombre: emp.nombre,
          empresaColor: emp.color,
          isCustom: false,
        }))
      )
    );

    const custom = customTasks.map((t) => {
      const emp = EMPRESAS.find((e) => e.id === t.empresaId);
      return {
        id: t.id,
        text: t.text,
        notes: t.notes,
        urgent: t.urgent,
        hoy: t.hoy,
        period: t.dueDateLabel || 'Ene 11–24',
        empresaId: t.empresaId,
        empresaNombre: emp?.nombre ?? t.empresaId,
        empresaColor: emp?.color ?? '#C49A1A',
        isCustom: true,
      };
    });

    const q = searchText.trim().toLowerCase();
    return [...custom, ...base].filter((t) => {
      if (selectedEmpresa !== 'all' && t.empresaId !== selectedEmpresa) return false;
      if (q && !t.text.toLowerCase().includes(q) && !t.notes.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [customTasks, selectedEmpresa, searchText]);

  const urgentCol = allTasks.filter((t) => !tasksCompleted.includes(t.id) && (t.hoy || t.urgent));
  const pendingCol = allTasks.filter((t) => !tasksCompleted.includes(t.id) && !t.hoy && !t.urgent);
  const doneCol = allTasks.filter((t) => tasksCompleted.includes(t.id));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;
    const emp = EMPRESAS.find((x) => x.id === draftEmpresa) || EMPRESAS[0];
    onAddCustomTask({
      empresaId: draftEmpresa,
      faseId: emp.fases[0].id,
      text: draftText.trim(),
      notes: draftNotes.trim(),
      urgent: draftUrgent,
      hoy: draftUrgent,
      dueDateLabel: emp.fases[0].period,
    });
    setDraftText('');
    setDraftNotes('');
    setShowNewForm(false);
  };

  const columns = [
    {
      id: 'urgent',
      label: 'Arranque · Ene 11–24',
      accent: 'var(--gold-bright)',
      items: urgentCol,
    },
    {
      id: 'pending',
      label: 'Próximas Fases',
      accent: '#94a3b8',
      items: pendingCol,
    },
    {
      id: 'done',
      label: 'Completadas',
      accent: 'var(--emerald)',
      items: doneCol,
    },
  ];

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Tablero Kanban</h1>
          <p className="page-subtitle">
            {doneCol.length} completadas · {urgentCol.length} prioritarias · {pendingCol.length} próximas
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowNewForm((p) => !p)}
        >
          <Plus size={15} />
          Nueva tarea
        </button>
      </header>

      {showNewForm && (
        <form onSubmit={handleCreate} className="card" style={{ marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Crear tarea rápida</div>
          <div style={{ display: 'grid', gridTemplateColumns: '200px minmax(0, 1fr)', gap: 10 }}>
            <select
              className="select"
              value={draftEmpresa}
              onChange={(e) => setDraftEmpresa(e.target.value as EmpresaId)}
            >
              {EMPRESAS.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nombre}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="input"
              placeholder="¿Qué necesitas ejecutar?"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              required
              autoFocus
            />
          </div>
          <input
            type="text"
            className="input"
            placeholder="Detalle o siguiente paso (opcional)..."
            value={draftNotes}
            onChange={(e) => setDraftNotes(e.target.value)}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={draftUrgent}
                onChange={(e) => setDraftUrgent(e.target.checked)}
              />
              Ubicar en columna Arranque (prioritaria)
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowNewForm(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Agregar
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div style={{ position: 'relative', minWidth: 220, flex: '0 1 280px' }}>
          <Search
            size={14}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="Filtrar tareas..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${selectedEmpresa === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedEmpresa('all')}
          >
            Todas ({allTasks.length})
          </button>
          {EMPRESAS.map((emp) => (
            <button
              key={emp.id}
              type="button"
              className={`btn btn-sm ${selectedEmpresa === emp.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedEmpresa(emp.id)}
            >
              <span className="company-dot" style={{ backgroundColor: selectedEmpresa === emp.id ? '#0a0d14' : emp.color, width: 7, height: 7 }} />
              {emp.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Columns */}
      <div className="kanban-grid">
        {columns.map((col) => (
          <div key={col.id} className="kanban-col">
            <div className="kanban-col-head">
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 700 }}>
                <span className="company-dot" style={{ backgroundColor: col.accent }} />
                {col.label}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                {col.items.length}
              </span>
            </div>

            {col.items.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', fontSize: 12.5, color: 'var(--text-muted)' }}>
                Sin tareas en esta columna.
              </div>
            ) : (
              col.items.map((task) => {
                const isDone = col.id === 'done';
                return (
                  <div key={task.id} className={`task-row ${isDone ? 'done' : ''}`}>
                    <button
                      type="button"
                      className={`task-checkbox ${isDone ? 'checked' : ''}`}
                      onClick={() => onToggleTask(task.id)}
                      aria-label={isDone ? `Deshacer ${task.text}` : `Completar ${task.text}`}
                    >
                      {isDone && <Check size={13} strokeWidth={3} />}
                    </button>

                    <div className="task-body">
                      <div className={`task-title ${isDone ? 'done' : ''}`}>{task.text}</div>
                      {task.notes && <div className="task-notes">{task.notes}</div>}
                      <div className="task-meta">
                        <button
                          type="button"
                          className="tag tag-muted"
                          onClick={() => onNavigate(task.empresaId)}
                          style={{ color: task.empresaColor }}
                        >
                          <span className="company-dot" style={{ backgroundColor: task.empresaColor, width: 6, height: 6 }} />
                          {task.empresaNombre}
                        </button>
                        <span className="tag tag-gold">{task.period}</span>
                        {isDone && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '2px 8px', fontSize: 11 }}
                            onClick={() => onToggleTask(task.id)}
                          >
                            <RotateCcw size={11} />
                            Deshacer
                          </button>
                        )}
                        {task.isCustom && (
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ width: 24, height: 24 }}
                            onClick={() => onDeleteCustomTask(task.id)}
                            title="Eliminar"
                          >
                            <Trash2 size={12} color="#fca5a5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
