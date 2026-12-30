import { useCallback, useEffect, useRef, useState } from 'react';
import type { AureaState, CustomTask, SyncStatus } from '../types/aurea';
import { pullCloudState, pushCloudState } from '../services/sync';

const STORAGE_KEY = 'aurea-app-state';

export const AVAILABLE_GEMINI_MODELS = [
  {
    id: 'gemini-3.5-flash-lite',
    name: 'Gemini 3.5 Flash-Lite',
    badge: 'Recomendado',
    description: 'Ultra rápido, ideal para uso diario y consultas ágiles del holding.',
  },
  {
    id: 'gemini-3.6-flash',
    name: 'Gemini 3.6 Flash',
    badge: 'Equilibrado',
    description: 'Excelente calidad para redacción comercial, outreach y estrategia.',
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    badge: 'Avanzado',
    description: 'Máxima inteligencia para análisis complejos, propuestas y planificación.',
  },
] as const;

const VALID_MODEL_IDS = new Set<string>(AVAILABLE_GEMINI_MODELS.map((m) => m.id));

function normalizeModel(model?: string): string {
  if (!model || !VALID_MODEL_IDS.has(model)) {
    return 'gemini-3.5-flash-lite';
  }
  return model;
}

const DEFAULT_WELCOME_MESSAGE = {
  role: 'assistant' as const,
  content:
    'Bienvenido a **AUREA Digital Office**. Soy tu asesor estratégico para las 7 empresas del holding, sincronizado con el arranque del **11 de enero de 2027** y tu progreso real.\n\nPregúntame qué tareas priorizar hoy, pídeme mensajes de outreach, guías de ejecución o estrategia por empresa.',
  timestamp: Date.now(),
};

const DEFAULT_STATE: AureaState = {
  apiKey: '',
  apiModel: 'gemini-3.5-flash-lite',
  tasksCompleted: [],
  kpiValues: {},
  notes: {},
  chatHistory: [DEFAULT_WELCOME_MESSAGE],
  customTasks: [],
};

function loadInitialState(): AureaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AureaState>;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        apiModel: normalizeModel(parsed.apiModel),
        tasksCompleted: Array.isArray(parsed.tasksCompleted) ? parsed.tasksCompleted : [],
        kpiValues: parsed.kpiValues && typeof parsed.kpiValues === 'object' ? parsed.kpiValues : {},
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        chatHistory:
          Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0
            ? parsed.chatHistory
            : [DEFAULT_WELCOME_MESSAGE],
        customTasks: Array.isArray(parsed.customTasks) ? parsed.customTasks : [],
      };
    }
  } catch {
    // Ignore corrupt localStorage and fall back to default state
  }
  return DEFAULT_STATE;
}

