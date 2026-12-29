import { useState } from 'react';
import {
  CalendarClock,
  TrendingUp,
  Check,
  Pencil,
  Flame,
  ArrowUpRight,
  Target,
  Sparkles,
} from 'lucide-react';
import { EMPRESAS, HOLDING_KPIS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import type { CustomTask, HoldingKpi, ViewId } from '../types/aurea';

interface DashboardProps {
  tasksCompleted: string[];
  customTasks: CustomTask[];
  kpiValues: Record<string, string>;
  onToggleTask: (taskId: string) => void;
  onUpdateKpi: (kpiKey: string, value: string) => void;
  onNavigate: (view: ViewId) => void;
}

const GOLDEN_RULES = [
  'Una empresa a la vez por semana. Foco distribuido = cero ingresos.',
  '80% de los cierres vienen del follow-up.',
  'Hecho es mejor que perfecto.',
  'Presencial = ticket 2–3x mayor. Madrid: Exploratorio 15–24 Jun + Cierre 15–24 Dic 2027.',
  'Cada post de LinkedIn es un prospecto que te encuentra solo.',
];

function computeKpiPercent(kpi: HoldingKpi, rawVal: string): number {
  if (!kpi.targetNumeric) return 0;
  const cleaned = rawVal.replace(/,/g, '').match(/\d+(\.\d+)?/);
  if (!cleaned) return 0;
  const num = parseFloat(cleaned[0]);
  if (Number.isNaN(num)) return 0;
  if (kpi.id === 'efic') {
    // Lower minutes is better (< 120 min)
    if (num <= 0) return 0;
    return Math.min(100, Math.round((kpi.targetNumeric / Math.max(num, kpi.targetNumeric)) * 100));
  }
  return Math.min(100, Math.round((num / kpi.targetNumeric) * 100));
}

export function Dashboard({
  tasksCompleted,
  customTasks,
  kpiValues,
  onToggleTask,
  onUpdateKpi,
  onNavigate,
}: DashboardProps) {
  const [editingKpi, setEditingKpi] = useState<string | null>(null);
  const [draftVal, setDraftVal] = useState('');

  const dateCtx = getAureaDateContext();

  const empresaStats = EMPRESAS.map((emp) => {
    const baseTasks = emp.fases.flatMap((f) => f.tasks);
    const empCustom = customTasks.filter((t) => t.empresaId === emp.id);
    const total = baseTasks.length + empCustom.length;
    const completed =
      baseTasks.filter((t) => tasksCompleted.includes(t.id)).length +
      empCustom.filter((t) => tasksCompleted.includes(t.id)).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { ...emp, total, completed, pct };
  });

  const totalTasks = empresaStats.reduce((s, e) => s + e.total, 0);
  const totalDone = empresaStats.reduce((s, e) => s + e.completed, 0);
  const overallPct = totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;

  const priorityTasks = [
    ...EMPRESAS.flatMap((emp) =>
      emp.fases.flatMap((fase) =>
        fase.tasks
          .filter((t) => (t.hoy || t.urgent) && !tasksCompleted.includes(t.id))
          .map((t) => ({
            id: t.id,
            text: t.text,
            notes: t.notes,
            period: fase.period,
            urgent: Boolean(t.urgent),
            empresaId: emp.id,
            empresaNombre: emp.nombre,
            empresaColor: emp.color,
          }))
      )
    ),
    ...customTasks
      .filter((t) => (t.hoy || t.urgent) && !tasksCompleted.includes(t.id))
      .map((t) => {
        const emp = EMPRESAS.find((e) => e.id === t.empresaId);
        return {
          id: t.id,
          text: t.text,
          notes: t.notes,
          period: t.dueDateLabel || 'Ene 11–24',
          urgent: t.urgent,
          empresaId: t.empresaId,
          empresaNombre: emp?.nombre ?? t.empresaId,
          empresaColor: emp?.color ?? '#C49A1A',
        };
      }),
  ].slice(0, 8);

  const startEditKpi = (kpi: HoldingKpi, currentDisplay: string) => {
    setEditingKpi(kpi.id);
    setDraftVal(currentDisplay);
  };

  const saveKpi = (kpiId: string) => {
    const trimmed = draftVal.trim();
    if (trimmed) {
      onUpdateKpi(`holding:${kpiId}`, trimmed);
    }
    setEditingKpi(null);
  };

  return (
    <div>
      <header className="page-header">
        <div className="dashboard-brand-lockup">
          <img
            src="aurea-logo.png"
            alt="AUREA Digital Office"
            className="dashboard-brand-emblem"
            width={48}
            height={48}
          />
          <div>
            <h1 className="page-title">Dashboard AUREA</h1>
            <p className="page-subtitle">{dateCtx.dashboardSubtitle}</p>
          </div>
        </div>
        <div className="phase-badge" id="dashboard-phase-badge">
          <CalendarClock size={15} />
          <span>{dateCtx.headerBadge}</span>
        </div>
      </header>

      {/* 4 Editable Holding KPI Cards */}
      <section className="kpi-grid" aria-label="Indicadores clave del holding">
        {HOLDING_KPIS.map((kpi) => {
          const currentVal = kpiValues[`holding:${kpi.id}`] || kpiValues[kpi.id] || kpi.current;
          const pct = computeKpiPercent(kpi, currentVal);
          const isEditing = editingKpi === kpi.id;

          return (
            <div key={kpi.id} className="card kpi-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="kpi-label">{kpi.label}</span>
                {!isEditing && (
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 26, height: 26 }}
                    onClick={() => startEditKpi(kpi, currentVal)}
                    title="Actualizar valor actual"
                    aria-label={`Editar ${kpi.label}`}
                  >
                    <Pencil size={13} />
                  </button>
                )}
              </div>

              {isEditing ? (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <input
                    type="text"
                    className="input"
                    value={draftVal}
                    onChange={(e) => setDraftVal(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveKpi(kpi.id);
                      if (e.key === 'Escape') setEditingKpi(null);
                    }}
                    autoFocus
                    style={{ padding: '6px 9px', fontSize: 13 }}
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => saveKpi(kpi.id)}
                  >
                    OK
                  </button>
                </div>
              ) : (
                <div className="kpi-value" style={{ color: kpi.color }}>
                  {currentVal}
                </div>
              )}

              <div>
                <div className="kpi-meta-row" style={{ marginBottom: 6 }}>
                  <span>Meta: {kpi.target}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{pct}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.max(pct, 2)}%`, backgroundColor: kpi.color }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main Two-Column Executive Overview */}
      <section className="dashboard-split">
        {/* Progress by Company */}
        <div className="card">
          <div className="section-header">
            <h2 className="section-title">
              <TrendingUp size={16} color="var(--gold-bright)" />
              Progreso por Empresa
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>
              {totalDone}/{totalTasks} tareas
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {empresaStats.map((emp) => (
              <button
                key={emp.id}
                type="button"
                className="empresa-progress-row"
                onClick={() => onNavigate(emp.id)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                    gap: 8,
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
                    <span className="company-dot" style={{ backgroundColor: emp.color }} />
                    {emp.nombre}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: emp.color }}>
                    {emp.completed}/{emp.total} · {emp.pct}%
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${emp.pct}%`, backgroundColor: emp.color }}
                  />
                </div>
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              paddingTop: 14,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontWeight: 600 }}>
              Avance Global Holding
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700, color: 'var(--gold-bright)' }}>
              {overallPct}%
            </span>
          </div>
        </div>

        {/* Immediate Launch Priorities */}
        <div className="card">
          <div className="section-header">
            <h2 className="section-title">
              <Flame size={16} color="var(--gold-bright)" />
              Prioridad Arranque · Desde 11 Ene 2027
            </h2>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('kanban')}
            >
              Ver Kanban
              <ArrowUpRight size={14} />
            </button>
          </div>

          {priorityTasks.length === 0 ? (
            <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <Sparkles size={22} color="var(--gold-bright)" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontWeight: 600 }}>Todas las tareas urgentes de arranque están completadas.</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                Avanza hacia la siguiente fase en el Kanban o crea nuevas tareas.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {priorityTasks.map((task) => (
                <div key={task.id} className="task-row">
                  <button
                    type="button"
                    className="task-checkbox"
                    onClick={() => onToggleTask(task.id)}
                    aria-label={`Completar ${task.text}`}
                  >
                    {tasksCompleted.includes(task.id) && <Check size={13} strokeWidth={3} />}
                  </button>
                  <div className="task-body">
                    <div className="task-title">{task.text}</div>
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
                      {task.urgent && <span className="tag tag-red">Urgente</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Holding Directory Cards */}
      <section style={{ marginBottom: 24 }}>
        <div className="section-header">
          <h2 className="section-title">
            <Target size={16} color="var(--gold-bright)" />
            Unidades del Holding AUREA
          </h2>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            7 empresas · Cronograma realineado al 11 Ene 2027
          </span>
        </div>

        <div className="empresa-grid">
          {empresaStats.map((emp) => (
            <button
              key={emp.id}
              type="button"
              className="card card-interactive"
              onClick={() => onNavigate(emp.id)}
              style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span className="company-dot" style={{ backgroundColor: emp.color, width: 10, height: 10 }} />
                  <span style={{ fontSize: 15, fontWeight: 700 }}>{emp.nombre}</span>
                </div>
                <ArrowUpRight size={15} color="var(--text-muted)" />
              </div>

              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {emp.tagline}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 8,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: 11.5,
                }}
              >
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>Capital</div>
                  <div style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{emp.capital}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>Meta M3</div>
                  <div style={{ fontWeight: 600 }}>{emp.m3}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>Avance</div>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: emp.color }}>
                    {emp.pct}%
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Golden Rules Footer Card */}
      <section className="card">
        <div className="section-header" style={{ marginBottom: 12 }}>
          <h2 className="section-title">Reglas de Oro AUREA</h2>
          <span className="tag tag-gold">Madrid: Jun 15–24 · Dic 15–24</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {GOLDEN_RULES.map((rule, idx) => (
            <div
              key={idx}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid var(--border-subtle)',
                fontSize: 12.5,
                color: 'var(--text-secondary)',
                display: 'flex',
                gap: 8,
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-bright)', fontWeight: 700 }}>
                0{idx + 1}
              </span>
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
