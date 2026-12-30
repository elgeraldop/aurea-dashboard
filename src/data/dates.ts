export interface AureaDateContext {
  now: Date;
  startDate: Date;
  madridJuneDate: Date;
  madridDecDate: Date;
  formattedToday: string;
  isPreLaunch: boolean;
  daysToStart: number;
  daysToMadridJune: number;
  daysToMadridDec: number;
  nextMadridLabel: string;
  daysToNextMadrid: number;
  currentWeek: number;
  phaseLabel: string;
  sidebarStatus: string;
  headerBadge: string;
  dashboardSubtitle: string;
  activeFocusSummary: string;
}

/**
 * Arranque oficial AUREA 2027: Lunes 11 de enero de 2027
 * (reactivación real del comercio global tras Año Nuevo y Reyes).
 *
 * Doble presencialidad estratégica en Madrid 2027:
 * 1) Viaje Exploratorio: 15–24 de junio de 2027 (antes del parón de verano europeo,
 *    con 5 meses de tracción activa + Ley 14/2013 + scouting B2B).
 * 2) Misión de Cierre & Expansión: 15–24 de diciembre de 2027 (cierres anuales 2-3x).
 */
export const AUREA_START_DATE = new Date(2027, 0, 11, 0, 0, 0);
export const AUREA_MADRID_JUNE_DATE = new Date(2027, 5, 15, 0, 0, 0);
export const AUREA_MADRID_JUNE_END = new Date(2027, 5, 24, 23, 59, 59);
export const AUREA_MADRID_DEC_DATE = new Date(2027, 11, 15, 0, 0, 0);
export const AUREA_MADRID_DEC_END = new Date(2027, 11, 24, 23, 59, 59);

const MS_PER_DAY = 86_400_000;

