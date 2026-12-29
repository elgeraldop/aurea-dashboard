import type { Empresa, HoldingKpi } from '../types/aurea';

export const HOLDING_KPIS: HoldingKpi[] = [
  {
    "id": "ag",
    "label": "Atlántico Growth Año 1",
    "current": "EUR 0",
    "target": "EUR 72,000",
    "targetNumeric": 72000,
    "unit": "EUR",
    "color": "#C49A1A"
  },
  {
    "id": "madrid",
    "label": "Aterrizaje en Europa",
    "current": "EUR 0",
    "target": "EUR 12,000",
    "targetNumeric": 12000,
    "unit": "EUR",
    "color": "#3B82F6"
  },
  {
    "id": "efic",
    "label": "Eficiencia IA Producción",
    "current": "--",
    "target": "< 120 min",
    "targetNumeric": 120,
    "unit": "min",
    "color": "#10B981"
  },
  {
    "id": "mady",
    "label": "MADY Comisiones",
    "current": "EUR 0",
    "target": "EUR 1,400/mes",
    "targetNumeric": 1400,
    "unit": "EUR",
    "color": "#F59E0B"
  }
];

export const EMPRESAS: Empresa[] = [
  {
    "id": "ag",
    "nombre": "Atlantico Growth",
    "color": "#C49A1A",
    "tag": "El activo premium",
    "tagline": "Agencia boutique de inteligencia comunicacional - Espana-America Latina",
    "capital": "$80",
    "m3": "$1,000/mes",
    "m6": "$2,000/mes",
    "meta1": "EUR 72,000",
    "kpis": [
      {
        "label": "Meta Ano 1",
        "value": "EUR 72,000",
        "description": "Facturacion anual"
      },
      {
        "label": "Ticket retainer",
        "value": "$2K-$8K",
        "description": "Por cliente/mes"
      },
      {
        "label": "Clientes M6",
        "value": "2-3",
        "description": "Retainers activos"
      },
      {
        "label": "Ticket proyecto",
        "value": "$1.5K-$3K",
        "description": "Atlas / Aterrizaje"
      }
    ],
    "goals": [
      {
        "text": "1er cliente firmado antes del 15 de marzo 2027"
      },
      {
        "text": "Cerrar 2do cliente presencial en Madrid 15-24 Dic"
      },
      {
        "text": "Expediente Ley 14/2013 listo junio 2027"
      },
      {
        "text": "LinkedIn con 3+ posts de posicionamiento/semana"
      }
    ],
    "tips": [
      {
        "text": "El primer cliente de AG no tiene que ser el ideal. Tiene que existir."
      },
      {
        "text": "Cada post de LinkedIn es un prospecto que te encuentra solo."
      },
      {
        "text": "La propuesta personalizada cierra 4x mejor que el deck generico."
      }
    ],
    "fases": [
      {
        "id": "ag-f1",
        "title": "Semana 1-2: Presencia",
        "period": "Ene 11–24",
        "urgent": true,
        "tasks": [
          {
            "id": "ag1",
            "text": "LinkedIn optimizado como fundador de AG",
            "notes": "Foto, banner, about, 4 servicios destacados.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "ag1",
            "empresaId": "ag",
            "faseId": "ag-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ag2",
            "text": "Dominio atlanticogrowth.com activo",
            "notes": "$12/ano Namecheap. Landing basica en Carrd.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "ag2",
            "empresaId": "ag",
            "faseId": "ag-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ag3",
            "text": "Deck de 1 pagina listo para enviar",
            "notes": "PDF Canva: AG, 4 servicios, precios, contacto.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "ag3",
            "empresaId": "ag",
            "faseId": "ag-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ag4",
            "text": "Lista de 20 prospectos ideales en Espana",
            "notes": "Empresas espanolas que operan o quieren operar en Latam.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ag5",
            "text": "Definir las 4 lineas de servicio con precios reales",
            "notes": "Atlas, Puente, Inteligencia, Aterrizaje.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f1",
            "dueDateLabel": "Ene 11–24"
          }
        ]
      },
      {
        "id": "ag-f2",
        "title": "Semana 3-4: Outreach",
        "period": "Ene 25 – Feb 7",
        "tasks": [
          {
            "id": "ag6",
            "text": "10 mensajes de outreach enviados en LinkedIn",
            "notes": "Corto: quien eres, que observas, proponer 30 min.",
            "completed": false,
            "guide": "ag6",
            "empresaId": "ag",
            "faseId": "ag-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ag7",
            "text": "3 posts de posicionamiento en LinkedIn",
            "notes": "Temas: corredor Espana-Latam, IA en comunicaciones, ventaja venezolana.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ag8",
            "text": "2 llamadas de prospecto agendadas",
            "notes": "Calendly gratis.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ag9",
            "text": "1 propuesta personalizada enviada",
            "notes": "Demuestra que conoces su negocio.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          }
        ]
      },
      {
        "id": "ag-f3",
        "title": "Feb-Mar: Primer Cliente",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "ag10",
            "text": "Follow-up a todos los contactos de Ene–Feb",
            "notes": "El 80% de cierres vienen del follow-up.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "ag11",
            "text": "10 nuevos outreach con propuesta refinada",
            "notes": "Refina con lo aprendido.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "ag12",
            "text": "Auditoria gratuita de 45 min a lead caliente",
            "notes": "Demuestra valor antes de cobrar.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "ag13",
            "text": "Primer contrato firmado minimo $500/mes",
            "notes": "No rechaces un cliente por precio bajo.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "ag-f4",
        "title": "Nov-Dic: Madrid Presencial",
        "period": "Nov – Dic 24",
        "madrid": true,
        "tasks": [
          {
            "id": "ag14",
            "text": "Reuniones presenciales en Madrid 15-24 Dic",
            "notes": "Confirmar desde Venezuela.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "ag15",
            "text": "Cerrar 2do cliente en persona en Madrid",
            "notes": "Presencial = ticket 2-3x mayor.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "ag16",
            "text": "Expediente Ley 14/2013 en preparacion",
            "notes": "Contratos, emails, propuestas.",
            "completed": false,
            "empresaId": "ag",
            "faseId": "ag-f4",
            "dueDateLabel": "Nov – Dic 24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "ag1",
        "title": "Optimizar LinkedIn como fundador de AG",
        "steps": [
          {
            "num": 1,
            "text": "Foto profesional: Fondo liso, ropa formal. Usa photoroom.com."
          },
          {
            "num": 2,
            "text": "Banner Canva 1584x396: \"Atlantico Growth - Comunicaciones Espana-Latam\"."
          },
          {
            "num": 3,
            "text": "Titular: \"Fundador @ Atlantico Growth - Comunicaciones estrategicas Espana-Latam - IA aplicada\"."
          },
          {
            "num": 4,
            "text": "About: \"Las empresas que crecen entre Espana y Latam necesitan alguien que hable ambos idiomas: corporativo y cultural. Eso soy yo.\""
          },
          {
            "num": 5,
            "text": "Servicios: Atlas, Puente, Inteligencia, Aterrizaje."
          },
          {
            "num": 6,
            "text": "URL: linkedin.com/in/geraldomeneses"
          }
        ],
        "note": "El perfil optimizado genera 3-5x mas visitas organicas."
      },
      {
        "id": "ag2",
        "title": "Activar atlanticogrowth.com",
        "steps": [
          {
            "num": 1,
            "text": "Dominio: namecheap.com - atlanticogrowth.com - $12/ano."
          },
          {
            "num": 2,
            "text": "Hosting: carrd.co Pro $19/ano. Landing sin codigo."
          },
          {
            "num": 3,
            "text": "DNS: Carrd Settings > Custom domain > configurar en Namecheap."
          },
          {
            "num": 4,
            "text": "Contenido minimo: Que es AG, 4 servicios con precio, quien eres, contacto."
          },
          {
            "num": 5,
            "text": "Email: hola@atlanticogrowth.com por $1/mes en Namecheap."
          }
        ],
        "note": "La landing no tiene que ser perfecta. Tiene que existir."
      },
      {
        "id": "ag3",
        "title": "Deck de 1 pagina de AG",
        "steps": [
          {
            "num": 1,
            "text": "Canva: Formato A4 apaisado. Paleta oscura mas oro."
          },
          {
            "num": 2,
            "text": "Estructura: Logo, quien eres, el problema, 4 servicios con precio, contacto."
          },
          {
            "num": 3,
            "text": "Servicios: Atlas $1.5-3K, Puente $800-2K/mes, Inteligencia $500-1.5K, Aterrizaje $1-2.5K."
          },
          {
            "num": 4,
            "text": "Exporta PDF. Comparte por WhatsApp."
          },
          {
            "num": 5,
            "text": "Una version, buena. No hagas 10 versiones."
          }
        ],
        "note": "La propuesta personalizada cierra 4x mejor que el deck generico."
      },
      {
        "id": "ag6",
        "title": "10 mensajes de outreach en LinkedIn",
        "steps": [
          {
            "num": 1,
            "text": "Estructura: Observacion especifica + lo que aportas + CTA 20 min."
          },
          {
            "num": 2,
            "text": "Ejemplo: \"Hola [Nombre], vi que [empresa] abrio en Colombia. Llevo 6 anos en comunicaciones iberoamericanas. 20 min?\""
          },
          {
            "num": 3,
            "text": "Segmento: Directores Comunicacion/Marketing/Internacional en empresas espanolas con Latam."
          },
          {
            "num": 4,
            "text": "Volumen: 10 mensajes/semana. Personaliza la primera linea."
          },
          {
            "num": 5,
            "text": "Follow-up a 5 dias: \"Hola [Nombre], seguimiento. Es posible hablar esta semana?\""
          }
        ],
        "note": "El 80% de los cierres vienen del follow-up."
      }
    ]
  },
  {
    "id": "mady",
    "nombre": "MADY",
    "color": "#DC2626",
    "tag": "Super App Madrid - Maquina de caja",
    "tagline": "Vivienda - Movilidad - Salud - Tres fases, un ecosistema",
    "capital": "$120",
    "m3": "EUR 1,400/mes",
    "m6": "EUR 3,500/mes",
    "kpis": [
      {
        "label": "Comision colocacion",
        "value": "EUR 150-300",
        "description": "Por habitacion alquilada"
      },
      {
        "label": "Suscripcion propietario",
        "value": "EUR 29-49/mes",
        "description": "Gestion mensual"
      },
      {
        "label": "B2B movilidad",
        "value": "EUR 299-799/mes",
        "description": "Por empresa fase 2"
      },
      {
        "label": "Propietarios activos M3",
        "value": "10+",
        "description": "En el sistema"
      }
    ],
    "goals": [
      {
        "text": "Numero +34 activo y WhatsApp Business configurado"
      },
      {
        "text": "1a comision cobrada antes de fin de febrero 2027"
      },
      {
        "text": "10 propietarios activos para abril 2027"
      },
      {
        "text": "Primer contrato B2B coliving en Madrid Dic 2027"
      }
    ],
    "tips": [
      {
        "text": "Tu primer mensaje a un propietario en Idealista puede salir hoy."
      },
      {
        "text": "El informe de compatibilidad IA es tu diferenciador total."
      },
      {
        "text": "Para WhatsApp +34: Zadarma con pasaporte venezolano."
      }
    ],
    "fases": [
      {
        "id": "m-f1",
        "title": "Semana 1: Setup urgente",
        "period": "Ene 11–17",
        "urgent": true,
        "tasks": [
          {
            "id": "m1",
            "text": "Numero +34 virtual en Zadarma o CallHippo",
            "notes": "Zadarma acepta pasaporte venezolano. ~5 EUR/mes.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "m1",
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          },
          {
            "id": "m2",
            "text": "WhatsApp Business configurado con numero +34",
            "notes": "MADY Gestion Habitaciones Madrid.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "m2",
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          },
          {
            "id": "m3",
            "text": "Typeform para captura de datos de inquilinos",
            "notes": "Nombre, trabajo, ingresos, horarios, mascotas, zona, presupuesto.",
            "urgent": true,
            "completed": false,
            "guide": "m3",
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          },
          {
            "id": "m4",
            "text": "Claude API activa para analisis de compatibilidad",
            "notes": "console.anthropic.com. Primeros $5 gratis.",
            "completed": false,
            "guide": "m4",
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          },
          {
            "id": "m5",
            "text": "Airtable configurado para propietarios e inquilinos",
            "notes": "Dos tablas con estado de cada prospecto.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          },
          {
            "id": "m6",
            "text": "Escribir a 20 propietarios en Idealista",
            "notes": "Solo cobro si funciona.",
            "urgent": true,
            "completed": false,
            "guide": "m6",
            "empresaId": "mady",
            "faseId": "m-f1",
            "dueDateLabel": "Ene 11–17"
          }
        ]
      },
      {
        "id": "m-f2",
        "title": "Semana 2-4: Primera comisión",
        "period": "Ene 18 – Feb 7",
        "tasks": [
          {
            "id": "m7",
            "text": "Gestionar primera habitacion de propietario activo",
            "notes": "Fotos, descripcion, precio, condiciones.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f2",
            "dueDateLabel": "Ene 18 – Feb 7"
          },
          {
            "id": "m8",
            "text": "Analizar compatibilidad de candidatos con Claude API",
            "notes": "Score 1-10 y 3 razones.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f2",
            "dueDateLabel": "Ene 18 – Feb 7"
          },
          {
            "id": "m9",
            "text": "Enviar informe de compatibilidad en 24h",
            "notes": "PDF Canva: analisis, score, recomendacion.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f2",
            "dueDateLabel": "Ene 18 – Feb 7"
          },
          {
            "id": "m10",
            "text": "Cobrar primera comision 150-300 EUR",
            "notes": "Stripe para cobro online.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f2",
            "dueDateLabel": "Ene 18 – Feb 7"
          },
          {
            "id": "m11",
            "text": "Lanzar @mady.app en Instagram",
            "notes": "Post 1: el problema. Post 2: como funciona MADY.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f2",
            "dueDateLabel": "Ene 18 – Feb 7"
          }
        ]
      },
      {
        "id": "m-f3",
        "title": "Feb-Mar: Escala y automatización",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "m12",
            "text": "10 propietarios activos en el sistema",
            "notes": "Siguiente batch de 30 contactos.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "m13",
            "text": "Suscripcion mensual a los 3 mejores propietarios",
            "notes": "29-49 EUR/mes.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "m14",
            "text": "Automatizar flujo con Make no-code",
            "notes": "Typeform > Claude API > Airtable > WhatsApp. ~9 EUR/mes.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "m15",
            "text": "Landing page en Carrd con CTA WhatsApp",
            "notes": "mady.es: problema, solucion, prueba gratis.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "m16",
            "text": "Contactar 10 operadores de coliving en Madrid",
            "notes": "Google coliving Madrid + LinkedIn.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "m-f4",
        "title": "Dic: Madrid B2B presencial",
        "period": "Dic 15–24",
        "madrid": true,
        "tasks": [
          {
            "id": "m17",
            "text": "Reuniones con 3-5 operadores de coliving presenciales",
            "notes": "Confirmar desde Venezuela.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f4",
            "dueDateLabel": "Dic 15–24"
          },
          {
            "id": "m18",
            "text": "Visitar empresas en Las Tablas / Nuevos Ministerios",
            "notes": "Contactar RRHH en LinkedIn antes de ir.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f4",
            "dueDateLabel": "Dic 15–24"
          },
          {
            "id": "m19",
            "text": "Cerrar primer contrato B2B movilidad 299-799 EUR/mes",
            "notes": "Transforma MADY de manual a SaaS.",
            "completed": false,
            "empresaId": "mady",
            "faseId": "m-f4",
            "dueDateLabel": "Dic 15–24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "m1",
        "title": "Activar numero virtual +34 en Zadarma",
        "steps": [
          {
            "num": 1,
            "text": "zadarma.com: Registrate, Mis Numeros, Comprar, Espana +34, ~3-5 EUR/mes."
          },
          {
            "num": 2,
            "text": "Verificacion: Zadarma acepta pasaporte venezolano escaneado."
          },
          {
            "num": 3,
            "text": "Recarga: Minimo 5 EUR. Activo en menos de 24h."
          },
          {
            "num": 4,
            "text": "Alternativa CallHippo: callhippo.com Starter $16/mes."
          },
          {
            "num": 5,
            "text": "Desvio: Zadarma Ajustes > Desvio a tu numero venezolano."
          }
        ],
        "note": "El numero +34 es el requisito #1 para WhatsApp Business."
      },
      {
        "id": "m2",
        "title": "Configurar WhatsApp Business con +34",
        "steps": [
          {
            "num": 1,
            "text": "Descarga WhatsApp Business App (no la normal). Introduce el +34."
          },
          {
            "num": 2,
            "text": "Verificacion: App Zadarma > Mensajes > codigo SMS de WhatsApp."
          },
          {
            "num": 3,
            "text": "Perfil: MADY Gestion Habitaciones Madrid. Descripcion con IA."
          },
          {
            "num": 4,
            "text": "Respuesta automatica: \"Hola! Soy MADY. Respuesta en menos de 24h.\""
          },
          {
            "num": 5,
            "text": "Catalogo: Gestion completa, Matching, Suscripcion propietario."
          }
        ],
        "note": "WhatsApp Business App es la solucion correcta para el inicio."
      },
      {
        "id": "m3",
        "title": "Typeform de captura de inquilinos",
        "steps": [
          {
            "num": 1,
            "text": "typeform.com: Plan gratuito 10 respuestas/mes. Basico $25/mes."
          },
          {
            "num": 2,
            "text": "Preguntas: Nombre, Trabajo, Ingresos, Horarios, Mascotas, Zona, Presupuesto, Fecha."
          },
          {
            "num": 3,
            "text": "Personalidad: \"Describete en 3 palabras\" y \"Que buscas en un piso compartido?\""
          },
          {
            "num": 4,
            "text": "Al final: \"Recibiras analisis en 24h. Guarda: [tu +34 Zadarma]\""
          },
          {
            "num": 5,
            "text": "Link corto: Typeform genera link que compartes con propietarios."
          }
        ],
        "note": "Cada candidato que completa el Typeform ya esta cualificado."
      },
      {
        "id": "m4",
        "title": "Claude API para analisis de compatibilidad",
        "steps": [
          {
            "num": 1,
            "text": "console.anthropic.com: Crea cuenta. Primeros $5 gratis (~200 analisis)."
          },
          {
            "num": 2,
            "text": "API key: Dashboard > API Keys > Create Key."
          },
          {
            "num": 3,
            "text": "Prompt: \"Analiza compatibilidad propietario/candidato. Score 1-10 mas 3 razones.\""
          },
          {
            "num": 4,
            "text": "Sin codigo: Usa Claude.ai directamente. Pega prompt + datos Typeform."
          },
          {
            "num": 5,
            "text": "PDF Canva: Logo MADY, Score, Razones, Recomendacion. Envia en 24h."
          }
        ],
        "note": "El informe en 24h es el diferenciador absoluto de MADY."
      },
      {
        "id": "m6",
        "title": "Escribir a 20 propietarios en Idealista",
        "steps": [
          {
            "num": 1,
            "text": "idealista.com: Habitaciones Madrid, Filtro +15 dias publicados."
          },
          {
            "num": 2,
            "text": "Mensaje: \"Hola, soy gestor con IA. Traigo inquilinos pre-filtrados. No cobro hasta alquilar. Te interesa?\""
          },
          {
            "num": 3,
            "text": "Contacto: Formulario de cada anuncio. Algunos tienen WhatsApp directo."
          },
          {
            "num": 4,
            "text": "Airtable: Tabla Propietarios: Nombre, Zona, Precio, Fecha, Estado."
          },
          {
            "num": 5,
            "text": "Meta: 20 mensajes a 4-6 respuestas a 1 propietario activo semana 1."
          }
        ],
        "note": "\"Solo pagas si funciona\" elimina el riesgo para el propietario."
      }
    ]
  },
  {
    "id": "glace",
    "nombre": "GLACE",
    "color": "#0891B2",
    "tag": "Boutique agua de lujo - Global",
    "tagline": "Curaduria - Suscripcion - Marca propia",
    "capital": "$200",
    "m3": "$500/mes",
    "m6": "$950/mes",
    "kpis": [
      {
        "label": "Margen bruto",
        "value": "60-80%",
        "description": "Por botella curada"
      },
      {
        "label": "La Caja GLACE",
        "value": "EUR 49-89/mes",
        "description": "Suscripcion 3 tiers"
      },
      {
        "label": "LTV suscriptor",
        "value": "EUR 400-600",
        "description": "Valor de vida"
      },
      {
        "label": "B2B hotel",
        "value": "EUR 150-300/mes",
        "description": "Por cliente hosteleria"
      }
    ],
    "goals": [
      {
        "text": "Identidad visual y Shopify antes de marzo"
      },
      {
        "text": "10+ suscriptores La Caja GLACE en abril"
      },
      {
        "text": "Primer hotel/restaurante B2B firmado en Madrid Dic 2027"
      }
    ],
    "tips": [
      {
        "text": "La curaduria narrativa es el diferencial, no el precio."
      },
      {
        "text": "LTV estimado por suscriptor: 400-600 EUR."
      },
      {
        "text": "La cata guiada es el mejor lead magnet B2B."
      }
    ],
    "fases": [
      {
        "id": "g-f1",
        "title": "Ene-Feb: Investigación y Setup",
        "period": "Ene 11 – Feb 7",
        "tasks": [
          {
            "id": "g1",
            "text": "Investigar distribuidores agua premium",
            "notes": "Amazon Espana: Voss, Fiji, Acqua Panna, Hildon.",
            "completed": false,
            "guide": "g1",
            "empresaId": "glace",
            "faseId": "g-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "g2",
            "text": "Definir 3 tiers de La Caja GLACE",
            "notes": "Essenziale 49, Prestige 69, Collector 89 EUR/mes.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "g3",
            "text": "Crear cuenta Instagram @glace.boutique",
            "notes": "Feed: botellas, terroir, maridajes, ASMR.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "g4",
            "text": "Fotografiar primeras botellas con iPhone",
            "notes": "Modo retrato, luz natural, fondo negro.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "g5",
            "text": "Shopify configurado con tema premium",
            "notes": "Basic $29/mes, tema blanco/negro/azul glacial.",
            "completed": false,
            "guide": "g5",
            "empresaId": "glace",
            "faseId": "g-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          }
        ]
      },
      {
        "id": "g-f2",
        "title": "Feb-Mar: Producto y Contenido",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "g6",
            "text": "Escribir 10 fichas de cata",
            "notes": "Origen, mineralogia, maridaje. 200 palabras cada una.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "g7",
            "text": "Grabar 5 videos TikTok ASMR vertiendo agua",
            "notes": "iPhone, tripode, musica suave.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "g8",
            "text": "Landing page con suscripcion y cata virtual",
            "notes": "Carrd o Shopify landing.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "g9",
            "text": "Lanzar La Caja GLACE con 3 tiers",
            "notes": "Caja negra + logo oro, carta de cata.",
            "completed": false,
            "guide": "g9",
            "empresaId": "glace",
            "faseId": "g-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "g10",
            "text": "Primer suscriptor (entorno cercano)",
            "notes": "Testimonio vale mas que 10 posts.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "g-f3",
        "title": "Mar-Abr: Crecimiento",
        "period": "Mar 8 – Abr 30",
        "tasks": [
          {
            "id": "g11",
            "text": "10 suscriptores activos",
            "notes": "TikTok + Instagram + referral.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "g12",
            "text": "Primer contacto B2B (hotel/restaurante Madrid)",
            "notes": "Email: cata guiada gratuita.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "g13",
            "text": "Sistema de referral: 1 mes gratis por amigo",
            "notes": "Incentivo de crecimiento.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "g14",
            "text": "Colaboracion con food influencer Madrid",
            "notes": "Cata conjunta agua + maridaje.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          }
        ]
      },
      {
        "id": "g-f4",
        "title": "Nov-Dic: Madrid B2B",
        "period": "Nov – Dic 24",
        "madrid": true,
        "tasks": [
          {
            "id": "g15",
            "text": "3 catas guidas B2B en Madrid 15-24 Dic",
            "notes": "Restaurantes del Barrio de Salamanca.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "g16",
            "text": "Primer contrato hotel: 150-300 EUR/mes",
            "notes": "Suministro mensual + formacion staff.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "g17",
            "text": "Negociar distribucion gourmet madrileno",
            "notes": "El Corte Ingles, Gourmet Experience.",
            "completed": false,
            "empresaId": "glace",
            "faseId": "g-f4",
            "dueDateLabel": "Nov – Dic 24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "g1",
        "title": "Investigar distribuidores agua premium",
        "steps": [
          {
            "num": 1,
            "text": "Amazon Espana: Voss ~3.5 EUR, Fiji ~4.8 EUR, Acqua Panna ~2.8 EUR, Hildon ~4.2 EUR."
          },
          {
            "num": 2,
            "text": "Margen: Voss a 6-10 EUR en restaurante. Tu margen distribucion 60-80%."
          },
          {
            "num": 3,
            "text": "Distribuidores: Busca \"distribuidor agua mineral premium Espana\" > Aquaservice."
          },
          {
            "num": 4,
            "text": "Dropshipping: Sin stock. Compras al distribuidor cuando tienes pedido."
          },
          {
            "num": 5,
            "text": "Fichas: Origen, mineralogia sodio/calcio/pH, sabor, maridaje."
          }
        ],
        "note": "La curaduria narrativa es el diferencial de GLACE, no el precio."
      },
      {
        "id": "g5",
        "title": "Shopify para GLACE",
        "steps": [
          {
            "num": 1,
            "text": "shopify.com: Basic $29/mes. Trial 3 dias."
          },
          {
            "num": 2,
            "text": "Tema: Dawn o Sense gratis. Blanco/negro, acento azul glacial."
          },
          {
            "num": 3,
            "text": "Dominio: Conectar glace.es desde Namecheap."
          },
          {
            "num": 4,
            "text": "Suscripciones: Bold o Recharge. Essenziale 49, Prestige 69, Collector 89 EUR."
          },
          {
            "num": 5,
            "text": "Stripe: Shopify Ajustes > Pagos. Abre cuenta con pasaporte."
          }
        ],
        "note": "El tema visual es lo mas importante de GLACE."
      },
      {
        "id": "g9",
        "title": "Lanzar La Caja GLACE",
        "steps": [
          {
            "num": 1,
            "text": "Tiers: Essenziale 4 botellas 49, Prestige 6 botellas 69, Collector 8 botellas 89 EUR/mes."
          },
          {
            "num": 2,
            "text": "Carta de cata: Escrita por ti: origen, mineralogia, maridaje del mes."
          },
          {
            "num": 3,
            "text": "Packaging: Caja negra + logo oro. Canva + imprenta local. 3-5 EUR/caja."
          },
          {
            "num": 4,
            "text": "Primera suscriptora: Tu entorno. El primer testimonio vale mas que 10 posts."
          },
          {
            "num": 5,
            "text": "TikTok: \"Asi cure este mes de La Caja GLACE\". Unboxing premium."
          }
        ],
        "note": "LTV estimado por suscriptor: 400-600 EUR."
      }
    ]
  },
  {
    "id": "latam",
    "nombre": "LATAM SOUL",
    "color": "#059669",
    "tag": "Marca identitaria LATAM",
    "tagline": "Ropa que siente como casa - Print-on-demand global",
    "capital": "$100",
    "m3": "$800/mes",
    "m6": "$1,500/mes",
    "kpis": [
      {
        "label": "Margen bruto",
        "value": "45-55%",
        "description": "Print-on-demand"
      },
      {
        "label": "Ticket promedio",
        "value": "$32-42",
        "description": "Por prenda"
      },
      {
        "label": "LTV cliente",
        "value": "$85-120",
        "description": "2-3 compras"
      },
      {
        "label": "TikTok followers M3",
        "value": "1,000+",
        "description": "Organicos"
      }
    ],
    "goals": [
      {
        "text": "Identidad visual y primeros disenos en Canva"
      },
      {
        "text": "Printful + Shopify conectados y funcionando"
      },
      {
        "text": "50+ unidades vendidas mes 3"
      },
      {
        "text": "1 video TikTok con +100K views"
      }
    ],
    "tips": [
      {
        "text": "Sin buen diseno no hay viralidad."
      },
      {
        "text": "Sin stock, sin riesgo. Printful envia a 20+ paises."
      },
      {
        "text": "Sin emocion no hay viralidad."
      }
    ],
    "fases": [
      {
        "id": "l-f1",
        "title": "Ene-Feb: Identidad y Setup",
        "period": "Ene 11 – Feb 7",
        "tasks": [
          {
            "id": "l1",
            "text": "Identidad visual LATAM SOUL en Canva",
            "notes": "Logo: mapa Sudamerica o colibri geometrico.",
            "completed": false,
            "guide": "l1",
            "empresaId": "latam",
            "faseId": "l-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "l2",
            "text": "Printful + Shopify conectados",
            "notes": "Cuenta gratis Printful, sin coste hasta vender.",
            "completed": false,
            "guide": "l2",
            "empresaId": "latam",
            "faseId": "l-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "l3",
            "text": "5 disenos iniciales",
            "notes": "Venezuela, Colombia, Mexico, generic, limited.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "l4",
            "text": "Mockups de alta calidad con Printful",
            "notes": "Printful mockup generator para IG.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "l5",
            "text": "Instagram @latamsoul activo con 9 posts",
            "notes": "Feed: disenos, proceso, cultura, comunidad.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          }
        ]
      },
      {
        "id": "l-f2",
        "title": "Feb-Mar: Lanzamiento y Video",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "l6",
            "text": "Lanzamiento oficial en Instagram + TikTok",
            "notes": "\"Para los que viven lejos pero nunca se van\".",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "l7",
            "text": "Video emocional de lanzamiento",
            "notes": "\"Cuando te sentiste 100% venezolano?\"",
            "completed": false,
            "guide": "l7",
            "empresaId": "latam",
            "faseId": "l-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "l8",
            "text": "3 videos TikTok semanales",
            "notes": "Proceso de diseno, cultura, comunidad.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "l9",
            "text": "Primeras 10 ventas (familia y amigos)",
            "notes": "Testimonios organicos.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "l10",
            "text": "Grupos de latinoamericanos en Madrid/Espana",
            "notes": "Compartir con permiso, no spam.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "l-f3",
        "title": "Mar-Abr: Escala",
        "period": "Mar 8 – Abr 30",
        "tasks": [
          {
            "id": "l11",
            "text": "50 unidades vendidas",
            "notes": "TikTok + Instagram + word of mouth.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "l12",
            "text": "Colaboracion con microinfluencer latino",
            "notes": "Intercambio: prenda por post.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "l13",
            "text": "Nueva coleccion: \"Madrid Edition\"",
            "notes": "Disenos que conectan Madrid-Latam.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "l14",
            "text": "Sistema de referidos: 15% descuento",
            "notes": "Incentivo de crecimiento.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          }
        ]
      },
      {
        "id": "l-f4",
        "title": "Nov-Dic: Madrid Presencial",
        "period": "Nov – Dic 24",
        "madrid": true,
        "tasks": [
          {
            "id": "l15",
            "text": "Pop-up en mercadillo navideno Madrid",
            "notes": "El Rastro, Mercado de Motores.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "l16",
            "text": "100 unidades vendidas acumuladas",
            "notes": "Meta antes de fin de ano.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "l17",
            "text": "Contactar tiendas latinas en Madrid",
            "notes": "Para distribucion retail.",
            "completed": false,
            "empresaId": "latam",
            "faseId": "l-f4",
            "dueDateLabel": "Nov – Dic 24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "l1",
        "title": "Identidad visual LATAM SOUL",
        "steps": [
          {
            "num": 1,
            "text": "Canva Pro: Logo. Concepto: identidad premium, no souvenir."
          },
          {
            "num": 2,
            "text": "Paleta: Terracota #C1440E + dorado #D4AF37 + verde selva #2D5A27 + crema."
          },
          {
            "num": 3,
            "text": "Logo: Mapa Sudamerica linea fina + LATAM SOUL bold. O colibri geometrico."
          },
          {
            "num": 4,
            "text": "Disenos: Mapa topografico + lema. Venezuela: SOMOS VENEZUELA."
          },
          {
            "num": 5,
            "text": "Printful: mockup generator, sube diseno, descarga para IG."
          }
        ],
        "note": "Sin buen diseno no hay viralidad."
      },
      {
        "id": "l2",
        "title": "Printful + Shopify para LATAM SOUL",
        "steps": [
          {
            "num": 1,
            "text": "printful.com: Cuenta gratis. Sin coste hasta vender."
          },
          {
            "num": 2,
            "text": "Conectar Shopify: Printful > Tiendas > Shopify > URL > Autorizar."
          },
          {
            "num": 3,
            "text": "Productos: Bella+Canvas 3001 mejor calidad."
          },
          {
            "num": 4,
            "text": "Precios: Coste ~$13.50 > PVP $32-42. Margen $18-28."
          },
          {
            "num": 5,
            "text": "Prueba: Pide una unidad antes de lanzar."
          }
        ],
        "note": "Printful envia a Espana, EEUU, Mexico y 20+ paises."
      },
      {
        "id": "l7",
        "title": "Video emocional de lanzamiento",
        "steps": [
          {
            "num": 1,
            "text": "Concepto: \"Para los que viven lejos pero nunca se van\"."
          },
          {
            "num": 2,
            "text": "Estructura 60s: 0-10s emocion, 10-40s problema, 40-55s solucion, 55-60s CTA."
          },
          {
            "num": 3,
            "text": "iPhone 13: Modo retrato, ventana lateral, AirPods como microfono."
          },
          {
            "num": 4,
            "text": "CapCut: Subtitulos + 38% retencion. Musica latino instrumental."
          },
          {
            "num": 5,
            "text": "Publicar: TikTok primero. Luego Reels. Grupos venezolanos Madrid Facebook."
          }
        ],
        "note": "Sin emocion no hay viralidad."
      }
    ]
  },
  {
    "id": "conclart",
    "nombre": "CONCLART",
    "color": "#F43F5E",
    "tag": "Club cultural iberoamericano - Madrid",
    "tagline": "Cultura, literatura, arte - Madrid como sede global",
    "capital": "$50",
    "m3": "100 suscriptores",
    "m6": "300 suscriptores + 20 socios",
    "kpis": [
      {
        "label": "Socios fundadores",
        "value": "20",
        "description": "A 2,000 EUR/ano"
      },
      {
        "label": "Capital sin deuda",
        "value": "40,000 EUR",
        "description": "20 socios x 2,000 EUR"
      },
      {
        "label": "Newsletter",
        "value": "1,000",
        "description": "Suscriptores meta 2027"
      },
      {
        "label": "Instagram",
        "value": "3,000",
        "description": "Seguidores meta 2027"
      }
    ],
    "goals": [
      {
        "text": "Manifiesto CONCLART escrito y publicado"
      },
      {
        "text": "Newsletter mensual en Substack con 100 suscriptores"
      },
      {
        "text": "20 socios fundadores identificados y contactados"
      },
      {
        "text": "Espacio fisico identificado en Madrid (100-200 m2)"
      }
    ],
    "tips": [
      {
        "text": "La admision es el producto mas importante de CONCLART."
      },
      {
        "text": "Se construye en 2027. Se inaugura en 2029."
      },
      {
        "text": "20 socios x 2000 EUR = 40,000 EUR. Sin deuda, sin inversores."
      }
    ],
    "fases": [
      {
        "id": "c-f1",
        "title": "Ene-Feb: Fundación Digital",
        "period": "Ene 11 – Feb 28",
        "tasks": [
          {
            "id": "c1",
            "text": "Comunidad digital CONCLART",
            "notes": "Manifiesto 1000 palabras, Substack, IG.",
            "completed": false,
            "guide": "c1",
            "empresaId": "conclart",
            "faseId": "c-f1",
            "dueDateLabel": "Ene 11 – Feb 28"
          },
          {
            "id": "c2",
            "text": "Primeros 20 socios fundadores identificados",
            "notes": "LinkedIn, galerias, Casa de America.",
            "completed": false,
            "guide": "c2",
            "empresaId": "conclart",
            "faseId": "c-f1",
            "dueDateLabel": "Ene 11 – Feb 28"
          },
          {
            "id": "c3",
            "text": "Newsletter #1: \"Por que Madrid necesita CONCLART\"",
            "notes": "Substack gratis. Ensayo largo.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f1",
            "dueDateLabel": "Ene 11 – Feb 28"
          },
          {
            "id": "c4",
            "text": "Instagram @conclart con 9 posts de lanzamiento",
            "notes": "Frases escritores, fragmentos ensayos.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f1",
            "dueDateLabel": "Ene 11 – Feb 28"
          },
          {
            "id": "c5",
            "text": "Lista de 50 espacios potenciales en Madrid",
            "notes": "Barrio de las Letras, Malasana, Lavapies.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f1",
            "dueDateLabel": "Ene 11 – Feb 28"
          }
        ]
      },
      {
        "id": "c-f2",
        "title": "Mar-Abr: Comunidad",
        "period": "Mar 1 – Abr 30",
        "tasks": [
          {
            "id": "c6",
            "text": "3 eventos online (charlas, lecturas, debates)",
            "notes": "Zoom + Substack.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f2",
            "dueDateLabel": "Mar 1 – Abr 30"
          },
          {
            "id": "c7",
            "text": "100 suscriptores newsletter",
            "notes": "Crecimiento organico.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f2",
            "dueDateLabel": "Mar 1 – Abr 30"
          },
          {
            "id": "c8",
            "text": "5 socios fundadores con interes confirmado",
            "notes": "Airtable: Nombre, Profesion, Pais, Estado.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f2",
            "dueDateLabel": "Mar 1 – Abr 30"
          },
          {
            "id": "c9",
            "text": "Primera cata literaria virtual online",
            "notes": "Tema: Literatura iberoamericana contemporanea.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f2",
            "dueDateLabel": "Mar 1 – Abr 30"
          },
          {
            "id": "c10",
            "text": "Contactar 10 galerias iberoamericanas en Madrid",
            "notes": "Para alianzas y eventos.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f2",
            "dueDateLabel": "Mar 1 – Abr 30"
          }
        ]
      },
      {
        "id": "c-f3",
        "title": "Nov-Dic: Madrid Presencial",
        "period": "Nov – Dic 24",
        "madrid": true,
        "tasks": [
          {
            "id": "c11",
            "text": "Visitas a 5 espacios fisicos en Madrid 15-24 Dic",
            "notes": "Barrio de las Letras, Malasana, Lavapies.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f3",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "c12",
            "text": "Cena con 5 potenciales socios fundadores",
            "notes": "Madrid presencial = confianza.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f3",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "c13",
            "text": "10 socios fundadores con interes firme",
            "notes": "Meta: 50% del target antes de fin de ano.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f3",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "c14",
            "text": "Plan de obra y licencias para espacio 100-200 m2",
            "notes": "Presupuesto con 3 proveedores.",
            "completed": false,
            "empresaId": "conclart",
            "faseId": "c-f3",
            "dueDateLabel": "Nov – Dic 24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "c1",
        "title": "Comunidad digital CONCLART",
        "steps": [
          {
            "num": 1,
            "text": "Manifiesto: 1000 palabras sobre por que Madrid necesita un club cultural iberoamericano privado."
          },
          {
            "num": 2,
            "text": "Substack: Newsletter mensual. Ensayos culturales iberoamericanos."
          },
          {
            "num": 3,
            "text": "@conclart Instagram: Frases escritores, fragmentos ensayos, fotos culturales Madrid."
          },
          {
            "num": 4,
            "text": "Meta 2027: 1000 suscriptores newsletter + 3000 seguidores IG."
          },
          {
            "num": 5,
            "text": "Dic Madrid: Barrio de las Letras, Malasana, Lavapies. Espacios 100-200 m2."
          }
        ],
        "note": "CONCLART se construye en 2027. Se inaugura en 2029."
      },
      {
        "id": "c2",
        "title": "Primeros 20 socios fundadores",
        "steps": [
          {
            "num": 1,
            "text": "Perfil: Latinoamericanos en Espana con poder adquisitivo + pasion cultural."
          },
          {
            "num": 2,
            "text": "Donde: LinkedIn, Galerias iberoamericanas, Casa de America Madrid, Presentaciones libros."
          },
          {
            "num": 3,
            "text": "Pitch: \"CONCLART: primer club cultural privado iberoamericano Madrid. 20 socios fundadores. 2000 EUR/ano.\""
          },
          {
            "num": 4,
            "text": "Capital: 20 socios x 2000 EUR = 40000 EUR. Sin deuda, sin inversores."
          },
          {
            "num": 5,
            "text": "Airtable: Nombre, Profesion, Pais, Canal, Estado."
          }
        ],
        "note": "La admision es el producto mas importante de CONCLART."
      }
    ]
  },
  {
    "id": "wopress",
    "nombre": "WO! Press",
    "color": "#D97706",
    "tag": "Media tech - Newsletter + video",
    "tagline": "Luzu TV meets noticias globales - Contenido que importa",
    "capital": "$80",
    "m3": "$400/mes",
    "m6": "$1,200/mes",
    "kpis": [
      {
        "label": "Newsletter subs",
        "value": "500",
        "description": "Meta mes 3"
      },
      {
        "label": "YouTube views",
        "value": "10,000",
        "description": "Acumulados mes 3"
      },
      {
        "label": "TikTok followers",
        "value": "2,000",
        "description": "Meta mes 3"
      },
      {
        "label": "Branded content",
        "value": "$500-1,000",
        "description": "Primer contrato mes 4"
      }
    ],
    "goals": [
      {
        "text": "Identidad visual WO! Press lista"
      },
      {
        "text": "3 episodios piloto grabados"
      },
      {
        "text": "Newsletter semanal con 100 suscriptores"
      },
      {
        "text": "Primer contrato branded content"
      }
    ],
    "tips": [
      {
        "text": "La identidad visual es el 50% de la percepcion de profesionalidad."
      },
      {
        "text": "La newsletter es el unico activo digital que realmente posees."
      },
      {
        "text": "Subir a YouTube no listado. Compartir solo con feedbackers de confianza."
      }
    ],
    "fases": [
      {
        "id": "wp-f1",
        "title": "Ene-Feb: Identidad y Piloto",
        "period": "Ene 11 – Feb 7",
        "tasks": [
          {
            "id": "wp1",
            "text": "Identidad visual WO! Press",
            "notes": "Cobre, negro, blanco, dorado.",
            "completed": false,
            "guide": "wp1",
            "empresaId": "wopress",
            "faseId": "wp-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "wp2",
            "text": "Grabar 3 episodios piloto",
            "notes": "WO! Amanece, La Historia Detras, WO! Cierra.",
            "completed": false,
            "guide": "wp2",
            "empresaId": "wopress",
            "faseId": "wp-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "wp3",
            "text": "Lanzar newsletter semanal en Substack",
            "notes": "\"Lo que no te contaron\".",
            "completed": false,
            "guide": "wp3",
            "empresaId": "wopress",
            "faseId": "wp-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "wp4",
            "text": "3 articulos pre-escritos antes de lanzar",
            "notes": "1500-2000 palabras cada uno.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          },
          {
            "id": "wp5",
            "text": "Instagram @wopress con 9 posts",
            "notes": "Frases, clips, detras de camaras.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f1",
            "dueDateLabel": "Ene 11 – Feb 7"
          }
        ]
      },
      {
        "id": "wp-f2",
        "title": "Feb-Mar: Lanzamiento",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "wp6",
            "text": "Desplegar demo WO! Intelligence",
            "notes": "Hilo de X demostrando 6 agentes IA.",
            "completed": false,
            "guide": "wp6",
            "empresaId": "wopress",
            "faseId": "wp-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "wp7",
            "text": "Lanzamiento oficial WO! Amanece",
            "notes": "TikTok + YouTube + Reels.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "wp8",
            "text": "Primera newsletter enviada",
            "notes": "Jueves 8am. Consistencia > perfeccion.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "wp9",
            "text": "5 videos TikTok de clips de episodios",
            "notes": "Edicion rapida, hooks fuertes.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "wp10",
            "text": "Primeros 100 suscriptores newsletter",
            "notes": "Compartir en X/LinkedIn.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f2",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "wp-f3",
        "title": "Mar-Abr: Crecimiento",
        "period": "Mar 8 – Abr 30",
        "tasks": [
          {
            "id": "wp11",
            "text": "500 suscriptores newsletter",
            "notes": "Collabs con otros newsletters.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "wp12",
            "text": "10,000 views YouTube acumulados",
            "notes": "SEO + TikTok como funnel.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "wp13",
            "text": "Primer pitch de branded content",
            "notes": "Demo WO! Intelligence como lead magnet.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "wp14",
            "text": "2 episodios de La Historia Detras",
            "notes": "Temas de fondo investigados.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f3",
            "dueDateLabel": "Mar 8 – Abr 30"
          }
        ]
      },
      {
        "id": "wp-f4",
        "title": "Nov-Dic: Madrid",
        "period": "Nov – Dic 24",
        "madrid": true,
        "tasks": [
          {
            "id": "wp15",
            "text": "Grabar episodios en locaciones madrilenas",
            "notes": "Puerta del Sol, Retiro, Malasana.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "wp16",
            "text": "Contactar 5 marcas para branded content",
            "notes": "Pitch: contenido que importa.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f4",
            "dueDateLabel": "Nov – Dic 24"
          },
          {
            "id": "wp17",
            "text": "Primer contrato branded content $500-1000",
            "notes": "WO! Intelligence como diferenciador.",
            "completed": false,
            "empresaId": "wopress",
            "faseId": "wp-f4",
            "dueDateLabel": "Nov – Dic 24"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "wp1",
        "title": "Identidad visual WO! Press",
        "steps": [
          {
            "num": 1,
            "text": "Concepto: Luzu TV meets noticias globales. Energia, juventud, seriedad cuando cuenta."
          },
          {
            "num": 2,
            "text": "Paleta: Cobre #B87333, negro mate, blanco roto, acento dorado suave."
          },
          {
            "num": 3,
            "text": "Tipografia: Titulos: Bebas Neue. Cuerpo: Inter o Roboto."
          },
          {
            "num": 4,
            "text": "Logo: WO! en bold + icono de ondas/sonido. Canva Pro o Fiverr $50."
          },
          {
            "num": 5,
            "text": "Motion: Identidad animada de 3 seg para videos."
          }
        ],
        "note": "La identidad visual es el 50% de la percepcion de profesionalidad."
      },
      {
        "id": "wp2",
        "title": "Grabar 3 episodios piloto",
        "steps": [
          {
            "num": 1,
            "text": "Equipo minimo: iPhone 13+, tripode, 2 focos LED, AirPods como microfono."
          },
          {
            "num": 2,
            "text": "WO! Amanece: 20 min. Noticias del dia, tono fresco, sin amarillismo."
          },
          {
            "num": 3,
            "text": "La Historia Detras: 30 min. Tema de fondo investigado. 3 fuentes minimo."
          },
          {
            "num": 4,
            "text": "WO! Cierra: 15 min. Resumen + entrevista corta. Lunes o viernes."
          },
          {
            "num": 5,
            "text": "Edicion: CapCut. Subtitulos automaticos. Musica de epidemicsound.com."
          }
        ],
        "note": "Subir a YouTube no listado. Compartir solo con feedbackers de confianza."
      },
      {
        "id": "wp3",
        "title": "Lanzar newsletter semanal",
        "steps": [
          {
            "num": 1,
            "text": "Plataforma: Substack (gratis) o Beehiiv (mejor analytics)."
          },
          {
            "num": 2,
            "text": "Nombre: \"Lo que no te contaron\". Tono: insider, riguroso, entretenido."
          },
          {
            "num": 3,
            "text": "Frecuencia: 1 articulo de fondo semanal. Jueves 8am."
          },
          {
            "num": 4,
            "text": "Contenido inicial: 3 articulos pre-escritos antes de lanzar. 1500-2000 palabras."
          },
          {
            "num": 5,
            "text": "Growth: Compartir en X/LinkedIn. Collabs. Sin ads pagados inicialmente."
          }
        ],
        "note": "La newsletter es el unico activo digital que realmente posees."
      },
      {
        "id": "wp6",
        "title": "Desplegar demo WO! Intelligence",
        "steps": [
          {
            "num": 1,
            "text": "Concepto: Hilo de X demostrando como 6 agentes IA operan el backend de WO! Press."
          },
          {
            "num": 2,
            "text": "Formato: 10-15 tweets. Screenshots del sistema. Video corto de 60 seg."
          },
          {
            "num": 3,
            "text": "Verificacion: Si la cuenta no esta verificada, usar imagenes y texto puro."
          },
          {
            "num": 4,
            "text": "CTA: \"Esto es como operamos WO! Press. Si quieres esta inteligencia para tu empresa, DM.\""
          },
          {
            "num": 5,
            "text": "Timing: Publicar martes o miercoles 9am ET. Maxima visibilidad."
          }
        ],
        "note": "La demo de WO! Intelligence es el mejor lead magnet para branded content."
      }
    ]
  },
  {
    "id": "ecom",
    "nombre": "E-Commerce & IA",
    "color": "#06B6D4",
    "tag": "Tres motores de ingreso",
    "tagline": "Dropshipping + Kit IA para PYMEs + Consultoria IA - Ingresos diversificados",
    "capital": "$130",
    "m3": "$600/mes",
    "m6": "$1,200/mes",
    "kpis": [
      {
        "label": "Nicho dropshipping",
        "value": "Mascotas premium",
        "description": "Margen 25-40%"
      },
      {
        "label": "Kit IA PYMEs",
        "value": "$29-49",
        "description": "Precio producto digital"
      },
      {
        "label": "Consultoria IA",
        "value": "$150-500/hora",
        "description": "Tarifa por hora"
      },
      {
        "label": "Meta Mes 6",
        "value": "$1,200/mes",
        "description": "Ingreso combinado 3 ejes"
      }
    ],
    "goals": [
      {
        "text": "Tienda dropshipping activa con 10 productos antes del 15 de marzo 2027"
      },
      {
        "text": "Kit IA para PYMEs publicado en Hotmart antes del 15 de marzo 2027"
      },
      {
        "text": "1er cliente de consultoria IA cerrado antes de abril 2027"
      },
      {
        "text": "Explorar Amazon FBA desde Espana en el segundo semestre 2027"
      }
    ],
    "tips": [
      {
        "text": "Nicho > Producto. Mascotas premium tiene demanda alta y margen real."
      },
      {
        "text": "El Kit IA se vende mientras duermes. Es el activo mas escalable de los tres ejes."
      },
      {
        "text": "La consultoria IA cierra rapido si el pitch es un caso de uso, no una lista de servicios."
      }
    ],
    "fases": [
      {
        "id": "ecom-f1",
        "title": "Semana 1-2: Validación y Setup",
        "period": "Ene 11–24",
        "tasks": [
          {
            "id": "ecom1",
            "text": "Definir nicho dropshipping: mascotas premium",
            "notes": "Validar demanda con Google Trends y TikTok.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom2",
            "text": "Contactar 3 proveedores dropshipping (AliExpress/CJ)",
            "notes": "Evaluar tiempos de envio y calidad para nicho mascotas.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom3",
            "text": "Esbozar el Kit IA para PYMEs",
            "notes": "Guia 30 paginas + 50 prompts + 10 templates.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom4",
            "text": "Definir 3 servicios de consultoria IA con tarifas",
            "notes": "$150-500/hora segun alcance.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom5",
            "text": "Crear tienda Shopify para dropshipping",
            "notes": "Tema minimalista, checkout optimizado.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          }
        ]
      },
      {
        "id": "ecom-f2",
        "title": "Semana 3-4: Lanzamiento",
        "period": "Ene 25 – Feb 7",
        "tasks": [
          {
            "id": "ecom6",
            "text": "Cargar 10 productos con descripciones persuasivas",
            "notes": "Copy AIDA + fotos mejoradas del proveedor.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom7",
            "text": "Publicar Kit IA para PYMEs en Hotmart",
            "notes": "Precio $29-49, pagina de venta simple.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom8",
            "text": "3 posts en LinkedIn ofreciendo consultoria IA",
            "notes": "Casos de uso reales, no lista de servicios.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom9",
            "text": "Configurar Ads dropshipping (presupuesto $5/dia)",
            "notes": "Audiencia interesada en mascotas.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          }
        ]
      },
      {
        "id": "ecom-f3",
        "title": "Feb-Mar: Primeras Ventas",
        "period": "Feb 8 – Mar 7",
        "tasks": [
          {
            "id": "ecom10",
            "text": "1a venta dropshipping",
            "notes": "ROAS mayor a 2 escalar, ROAS menor a 1 pausar.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "ecom11",
            "text": "1as ventas del Kit IA",
            "notes": "Compartir en grupos de PYMEs y LinkedIn.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          },
          {
            "id": "ecom12",
            "text": "1er cliente de consultoria IA cerrado",
            "notes": "Reunion + propuesta concreta.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 7"
          }
        ]
      },
      {
        "id": "ecom-f4",
        "title": "Mar-Abr: Escala",
        "period": "Mar 8 – Abr 30",
        "tasks": [
          {
            "id": "ecom13",
            "text": "Evaluar Amazon FBA desde Espana",
            "notes": "Objetivo: segundo semestre 2027.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "ecom14",
            "text": "Duplicar productos ganadores en dropshipping",
            "notes": "Pausar los que no venden.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Mar 8 – Abr 30"
          },
          {
            "id": "ecom15",
            "text": "2do y 3er cliente de consultoria IA",
            "notes": "Referidos del primer cliente.",
            "completed": false,
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Mar 8 – Abr 30"
          }
        ]
      }
    ]
  }
];