export function useAureaState() {
  const [state, setState] = useState<AureaState>(loadInitialState);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const cloudReadyRef = useRef(false);
  const skipNextPushRef = useRef(false);
  const pushTimerRef = useRef<number | null>(null);

  // Initial pull from Supabase on mount
  useEffect(() => {
    let active = true;
    setSyncStatus('syncing');
    setSyncError(null);

    pullCloudState().then((result) => {
      if (!active) return;

      if (result.ok && result.data) {
        skipNextPushRef.current = true;
        setState((prev) => ({
          ...prev,
          ...result.data,
          apiKey: prev.apiKey,
          apiModel: normalizeModel(result.data?.apiModel ?? prev.apiModel),
          tasksCompleted: Array.isArray(result.data?.tasksCompleted)
            ? result.data.tasksCompleted
            : prev.tasksCompleted,
          kpiValues: {
            ...prev.kpiValues,
            ...(result.data?.kpiValues ?? {}),
          },
          notes: {
            ...prev.notes,
            ...(result.data?.notes ?? {}),
          },
          customTasks: Array.isArray(result.data?.customTasks)
            ? result.data.customTasks
            : prev.customTasks,
          chatHistory:
            Array.isArray(result.data?.chatHistory) && result.data.chatHistory.length > 0
              ? result.data.chatHistory
              : prev.chatHistory,
        }));
        setLastSyncedAt(result.updatedAt ?? new Date().toISOString());
        setSyncStatus('synced');
        setSyncError(null);
      } else if (result.ok) {
        setSyncStatus('synced');
        setSyncError(null);
      } else {
        setSyncStatus('error');
        setSyncError(result.errorDetail ?? 'Error de conexión con Supabase.');
      }
      cloudReadyRef.current = true;
    });

    return () => {
      active = false;
    };
  }, []);

  // Persist to localStorage immediately & debounce Supabase push (900ms)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }

    if (!cloudReadyRef.current) return;
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false;
      return;
    }

    if (pushTimerRef.current !== null) {
      window.clearTimeout(pushTimerRef.current);
    }

    setSyncStatus('syncing');
    pushTimerRef.current = window.setTimeout(async () => {
      const res = await pushCloudState(state);
      if (res.ok) {
        setLastSyncedAt(new Date().toISOString());
        setSyncStatus('synced');
        setSyncError(null);
      } else {
        setSyncStatus('error');
        setSyncError(res.errorDetail ?? 'Error al guardar en Supabase.');
      }
    }, 900);

    return () => {
      if (pushTimerRef.current !== null) {
        window.clearTimeout(pushTimerRef.current);
      }
    };
  }, [state]);

  const syncNow = useCallback(async () => {
    setSyncStatus('syncing');
    setSyncError(null);
    const pushRes = await pushCloudState(state);
    const pullRes = await pullCloudState();
    if (pullRes.ok && pullRes.data) {
      skipNextPushRef.current = true;
      setState((prev) => ({
        ...prev,
        ...pullRes.data,
        apiKey: prev.apiKey,
        apiModel: normalizeModel(pullRes.data?.apiModel ?? prev.apiModel),
        tasksCompleted: Array.isArray(pullRes.data?.tasksCompleted)
          ? pullRes.data.tasksCompleted
          : prev.tasksCompleted,
        kpiValues: { ...prev.kpiValues, ...(pullRes.data?.kpiValues ?? {}) },
        notes: { ...prev.notes, ...(pullRes.data?.notes ?? {}) },
        customTasks: Array.isArray(pullRes.data?.customTasks)
          ? pullRes.data.customTasks
          : prev.customTasks,
      }));
      setLastSyncedAt(pullRes.updatedAt ?? new Date().toISOString());
      setSyncStatus('synced');
      setSyncError(null);
      return true;
    }
    if (pushRes.ok || pullRes.ok) {
      setLastSyncedAt(new Date().toISOString());
      setSyncStatus('synced');
      setSyncError(null);
      return true;
    }
    setSyncStatus('error');
    setSyncError(pushRes.errorDetail || pullRes.errorDetail || 'Error de red con Supabase.');
    return false;
  }, [state]);

  const toggleTask = useCallback((taskId: string) => {
    setState((prev) => {
      const exists = prev.tasksCompleted.includes(taskId);
      return {
        ...prev,
        tasksCompleted: exists
          ? prev.tasksCompleted.filter((id) => id !== taskId)
          : [...prev.tasksCompleted, taskId],
      };
    });
  }, []);

  const addCustomTask = useCallback((task: Omit<CustomTask, 'id' | 'createdAt'>) => {
    const newTask: CustomTask = {
      ...task,
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      customTasks: [newTask, ...prev.customTasks],
    }));
    return newTask;
  }, []);

  const deleteCustomTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      customTasks: prev.customTasks.filter((t) => t.id !== taskId),
      tasksCompleted: prev.tasksCompleted.filter((id) => id !== taskId),
    }));
  }, []);

  const setApiKey = useCallback((apiKey: string) => {
    setState((prev) => ({ ...prev, apiKey: apiKey.trim() }));
  }, []);

  const setApiModel = useCallback((apiModel: string) => {
    setState((prev) => ({ ...prev, apiModel: normalizeModel(apiModel) }));
  }, []);

  const addChatMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, { role, content, timestamp: Date.now() }],
    }));
  }, []);

  const clearChat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      chatHistory: [{ ...DEFAULT_WELCOME_MESSAGE, timestamp: Date.now() }],
    }));
  }, []);

  const setNote = useCallback((empresaId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [empresaId]: note },
    }));
  }, []);

  const setKpiValue = useCallback((kpiKey: string, value: string) => {
    setState((prev) => ({
      ...prev,
      kpiValues: { ...prev.kpiValues, [kpiKey]: value },
    }));
  }, []);

  const exportBackup = useCallback(() => {
    const { apiKey: _strip, ...safeState } = state;
    const blob = new Blob([JSON.stringify(safeState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aurea-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackup = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<AureaState>;
      setState((prev) => ({
        ...prev,
        tasksCompleted: Array.isArray(parsed.tasksCompleted)
          ? parsed.tasksCompleted
          : prev.tasksCompleted,
        kpiValues:
          parsed.kpiValues && typeof parsed.kpiValues === 'object'
            ? { ...prev.kpiValues, ...parsed.kpiValues }
            : prev.kpiValues,
        notes:
          parsed.notes && typeof parsed.notes === 'object'
            ? { ...prev.notes, ...parsed.notes }
            : prev.notes,
        customTasks: Array.isArray(parsed.customTasks) ? parsed.customTasks : prev.customTasks,
        apiModel: normalizeModel(parsed.apiModel ?? prev.apiModel),
      }));
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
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
  };
}
