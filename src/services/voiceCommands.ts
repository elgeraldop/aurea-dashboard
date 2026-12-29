import { EMPRESAS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import type { AureaState, CustomTask, EmpresaId, ViewId } from '../types/aurea';

export interface VoiceActionHandlers {
  state: AureaState;
  onNavigate: (view: ViewId) => void;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (task: Omit<CustomTask, 'id' | 'createdAt'>) => void;
  onNoteChange: (empresaId: string, note: string) => void;
}

export interface VoiceCommandResult {
  handled: boolean;
  spokenReply?: string;
  actionBadge?: string;
  navigatedTo?: ViewId;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const EMPRESA_ALIASES: Array<{ id: EmpresaId; nombre: string; aliases: string[] }> = [
  {
    id: 'ag',
    nombre: 'Atlántico Growth',
    aliases: ['atlantico growth', 'atlantico', 'agencia', 'ag', 'a ge', 'a g'],
  },
  {
    id: 'mady',
    nombre: 'MADY',
    aliases: ['mady', 'madi', 'madie', 'maddie', 'maddi', 'maddy', 'vivienda', 'habitaciones'],
  },
  {
    id: 'glace',
    nombre: 'GLACE',
    aliases: ['glace', 'glase', 'glasse', 'glass', 'agua', 'boutique'],
  },
  {
    id: 'latam',
    nombre: 'LATAM SOUL',
    aliases: ['latam soul', 'latam', 'latan', 'la tam', 'soul'],
  },
  {
    id: 'conclart',
    nombre: 'CONCLART',
    aliases: ['conclart', 'conclar', 'con clart', 'conclave', 'club cultural'],
  },
  {
    id: 'wopress',
    nombre: 'WO! Press',
    aliases: ['wo press', 'wopress', 'wow press', 'wordpress', 'word press', 'wo', 'newsletter'],
  },
  {
    id: 'ecom',
    nombre: 'E-Commerce & IA',
    aliases: [
      'e-commerce',
      'ecommerce',
      'e commerce',
      'ecom',
      'comercio',
      'dropshipping',
      'kit ia',
    ],
  },
];

const VIEW_ALIASES: Array<{ view: ViewId; label: string; aliases: string[] }> = [
  { view: 'dashboard', label: 'Dashboard', aliases: ['dashboard', 'inicio', 'panel', 'principal'] },
  { view: 'kanban', label: 'Kanban', aliases: ['kanban', 'camban', 'tablero', 'columnas'] },
  { view: 'calendario', label: 'Calendario 2027', aliases: ['calendario', 'agenda', 'fechas', 'madrid'] },
  { view: 'agente', label: 'Agente AUREA IA', aliases: ['agente', 'chat', 'asistente'] },
  { view: 'generador', label: 'Generador', aliases: ['generador', 'estudio', 'plantillas', 'contenido'] },
  { view: 'config', label: 'Configuración', aliases: ['configuracion', 'ajustes', 'opciones', 'api key'] },
];

function detectEmpresa(normText: string): { id: EmpresaId; nombre: string } | null {
  for (const item of EMPRESA_ALIASES) {
    for (const alias of item.aliases) {
      const re = new RegExp(`\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (re.test(normText)) {
        return { id: item.id, nombre: item.nombre };
      }
    }
  }
  return null;
}

export function executeLocalVoiceCommand(
  rawTranscript: string,
  handlers: VoiceActionHandlers
): VoiceCommandResult {
  const { state, onNavigate, onToggleTask, onAddCustomTask, onNoteChange } = handlers;
  const norm = normalize(rawTranscript);

  // 1. MADRID TIME
  if (/(hora.*madrid|madrid.*hora|que hora es en madrid)/i.test(norm)) {
    const madridTime = new Intl.DateTimeFormat('es-ES', {
      timeZone: 'Europe/Madrid',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return {
      handled: true,
      actionBadge: 'Hora Madrid',
      spokenReply: `En Madrid son las ${madridTime}.`,
    };
  }

  // 2. ADD VOICE NOTE ("Anota en MADY: ..." / "Guarda nota ...")
  const noteMatch = rawTranscript.match(
    /^(?:anota|anotar|guarda(?:r)?\s+(?:una\s+)?nota|nueva\s+nota|nota\s+r[aá]pida)\s*(?:en\s+|para\s+|de\s+)?(.*)$/i
  );
  if (noteMatch && noteMatch[1]?.trim()) {
    let body = noteMatch[1].trim();
    const emp = detectEmpresa(normalize(body)) || { id: 'ag' as EmpresaId, nombre: 'Atlántico Growth' };
    // Clean leading company name if user said "en MADY llamar a Carlos"
    for (const alias of EMPRESA_ALIASES.find((e) => e.id === emp.id)?.aliases ?? []) {
      const stripRe = new RegExp(`^(?:en\\s+|para\\s+|de\\s+)?${alias}[:\\s,-]+`, 'i');
      body = body.replace(stripRe, '').trim();
    }
    if (body) {
      const stamp = new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
      const existing = state.notes[emp.id]?.trim();
      const updated = existing ? `${existing}\n\n[Voz · ${stamp}] ${body}` : `[Voz · ${stamp}] ${body}`;
      onNoteChange(emp.id, updated);
      return {
        handled: true,
        actionBadge: `Nota guardada · ${emp.nombre}`,
        spokenReply: `Listo, guardé tu nota en ${emp.nombre}: ${body}.`,
      };
    }
  }

  // 3. CREATE CUSTOM TASK BY VOICE ("Crea tarea en AG: ..." / "Recuérdame ...")
  const taskMatch = rawTranscript.match(
    /^(?:crea(?:r)?|agrega(?:r)?|a[nñ]ade|a[nñ]adir|nueva)\s+(?:una\s+)?tarea\s*(.*)$/i
  );
  const remindMatch = rawTranscript.match(/^(?:recu[eé]rdame|recordar)\s+(.*)$/i);
  const rawTaskText = taskMatch?.[1]?.trim() || remindMatch?.[1]?.trim();

  if (rawTaskText) {
    let cleanText = rawTaskText;
    const emp = detectEmpresa(normalize(cleanText)) || { id: 'ag' as EmpresaId, nombre: 'Atlántico Growth' };
    for (const alias of EMPRESA_ALIASES.find((e) => e.id === emp.id)?.aliases ?? []) {
      const stripRe = new RegExp(`^(?:en\\s+|para\\s+|de\\s+)?${alias}[:\\s,-]+`, 'i');
      cleanText = cleanText.replace(stripRe, '').trim();
    }
    cleanText = cleanText.replace(/^(?:que\s+|de\s+)/i, '').trim();

    if (cleanText) {
      const empresaObj = EMPRESAS.find((e) => e.id === emp.id) || EMPRESAS[0];
      onAddCustomTask({
        empresaId: empresaObj.id,
        faseId: empresaObj.fases[0].id,
        text: cleanText.charAt(0).toUpperCase() + cleanText.slice(1),
        notes: 'Creada por comando de voz (AUREA Voz).',
        urgent: true,
        hoy: true,
        dueDateLabel: empresaObj.fases[0].period,
      });
      return {
        handled: true,
        actionBadge: `Tarea creada · ${empresaObj.nombre}`,
        spokenReply: `Perfecto, creé la tarea urgente en ${empresaObj.nombre}: ${cleanText}.`,
      };
    }
  }

  // 4. COMPLETE TASK BY VOICE ("Completa la tarea ...")
  const completeMatch = rawTranscript.match(
    /^(?:completa(?:r)?|marca(?:r)?(?:\s+como)?\s+(?:hecha|completada|lista)|termin[eé])\s+(?:la\s+tarea\s+)?(.*)$/i
  );
  if (completeMatch && completeMatch[1]?.trim()) {
    const queryWords = normalize(completeMatch[1])
      .split(/\s+/)
      .filter((w) => w.length >= 3);

    if (queryWords.length > 0) {
      const pendingTasks = [
        ...EMPRESAS.flatMap((e) =>
          e.fases.flatMap((f) =>
            f.tasks
              .filter((t) => !state.tasksCompleted.includes(t.id))
              .map((t) => ({ id: t.id, text: t.text, empresa: e.nombre }))
          )
        ),
        ...state.customTasks
          .filter((t) => !state.tasksCompleted.includes(t.id))
          .map((t) => ({
            id: t.id,
            text: t.text,
            empresa: EMPRESAS.find((e) => e.id === t.empresaId)?.nombre ?? t.empresaId,
          })),
      ];

      let bestMatch: { id: string; text: string; empresa: string; score: number } | null = null;
      for (const t of pendingTasks) {
        const hay = normalize(`${t.text} ${t.empresa}`);
        const score = queryWords.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
        if (score > 0 && (!bestMatch || score > bestMatch.score)) {
          bestMatch = { ...t, score };
        }
      }

      if (bestMatch) {
        onToggleTask(bestMatch.id);
        return {
          handled: true,
          actionBadge: `Completada · ${bestMatch.empresa}`,
          spokenReply: `Listo, marqué como completada en ${bestMatch.empresa}: ${bestMatch.text}.`,
        };
      }
      return {
        handled: true,
        actionBadge: 'Sin coincidencia',
        spokenReply: `No encontré ninguna tarea pendiente que coincida con ${completeMatch[1].trim()}.`,
      };
    }
  }

  // 5. EXECUTIVE BRIEFING / HOLDING PROGRESS / COUNTDOWN
  if (
    /(resumen|como va el holding|progreso|cuanto falta|cuenta regresiva|estado del holding)/i.test(
      norm
    )
  ) {
    const dateCtx = getAureaDateContext();
    const totalBase = EMPRESAS.reduce(
      (s, e) => s + e.fases.reduce((fs, f) => fs + f.tasks.length, 0),
      0
    );
    const total = totalBase + state.customTasks.length;
    const done = state.tasksCompleted.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const timing = dateCtx.isPreLaunch
      ? `Faltan ${dateCtx.daysToStart} días para el arranque global del 11 de enero de 2027, y ${dateCtx.daysToMadridJune} días para el viaje exploratorio a Madrid en junio.`
      : `Estamos en la semana ${dateCtx.currentWeek}, ${dateCtx.phaseLabel}. Faltan ${dateCtx.daysToNextMadrid} días para ${dateCtx.nextMadridLabel}.`;

    return {
      handled: true,
      actionBadge: `Resumen · ${pct}%`,
      spokenReply: `${timing} En el holding llevas ${done} de ${total} tareas completadas, un ${pct} por ciento de avance global.`,
    };
  }

  // 6. PER-COMPANY OR HOLDING PENDING TASKS ("Revisa qué tengo por hacer en Atlántico Growth", "Qué tengo hoy", "Cómo va MADY")
  if (
    /(que tengo|por hacer|pendiente|tareas|prioridades|que me toca|revisa|revisar|como va|estado de|que falta)/i.test(
      norm
    )
  ) {
    const mentionedEmp = detectEmpresa(norm);

    if (mentionedEmp) {
      const emp = EMPRESAS.find((e) => e.id === mentionedEmp.id)!;
      const empTasks = [
        ...state.customTasks
          .filter((t) => t.empresaId === emp.id)
          .map((t) => ({ id: t.id, text: t.text, urgent: t.urgent })),
        ...emp.fases.flatMap((f) =>
          f.tasks.map((t) => ({ id: t.id, text: t.text, urgent: Boolean(t.urgent || t.hoy) }))
        ),
      ];
      const done = empTasks.filter((t) => state.tasksCompleted.includes(t.id)).length;
      const pending = empTasks.filter((t) => !state.tasksCompleted.includes(t.id));
      const pct = empTasks.length > 0 ? Math.round((done / empTasks.length) * 100) : 0;

      if (pending.length === 0) {
        return {
          handled: true,
          actionBadge: `${emp.nombre} · 100%`,
          spokenReply: `En ${emp.nombre} completaste las ${empTasks.length} tareas. ¡Excelente trabajo!`,
        };
      }

      const top3 = pending
        .slice(0, 3)
        .map((t, i) => `${i + 1}: ${t.text}`)
        .join('. ');

      return {
        handled: true,
        actionBadge: `${emp.nombre} · ${done}/${empTasks.length} (${pct}%)`,
        spokenReply: `En ${emp.nombre} llevas ${done} de ${empTasks.length} tareas completadas, un ${pct} por ciento. Te quedan ${pending.length} pendientes. Las 3 próximas son: ${top3}.`,
      };
    }

    const urgent = [
      ...state.customTasks
        .filter((t) => (t.urgent || t.hoy) && !state.tasksCompleted.includes(t.id))
        .map((t) => ({
          text: t.text,
          empresa: EMPRESAS.find((e) => e.id === t.empresaId)?.nombre ?? t.empresaId,
        })),
      ...EMPRESAS.flatMap((e) =>
        e.fases.flatMap((f) =>
          f.tasks
            .filter((t) => (t.urgent || t.hoy) && !state.tasksCompleted.includes(t.id))
            .map((t) => ({ text: t.text, empresa: e.nombre }))
        )
      ),
    ];

    if (urgent.length === 0) {
      return {
        handled: true,
        actionBadge: 'Sin pendientes urgentes',
        spokenReply: 'Excelente, no tienes tareas urgentes pendientes en este momento.',
      };
    }

    const top3 = urgent
      .slice(0, 3)
      .map((u, i) => `${i + 1}, en ${u.empresa}: ${u.text}`)
      .join('. ');

    return {
      handled: true,
      actionBadge: `${urgent.length} tareas prioritarias`,
      spokenReply: `Tienes ${urgent.length} tareas prioritarias pendientes. Las 3 principales son: ${top3}.`,
    };
  }

  // 7. NAVIGATION BY VOICE ("Abre MADY", "Ir al Calendario", "Muéstrame Kanban")
  if (/^(?:abre|abrir|ir a|ve a|muestrame|mostrar|entra a|pon|ver)\b/i.test(norm)) {
    const matchedEmpresa = detectEmpresa(norm);
    if (matchedEmpresa) {
      const emp = EMPRESAS.find((e) => e.id === matchedEmpresa.id)!;
      const baseIds = emp.fases.flatMap((f) => f.tasks.map((t) => t.id));
      const customIds = state.customTasks.filter((t) => t.empresaId === emp.id).map((t) => t.id);
      const total = baseIds.length + customIds.length;
      const done = [...baseIds, ...customIds].filter((id) => state.tasksCompleted.includes(id)).length;
      onNavigate(emp.id);
      return {
        handled: true,
        navigatedTo: emp.id,
        actionBadge: `Abierto · ${emp.nombre}`,
        spokenReply: `Abriendo ${emp.nombre}. Llevas ${done} de ${total} tareas completadas.`,
      };
    }

    for (const v of VIEW_ALIASES) {
      if (v.aliases.some((a) => norm.includes(a))) {
        onNavigate(v.view);
        return {
          handled: true,
          navigatedTo: v.view,
          actionBadge: `Abierto · ${v.label}`,
          spokenReply: `Abriendo ${v.label}.`,
        };
      }
    }
  }

  // Not a direct local command -> pass to Gemini AI in concise Voice Mode
  return { handled: false };
}
