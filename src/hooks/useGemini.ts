import { useCallback, useState } from 'react';
import { EMPRESAS, HOLDING_KPIS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import type { AureaState, ChatMessage } from '../types/aurea';

function buildDynamicSystemPrompt(state: AureaState): string {
  const dateCtx = getAureaDateContext();

  const empresaStats = EMPRESAS.map((emp) => {
    const baseTasks = emp.fases.flatMap((f) => f.tasks);
    const customTasks = state.customTasks.filter((t) => t.empresaId === emp.id);
    const total = baseTasks.length + customTasks.length;
    const done =
      baseTasks.filter((t) => state.tasksCompleted.includes(t.id)).length +
      customTasks.filter((t) => state.tasksCompleted.includes(t.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const note = state.notes[emp.id]?.trim();
    return `- ${emp.nombre} (${emp.id}): ${done}/${total} tareas (${pct}%). ${emp.tagline}. Meta M3: ${emp.m3}, Meta M6: ${emp.m6}.${note ? ` Notas actuales: "${note.slice(0, 140)}"` : ''}`;
  }).join('\n');

  const kpiSummary = HOLDING_KPIS.map((k) => {
    const val = state.kpiValues[`holding:${k.id}`] || state.kpiValues[k.id] || k.current;
    return `- ${k.label}: Actual ${val} / Meta ${k.target}`;
  }).join('\n');

  const urgentPending = EMPRESAS.flatMap((emp) =>
    emp.fases.flatMap((f) =>
      f.tasks
        .filter((t) => (t.urgent || t.hoy) && !state.tasksCompleted.includes(t.id))
        .map((t) => `- [${emp.nombre} · ${f.period}] ${t.text}`)
    )
  )
    .slice(0, 12)
    .join('\n');

  return `Eres el Agente AUREA, el asesor estratégico personal exclusivo de Geraldo Meneses para su holding de 7 empresas (AUREA Enterprises).

FECHAS Y CONTEXTO REAL ACTUAL:
- Fecha actual: ${dateCtx.formattedToday}
- Arranque oficial del plan 2027: Lunes 11 de enero de 2027 (reactivación del comercio global)
- Estado actual del cronograma: ${dateCtx.phaseLabel} (${dateCtx.isPreLaunch ? `Faltan ${dateCtx.daysToStart} días para el 11 de enero` : `Semana ${dateCtx.currentWeek}`})
- Viaje Exploratorio Madrid (mitad de año): 15–24 de junio de 2027 (faltan ${dateCtx.daysToMadridJune} días) — con 5 meses de tracción activa, Ley 14/2013 y scouting B2B antes del verano europeo
- Misión de Cierre Madrid (fin de año): 15–24 de diciembre de 2027 (faltan ${dateCtx.daysToMadridDec} días) — cierres presenciales de alto ticket y contratos 2028
- Foco activo: ${dateCtx.activeFocusSummary}

EMPRESAS DEL HOLDING Y PROGRESO REAL:
${empresaStats}

KPIs DEL HOLDING:
${kpiSummary}

TAREAS URGENTES PENDIENTES (top 12):
${urgentPending || 'Todas las tareas urgentes están completadas.'}

REGLAS DE ORO DE AUREA:
1. Una empresa a la vez por semana. Foco distribuido = cero ingresos.
2. 80% de los cierres vienen del follow-up.
3. Hecho es mejor que perfecto.
4. Presencial = ticket 2-3x mayor. Doble viaje Madrid 2027: Exploratorio (15–24 Jun) + Cierre (15–24 Dic).
5. Cada post de LinkedIn es un prospecto que te encuentra solo.

Responde siempre en español claro y directo, sin relleno. Usa Markdown (negritas, listas, encabezados cortos) para estructurar respuestas accionables como un socio estratégico que conoce cada número y tarea del holding.`;
}

export function useGemini(state: AureaState) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (
      prompt: string,
      options?: {
        history?: ChatMessage[];
        onChunk?: (chunkText: string) => void;
      }
    ): Promise<string> => {
      const apiKey = state.apiKey.trim();
      if (!apiKey) {
        setError('No hay API key configurada. Ve a Configuración y guarda tu Gemini API key.');
        return '';
      }

      setIsLoading(true);
      setError(null);

      try {
        const model = state.apiModel || 'gemini-3.5-flash-lite';
        const useStream = Boolean(options?.onChunk);
        const endpoint = useStream
          ? `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`
          : `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

        // Build valid alternating turn history starting with a user turn (skip leading welcome assistant message)
        const rawHistory = (options?.history ?? []).slice(-14);
        const firstUserIdx = rawHistory.findIndex((m) => m.role === 'user');
        const trimmedHistory = firstUserIdx >= 0 ? rawHistory.slice(firstUserIdx) : [];

        const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
        for (const msg of trimmedHistory) {
          const role = msg.role === 'assistant' ? 'model' : 'user';
          const last = contents[contents.length - 1];
          if (last && last.role === role) {
            last.parts[0].text += `\n\n${msg.content}`;
          } else {
            contents.push({ role, parts: [{ text: msg.content }] });
          }
        }

        const lastTurn = contents[contents.length - 1];
        if (lastTurn && lastTurn.role === 'user') {
          lastTurn.parts[0].text += `\n\n${prompt}`;
        } else {
          contents.push({ role: 'user', parts: [{ text: prompt }] });
        }

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            systemInstruction: {
              parts: [{ text: buildDynamicSystemPrompt(state) }],
            },
          }),
        });

        if (!response.ok) {
          const errJson = (await response.json().catch(() => ({}))) as {
            error?: { message?: string };
          };
          throw new Error(errJson.error?.message || `Error ${response.status}: ${response.statusText}`);
        }

        const extractVisibleText = (payload: {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string; thought?: boolean }> };
          }>;
        }): string => {
          const parts = payload.candidates?.[0]?.content?.parts ?? [];
          return parts
            .filter((p) => typeof p.text === 'string' && !p.thought)
            .map((p) => p.text)
            .join('');
        };

        if (useStream && options?.onChunk) {
          const reader = response.body?.getReader();
          if (!reader) throw new Error('Streaming no disponible en este navegador.');

          const decoder = new TextDecoder();
          let buffer = '';
          let fullText = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() ?? '';

            for (const rawLine of lines) {
              const line = rawLine.trim();
              if (!line.startsWith('data:')) continue;
              const jsonStr = line.slice(5).trim();
              if (!jsonStr || jsonStr === '[DONE]') continue;

              try {
                const parsed = JSON.parse(jsonStr);
                const chunk = extractVisibleText(parsed);
                if (chunk) {
                  fullText += chunk;
                  options.onChunk(chunk);
                }
              } catch {
                // Ignore partial/keepalive SSE frames
              }
            }
          }

          setIsLoading(false);
          return fullText;
        }

        const data = await response.json();
        const text = extractVisibleText(data);
        setIsLoading(false);
        return text;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error desconocido al conectar con Gemini.';
        setError(msg);
        setIsLoading(false);
        return '';
      }
    },
    [state]
  );

  return { sendMessage, isLoading, error, clearError: () => setError(null) };
}
