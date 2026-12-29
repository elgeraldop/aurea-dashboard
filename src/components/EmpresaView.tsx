import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  RotateCcw,
  BookOpen,
  Plus,
  Trash2,
  Pencil,
  Target,
  Lightbulb,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { EMPRESAS } from '../data/empresas';
import type { CustomTask, EmpresaId, ViewId } from '../types/aurea';

interface EmpresaViewProps {
  empresaId: EmpresaId;
  tasksCompleted: string[];
  customTasks: CustomTask[];
  notes: Record<string, string>;
  kpiValues: Record<string, string>;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (task: Omit<CustomTask, 'id' | 'createdAt'>) => void;
  onDeleteCustomTask: (taskId: string) => void;
  onNoteChange: (empresaId: string, note: string) => void;
  onUpdateKpi: (kpiKey: string, value: string) => void;
  onNavigate: (view: ViewId) => void;
}

type TabKey = 'roadmap' | 'kpis' | 'guides' | 'notes';

export function EmpresaView({
  empresaId,
  tasksCompleted,
  customTasks,
  notes,
  kpiValues,
  onToggleTask,
  onAddCustomTask,
  onDeleteCustomTask,
  onNoteChange,
  onUpdateKpi,
  onNavigate,
}: EmpresaViewProps) {
  const empresa = EMPRESAS.find((e) => e.id === empresaId);
  const [activeTab, setActiveTab] = useState<TabKey>('roadmap');
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // New task form state
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskNotes, setNewTaskNotes] = useState('');
  const [newTaskFase, setNewTaskFase] = useState(empresa?.fases[0]?.id ?? '');
  const [newTaskUrgent, setNewTaskUrgent] = useState(false);

  // KPI editing state
  const [editingKpiIdx, setEditingKpiIdx] = useState<number | null>(null);
  const [kpiDraft, setKpiDraft] = useState('');

  if (!empresa) return null;

  const empCustomTasks = customTasks.filter((t) => t.empresaId === empresa.id);
  const allBaseTasks = empresa.fases.flatMap((f) => f.tasks);
  const totalCount = allBaseTasks.length + empCustomTasks.length;
  const doneCount =
    allBaseTasks.filter((t) => tasksCompleted.includes(t.id)).length +
    empCustomTasks.filter((t) => tasksCompleted.includes(t.id)).length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const selectedFase = empresa.fases.find((f) => f.id === newTaskFase) || empresa.fases[0];
    onAddCustomTask({
      empresaId: empresa.id,
      faseId: selectedFase.id,
      text: newTaskText.trim(),
      notes: newTaskNotes.trim(),
      urgent: newTaskUrgent,
      hoy: newTaskUrgent,
      dueDateLabel: selectedFase.period,
    });
    setNewTaskText('');
    setNewTaskNotes('');
    setNewTaskUrgent(false);
    setShowAddForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onNavigate('dashboard')}
          style={{ paddingLeft: 4 }}
        >
          <ArrowLeft size={15} />
          Volver al Dashboard
        </button>
      </div>

      <header className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="company-dot" style={{ backgroundColor: empresa.color, width: 12, height: 12 }} />
            <h1 className="page-title">{empresa.nombre}</h1>
            <span className="tag tag-muted">{empresa.tag}</span>
          </div>
          <p className="page-subtitle">{empresa.tagline}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="card" style={{ padding: '10px 14px', display: 'flex', gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Capital</div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: 13 }}>{empresa.capital}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Meta M3</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{empresa.m3}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Meta M6</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{empresa.m6}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Strip */}
      <div className="card" style={{ padding: '14px 18px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
            Progreso operativo de {empresa.nombre}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: empresa.color }}>
            {doneCount}/{totalCount} tareas · {pct}%
          </span>
        </div>
        <div className="progress-track" style={{ height: 7 }}>
          <div className="progress-fill" style={{ width: `${pct}%`, backgroundColor: empresa.color }} />
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'roadmap'}
          className={`tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          Hoja de Ruta ({doneCount}/{totalCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'kpis'}
          className={`tab-btn ${activeTab === 'kpis' ? 'active' : ''}`}
          onClick={() => setActiveTab('kpis')}
        >
          <Target size={14} />
          KPIs y Metas
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'guides'}
          className={`tab-btn ${activeTab === 'guides' ? 'active' : ''}`}
          onClick={() => setActiveTab('guides')}
        >
          <BookOpen size={14} />
          Guías ({empresa.guides?.length ?? 0})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notes'}
          className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          <FileText size={14} />
          Notas
        </button>
      </div>

      {/* TAB 1: ROADMAP */}
      {activeTab === 'roadmap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Cronograma ajustado desde el <strong style={{ color: 'var(--gold-bright)' }}>11 de enero de 2027</strong>.
            </span>
            <button
              type="button"
              id="add-custom-task-btn"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setNewTaskFase(empresa.fases[0]?.id ?? '');
                setShowAddForm((prev) => !prev);
              }}
            >
              <Plus size={14} />
              Nueva tarea
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleCreateTask} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Agregar tarea personalizada a {empresa.nombre}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 220px', gap: 10 }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Título de la tarea..."
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  required
                  autoFocus
                />
                <select
                  className="select"
                  value={newTaskFase}
                  onChange={(e) => setNewTaskFase(e.target.value)}
                >
                  {empresa.fases.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.period} · {f.title}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                className="input"
                placeholder="Notas o detalle opcional..."
                value={newTaskNotes}
                onChange={(e) => setNewTaskNotes(e.target.value)}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={newTaskUrgent}
                    onChange={(e) => setNewTaskUrgent(e.target.checked)}
                  />
                  Marcar como prioridad urgente
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Guardar tarea
                  </button>
                </div>
              </div>
            </form>
          )}

          {empresa.fases.map((fase) => {
            const faseCustom = empCustomTasks.filter((t) => t.faseId === fase.id);
            const combined = [
              ...fase.tasks.map((t) => ({ ...t, isCustom: false })),
              ...faseCustom.map((t) => ({
                id: t.id,
                text: t.text,
                notes: t.notes,
                urgent: t.urgent,
                hoy: t.hoy,
                guide: undefined as string | undefined,
                isCustom: true,
              })),
            ];
            const faseDone = combined.filter((t) => tasksCompleted.includes(t.id)).length;

            return (
              <div key={fase.id} className="card">
                <div className="section-header" style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <h2 className="section-title">{fase.title}</h2>
                    <span className="tag tag-gold">{fase.period}</span>
                    {fase.urgent && <span className="tag tag-red">Prioridad</span>}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                    {faseDone}/{combined.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {combined.map((task) => {
                    const isDone = tasksCompleted.includes(task.id);
                    const linkedGuide = task.guide
                      ? empresa.guides?.find((g) => g.id === task.guide)
                      : undefined;
                    const isGuideOpen = expandedGuideId === task.id;

                    return (
                      <div key={task.id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div className={`task-row ${isDone ? 'done' : ''}`}>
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
                              {task.urgent && !isDone && <span className="tag tag-red">Urgente</span>}
                              {task.isCustom && <span className="tag tag-muted">Propia</span>}
                              {linkedGuide && (
                                <button
                                  type="button"
                                  className="tag tag-gold"
                                  onClick={() => setExpandedGuideId(isGuideOpen ? null : task.id)}
                                >
                                  <BookOpen size={11} />
                                  Guía paso a paso
                                  {isGuideOpen ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                                </button>
                              )}
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                            {isDone && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => onToggleTask(task.id)}
                                title="Revertir tarea a pendiente"
                              >
                                <RotateCcw size={12} />
                                Deshacer
                              </button>
                            )}
                            {task.isCustom && (
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => onDeleteCustomTask(task.id)}
                                title="Eliminar tarea personalizada"
                                aria-label="Eliminar tarea"
                              >
                                <Trash2 size={14} color="#fca5a5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {linkedGuide && isGuideOpen && (
                          <div
                            style={{
                              marginLeft: 32,
                              padding: '12px 14px',
                              borderRadius: 10,
                              background: 'var(--bg-surface)',
                              border: '1px solid var(--gold-border)',
                            }}
                          >
                            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--gold-bright)', marginBottom: 8 }}>
                              {linkedGuide.title}
                            </div>
                            <ol style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                              {linkedGuide.steps.map((s) => (
                                <li key={s.num}>{s.text}</li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: KPIS & GOALS */}
      {activeTab === 'kpis' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="kpi-grid">
            {empresa.kpis.map((kpi, idx) => {
              const kpiKey = `${empresa.id}:kpi:${idx}`;
              const displayValue = kpiValues[kpiKey] || kpi.value;
              const isEditing = editingKpiIdx === idx;

              return (
                <div key={idx} className="card kpi-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className="kpi-label">{kpi.label}</span>
                    {!isEditing && (
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 26, height: 26 }}
                        onClick={() => {
                          setEditingKpiIdx(idx);
                          setKpiDraft(displayValue);
                        }}
                        title="Editar valor"
                      >
                        <Pencil size={13} />
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        type="text"
                        className="input"
                        value={kpiDraft}
                        onChange={(e) => setKpiDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (kpiDraft.trim()) onUpdateKpi(kpiKey, kpiDraft.trim());
                            setEditingKpiIdx(null);
                          }
                          if (e.key === 'Escape') setEditingKpiIdx(null);
                        }}
                        autoFocus
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          if (kpiDraft.trim()) onUpdateKpi(kpiKey, kpiDraft.trim());
                          setEditingKpiIdx(null);
                        }}
                      >
                        OK
                      </button>
                    </div>
                  ) : (
                    <div className="kpi-value" style={{ fontSize: 20, color: empresa.color }}>
                      {displayValue}
                    </div>
                  )}

                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{kpi.description}</div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            <div className="card">
              <div className="section-header">
                <h2 className="section-title">
                  <Target size={16} color="var(--gold-bright)" />
                  Metas Estratégicas 2027
                </h2>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {empresa.goals.map((g, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(255,255,255,0.025)',
                      fontSize: 13.5,
                    }}
                  >
                    <span style={{ color: empresa.color, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      0{i + 1}
                    </span>
                    <span>{g.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div className="section-header">
                <h2 className="section-title">
                  <Lightbulb size={16} color="var(--gold-bright)" />
                  Principios de Ejecución
                </h2>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {empresa.tips.map((tip, i) => (
                  <li
                    key={i}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(255,255,255,0.025)',
                      fontSize: 13.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tip.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GUIDES */}
      {activeTab === 'guides' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
          {!empresa.guides || empresa.guides.length === 0 ? (
            <div className="card" style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>
              Esta unidad aún no tiene guías predefinidas. Puedes pedirle al <strong>Agente AUREA IA</strong> que genere una guía paso a paso para cualquier tarea.
            </div>
          ) : (
            empresa.guides.map((guide) => (
              <div key={guide.id} className="card">
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--gold-bright)', marginBottom: 12 }}>
                  {guide.title}
                </h3>
                <ol style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                  {guide.steps.map((step) => (
                    <li key={step.num}>{step.text}</li>
                  ))}
                </ol>
                {guide.note && (
                  <div
                    style={{
                      marginTop: 12,
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: 'var(--gold-soft)',
                      color: 'var(--gold-bright)',
                      fontSize: 12,
                    }}
                  >
                    {guide.note}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: NOTES */}
      {activeTab === 'notes' && (
        <div className="card">
          <div className="section-header">
            <h2 className="section-title">Notas de {empresa.nombre}</h2>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Guardado automático local + nube (con debounce)
            </span>
          </div>
          <textarea
            className="textarea"
            style={{ minHeight: 260 }}
            value={notes[empresa.id] || ''}
            onChange={(e) => onNoteChange(empresa.id, e.target.value)}
            placeholder={`Escribe acuerdos, contactos, enlaces, ideas o seguimientos de ${empresa.nombre}...`}
          />
        </div>
      )}
    </div>
  );
}
