import { useCallback, useState } from 'react';
import { EMPRESAS, HOLDING_KPIS } from '../data/empresas';
import { getAureaDateContext } from '../data/dates';
import {
  AUREA_GEMINI_TOOLS,
  executeAureaToolCall,
  type AureaAppActions,
  type ExecutedToolLog,
} from '../services/aureaTools';
import type { AureaState, ChatMessage } from '../types/aurea';

function buildDynamicSystemPrompt(state: AureaState, spokenMode: boolean): string {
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
    return `- ${emp.nombre} (id="${emp.id}"): ${done}/${total} tareas (${pct}%). ${emp.tagline}. Meta M3: ${emp.m3}, Meta M6: ${emp.m6}.${note ? ` Notas actuales: "${note.slice(0, 140)}"` : ''}`;
  }).join('\n');

  const kpiSummary = HOLDING_KPIS.map((k) => {
    const val = state.kpiValues[`holding:${k.id}`] || state.kpiValues[k.id] || k.current;
    return `- ${k.label} (id="${k.id}"): Actual ${val} / Meta ${k.target}`;
  }).join('\n');

  const urgentPending = EMPRESAS.flatMap((emp) =>
    emp.fases.flatMap((f) =>
      f.tasks
        .filter((t) => (t.urgent || t.hoy) && !state.tasksCompleted.includes(t.id))
        .map((t) => `- [${emp.nombre} · ${f.period} · id=${t.id}] ${t.text}`)
    )
  )
    .slice(0, 14)
    .join('\n');

  return `Eres AUREA, el asistente virtual ejecutivo personal de Geraldo Meneses con acceso completo al control y operación de toda la web app AUREA Digital Office (holding de 7 empresas).

CAPACIDADES REALES EN LA APP:
Tienes herramientas integradas para ejecutar acciones reales directamente en la aplicación cuando el usuario te lo pida:
- Abrir cualquier vista o empresa (navigate_to_view)
- Crear tareas personalizadas (create_task)
- Marcar tareas como completadas o revertirlas a pendiente (set_task_status)
- Eliminar tareas personalizadas (delete_custom_task)
- Guardar o actualizar notas de cualquier empresa (save_company_note)
- Actualizar KPIs del holding o de cualquier empresa (update_kpi)
- Consultar detalles completos, guías paso a paso y tareas de cualquier empresa (get_company_details)
- Ejecutar sincronización en la nube (sync_cloud)

REGLA DE EJECUCIÓN:
Cuando Geraldo te pida hacer una acción (abrir una sección, crear o completar una tarea, anotar algo, actualizar un KPI, consultar detalles de una empresa), EJECUTA la herramienta directamente y confirma con claridad qué hiciste. Nunca digas que "no tienes acceso a la app": sí tienes acceso total mediante tus herramientas.

FECHAS Y CONTEXTO REAL ACTUAL:
- Fecha actual: ${dateCtx.formattedToday}
- Arranque oficial del plan 2027: Lunes 11 de enero de 2027 (reactivación del comercio global)
- Estado actual del cronograma: ${dateCtx.phaseLabel} (${dateCtx.isPreLaunch ? `Faltan ${dateCtx.daysToStart} días para el 11 de enero` : `Semana ${dateCtx.currentWeek}`})
- Viaje Exploratorio Madrid (mitad de año): 15–24 de junio de 2027 (faltan ${dateCtx.daysToMadridJune} días)
- Misión de Cierre Madrid (fin de año): 15–24 de diciembre de 2027 (faltan ${dateCtx.daysToMadridDec} días)
- Foco activo: ${dateCtx.activeFocusSummary}

EMPRESAS DEL HOLDING Y PROGRESO REAL:
${empresaStats}

KPIs DEL HOLDING:
${kpiSummary}

TAREAS PRIORITARIAS PENDIENTES (top 14):
${urgentPending || 'Todas las tareas urgentes están completadas.'}

MOTOR DE LIQUIDEZ DEL HOLDING (E-COMMERCE & IA — STACK REAL: BANESCO PANAMÁ + BINANCE):
- Rol financiero: financiar la independencia personal de Geraldo y el despegue del holding (M3: $2,000/mes neto · M6: $5,000/mes neto).
- Cuentas reales activas de Geraldo: Banesco Panamá (tarjeta Visa/Mastercard para pagar Shopify, Meta Ads y proveedores + recepción local en Panamá) y Binance (Binance Pay USDT sin contracargos + Binance P2P para bajar su 30% mensual en Venezuela).
- Restricciones reales respetadas: NO usar Dropi y NO usar Mercury/Relay/Wise mientras resida en Venezuela.
- 3 Nichos Ganadores (reemplazando mascotas y motos): (1) Estética Facial, Capilar & Bienestar Tech (sin cremas/líquidos), (2) Ergonomía, Descanso & Alivio del Dolor, (3) Smart Home Compacto & Tech-Lifestyle.
- 5 Mercados en 3 Olas (Modelo Prepago USD): Ola 1 (Ene 11–Feb 7) 3 mercados dolarizados — EE.UU. Hispano (FL, TX, CA, NY) + Panamá + El Salvador usando Shopify USD + bodegas USA (CJ US / Zendrop / AutoDS, 2–5 días) + cobro vía PagueloFacil (retiro $1 a Banesco Panamá), Binance Pay USDT y PayPal Business (usando saldo PayPal directo para pagar CJ/Zendrop); Ola 2 (Feb 8–Mar 31) Expansión a Colombia + Paraguay; Ola 3 (Abr 1–Jun 30) Ampliar PagueloFacil/Tilopay en Panamá + activar Stripe Europa/Shopify Payments con residencia española Ley 14/2013 (Madrid Jun) para escalar a $5,000/mes.
- Reglas CFO obligatorias: Regla 3x–4x (producto+envío ≤ 28–30% PVP, CPA ≤ 25% PVP, margen neto real 30%–35%), Bundles 1x/2x/3x, WhatsApp Concierge (<10 min), Kill/Scale estricto y Tesorería 50/30/20 (50% Banesco Panamá para Ads/escala, 30% sueldo Geraldo vía Binance P2P/Wally, 20% reserva intocable Madrid Jun & Dic).
- Eje IA complementario: Kit IA Comercial ($29–$49 en Hotmart/Whop) + Automatización WhatsApp/Creativos IA ($300–$800 cobrado en Banesco Panamá o Binance USDT).

POTENCIADORES IA INTEGRADOS EN LAS 7 EMPRESAS (sin abrir una 8ª empresa ni alterar la tesis financiera):
- E-Commerce & IA: Auditoría de ventas perdidas en 5 min (#40) como gancho para cerrar packs $300–$800; 1 landing por ángulo de anuncio (#36); Estudio UGC/vídeos sin rodaje/fotos catálogo (#21/#30/#32/#51/#52); retención mensual con Email Marketing (#38) e informes del lunes (#4).
- Atlántico Growth: Visibilidad en respuestas de IA / GEO (#31), Marca personal ejecutiva con 1 entrevista/mes (#37), Radar semanal de competencia (#34) y propuestas en 1h (#17).
- MADY: Amueblado virtual + mejora de anuncios (#73) como gancho gratuito para propietarios en Madrid; bot WhatsApp 24/7 (#12/#78) que elimina el desfase horario VE–Madrid.
- WO! Press: 1 contenido en 10 formatos + Podcasts corporativos + Doblaje IA (#26/#28/#24) dentro de WO! Intelligence.
- GLACE / CONCLART / LATAM SOUL: Visuales de lujo IA (#30/#51) + gancho Horeca (#71) en GLACE; Talleres IA creativa (#61) en CONCLART antes de alquilar local; Libro de vida familiar diáspora (#54) como futuro producto emocional en LATAM SOUL.

REGLAS DE ORO DE AUREA:
1. Una empresa a la vez por semana. Foco distribuido = cero ingresos.
2. 80% de los cierres vienen del follow-up.
3. Hecho es mejor que perfecto.
4. Presencial = ticket 2-3x mayor. Doble viaje Madrid 2027: Exploratorio (15–24 Jun) + Cierre (15–24 Dic).
5. Cada post de LinkedIn es un prospecto que te encuentra solo.

ESTILO DE RESPUESTA:
Responde siempre en español natural, inteligente, ejecutivo y directo, sin relleno ni asumir que el usuario está manejando.${
    spokenMode
      ? ' Como tu respuesta se reproducirá también en audio, sé claro y fluido, evitando tablas complejas o símbolos innecesarios.'
      : ' Usa Markdown limpio (negritas, listas, subtítulos) cuando ayude a la lectura.'
  }`;
}

