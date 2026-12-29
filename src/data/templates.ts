import type { GeneratorTemplate } from '../types/aurea';

export const GENERATOR_TEMPLATES: GeneratorTemplate[] = [
  {
    "id": "post-linkedin-ag",
    "label": "Post LinkedIn AG",
    "icon": "Linkedin",
    "description": "Post de posicionamiento para Atlantico Growth",
    "prompt": "Escribe un post de LinkedIn para Atlantico Growth, la agencia boutique de inteligencia comunicacional Espana-Latam de Geraldo Meneses. El post debe ser profesional, con datos reales, y mencionar los 4 servicios: Atlas de Entrada ($1,500-$3,000), Puente Continuo ($800-$2,000/mes), Inteligencia Atlantica ($500-$1,500), y Aterrizaje en Europa ($1,000-$2,500). Tono: thought leadership. Incluye un hook fuerte en la primera linea, desarrollo con valor, y CTA. Maximo 150 palabras."
  },
  {
    "id": "mensaje-outreach",
    "label": "Mensaje Outreach LinkedIn",
    "icon": "MessageCircle",
    "description": "Mensaje de outreach a prospectos",
    "prompt": "Escribe 3 variantes de mensaje de outreach para LinkedIn dirigido a Directores de Comunicacion/Marketing/Internacional de empresas espanolas que operan en Latam. Estructura: observacion especifica + lo que aportas + CTA 20 min. Personaliza la primera linea. Tono profesional pero cercano. Maximo 80 palabras cada uno."
  },
  {
    "id": "post-mady",
    "label": "Post Instagram MADY",
    "icon": "Instagram",
    "description": "Post para @mady.app",
    "prompt": "Escribe 2 posts para Instagram de MADY, la Super App de vivienda en Madrid. Post 1: el problema del alquiler en Madrid. Post 2: como funciona MADY (gestion con IA, matching de inquilinos, informe de compatibilidad en 24h). Tono cercano, directo. Usa emojis. Incluye hashtags relevantes."
  },
  {
    "id": "script-tiktok-glace",
    "label": "Script TikTok GLACE",
    "icon": "Video",
    "description": "Script para video de agua premium",
    "prompt": "Escribe un script de 60 segundos para TikTok de GLACE, boutique de agua de lujo. El video es ASMR de unboxing de La Caja GLACE (suscripcion mensual de agua premium). Incluye: hook primeros 3 segundos, narracion sobre la curaduria, mencion de los 3 tiers (Essenziale EUR 49, Prestige EUR 69, Collector EUR 89), y CTA para suscribir. Tono relajado, premium."
  },
  {
    "id": "email-followup",
    "label": "Email Follow-up",
    "icon": "Mail",
    "description": "Email de seguimiento a prospecto",
    "prompt": "Escribe un email de follow-up corto y directo para enviar a un prospecto que no respondio despues de una primera reunion. Tono profesional, no desesperado. Mencionar que entiendes que esta ocupado, recordar el valor de la propuesta, y proponer un siguiente paso concreto. Maximo 100 palabras."
  },
  {
    "id": "propuesta-personalizada",
    "label": "Propuesta Personalizada",
    "icon": "FileText",
    "description": "Estructura de propuesta comercial",
    "prompt": "Escribe la estructura de una propuesta comercial personalizada para Atlantico Growth. La propuesta debe incluir: 1) Resumen del problema del cliente, 2) Solucion propuesta con servicios especificos, 3) Precios detallados, 4) Timeline, 5) Proximos pasos. Tono profesional, persuasivo. Formato scrolleable para email o PDF."
  },
  {
    "id": "newsletter-wopress",
    "label": "Newsletter WO! Press",
    "icon": "Newspaper",
    "description": "Articulo de fondo semanal",
    "prompt": "Escribe un articulo de fondo de 1500 palabras para la newsletter \"Lo que no te contaron\" de WO! Press. Tono: insider, riguroso, entretenido. Elige un tema de actualidad relevante para latinoamericanos en Espana o un analisis de tecnologia/media. Estructura: hook, contexto, desarrollo con datos, opinion, conclusion con CTA."
  },
  {
    "id": "copy-landing",
    "label": "Copy Landing Page",
    "icon": "Globe",
    "description": "Copy para landing page",
    "prompt": "Escribe el copy completo para una landing page de Atlantico Growth. Secciones: Hero (headline + subheadline + CTA), Servicios (4 servicios con descripcion y precio), Por que nosotros, Testimonios (placeholder), FAQ, CTA final. Tono profesional, persuasivo, orientado a resultados."
  }
];

export interface QuickPrompt {
  label: string;
  prompt: string;
}

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    label: '¿Qué tengo hoy?',
    prompt:
      '¿Qué tareas prioritarias tengo pendientes para la fase actual en el holding AUREA? Dame las urgentes con sus pasos concretos de ejecución.',
  },
  {
    label: 'Foco semanal',
    prompt:
      '¿Cuál es el foco principal y secundario de esta semana en AUREA (calendario desde el 11 de enero 2027)? ¿Qué empresas debo priorizar?',
  },
  {
    label: 'Outreach LinkedIn AG',
    prompt:
      'Escríbeme 3 mensajes de outreach para LinkedIn de Atlántico Growth dirigidos a Directores de Comunicación de empresas españolas que operan en Latam.',
  },
  {
    label: 'Post LinkedIn AG',
    prompt:
      'Escríbeme un post de LinkedIn para Atlántico Growth sobre la ventaja competitiva de entender tanto España como Latinoamérica.',
  },
  {
    label: 'Estrategia MADY',
    prompt:
      '¿Cuál es el plan exacto para cerrar la primera comisión en MADY antes del 7 de febrero de 2027? Dame pasos accionables.',
  },
  {
    label: 'Madrid Jun & Dic',
    prompt:
      'Diseña el plan para mis dos viajes a Madrid 2027: el Viaje Exploratorio (15-24 de junio, con las empresas ya operando y Ley 14/2013) y la Misión de Cierre (15-24 de diciembre). Dame objetivos y checklist por empresa.',
  },
];
