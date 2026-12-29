# AUREA Digital Office (v3.0)

Panel ejecutivo de operaciones para el holding **AUREA Enterprises** (7 empresas), reconstruido en **Vite + React + TypeScript** y realineado al arranque operativo del **11 de enero de 2027**.

## Mejoras clave v3.0
- **Peso reducido >12x:** de `4.5 MB` (un solo HTML con favicons base64 duplicados) a un bundle modular de ~`380 KB` (~`92 KB` gzip).
- **Cronograma 2027 realineado desde el 11 de enero de 2027** (reactivación del comercio global) hasta la **Misión Madrid Presencial (15–24 Dic 2027)**.
- **Seguridad en sincronización:** la Gemini API key permanece exclusivamente en `localStorage` y se excluye automáticamente del payload enviado a Supabase (`src/services/sync.ts`).
- **Agente AUREA IA mejorado:** 3 modelos Gemini válidos (`gemini-2.5-flash`, `gemini-2.5-flash-lite`, `gemini-2.5-pro`), memoria conversacional, contexto dinámico en vivo (fechas, avance real, KPIs, notas), streaming SSE con buffer seguro y formato Markdown.
- **Nuevas funcionalidades:** KPIs editables (holding y por empresa), creación y eliminación de tareas personalizadas, `Deshacer` nativo con toast, búsqueda rápida `⌘K` / `Ctrl+K` y navegación móvil nativa con barra inferior.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
```

El sitio en producción se publica en `https://elgeraldop.github.io/aurea-dashboard/` desde la rama `gh-pages`.