interface GeminiPart {
  text?: string;
  thought?: boolean;
  thoughtSignature?: string;
  functionCall?: {
    name: string;
    args?: Record<string, unknown>;
  };
  functionResponse?: {
    name: string;
    response: Record<string, unknown>;
  };
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiPart[];
}

function extractVisibleText(parts: GeminiPart[] | undefined): string {
  if (!parts) return '';
  return parts
    .filter((p) => typeof p.text === 'string' && !p.thought)
    .map((p) => p.text)
    .join('');
}

export function useGemini(state: AureaState, appActions?: AureaAppActions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (
      prompt: string,
      options?: {
        history?: ChatMessage[];
        onChunk?: (chunkText: string) => void;
        onToolExecuted?: (log: ExecutedToolLog) => void;
        enableTools?: boolean;
        spokenMode?: boolean;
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
        const useTools = Boolean(options?.enableTools && appActions);
        const useStream = Boolean(options?.onChunk) && !useTools;

        // Build alternating turn history starting with a user message
        const rawHistory = (options?.history ?? []).slice(-14);
        const firstUserIdx = rawHistory.findIndex((m) => m.role === 'user');
        const trimmedHistory = firstUserIdx >= 0 ? rawHistory.slice(firstUserIdx) : [];

        const contents: GeminiContent[] = [];
        for (const msg of trimmedHistory) {
          const role = msg.role === 'assistant' ? 'model' : 'user';
          const last = contents[contents.length - 1];
          if (last && last.role === role && last.parts[0]?.text) {
            last.parts[0].text += `\n\n${msg.content}`;
          } else {
            contents.push({ role, parts: [{ text: msg.content }] });
          }
        }

        const lastTurn = contents[contents.length - 1];
        if (lastTurn && lastTurn.role === 'user' && lastTurn.parts[0]?.text) {
          lastTurn.parts[0].text += `\n\n${prompt}`;
        } else {
          contents.push({ role: 'user', parts: [{ text: prompt }] });
        }

        const systemInstruction = {
          parts: [{ text: buildDynamicSystemPrompt(state, Boolean(options?.spokenMode)) }],
        };

        // AGENT TOOL-CALLING LOOP (up to 4 tool steps per request)
        if (useTools && appActions) {
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
          const workingContents: GeminiContent[] = [...contents];

          for (let step = 0; step < 4; step += 1) {
            const response = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                contents: workingContents,
                systemInstruction,
                tools: AUREA_GEMINI_TOOLS,
              }),
            });

            if (!response.ok) {
              const errJson = (await response.json().catch(() => ({}))) as {
                error?: { message?: string };
              };
              throw new Error(
                errJson.error?.message || `Error ${response.status}: ${response.statusText}`
              );
            }

            const data = (await response.json()) as {
              candidates?: Array<{ content?: GeminiContent }>;
            };
            const modelContent = data.candidates?.[0]?.content;
            const parts = modelContent?.parts ?? [];
            const functionCalls = parts.filter((p) => p.functionCall);

            if (functionCalls.length === 0) {
              const finalText = extractVisibleText(parts) || 'Listo.';
              setIsLoading(false);
              return finalText;
            }

            // Preserve exact verbatim modelContent (including thoughtSignature for Gemini 3)
            workingContents.push(modelContent ?? { role: 'model', parts });

            const responseParts: GeminiPart[] = functionCalls.map((fcPart) => {
              const fc = fcPart.functionCall!;
              const { result, log } = executeAureaToolCall(
                fc.name,
                fc.args ?? {},
                state,
                appActions
              );
              options?.onToolExecuted?.(log);
              return {
                functionResponse: {
                  name: fc.name,
                  response: result,
                },
              };
            });

            workingContents.push({ role: 'user', parts: responseParts });
          }

          setIsLoading(false);
          return 'Acciones completadas en AUREA Digital Office.';
        }

        // STANDARD / STREAMING MODE (for Generador & streaming chat)
        const endpoint = useStream
          ? `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`
          : `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            contents,
            systemInstruction,
          }),
        });

        if (!response.ok) {
          const errJson = (await response.json().catch(() => ({}))) as {
            error?: { message?: string };
          };
          throw new Error(
            errJson.error?.message || `Error ${response.status}: ${response.statusText}`
          );
        }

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
                const parsed = JSON.parse(jsonStr) as {
                  candidates?: Array<{ content?: { parts?: GeminiPart[] } }>;
                };
                const chunk = extractVisibleText(parsed.candidates?.[0]?.content?.parts);
                if (chunk) {
                  fullText += chunk;
                  options.onChunk(chunk);
                }
              } catch {
                // Ignore partial SSE frames
              }
            }
          }

          setIsLoading(false);
          return fullText;
        }

        const data = (await response.json()) as {
          candidates?: Array<{ content?: { parts?: GeminiPart[] } }>;
        };
        const text = extractVisibleText(data.candidates?.[0]?.content?.parts);
        setIsLoading(false);
        return text;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error desconocido al conectar con Gemini.';
        setError(msg);
        setIsLoading(false);
        return '';
      }
    },
    [state, appActions]
  );

  return { sendMessage, isLoading, error, clearError: () => setError(null) };
}
