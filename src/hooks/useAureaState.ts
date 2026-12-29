import { useCallback, useEffect, useRef, useState } from 'react';
import type { AureaState, CustomTask, SyncStatus } from '../types/aurea';
import { pullCloudState, pushCloudState } from '../services/sync';

const STORAGE_KEY = 'aurea-app-state';

export const AVAILABLE_GEMINI_MODELS = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    badge: 'Recomendado',
    description: 'Equilibrio óptimo entre velocidad, razonamiento estratégico y cuota gratuita.',
  },
  {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash-Lite',
    badge: 'Ultra rápido',
    description: 'Máxima velocidad y mayor límite diario gratuito para consultas rápidas.',
  },
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    badge: 'Profundo',
    description: 'Análisis complejo, propuestas comerciales largas y estrategia avanzada.',
  },
] as const;

const VALID_MODEL_IDS = new Set<string>(AVAILABLE_GEMINI_MODELS.map((m) => m.id));

function normalizeModel(model?: string): string {
  if (!model || !VALID_MODEL_IDS.has(model)) {
    return 'gemini-2.5-flash';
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
  apiModel: 'gemini-2.5-flash',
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
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const cloudReadyRef = useRef(false);
  const skipNextPushRef = useRef(false);
  const pushTimerRef = useRef<number | null>(null);

  // Initial pull from Supabase on mount
  useEffect(() => {
    let active = true;
    setSyncStatus('syncing');

    pullCloudState().then((result) => {
      if (!active) return;

      if (result.ok && result.data) {
        skipNextPushRef.current = true;
        setState((prev) => ({
          ...prev,
          ...result.data,
          // Always preserve local API key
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
      } else if (result.ok) {
        setSyncStatus('synced');
      } else {
        setSyncStatus('offline');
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
      const ok = await pushCloudState(state);
      if (ok) {
        setLastSyncedAt(new Date().toISOString());
        setSyncStatus('synced');
      } else {
        setSyncStatus('error');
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
    const pushed = await pushCloudState(state);
    const pulled = await pullCloudState();
    if (pulled.ok && pulled.data) {
      skipNextPushRef.current = true;
      setState((prev) => ({
        ...prev,
        ...pulled.data,
        apiKey: prev.apiKey,
        apiModel: normalizeModel(pulled.data?.apiModel ?? prev.apiModel),
        tasksCompleted: Array.isArray(pulled.data?.tasksCompleted)
          ? pulled.data.tasksCompleted
          : prev.tasksCompleted,
        kpiValues: { ...prev.kpiValues, ...(pulled.data?.kpiValues ?? {}) },
        notes: { ...prev.notes, ...(pulled.data?.notes ?? {}) },
        customTasks: Array.isArray(pulled.data?.customTasks)
          ? pulled.data.customTasks
          : prev.customTasks,
      }));
      setLastSyncedAt(pulled.updatedAt ?? new Date().toISOString());
      setSyncStatus('synced');
      return true;
    }
    setSyncStatus(pushed ? 'synced' : 'error');
    return pushed;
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

  return {
    state,
    syncStatus,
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
  };
}
