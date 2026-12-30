import { EMPRESAS, HOLDING_KPIS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import type { AureaState, CustomTask, EmpresaId, ViewId } from '../types/aurea';

export interface AureaAppActions {
  onNavigate: (view: ViewId) => void;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (task: Omit<CustomTask, 'id' | 'createdAt'>) => CustomTask;
  onDeleteCustomTask: (taskId: string) => void;
  onNoteChange: (empresaId: string, note: string) => void;
  onUpdateKpi: (kpiKey: string, value: string) => void;
  onSyncNow: () => Promise<boolean>;
}

export interface ExecutedToolLog {
  name: string;
  summary: string;
}

const VALID_EMPRESA_IDS: EmpresaId[] = [
  'ag',
  'mady',
  'glace',
  'latam',
  'conclart',
  'wopress',
  'ecom',
];

const VALID_VIEWS: ViewId[] = [
  'dashboard',
  'kanban',
  'calendario',
  'agente',
  'generador',
  'config',
  ...VALID_EMPRESA_IDS,
];

function norm(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const AUREA_GEMINI_TOOLS = [
  {
    functionDeclarations: [
      {
        name: 'navigate_to_view',
        description:
          'Abre una sección o empresa específica en la interfaz de AUREA Digital Office.',
        parameters: {
          type: 'OBJECT',
          properties: {
            view: {
              type: 'STRING',
              description:
                'ID de la vista: dashboard, kanban, calendario, agente, generador, config, ag, mady, glace, latam, conclart, wopress, ecom.',
            },
          },
          required: ['view'],
        },
      },
      {
        name: 'create_task',
        description: 'Crea una nueva tarea personalizada en una de las 7 empresas del holding.',
        parameters: {
          type: 'OBJECT',
          properties: {
            empresaId: {
              type: 'STRING',
              description: 'ID de empresa: ag, mady, glace, latam, conclart, wopress o ecom.',
            },
            text: {
              type: 'STRING',
              description: 'Título claro y accionable de la tarea.',
            },
            notes: {
              type: 'STRING',
              description: 'Detalle, contexto o siguiente paso opcional.',
            },
            urgent: {
              type: 'BOOLEAN',
              description: 'true si es prioritaria / urgente, false si es normal.',
            },
          },
          required: ['empresaId', 'text'],
        },
      },
      {
        name: 'set_task_status',
        description:
          'Marca una tarea existente (predefinida o personalizada) como completada o la revierte a pendiente buscando por palabras clave o ID.',
        parameters: {
          type: 'OBJECT',
          properties: {
            query: {
              type: 'STRING',
              description: 'Palabras clave del nombre de la tarea o su ID exacto (ej. "LinkedIn", "ag1", "dominio").',
            },
            completed: {
              type: 'BOOLEAN',
              description: 'true para marcarla completada, false para revertirla a pendiente.',
            },
            empresaId: {
              type: 'STRING',
              description: 'ID opcional de la empresa para afinar la búsqueda.',
            },
          },
          required: ['query', 'completed'],
        },
      },
      {
        name: 'delete_custom_task',
        description: 'Elimina una tarea personalizada creada por el usuario.',
        parameters: {
          type: 'OBJECT',
          properties: {
            query: {
              type: 'STRING',
              description: 'Palabras clave o ID de la tarea personalizada a eliminar.',
            },
          },
          required: ['query'],
        },
      },
      {
        name: 'save_company_note',
        description: 'Guarda o agrega una nota en el bloc de notas de una empresa del holding.',
        parameters: {
          type: 'OBJECT',
          properties: {
            empresaId: {
              type: 'STRING',
              description: 'ID de empresa: ag, mady, glace, latam, conclart, wopress o ecom.',
            },
            note: {
              type: 'STRING',
              description: 'Contenido de la nota.',
            },
            mode: {
              type: 'STRING',
              description: '"append" para agregar al final con fecha (recomendado), o "replace" para reemplazar toda la nota.',
            },
          },
          required: ['empresaId', 'note'],
        },
      },
      {
        name: 'update_kpi',
        description:
          'Actualiza el valor actual de un KPI del holding (Dashboard) o de una empresa específica.',
        parameters: {
          type: 'OBJECT',
          properties: {
            scope: {
              type: 'STRING',
              description: '"holding" para los 4 KPIs del Dashboard, o "empresa" para los KPIs de una empresa.',
            },
            id: {
              type: 'STRING',
              description:
                'Si scope es "holding": ag, madrid, efic o mady. Si scope es "empresa": ag, mady, glace, latam, conclart, wopress o ecom.',
            },
            kpiIndex: {
              type: 'INTEGER',
              description: 'Índice (0 a 3) del KPI cuando scope es "empresa".',
            },
            value: {
              type: 'STRING',
              description: 'Nuevo valor formateado (ej. "EUR 3,500", "85 min", "4 clientes").',
            },
          },
          required: ['scope', 'id', 'value'],
        },
      },
      {
        name: 'get_company_details',
        description:
          'Consulta el detalle completo de una empresa: tareas pendientes y completadas, guías paso a paso, KPIs, metas y notas.',
        parameters: {
          type: 'OBJECT',
          properties: {
            empresaId: {
              type: 'STRING',
              description: 'ID de empresa: ag, mady, glace, latam, conclart, wopress o ecom.',
            },
          },
          required: ['empresaId'],
        },
      },
      {
        name: 'sync_cloud',
        description: 'Ejecuta la sincronización manual con la nube (Supabase).',
        parameters: {
          type: 'OBJECT',
          properties: {},
        },
      },
    ],
  },
];

export function executeAureaToolCall(
  name: string,
  args: Record<string, unknown>,
  state: AureaState,
  actions: AureaAppActions
): { result: Record<string, unknown>; log: ExecutedToolLog } {
  switch (name) {
    case 'navigate_to_view': {
      const rawView = String(args.view || '').toLowerCase() as ViewId;
      if (!VALID_VIEWS.includes(rawView)) {
        return {
          result: { ok: false, error: `Vista no reconocida: ${rawView}` },
          log: { name, summary: `Vista inválida: ${rawView}` },
        };
      }
      actions.onNavigate(rawView);
      const emp = EMPRESAS.find((e) => e.id === rawView);
      const label = emp ? emp.nombre : rawView;
      return {
        result: { ok: true, opened: label },
        log: { name, summary: `Abrió ${label}` },
      };
    }

    case 'create_task': {
      const empId = String(args.empresaId || 'ag').toLowerCase() as EmpresaId;
      const emp = EMPRESAS.find((e) => e.id === empId) || EMPRESAS[0];
      const text = String(args.text || '').trim();
      if (!text) {
        return {
          result: { ok: false, error: 'Falta el título de la tarea.' },
          log: { name, summary: 'Error: título vacío' },
        };
      }
      const notes = String(args.notes || '').trim();
      const urgent = args.urgent !== undefined ? Boolean(args.urgent) : true;
      const created = actions.onAddCustomTask({
        empresaId: emp.id,
        faseId: emp.fases[0].id,
        text,
        notes,
        urgent,
        hoy: urgent,
        dueDateLabel: emp.fases[0].period,
      });
      return {
        result: { ok: true, taskId: created.id, empresa: emp.nombre, text },
        log: { name, summary: `Tarea creada en ${emp.nombre}: ${text}` },
      };
    }

    case 'set_task_status': {
      const query = String(args.query || '').trim();
      const desiredDone = Boolean(args.completed);
      const filterEmp = args.empresaId ? String(args.empresaId).toLowerCase() : null;
      const qNorm = norm(query);
      const qWords = qNorm.split(/\s+/).filter((w) => w.length >= 2);

      const allTasks = [
        ...state.customTasks.map((t) => ({
          id: t.id,
          text: t.text,
          empresaId: t.empresaId,
          empresaNombre: EMPRESAS.find((e) => e.id === t.empresaId)?.nombre ?? t.empresaId,
        })),
        ...EMPRESAS.flatMap((e) =>
          e.fases.flatMap((f) =>
            f.tasks.map((t) => ({
              id: t.id,
              text: t.text,
              empresaId: e.id,
              empresaNombre: e.nombre,
            }))
          )
        ),
      ].filter((t) => !filterEmp || t.empresaId === filterEmp);

      const exact = allTasks.find((t) => t.id.toLowerCase() === qNorm);
      let best = exact ?? null;

      if (!best && qWords.length > 0) {
        let bestScore = 0;
        for (const t of allTasks) {
          const hay = norm(`${t.text} ${t.empresaNombre}`);
          const score = qWords.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
          if (score > bestScore) {
            bestScore = score;
            best = t;
          }
        }
      }

      if (!best) {
        return {
          result: { ok: false, error: `No encontré ninguna tarea coincidente con "${query}".` },
          log: { name, summary: `Tarea no encontrada: ${query}` },
        };
      }

      const currentlyDone = state.tasksCompleted.includes(best.id);
      if (currentlyDone !== desiredDone) {
        actions.onToggleTask(best.id);
      }

      return {
        result: {
          ok: true,
          taskId: best.id,
          text: best.text,
          empresa: best.empresaNombre,
          completed: desiredDone,
        },
        log: {
          name,
          summary: `${desiredDone ? 'Completó' : 'Revirtió'} en ${best.empresaNombre}: ${best.text}`,
        },
      };
    }

    case 'delete_custom_task': {
      const query = norm(String(args.query || ''));
      const found = state.customTasks.find(
        (t) => t.id.toLowerCase() === query || norm(t.text).includes(query)
      );
      if (!found) {
        return {
          result: { ok: false, error: 'No encontré esa tarea personalizada.' },
          log: { name, summary: 'Tarea personalizada no encontrada' },
        };
      }
      actions.onDeleteCustomTask(found.id);
      return {
        result: { ok: true, deleted: found.text },
        log: { name, summary: `Eliminó tarea: ${found.text}` },
      };
    }

    case 'save_company_note': {
      const empId = String(args.empresaId || 'ag').toLowerCase() as EmpresaId;
      const emp = EMPRESAS.find((e) => e.id === empId) || EMPRESAS[0];
      const note = String(args.note || '').trim();
      const mode = String(args.mode || 'append');
      if (!note) {
        return {
          result: { ok: false, error: 'Nota vacía.' },
          log: { name, summary: 'Error: nota vacía' },
        };
      }
      const stamp = new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
      const existing = state.notes[emp.id]?.trim();
      const nextNote =
        mode === 'replace' || !existing
          ? `[AUREA · ${stamp}] ${note}`
          : `${existing}\n\n[AUREA · ${stamp}] ${note}`;
      actions.onNoteChange(emp.id, nextNote);
      return {
        result: { ok: true, empresa: emp.nombre, saved: note },
        log: { name, summary: `Nota guardada en ${emp.nombre}` },
      };
    }

    case 'update_kpi': {
      const scope = String(args.scope || 'holding');
      const id = String(args.id || '').toLowerCase();
      const value = String(args.value || '').trim();
      if (!value) {
        return {
          result: { ok: false, error: 'Valor de KPI vacío.' },
          log: { name, summary: 'Error: valor vacío' },
        };
      }

      if (scope === 'holding') {
        const kpi = HOLDING_KPIS.find((k) => k.id === id);
        if (!kpi) {
          return {
            result: { ok: false, error: `KPI de holding inválido: ${id}` },
            log: { name, summary: `KPI inválido: ${id}` },
          };
        }
        actions.onUpdateKpi(`holding:${kpi.id}`, value);
        return {
          result: { ok: true, label: kpi.label, value },
          log: { name, summary: `KPI ${kpi.label} → ${value}` },
        };
      }

      const emp = EMPRESAS.find((e) => e.id === id);
      const idx = Number(args.kpiIndex ?? 0);
      if (!emp || !emp.kpis[idx]) {
        return {
          result: { ok: false, error: `KPI de empresa inválido (${id}[${idx}]).` },
          log: { name, summary: 'KPI de empresa inválido' },
        };
      }
      actions.onUpdateKpi(`${emp.id}:kpi:${idx}`, value);
      return {
        result: { ok: true, empresa: emp.nombre, label: emp.kpis[idx].label, value },
        log: { name, summary: `${emp.nombre} · ${emp.kpis[idx].label} → ${value}` },
      };
    }

    case 'get_company_details': {
      const empId = String(args.empresaId || 'ag').toLowerCase() as EmpresaId;
      const emp = EMPRESAS.find((e) => e.id === empId);
      if (!emp) {
        return {
          result: { ok: false, error: `Empresa no encontrada: ${empId}` },
          log: { name, summary: `Empresa no encontrada: ${empId}` },
        };
      }
      const dateCtx = getAureaDateContext();
      const baseTasks = emp.fases.flatMap((f) =>
        f.tasks.map((t) => ({
          id: t.id,
          fase: f.title,
          periodo: f.period,
          text: t.text,
          completed: state.tasksCompleted.includes(t.id),
        }))
      );
      const custom = state.customTasks
        .filter((t) => t.empresaId === emp.id)
        .map((t) => ({
          id: t.id,
          fase: 'Personalizada',
          periodo: t.dueDateLabel,
          text: t.text,
          completed: state.tasksCompleted.includes(t.id),
        }));
      return {
        result: {
          ok: true,
          fechaActual: dateCtx.formattedToday,
          empresa: emp.nombre,
          tagline: emp.tagline,
          capital: emp.capital,
          metaM3: emp.m3,
          metaM6: emp.m6,
          kpis: emp.kpis.map((k, idx) => ({
            index: idx,
            label: k.label,
            value: state.kpiValues[`${emp.id}:kpi:${idx}`] || k.value,
          })),
          metas: emp.goals.map((g) => g.text),
          notas: state.notes[emp.id] || '',
          tareas: [...custom, ...baseTasks],
          guias: (emp.guides ?? []).map((g) => ({
            title: g.title,
            steps: g.steps.map((s) => `${s.num}. ${s.text}`),
          })),
        },
        log: { name, summary: `Consultó datos de ${emp.nombre}` },
      };
    }

    case 'sync_cloud': {
      actions.onSyncNow();
      return {
        result: { ok: true, message: 'Sincronización con Supabase iniciada.' },
        log: { name, summary: 'Sincronización ejecutada' },
      };
    }

    default:
      return {
        result: { ok: false, error: `Herramienta desconocida: ${name}` },
        log: { name, summary: `Acción desconocida: ${name}` },
      };
  }
}
