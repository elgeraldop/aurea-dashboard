import {
  LayoutDashboard,
  Columns3,
  Calendar,
  Bot,
  Sparkles,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { EMPRESAS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import type { CustomTask, ViewId } from '../types/aurea';

interface SidebarProps {
  currentView: ViewId;
  onViewChange: (view: ViewId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  tasksCompleted: string[];
  customTasks: CustomTask[];
}

export function Sidebar({
  currentView,
  onViewChange,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  tasksCompleted,
  customTasks,
}: SidebarProps) {
  const dateCtx = getAureaDateContext();

  // Calculate exact real holding progress directly from React state
  const empresaStats = EMPRESAS.map((emp) => {
    const baseIds = emp.fases.flatMap((f) => f.tasks.map((t) => t.id));
    const customIds = customTasks.filter((t) => t.empresaId === emp.id).map((t) => t.id);
    const total = baseIds.length + customIds.length;
    const done = [...baseIds, ...customIds].filter((id) => tasksCompleted.includes(id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { id: emp.id, total, done, pct };
  });

  const totalTasks = empresaStats.reduce((sum, s) => sum + s.total, 0);
  const completedCount = empresaStats.reduce((sum, s) => sum + s.done, 0);
  const holdingPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const handleNav = (view: ViewId) => {
    onViewChange(view);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Navegación principal"
      >
        <div className="sidebar-header">
          <img
            src="aurea-logo.png"
            alt="AUREA"
            className="brand-logo"
            width={36}
            height={36}
          />
          {!collapsed && (
            <div className="brand-meta">
              <div className="brand-title">AUREA</div>
              <div className="brand-sub">Digital Office</div>
            </div>
          )}

          {mobileOpen ? (
            <button
              type="button"
              className="icon-btn"
              onClick={onCloseMobile}
              aria-label="Cerrar menú"
            >
              <X size={18} />
            </button>
          ) : (
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleCollapse}
              title={collapsed ? 'Expandir menú' : 'Contraer menú'}
              aria-label={collapsed ? 'Expandir menú' : 'Contraer menú'}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          )}
        </div>

        <nav className="sidebar-scroll">
          <div>
            {!collapsed && <div className="nav-group-label">Control Central</div>}
            <div className="nav-list">
              <button
                type="button"
                id="nav-dashboard"
                className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
                onClick={() => handleNav('dashboard')}
                title="Dashboard"
              >
                <LayoutDashboard size={17} />
                {!collapsed && <span className="nav-item-label">Dashboard</span>}
              </button>
              <button
                type="button"
                id="nav-kanban"
                className={`nav-item ${currentView === 'kanban' ? 'active' : ''}`}
                onClick={() => handleNav('kanban')}
                title="Kanban"
              >
                <Columns3 size={17} />
                {!collapsed && <span className="nav-item-label">Kanban</span>}
              </button>
              <button
                type="button"
                id="nav-calendario"
                className={`nav-item ${currentView === 'calendario' ? 'active' : ''}`}
                onClick={() => handleNav('calendario')}
                title="Calendario 2027"
              >
                <Calendar size={17} />
                {!collapsed && <span className="nav-item-label">Calendario 2027</span>}
              </button>
            </div>
          </div>

          <div>
            {!collapsed && <div className="nav-group-label">Holding · 7 Empresas</div>}
            <div className="nav-list">
              {EMPRESAS.map((emp) => {
                const stat = empresaStats.find((s) => s.id === emp.id);
                return (
                  <button
                    key={emp.id}
                    type="button"
                    id={`nav-empresa-${emp.id}`}
                    className={`nav-item ${currentView === emp.id ? 'active' : ''}`}
                    onClick={() => handleNav(emp.id)}
                    title={emp.nombre}
                  >
                    <span
                      className="company-dot"
                      style={{ backgroundColor: emp.color }}
                    />
                    {!collapsed && (
                      <>
                        <span className="nav-item-label">{emp.nombre}</span>
                        <span className="nav-item-pct">{stat?.pct ?? 0}%</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            {!collapsed && <div className="nav-group-label">Inteligencia & Sistema</div>}
            <div className="nav-list">
              <button
                type="button"
                id="nav-agente"
                className={`nav-item ${currentView === 'agente' ? 'active' : ''}`}
                onClick={() => handleNav('agente')}
                title="Agente IA"
              >
                <Bot size={17} />
                {!collapsed && <span className="nav-item-label">Agente AUREA IA</span>}
              </button>
              <button
                type="button"
                id="nav-generador"
                className={`nav-item ${currentView === 'generador' ? 'active' : ''}`}
                onClick={() => handleNav('generador')}
                title="Generador"
              >
                <Sparkles size={17} />
                {!collapsed && <span className="nav-item-label">Generador</span>}
              </button>
              <button
                type="button"
                id="nav-config"
                className={`nav-item ${currentView === 'config' ? 'active' : ''}`}
                onClick={() => handleNav('config')}
                title="Configuración"
              >
                <Settings size={17} />
                {!collapsed && <span className="nav-item-label">Configuración</span>}
              </button>
            </div>
          </div>
        </nav>

        {!collapsed && (
          <div className="sidebar-footer">
            <div className="holding-progress-head">
              <span className="holding-progress-title">Progreso Holding</span>
              <span className="holding-progress-val" id="holding-progress-pct">
                {holdingPct}%
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${holdingPct}%`, backgroundColor: 'var(--gold)' }}
              />
            </div>
            <div className="sidebar-phase-pill">
              <span>{completedCount}/{totalTasks} tareas</span>
              <span style={{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                {dateCtx.sidebarStatus}
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
