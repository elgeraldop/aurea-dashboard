import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Menu,
  Search,
  RefreshCw,
  LayoutDashboard,
  Columns3,
  Calendar,
  Bot,
  Sparkles,
  RotateCcw,
  Mic,
} from 'lucide-react';
import { useAureaState } from './hooks/useAureaState';
import { Sidebar } from './components/Sidebar';
import { MadridClock } from './components/MadridClock';
import { Dashboard } from './components/Dashboard';
import { EmpresaView } from './components/EmpresaView';
import { Kanban } from './components/Kanban';
import { Calendario } from './components/Calendario';
import { AgenteChat } from './components/AgenteChat';
import { Generador } from './components/Generador';
import { Configuracion } from './components/Configuracion';
import { CommandSearch } from './components/CommandSearch';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import type { AureaAppActions } from './services/aureaTools';
import type { EmpresaId, ViewId } from './types/aurea';

const EMPRESA_IDS: EmpresaId[] = ['ag', 'mady', 'glace', 'latam', 'conclart', 'wopress', 'ecom'];

export function App() {
  const [currentView, setCurrentView] = useState<ViewId>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; undoTaskId?: string } | null>(null);

  const {
    state,
    syncStatus,
    syncError,
    lastSyncedAt,
    syncNow,
    toggleTask,
    addCustomTask,
    deleteCustomTask,
    setApiKey,
    setApiModel,
    addChatMessage,
    clearChat,
    setNote,
    setKpiValue,
    exportBackup,
    importBackup,
  } = useAureaState();

  const showToast = useCallback((message: string, undoTaskId?: string) => {
    setToast({ message, undoTaskId });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Global Cmd+K / Ctrl+K shortcut for quick search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((view: ViewId) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleTask = useCallback(
    (taskId: string) => {
      const wasDone = state.tasksCompleted.includes(taskId);
      toggleTask(taskId);
      if (!wasDone) {
        showToast('Tarea completada', taskId);
      } else {
        showToast('Tarea revertida a pendiente');
      }
    },
    [state.tasksCompleted, toggleTask, showToast]
  );

  const handleManualSync = async () => {
    const ok = await syncNow();
    showToast(ok ? 'Sincronizado con la nube' : 'Guardado localmente (sin conexión)');
  };

  const appActions = useMemo<AureaAppActions>(
    () => ({
      onNavigate: handleNavigate,
      onToggleTask: handleToggleTask,
      onAddCustomTask: addCustomTask,
      onDeleteCustomTask: deleteCustomTask,
      onNoteChange: setNote,
      onUpdateKpi: setKpiValue,
      onSyncNow: syncNow,
    }),
    [handleNavigate, handleToggleTask, addCustomTask, deleteCustomTask, setNote, setKpiValue, syncNow]
  );

  const isEmpresaView = EMPRESA_IDS.includes(currentView as EmpresaId);

  const syncDotColor =
    syncStatus === 'synced'
      ? 'var(--emerald)'
      : syncStatus === 'syncing'
        ? 'var(--gold-bright)'
        : syncStatus === 'error'
          ? 'var(--crimson)'
          : 'var(--text-muted)';

  const syncLabel =
    syncStatus === 'synced'
      ? 'Sync OK'
      : syncStatus === 'syncing'
        ? 'Sincronizando...'
        : syncStatus === 'error'
          ? 'Sin conexión'
          : 'Local';

  return (
    <div className="app-shell">
      <Sidebar
        currentView={currentView}
        onViewChange={handleNavigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        tasksCompleted={state.tasksCompleted}
        customTasks={state.customTasks}
      />

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú de navegación"
            >
              <Menu size={20} />
            </button>

            <button
              type="button"
              className="mobile-brand-btn"
              onClick={() => handleNavigate('dashboard')}
              aria-label="Ir al Dashboard AUREA"
            >
              <img
                src="aurea-logo.png"
                alt="AUREA"
                className="mobile-brand-logo"
                width={30}
                height={30}
              />
            </button>

            <button
              type="button"
              id="quick-search-btn"
              className="topbar-search-trigger"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={14} />
              <span className="topbar-search-text">Buscar empresas o tareas...</span>
              <span className="kbd-hint">⌘K</span>
            </button>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              id="aurea-voice-btn"
              className="voice-trigger-btn"
              onClick={() => setVoiceOpen(true)}
              title="Abrir AUREA — Asistente Virtual (voz y texto)"
              aria-label="Abrir AUREA"
            >
              <Mic size={15} />
              <span className="voice-trigger-label">AUREA</span>
            </button>

            <button
              type="button"
              id="aurea-sync-btn"
              className="sync-pill"
              onClick={handleManualSync}
              title={
                lastSyncedAt
                  ? `Última sincronización: ${new Date(lastSyncedAt).toLocaleTimeString('es-ES')}`
                  : 'Sincronizar estado con la nube (API key excluida)'
              }
            >
              <span className="sync-dot" style={{ backgroundColor: syncDotColor }} />
              <RefreshCw size={12} className={syncStatus === 'syncing' ? 'spin' : ''} />
              <span className="sync-label-text">{syncLabel}</span>
            </button>

            <MadridClock />
          </div>
        </header>

        <main className="viewport">
          {currentView === 'dashboard' && (
            <Dashboard
              tasksCompleted={state.tasksCompleted}
              customTasks={state.customTasks}
              kpiValues={state.kpiValues}
              onToggleTask={handleToggleTask}
              onUpdateKpi={setKpiValue}
              onNavigate={handleNavigate}
            />
          )}

          {isEmpresaView && (
            <EmpresaView
              key={currentView}
              empresaId={currentView as EmpresaId}
              tasksCompleted={state.tasksCompleted}
              customTasks={state.customTasks}
              notes={state.notes}
              kpiValues={state.kpiValues}
              onToggleTask={handleToggleTask}
              onAddCustomTask={addCustomTask}
              onDeleteCustomTask={deleteCustomTask}
              onNoteChange={setNote}
              onUpdateKpi={setKpiValue}
              onNavigate={handleNavigate}
            />
          )}

          {currentView === 'kanban' && (
            <Kanban
              tasksCompleted={state.tasksCompleted}
              customTasks={state.customTasks}
              onToggleTask={handleToggleTask}
              onAddCustomTask={addCustomTask}
              onDeleteCustomTask={deleteCustomTask}
              onNavigate={handleNavigate}
            />
          )}

          {currentView === 'calendario' && <Calendario onNavigate={handleNavigate} />}

          {currentView === 'agente' && (
            <AgenteChat
              state={state}
              actions={appActions}
              onAddMessage={addChatMessage}
              onClearChat={clearChat}
              onNavigate={handleNavigate}
            />
          )}

          {currentView === 'generador' && (
            <Generador state={state} onNavigate={handleNavigate} />
          )}

          {currentView === 'config' && (
            <Configuracion
              apiKey={state.apiKey}
              apiModel={state.apiModel}
              syncStatus={syncStatus}
              syncError={syncError}
              lastSyncedAt={lastSyncedAt}
              onApiKeyChange={setApiKey}
              onApiModelChange={setApiModel}
              onSyncNow={syncNow}
              onExportBackup={exportBackup}
              onImportBackup={importBackup}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Navegación rápida móvil">
        <button
          type="button"
          className={`mobile-nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNavigate('dashboard')}
        >
          <LayoutDashboard size={18} />
          <span>Inicio</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${currentView === 'kanban' ? 'active' : ''}`}
          onClick={() => handleNavigate('kanban')}
        >
          <Columns3 size={18} />
          <span>Kanban</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${currentView === 'calendario' ? 'active' : ''}`}
          onClick={() => handleNavigate('calendario')}
        >
          <Calendar size={18} />
          <span>Agenda</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${currentView === 'agente' ? 'active' : ''}`}
          onClick={() => handleNavigate('agente')}
        >
          <Bot size={18} />
          <span>AUREA</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${currentView === 'generador' ? 'active' : ''}`}
          onClick={() => handleNavigate('generador')}
        >
          <Sparkles size={18} />
          <span>Estudio</span>
        </button>
      </nav>

      {/* Quick Search Modal */}
      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        tasksCompleted={state.tasksCompleted}
        customTasks={state.customTasks}
        onToggleTask={handleToggleTask}
      />

      {/* AUREA · Asistente Virtual */}
      <VoiceAssistantModal
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        state={state}
        actions={appActions}
        onAddChatMessage={addChatMessage}
      />

      {/* Native Undo Toast */}
      {toast && (
        <div className="toast-bar" role="status">
          <span>{toast.message}</span>
          {toast.undoTaskId && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                toggleTask(toast.undoTaskId!);
                setToast(null);
              }}
            >
              <RotateCcw size={12} />
              Deshacer
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
