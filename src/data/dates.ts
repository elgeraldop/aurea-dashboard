export interface AureaDateContext {
  now: Date;
  startDate: Date;
  madridDate: Date;
  formattedToday: string;
  isPreLaunch: boolean;
  daysToStart: number;
  daysToMadrid: number;
  currentWeek: number;
  phaseLabel: string;
  sidebarStatus: string;
  headerBadge: string;
  dashboardSubtitle: string;
  activeFocusSummary: string;
}

/**
 * Arranque oficial AUREA 2027: Lunes 11 de enero de 2027
 * (reactivacion real del comercio global tras festivos de Ano Nuevo y Reyes).
 */
export const AUREA_START_DATE = new Date(2027, 0, 11, 0, 0, 0);
export const AUREA_MADRID_DATE = new Date(2027, 11, 15, 0, 0, 0);
export const AUREA_MADRID_END_DATE = new Date(2027, 11, 24, 23, 59, 59);

const MS_PER_DAY = 86_400_000;

export function getAureaDateContext(referenceDate: Date = new Date()): AureaDateContext {
  const now = referenceDate;
  const formattedToday = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const daysToStart = Math.max(0, Math.ceil((AUREA_START_DATE.getTime() - now.getTime()) / MS_PER_DAY));
  const daysToMadrid = Math.max(0, Math.ceil((AUREA_MADRID_DATE.getTime() - now.getTime()) / MS_PER_DAY));

  if (now < AUREA_START_DATE) {
    return {
      now,
      startDate: AUREA_START_DATE,
      madridDate: AUREA_MADRID_DATE,
      formattedToday,
      isPreLaunch: true,
      daysToStart,
      daysToMadrid,
      currentWeek: 0,
      phaseLabel: 'Pre-arranque · 11 Ene 2027',
      sidebarStatus: `Arranca en ${daysToStart}d`,
      headerBadge: `Arranque: 11 Ene · Madrid: ${daysToMadrid}d`,
      dashboardSubtitle: `${formattedToday} — Faltan ${daysToStart} días para el arranque global (11 Ene 2027)`,
      activeFocusSummary:
        'Pre-arranque antes del 11 de enero de 2027. Preparar Semana 1-2 de Atlántico Growth (Presencia) y Setup urgente de MADY (11-17 Ene).',
    };
  }

  const daysSinceStart = Math.floor((now.getTime() - AUREA_START_DATE.getTime()) / MS_PER_DAY);
  const currentWeek = Math.max(1, Math.floor(daysSinceStart / 7) + 1);

  let phaseLabel: string;
  let activeFocusSummary: string;

  if (currentWeek <= 2) {
    phaseLabel = 'Fase 1 · Ene 11–24';
    activeFocusSummary =
      'Semana 1-2 (Ene 11-24): Presencia de Atlántico Growth, setup urgente de MADY (Ene 11-17) y validación de E-Commerce & IA.';
  } else if (currentWeek <= 4) {
    phaseLabel = 'Fase 2 · Ene 25–Feb 7';
    activeFocusSummary =
      'Semana 3-4 (Ene 25-Feb 7): Outreach intensivo de Atlántico Growth, primera comisión en MADY y lanzamiento de E-Commerce & IA.';
  } else if (currentWeek <= 8) {
    phaseLabel = 'Fase 3 · Feb 8–Mar 7';
    activeFocusSummary =
      'Mes 2 (Feb 8-Mar 7): Cierre de primer cliente en Atlántico Growth, escala en MADY, producto GLACE y lanzamiento LATAM SOUL / WO! Press.';
  } else if (now.getMonth() <= 3) {
    phaseLabel = 'Fase 4 · Mar 8–Abr 30';
    activeFocusSummary =
      'Marzo–Abril 2027: 10 propietarios activos en MADY, 10+ suscriptores en La Caja GLACE, crecimiento en comunidad CONCLART y escala.';
  } else if (now.getMonth() <= 9) {
    phaseLabel = 'Consolidación · May–Oct';
    activeFocusSummary =
      'Mayo–Octubre 2027: Consolidación de ingresos recurrentes, expediente Ley 14/2013 (Jun 2027) y evaluación Amazon FBA S2.';
  } else if (now < AUREA_MADRID_DATE) {
    phaseLabel = 'Prep Madrid · Nov–Dic 14';
    activeFocusSummary =
      'Noviembre–14 Dic 2027: Agenda confirmada de reuniones presenciales B2B y cierres para Misión Madrid (Dic 15-24).';
  } else if (now <= AUREA_MADRID_END_DATE) {
    phaseLabel = 'Misión Madrid · Dic 15–24';
    activeFocusSummary =
      'MISIÓN MADRID PRESENCIAL (15-24 Dic 2027): Cierre presencial AG, coliving MADY, catas B2B GLACE y espacios CONCLART.';
  } else {
    phaseLabel = 'Post-Misión Madrid · 2028';
    activeFocusSummary = 'Cierre de ciclo 2027 y planificación estratégica de expansión 2028.';
  }

  return {
    now,
    startDate: AUREA_START_DATE,
    madridDate: AUREA_MADRID_DATE,
    formattedToday,
    isPreLaunch: false,
    daysToStart: 0,
    daysToMadrid,
    currentWeek,
    phaseLabel,
    sidebarStatus: `Sem ${currentWeek} · ${phaseLabel.split('·')[0].trim()}`,
    headerBadge: `${phaseLabel} · Madrid: ${daysToMadrid}d`,
    dashboardSubtitle: `${formattedToday} — Semana ${currentWeek} · ${phaseLabel}`,
    activeFocusSummary,
  };
}
