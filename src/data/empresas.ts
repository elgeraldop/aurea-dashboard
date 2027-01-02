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
    "id": "ecom",
    "label": "E-Commerce & IA Cashflow",
    "current": "$0",
    "target": "$5,000/mes",
    "targetNumeric": 5000,
    "unit": "USD",
    "color": "#06B6D4"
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
      },
      {
        "text": "Potenciador IA (#31 GEO + #34 Radar): añade Visibilidad en respuestas de IA (ChatGPT/Gemini/Perplexity) y reporte semanal de competencia España–Latam dentro de tus retainers para justificar tickets de EUR 2K–5K/mes."
      },
      {
        "text": "Potenciador IA (#37 Marca CEO + #15/#17): ofrece ghostwriting directivo (1 entrevista de 30 min/mes → LinkedIn con voz real del CEO) y usa prospección personalizada + propuestas en 1 hora para multiplicar cierres."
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
      },
      {
        "text": "Potenciador IA (#73 Anuncios de pisos): ofrece gratis amueblado virtual (aclarando que es simulado) y textos optimizados con IA como imán para captar tus primeros propietarios en Madrid."
      },
      {
        "text": "Potenciador IA (#12/#78 Bot 24/7): automatiza la respuesta inmediata por WhatsApp a leads de Idealista y consultas de inquilinos para eliminar el desfase horario Venezuela–Madrid."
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
      },
      {
        "text": "Potenciador IA (#30/#51 + #71 Horeca): produce fotos y videos de lujo sin rodaje para La Caja GLACE y usa herramientas IA para restaurantes (carta multilingüe/reseñas) como puerta de entrada B2B en el Barrio de Salamanca."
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
      },
      {
        "text": "Potenciador IA (#54 Libro de vida familiar — diáspora): línea futura de alto margen ($120–$250 en print-on-demand) entrevistando a padres/abuelos y restaurando fotos con IA para familias latinoamericanas en EE.UU. y España."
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
      },
      {
        "text": "Potenciador IA (#61 Talleres de IA creativa): monetiza la comunidad online y en Madrid (Jun/Dic) con talleres prácticos de IA para equipos creativos y marcas meses antes de alquilar espacio físico."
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
      },
      {
        "text": "Potenciador IA (#26/#28/#24 WO! Intelligence): convierte cada entrevista en 10 formatos (newsletter, hilo, clips, carrusel), dobla a inglés/español con IA y ofrece producción de podcasts corporativos B2B a marcas España–Latam."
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
    "tag": "Motor de Liquidez & Independencia Financiera",
    "tagline": "Dropshipping 5 Mercados (CO · PA · PY · SV · USA) + Activos Digitales IA + Automatización Comercial",
    "capital": "$200–$350",
    "m3": "$2,000/mes neto",
    "m6": "$5,000/mes neto",
    "meta1": "$36,000/año",
    "kpis": [
      {
        "label": "Ingreso Neto Mensual",
        "value": "$0",
        "description": "Meta M3: $2,000 · M6: $5,000/mes"
      },
      {
        "label": "Mercados Activos",
        "value": "0 / 5",
        "description": "CO · PA · PY · SV · USA (3 Olas)"
      },
      {
        "label": "ROAS / Conversión",
        "value": "--",
        "description": "Meta: ROAS ≥ 2.5x · Prepago 100%"
      },
      {
        "label": "Margen Neto Unitario",
        "value": "--",
        "description": "Regla CFO 3x–4x · Neto 25%–35%"
      }
    ],
    "goals": [
      {
        "text": "Ola 1 (Ene 11 – Feb 7): Activar Dropshipping Prepago en USD hacia los 3 mercados dolarizados (EE.UU. Hispano · Panamá · El Salvador) con CJ US / Zendrop / AutoDS y cobro vía PayPal (tarjetas) + Binance Pay USDT."
      },
      {
        "text": "Ola 2 (Feb 8 – Mar 31): Expandir los 1–2 ganadores validados a Colombia y Paraguay (checkout prepago USD + WhatsApp asistido + 3PL/proveedor directo sin Dropi) alcanzando $1,500–$2,000/mes neto."
      },
      {
        "text": "Ola 3 (Abr 1 – Jun 30): Activar infraestructura bancaria sin bloqueos por residencia (Panamá/PagueloFacil y/o España vía Ley 14/2013 en junio → Stripe + Shopify Payments) para escalar EE.UU. y marca propia a $5,000/mes."
      },
      {
        "text": "Eje IA (Margen 90%): Lanzar Kit IA Comercial & E-Commerce ($29–$49 en Hotmart/Whop) y cerrar 2–3 Packs de Automatización WhatsApp/Creativos IA ($300–$800) para inyectar capital a Ads."
      },
      {
        "text": "Tesorería 50/30/20: 50% reinversión Ads/escala, 30% independencia financiera personal de Geraldo y 20% reserva Holding AUREA (Madrid Jun & Dic)."
      }
    ],
    "tips": [
      {
        "text": "Adiós mascotas, motos y Dropi: opera modelo Prepago en USD (cobras ANTES de despachar, 0% devoluciones contraentrega) en 3 nichos de alto margen (3.5x–4x): Estética Tech sin líquidos, Alivio del Dolor/Descanso y Smart Home Compacto."
      },
      {
        "text": "Regla CFO 3x–4x obligatoria: Costo producto + envío ≤ 28–30% del PVP; CPA objetivo ≤ 25% PVP; comisiones pasarela ~5–6%; Margen neto real objetivo 25%–35% sin pérdidas por devoluciones."
      },
      {
        "text": "Atajo rentable en EE.UU.: ataca primero al mercado hispano de EE.UU. (Florida, Texas, California, NY). Pagan tickets de $49–$89 en USD con CPMs 30–40% más baratos que el mercado anglo y despacho en 2–5 días desde bodegas USA."
      },
      {
        "text": "Método Creative-First + Bundles 1x/2x/3x + WhatsApp Concierge: testea 5 hooks visuales en 3s, ofrece Pack 2x (-25% + envío gratis) para subir el ticket +30% y recupera carritos abandonados por WhatsApp en <10 min."
      },
      {
        "text": "Tu ventaja bancaria real (Banesco Panamá + Binance): pagas Shopify, Meta Ads y proveedores con tu tarjeta Banesco Panamá (cero rechazos), cobras con PagueloFacil → Banesco Panamá, Binance Pay (USDT) y PayPal Business, y evitas Mercury/Relay/Wise mientras residas en Venezuela."
      },
      {
        "text": "Potenciadores IA de conversión y caja (#40 + #36 + #21/#30/#38): usa una landing por ángulo de anuncio (#36) y videos UGC sin rodaje (#21/#30) en tu tienda; y regala la Auditoría móvil de ventas perdidas en 5 min (#40) para cerrar Packs IA ($300–$800) + retención mensual en Email/WhatsApp (#18/#38)."
      }
    ],
    "fases": [
      {
        "id": "ecom-f1",
        "title": "Ola 1 · Sem 1–2: Setup Prepago USD (EE.UU. Hispano · PA · SV)",
        "period": "Ene 11–24",
        "urgent": true,
        "tasks": [
          {
            "id": "ecom1",
            "text": "Seleccionar 3 productos ganadores (1 por nicho: Estética Tech, Alivio/Descanso, Smart Home)",
            "notes": "Aplicar filtro CFO Regla 3x–4x: costo + envío ≤ 28–30% PVP, ticket $45–$79, stock verificado en bodega USA (2–5 días), sin líquidos ni trámites FDA.",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "ecom-g1",
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom2",
            "text": "Conectar circuito financiero Banesco Panamá + Binance + PagueloFacil + PayPal y bodegas USA (CJ/Zendrop)",
            "notes": "Pagar Shopify y Meta Ads con tarjeta Banesco Panamá; activar PagueloFacil (retiro $1 a Banesco Panamá), Binance Pay (USDT) y PayPal Business (usar saldo PayPal directo para pagar CJ/Zendrop sin perder en retiros).",
            "urgent": true,
            "hoy": true,
            "completed": false,
            "guide": "ecom-g2",
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom3",
            "text": "Montar tienda Shopify en USD + 3 landings One-Product con Bundles 1x/2x/3x y Meta Pixel/CAPI",
            "notes": "Configurar oferta escalonada (1x normal, 2x -25% + envío gratis [Más Vendido], 3x -35%), sellos de envío rápido 2–5 días USA / 5–9 días PA-SV y garantía 30 días.",
            "urgent": true,
            "completed": false,
            "guide": "ecom-g3",
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom4",
            "text": "Configurar Bot WhatsApp Concierge: cierre asistido, recuperación de carritos (<10 min) y upsell",
            "notes": "En clientes de Panamá, El Salvador y EE.UU. hispano, responder dudas y rescatar carritos por WhatsApp sube la conversión +25% y permite cerrar pagos por link PagueloFacil o Binance Pay USDT.",
            "completed": false,
            "guide": "ecom-g3",
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          },
          {
            "id": "ecom5",
            "text": "Empaquetar oferta relámpago de Automatización IA ($300–$800) y guion del Kit IA Comercial ($29–$49)",
            "notes": "Cash inmediato (margen 90%) cobrado directo a tu Banesco Panamá o Binance (USDT) para fondear tus primeros testeos de Ads sin tocar ahorros personales.",
            "completed": false,
            "guide": "ecom-g5",
            "empresaId": "ecom",
            "faseId": "ecom-f1",
            "dueDateLabel": "Ene 11–24"
          }
        ]
      },
      {
        "id": "ecom-f2",
        "title": "Ola 1 · Sem 3–4: Lanzamiento Ads (USA Hispano · PA · SV) & Cashflow",
        "period": "Ene 25 – Feb 7",
        "tasks": [
          {
            "id": "ecom6",
            "text": "Producir 5 variaciones creativas UGC/IA (hooks 3s) en español neutro por producto ganador",
            "notes": "Usar plantilla 'Guion Video UGC E-Com' del Generador: 0–3s dolor/interrupción visual, 3–12s demo real, 12–22s envío rápido + garantía, 22–30s Pack 2x.",
            "urgent": true,
            "completed": false,
            "guide": "ecom-g3",
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom7",
            "text": "Lanzar campañas de testeo Meta Ads hacia EE.UU. Hispano, Panamá y El Salvador ($12–$15/día ABO)",
            "notes": "Tres mercados 100% dolarizados desde el Día 1. Dejar que el creativo filtre la audiencia y medir CTR ≥ 1.5%, pagos iniciados y CPA real.",
            "urgent": true,
            "completed": false,
            "guide": "ecom-g4",
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom8",
            "text": "Publicar Kit IA Comercial & E-Commerce ($29–$49) en Hotmart / Whop",
            "notes": "Activo digital margen 90%: 50 prompts de ventas + calculadora CFO 3x + scripts de WhatsApp Concierge y anuncios UGC.",
            "completed": false,
            "guide": "ecom-g5",
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          },
          {
            "id": "ecom9",
            "text": "Aplicar auditoría Kill/Scale a las 72h y ejecutar primer reparto 50/30/20 (Banesco Panamá / Binance)",
            "notes": "Matar anuncios con gasto = 1x PVP sin venta o CTR < 1.2%; escalar +25% cada 48h los ganadores con ROAS ≥ 2.5x. (Opcional: testear creativos en VE con Dropanas sin gastar USD).",
            "completed": false,
            "guide": "ecom-g4",
            "empresaId": "ecom",
            "faseId": "ecom-f2",
            "dueDateLabel": "Ene 25 – Feb 7"
          }
        ]
      },
      {
        "id": "ecom-f3",
        "title": "Ola 2 · Feb–Mar: Expansión Colombia + Paraguay ($1.5K–$2K/mes)",
        "period": "Feb 8 – Mar 31",
        "tasks": [
          {
            "id": "ecom10",
            "text": "Expandir producto(s) ganador(es) a Colombia (Prepago USD + WhatsApp asistido / 3PL directo)",
            "notes": "Sin Dropi: cobrar por adelantado vía PagueloFacil/PayPal (tarjetas) + Binance Pay USDT con envío express, o conectar bodega mayorista/3PL directo en Bogotá/Medellín al validar volumen.",
            "completed": false,
            "guide": "ecom-g2",
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 31"
          },
          {
            "id": "ecom11",
            "text": "Abrir mercado Paraguay (baja competencia: envío directo/courier Miami–Asunción + pago prepago/USDT)",
            "notes": "Paraguay tiene CPMs mínimos y altísima adopción de compras online con casillero/courier desde Miami; ofrecer envío directo o entrega a casillero USA del cliente.",
            "completed": false,
            "guide": "ecom-g2",
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 31"
          },
          {
            "id": "ecom12",
            "text": "Cerrar 1er–2do cliente de Automatización IA para comercios ($300–$800 c/u)",
            "notes": "Usar tu propia tienda y Bot WhatsApp Concierge como caso de estudio en vivo; cobrar en Banesco Panamá o Binance y destinar 70% a escalar Ads ganadores.",
            "completed": false,
            "guide": "ecom-g5",
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 31"
          },
          {
            "id": "ecom16",
            "text": "Estabilizar $1,500–$2,000/mes netos combinados y activar reparto semanal 50/30/20",
            "notes": "Hito de independencia financiera base: bajar tu 30% por Binance P2P solo al usarlo, y acumular 50% Ads + 20% reserva Madrid en Banesco Panamá / USDT.",
            "completed": false,
            "guide": "ecom-g4",
            "empresaId": "ecom",
            "faseId": "ecom-f3",
            "dueDateLabel": "Feb 8 – Mar 31"
          }
        ]
      },
      {
        "id": "ecom-f4",
        "title": "Ola 3 · Abr–Jun: Escala Pasarelas (Tilopay/Stripe ES) + Marca Propia ($5K/mes)",
        "period": "Abr 1 – Jun 30",
        "tasks": [
          {
            "id": "ecom13",
            "text": "Ampliar límites en Panamá (PagueloFacil/Tilopay a Banesco Panamá) y activar Stripe España (Ley 14/2013)",
            "notes": "PagueloFacil persona natural inicia en $500/mes; al superar volumen ampliar límite o conectar Tilopay en Panamá, y en junio activar Stripe Europa + Shopify Payments con tu residencia española.",
            "completed": false,
            "guide": "ecom-g2",
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Abr 1 – Jun 30"
          },
          {
            "id": "ecom14",
            "text": "Escalar mercado anglo e hispano en EE.UU. con inventario en bodega 3PL local (envío 2–4 días)",
            "notes": "Mantener despacho 100% desde bodegas dentro de EE.UU. (CJ US / Zendrop US / 3PL Miami) para evitar aranceles a paquetes chinos y sostener tickets $59–$89.",
            "completed": false,
            "guide": "ecom-g2",
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Abr 1 – Jun 30"
          },
          {
            "id": "ecom15",
            "text": "Escalar tráfico en 5 mercados con Meta Reels + TikTok UGC y retargeting dinámico",
            "notes": "Rotar 3 nuevos ángulos creativos cada 14 días para vencer la fatiga publicitaria y sostener ROAS ≥ 2.5x–3.0x.",
            "completed": false,
            "guide": "ecom-g3",
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Abr 1 – Jun 30"
          },
          {
            "id": "ecom17",
            "text": "Convertir el #1 ganador de 5 mercados en marca propia (packaging personalizado + email/WhatsApp recompra)",
            "notes": "Pasar de producto viral a activo de marca con LTV 2x mediante flujos post-compra y producto complementario.",
            "completed": false,
            "guide": "ecom-g1",
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Abr 1 – Jun 30"
          },
          {
            "id": "ecom18",
            "text": "Consolidar $5,000/mes netos antes del Viaje Exploratorio a Madrid (15 Jun) y evaluar Amazon FBA S2",
            "notes": "E-Commerce & IA financia tu dedicación 100% al Holding AUREA y respalda tu expansión europea en junio y diciembre.",
            "completed": false,
            "guide": "ecom-g4",
            "empresaId": "ecom",
            "faseId": "ecom-f4",
            "dueDateLabel": "Abr 1 – Jun 30"
          }
        ]
      }
    ],
    "guides": [
      {
        "id": "ecom-g1",
        "title": "Matriz de 3 Nichos Ganadores y Filtro Financiero 3x (2027)",
        "steps": [
          {
            "num": 1,
            "text": "POR QUÉ SALIMOS DE MASCOTAS Y MOTOS: Mascotas baratas tienen márgenes comprimidos y guerra de precios; accesorios de moto tienen tallas/compatibilidad técnica que generan reclamos. En 2027 priorizamos problemas universales de alto valor percibido, cero tallas y pago anticipado."
          },
          {
            "num": 2,
            "text": "NICHO #1 — ESTÉTICA FACIAL, CAPILAR & BIENESTAR TECH (sin cremas/líquidos): Masajeadores faciales EMS/microcorriente, cepillos capilares con luz/masaje, terapia LED portátil, rizadores inalámbricos. Costo $9–$16 → PVP $45–$69 (markup 3.5x–4x). Impacto visual inmediato en 3 segundos y sin permisos sanitarios de cosméticos líquidos."
          },
          {
            "num": 3,
            "text": "NICHO #2 — ERGONOMÍA, DESCANSO & ALIVIO DEL DOLOR: Almohadas cervicales ortopédicas de espuma viscoelástica, masajeadores térmicos lumbares/cervicales portátiles, correctores posturales inteligentes, rodilleras térmicas recargables. Compra emocional de necesidad real = altísima conversión incluso en pago adelantado."
          },
          {
            "num": 4,
            "text": "NICHO #3 — SMART HOME COMPACTO & TECH-LIFESTYLE: Mini proyectores HD portátiles, lámparas LED magnéticas con sensor, difusores/humidificadores minimalistas de llama, soportes/baterías MagSafe 3-en-1. Altísima viralidad en EE.UU., Panamá y El Salvador, y fácil venta en Pack 2x."
          },
          {
            "num": 5,
            "text": "FILTRO CFO OBLIGATORIO (5 CHECKS): (a) Costo + envío ≤ 28–30% del PVP; (b) PVP entre $45 y $79 (EE.UU./PA/SV) o $39–$65 (CO/PY); (c) Stock real en bodega USA (<1.2 kg, no frágil); (d) Demostrable sin audio en 3 segundos; (e) Mínimo 15 anuncios activos en Meta Ad Library o TikTok Creative Center con >14 días corriendo."
          }
        ],
        "note": "Si un producto no pasa los 5 checks del Filtro CFO, no se testea. La rentabilidad se protege antes de gastar el primer dólar en publicidad."
      },
      {
        "id": "ecom-g2",
        "title": "Circuito Real Banesco Panamá + Binance para 5 Mercados (Sin Dropi)",
        "steps": [
          {
            "num": 1,
            "text": "TU STACK BANCARIO ACTIVO (CERO BLOQUEOS): Ya tienes Banesco Panamá y Binance. Con tu tarjeta Visa/Mastercard de Banesco Panamá pagas Shopify, Meta Ads, TikTok Ads y proveedores USA sin rechazos de tarjetas virtuales. Evitamos Dropi y Mercury/Relay/Wise (restringidos para residentes VE)."
          },
          {
            "num": 2,
            "text": "3 CANALES DE COBRO EN TU TIENDA SHOPIFY USD: (A) PagueloFacil Panamá (sin mensualidad, acepta Visa/Mastercard locales e internacionales + Nequi/Clave/Yappy/Cripto, retiras directo a tu Banesco Panamá por $1 + ITBMS; persona natural arranca en $500/mes y luego amplías límite o sumas Tilopay); (B) Binance Pay (USDT) con 0% contracargos, ideal para El Salvador, Panamá, Colombia y Paraguay; (C) PayPal Business para tarjetas/PayPal en EE.UU. — truco CFO: usas el saldo PayPal directamente para pagar a CJ Dropshipping / Zendrop sin perder dinero en retiros."
          },
          {
            "num": 3,
            "text": "OLA 1 — 3 MERCADOS DOLARIZADOS (Ene 11 – Feb 7: EE.UU. Hispano · Panamá · El Salvador): Modelo PREPAGO USD (cobras ANTES de despachar, 0% pérdidas por devoluciones COD). Proveedores con bodega en EE.UU.: CJ Dropshipping US Warehouse, Zendrop US o AutoDS US (entrega 2–5 días en EE.UU. y 5–9 días vía envío express/casillero Miami a Panamá y El Salvador). En EE.UU. ataca primero al público hispano (FL, TX, CA, NY): CPMs 30–40% menores con tickets de $49–$89."
          },
          {
            "num": 4,
            "text": "OLA 2 — COLOMBIA + PARAGUAY (Feb 8 – Mar 31): Clona tus ganadores validados de Ola 1 con el mismo checkout prepago USD (PagueloFacil/PayPal tarjetas + Binance Pay USDT + cierre por WhatsApp Concierge). Solo al superar 10 pedidos/día en un país negocias bodega/3PL directo local sin depender de Dropi."
          },
          {
            "num": 5,
            "text": "OLA 3 — ESCALA SIN TECHO (Abr – Jun): Amplías límites en Panamá (PagueloFacil/Tilopay hacia Banesco Panamá) y, con tu Viaje Exploratorio a Madrid (15–24 Jun · Ley 14/2013), activas Stripe Europa + Shopify Payments 100% legal para escalar EE.UU. y Europa a $5,000+/mes. (Opcional lab en VE sin gastar USD: Dropanas)."
          }
        ],
        "note": "Con Banesco Panamá + Binance + PayPal pagando directo al proveedor, tu circuito financiero tiene fuga mínima de comisiones desde el día 1."
      },
      {
        "id": "ecom-g3",
        "title": "Método Creative-First + Landing por Anuncio (#36) + WhatsApp Concierge",
        "steps": [
          {
            "num": 1,
            "text": "ESTUDIO UGC & VÍDEOS SIN RODAJE (#21 / #30 / #32): Antes de diseñar logos, produce con IA 5 ángulos creativos de 25–35s por producto (dolor en 3s, antes/después, unboxing celular, comparativa, garantía 30 días) + fotos de catálogo y escenas de producto sin rodaje (#51) para testear ganchos más rápido que nadie."
          },
          {
            "num": 2,
            "text": "UNA PÁGINA DE VENTA POR ANUNCIO (#36): No mandes todos los ángulos a una portada genérica. Duplica tu landing one-product y adapta el titular y GIF inicial al ángulo exacto de cada anuncio ganador (ej. ángulo dolor cervical vs. ángulo descanso profundo) + sellos (Tarjeta/PayPal/USDT · 2–5 días USA · Garantía 30 días)."
          },
          {
            "num": 3,
            "text": "ARQUITECTURA DE BUNDLES (SUBE EL AOV +30%): Nunca vendas solo 1 unidad. Configura 3 opciones preseleccionadas: 1x Precio Normal ($49) · 2x Pack Ahorro -25% + Envío Prioritario Gratis ($74 — etiqueta 'Más Vendido') · 3x Pack Familiar -35% ($95). Entre 35% y 45% de los compradores elige el Pack 2x."
          },
          {
            "num": 4,
            "text": "WHATSAPP CONCIERGE (<10 MIN) + EMAIL RECOMPRA (#18 / #38): Instala botón de WhatsApp + recuperación automática de carritos y secuencias de email (bienvenida, carrito, recompra). Mensaje clave: 'Hola [Nombre], vi que dejaste tu [Producto] en el carrito. Si prefieres pagar por enlace de tarjeta (PagueloFacil), PayPal o Binance USDT (o envío a tu casillero de Miami), te atiendo directo aquí y te activo 10% extra hoy'."
          },
          {
            "num": 5,
            "text": "CONFIRMACIÓN, TRACKING Y ANÁLISIS DE DEVOLUCIONES (#60): Envía tracking automático por WhatsApp/email al despachar desde bodega USA y revisa cualquier duda/queja frecuente para pulir la ficha y reducir disputas a <0.5%."
          }
        ],
        "note": "Combinar variantes UGC con IA (#21/#32), una landing por ángulo (#36) y WhatsApp + Email (#18/#38) sube el ROAS sin aumentar tu inversión en Meta Ads."
      },
      {
        "id": "ecom-g4",
        "title": "Reglas CFO de Corte/Escala (Kill/Scale) y Tesorería 50/30/20",
        "steps": [
          {
            "num": 1,
            "text": "ECONOMÍA UNITARIA PREPAGO (EJEMPLO PRODUCTO $55 PVP): Costo producto + envío desde bodega USA ($15 = 27%) | CPA publicidad objetivo = $13–$15 (24%–27%) | Comisión pasarela PagueloFacil/PayPal (~$3–$4 = 6%–7%) | Utilidad neta real = $21–$23 por pedido (30%–35% neto). Con solo 3–4 pedidos/día = ~$2,100/mes netos."
          },
          {
            "num": 2,
            "text": "PRESUPUESTO DE TESTEO SEGURO: Asigna $35–$45 totales por producto (3 días a $12–$15/día en ABO con 3–5 creativos) cargados a tu tarjeta Banesco Panamá. Nunca arriesgues más del 15% de tu caja en un solo test."
          },
          {
            "num": 3,
            "text": "REGLA KILL (CORTE SIN EMOCIÓN): Pausa un creativo a las 24h si CTR enlace < 1.2% o CPC duplica el promedio. Pausa el producto completo si gasta 1x PVP sin ventas o 1.5x PVP con CPA > 32% del precio."
          },
          {
            "num": 4,
            "text": "REGLA SCALE (ESCALADO CONTROLADO): Si a las 48–72h tienes ≥ 3 ventas pagadas con CPA ≤ 25% del PVP (o ROAS ≥ 2.5x), sube presupuesto +25% cada 48h, duplica el anuncio ganador a campaña CBO y activa los mercados restantes de tu mapa."
          },
          {
            "num": 5,
            "text": "TESORERÍA 50 / 30 / 20 EN TUS CUENTAS REALES: Cada viernes divide tu utilidad neta real así: 50% Fondo Crecimiento en Banesco Panamá (para Meta Ads, Shopify y escala), 30% Sueldo / Independencia de Geraldo (lo bajas a Bs vía Binance P2P o Wally → Banesco VE solo al usarlo), 20% Reserva Holding AUREA intocable en Banesco Panamá USD / Binance USDT (Madrid Jun & Dic)."
          }
        ],
        "note": "Nunca mezcles el 50% de Ads con tu 30% de gasto personal: Banesco Panamá opera el negocio y Binance P2P entrega tu sueldo limpio cada semana."
      },
      {
        "id": "ecom-g5",
        "title": "Eje IA: Auditoría Gancho (#40) + Kit ($29–$49) + Packs PYMEs ($300–$800)",
        "steps": [
          {
            "num": 1,
            "text": "CABALLO DE TROYA PARA CERRAR EN 48H — AUDITORÍA DE VENTAS PERDIDAS (#40): Entra desde el móvil a la tienda o Instagram de un comercio en Venezuela, Panamá, Colombia o Miami, simula comprar y graba un video de 5 minutos señalando 3 fugas exactas donde pierde ventas. Regálalo (o véndelo en $97 descontables) para cerrar tu paquete de $300–$800 sin fricción."
          },
          {
            "num": 2,
            "text": "PRODUCTO DIGITAL — KIT IA COMERCIAL & E-COMMERCE ($29–$49): Empaqueta en PDF/Notion + video de 15 min: 50 prompts para anuncios UGC (#21/#32), fichas que venden (#52), tu Calculadora CFO 3x y scripts de WhatsApp Concierge (#18). Súbelo a Hotmart y Whop con cobro automático en USD."
          },
          {
            "num": 3,
            "text": "SERVICIO HIGH-TICKET RÁPIDO — PACK AUTOMATIZACIÓN & CONTENIDO IA ($300–$800): Paquete llave en mano en 5 días para tiendas, clínicas estéticas y comercios: Bot WhatsApp de ventas/soporte (#18) + 10 creativos UGC / fotos de catálogo sin rodaje (#21/#30/#51) + fichas optimizadas (#52). Cobro directo a tu Banesco Panamá o Binance (USDT)."
          },
          {
            "num": 4,
            "text": "UPSELL RECURRENTE SIN ESFUERZO ($150–$300/MES): A los clientes que ya cerraste ofréceles mantenimiento mensual con secuencias de Email Marketing (#38), informes automáticos del lunes con ventas/caja (#4) y nuevas variantes de anuncios cada 15 días (#32)."
          },
          {
            "num": 5,
            "text": "SINERGIA CON EL HOLDING: 1 solo cliente de Automatización IA ($500) financia 10–12 testeos de productos en EE.UU./Panamá/El Salvador. Así construyes un flywheel 100% autofinanciado desde el 11 de enero."
          }
        ],
        "note": "Cada sistema IA que construyes para tu propia tienda se convierte en demostración en vivo para vender auditorías (#40), packs ($300–$800) y recurrencia."
      }
    ]
  }
];