export function getAureaDateContext(referenceDate: Date = new Date()): AureaDateContext {
  const now = referenceDate;
  const formattedToday = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const daysToStart = Math.max(0, Math.ceil((AUREA_START_DATE.getTime() - now.getTime()) / MS_PER_DAY));
  const daysToMadridJune = Math.max(
    0,
    Math.ceil((AUREA_MADRID_JUNE_DATE.getTime() - now.getTime()) / MS_PER_DAY)
  );
  const daysToMadridDec = Math.max(
    0,
    Math.ceil((AUREA_MADRID_DEC_DATE.getTime() - now.getTime()) / MS_PER_DAY)
  );

  const targetingJune = now <= AUREA_MADRID_JUNE_END;
  const nextMadridLabel = targetingJune ? 'Madrid Jun' : 'Madrid Dic';
  const daysToNextMadrid = targetingJune ? daysToMadridJune : daysToMadridDec;

  if (now < AUREA_START_DATE) {
    return {
      now,
      startDate: AUREA_START_DATE,
      madridJuneDate: AUREA_MADRID_JUNE_DATE,
      madridDecDate: AUREA_MADRID_DEC_DATE,
      formattedToday,
      isPreLaunch: true,
      daysToStart,
      daysToMadridJune,
      daysToMadridDec,
      nextMadridLabel,
      daysToNextMadrid,
      currentWeek: 0,
      phaseLabel: 'Pre-arranque · 11 Ene 2027',
      sidebarStatus: `Arranca en ${daysToStart}d`,
      headerBadge: `Arranque: 11 Ene · ${nextMadridLabel}: ${daysToNextMadrid}d`,
      dashboardSubtitle: `${formattedToday} — Faltan ${daysToStart} días para el arranque global (11 Ene 2027)`,
      activeFocusSummary:
        'Pre-arranque antes del 11 de enero de 2027. Preparar E-Commerce & IA Ola 1 (Prepago USD: EE.UU. Hispano · PA · SV + 3 nichos de alto margen), Semana 1-2 de Atlántico Growth y Setup urgente de MADY rumbo a Madrid junio.',
    };
  }

  const daysSinceStart = Math.floor((now.getTime() - AUREA_START_DATE.getTime()) / MS_PER_DAY);
  const currentWeek = Math.max(1, Math.floor(daysSinceStart / 7) + 1);

  let phaseLabel: string;
  let activeFocusSummary: string;

  if (currentWeek <= 2) {
    phaseLabel = 'Fase 1 · Ene 11–24';
    activeFocusSummary =
      'Semana 1-2 (Ene 11-24): Setup E-Commerce & IA Ola 1 (Shopify USD + bodegas USA + PayPal/USDT), Presencia Atlántico Growth y setup urgente MADY (Ene 11-17).';
  } else if (currentWeek <= 4) {
    phaseLabel = 'Fase 2 · Ene 25–Feb 7';
    activeFocusSummary =
      'Semana 3-4 (Ene 25-Feb 7): Lanzamiento Ads Prepago USD (EE.UU. Hispano · PA · SV) + Kit IA Comercial, Outreach Atlántico Growth y primera comisión MADY.';
  } else if (currentWeek <= 8) {
    phaseLabel = 'Fase 3 · Feb 8–Mar 7';
    activeFocusSummary =
      'Mes 2 (Feb 8-Mar 7): E-Commerce Ola 2 (Colombia + Paraguay hacia $2K/mes), primer cliente AG, escala MADY y lanzamiento GLACE / LATAM SOUL.';
  } else if (now.getMonth() <= 3) {
    phaseLabel = 'Fase 4 · Mar 8–Abr 30';
    activeFocusSummary =
      'Marzo–Abril 2027: E-Commerce Ola 3 (Banca Panamá/España + escala EE.UU. rumbo a $5K/mes), 10 propietarios MADY y 10+ suscriptores GLACE.';
  } else if (now < AUREA_MADRID_JUNE_DATE) {
    phaseLabel = 'Prep Exploratorio · May–Jun 14';
    activeFocusSummary =
      'Mayo–14 Jun 2027: Consolidación de tracción en las 7 empresas, expediente Ley 14/2013 listo y agenda confirmada para el Viaje Exploratorio Madrid (15-24 Jun).';
  } else if (now <= AUREA_MADRID_JUNE_END) {
    phaseLabel = 'Madrid Exploratorio · Jun 15–24';
    activeFocusSummary =
      'VIAJE EXPLORATORIO MADRID (15-24 Jun 2027): Trámite/validación Ley 14/2013, reuniones presenciales exploratorias AG, coliving MADY, scouting restaurantes GLACE y barrios CONCLART.';
  } else if (now.getMonth() <= 9) {
    phaseLabel = 'Escala Q3–Q4 · Jul–Oct';
    activeFocusSummary =
      'Julio–Octubre 2027: Seguimiento a contactos calientes del viaje exploratorio de junio, escala de ingresos recurrentes y evaluación Amazon FBA S2.';
  } else if (now < AUREA_MADRID_DEC_DATE) {
    phaseLabel = 'Prep Cierre Madrid · Nov–Dic 14';
    activeFocusSummary =
      'Noviembre–14 Dic 2027: Confirmación de cierres presenciales B2B y contratos 2028 para la Misión de Cierre en Madrid (Dic 15-24).';
  } else if (now <= AUREA_MADRID_DEC_END) {
    phaseLabel = 'Misión Cierre Madrid · Dic 15–24';
    activeFocusSummary =
      'MISIÓN DE CIERRE MADRID (15-24 Dic 2027): Firma presencial AG, contratos B2B coliving MADY, catas B2B GLACE y espacios CONCLART.';
  } else {
    phaseLabel = 'Post-Misión Madrid · 2028';
    activeFocusSummary = 'Cierre de ciclo 2027 y planificación estratégica de expansión 2028.';
  }

  return {
    now,
    startDate: AUREA_START_DATE,
    madridJuneDate: AUREA_MADRID_JUNE_DATE,
    madridDecDate: AUREA_MADRID_DEC_DATE,
    formattedToday,
    isPreLaunch: false,
    daysToStart: 0,
    daysToMadridJune,
    daysToMadridDec,
    nextMadridLabel,
    daysToNextMadrid,
    currentWeek,
    phaseLabel,
    sidebarStatus: `Sem ${currentWeek} · ${phaseLabel.split('·')[0].trim()}`,
    headerBadge: `${phaseLabel} · ${nextMadridLabel}: ${daysToNextMadrid}d`,
    dashboardSubtitle: `${formattedToday} — Semana ${currentWeek} · ${phaseLabel}`,
    activeFocusSummary,
  };
}
