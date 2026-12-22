# PFC Tools · Suite de ingeniería y logística industrial

[![CI](https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran/actions/workflows/ci.yml/badge.svg)](https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/license-MIT-0ea5e9.svg)](LICENSE) [![React](https://img.shields.io/badge/React-19-61dafb.svg)](app/package.json)

**Siete herramientas web en un único espacio de trabajo para el sector eléctrico y logístico.** Proyecto académico full-stack que conecta consulta técnica, entrenamiento de almacén, gestión de incidencias, indicadores, estimación de presupuestos, formación y asistencia documental mediante IA.

[Aplicación publicada (landing)](https://proyecto-pfc-iago-duran.vercel.app/) · [Modo local sin credenciales](#ejecución-local-sin-credenciales) · [Arquitectura](#arquitectura-del-sistema) · [Memoria académica](proyecto-fin-ciclo/00-README.md)

> La aplicación publicada puede requerir una sesión para funciones cloud. El modo local reproducible no necesita credenciales ni datos de producción.

## Qué resuelve

La suite reúne tareas de consulta, planificación y entrenamiento que normalmente se distribuyen en herramientas separadas. Un dashboard central facilita el acceso y muestra información del navegador actual. La IA actúa como apoyo a la documentación y al análisis; los cálculos deterministas y la gestión de datos no dependen de un modelo para existir.

- Interfaz SPA con navegación centralizada, carga perezosa de módulos y tratamiento explícito de estados sin conexión al backend.
- Persistencia local y, con configuración/sesión válidas, persistencia cloud.
- Gateway de IA único con autenticación, modelos permitidos, límites y credenciales de proveedores en servidor.
- Tests unitarios, pruebas E2E, comprobación de tipos y compilación reproducible mediante un lockfile.

![Mapa funcional de los siete módulos y sus fronteras local/cloud](docs/portfolio/architecture.svg)

## Vista real en modo local

Las siguientes capturas pertenecen a la **aplicación compilada y ejecutada localmente** sin Supabase, sin sesión, con un perfil de navegador efímero y datos ficticios. Se bloqueó el tráfico externo y cualquier llamada a `/api/` durante la captura. No son mockups ni datos de una instalación real.

![Dashboard real en modo local, con los siete módulos y actividad exclusiva de este navegador](docs/portfolio/screens/dashboard-local.png)

| KPIs calculados a partir de datos ficticios | Simulador: selección de entrenamiento/evaluación |
|---|---|
| ![Resultados de los seis KPIs calculados localmente](docs/portfolio/screens/kpi-resultado-local.png) | ![Operario demo en simulador local](docs/portfolio/screens/simulador-local.png) |

[Reproducir la captura sin acceso a cloud](docs/portfolio/README.md).


## Los siete módulos

| Módulo | Entrada y resultado | Modo local explícito |
|---|---|---|
| **Fichas técnicas** · `/app/fichas` | Consulta por catálogo, navegación por familias, fichas y enriquecimiento asistido por IA. | Requiere cloud. No inventa datos cuando el catálogo no está disponible. |
| **Simulador de almacén** · `/app/almacen` | Entrenamiento de recepción, ubicación, picking, verificación y expedición; puntuación e incidencias simuladas. | Entrenamiento individual local; sincronización/multijugador y análisis IA requieren cloud. |
| **Incidencias** · `/app/incidencias` | Registro, severidad, estado, seguimiento y exportación; diagnóstico IA opcional. | Registro y seguimiento locales; diagnóstico IA requiere sesión. |
| **KPI logístico** · `/app/kpi` | Cálculo de seis indicadores, objetivos, semáforos, comparación histórica e informes. | Cálculo y datos locales; informe IA requiere sesión. |
| **Presupuestos** · `/app/presupuestos` | Flujo de selección, edición de partidas, IVA, historial y PDF. | Edición y gestión locales; selección de catálogo protegida. |
| **Formación interna** · `/app/formacion` | Matriz empleados/módulos, progreso, alertas y planes de desarrollo. | Gestión local; plan IA requiere sesión. |
| **SONEX** · `/app/sonex` | Asistente técnico con historial y modos de consulta. | Requiere cloud y sesión. |

El **dashboard global** (`/app`) es un acceso transversal, no un octavo módulo. La actividad que muestra procede de `localStorage` y se limita a este navegador (máximo 500 eventos), no a estadísticas globales de usuarios.

## Ejecución local sin credenciales

Requisitos: **Node.js 22 o superior** (CI usa 24), npm y Git. Utiliza el directorio `app/` y su lockfile.

Linux/macOS:

```bash
git clone https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran.git
cd proyecto-pfc-iago-duran/app
npm ci
VITE_SUPABASE_ENABLED=false npm run dev -- --host 127.0.0.1
```

Windows (PowerShell):

```powershell
git clone https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran.git
cd proyecto-pfc-iago-duran/app
npm ci
$env:VITE_SUPABASE_ENABLED = 'false'
npm run dev -- --host 127.0.0.1
```

Abre la URL local que devuelve Vite (habitualmente `http://127.0.0.1:5173`). Entra por el botón de modo local y prueba el simulador, el cálculo de KPIs y los editores. No uses datos de clientes ni empleados reales para una demostración compartida.

Las funciones de IA, catálogo cloud y sincronización necesitan un entorno Supabase **propio**, políticas de acceso y gateway configurados. `VITE_SUPABASE_ENABLED=false` deshabilita cloud explícitamente. Cuando se habilita, la URL y clave pública de Supabase se proporcionan en el entorno de frontend; las claves privadas de proveedores permanecen en servidor y nunca deben entrar en variables `VITE_*`. No hay credenciales de demostración compartidas.

## Arquitectura del sistema

```mermaid
flowchart LR
    U[Usuario] --> SPA[React SPA / Vite]
    SPA --> D[Dashboard y navegación]
    D --> M[7 módulos]
    M --> C[Cálculos y flujos locales]
    C --> L[localStorage del navegador]
    M --> G{Cloud disponible y sesión}
    G -->|No| X[Modo local o bloqueo explícito]
    G -->|Sí| S[Supabase Auth y datos]
    G -->|Consulta IA autenticada| A["Vercel Function /api/ai"]
    A --> V[Validación, modelos permitidos y límites]
    V --> P[OpenRouter / Groq]
```

| Capa | Implementación |
|---|---|
| Frontend | React 19, React Router 7, Vite 8, CSS Modules, Recharts |
| Estado y persistencia | Contextos React, hooks de datos, localStorage, Supabase |
| Backend IA | Vercel Functions, Supabase Bearer auth, OpenRouter/Groq |
| Exportación y representación | jsPDF, html2canvas y gráficos |
| Calidad | ESLint, TypeScript (comprobación de tipos), Vitest, Playwright, GitHub Actions |

Versiones exactas: [app/package.json](app/package.json). Entradas clave:

```text
app/
  src/App.jsx       rutas, lazy loading y límites de error
  src/tools/        herramientas y panel central
  src/components/   UI, autenticación, formularios
  src/hooks/        persistencia, estado y lógica reutilizable
  src/services/     catálogo y cliente IA
  src/supabase/     configuración y cliente cloud
  api/              gateway /api/ai y autenticación
  e2e/              especificaciones de navegador
  migrations/       migraciones documentadas del catálogo
proyecto-fin-ciclo/ memoria y entregables académicos
.github/workflows/  comprobaciones automatizadas
```

## Verificación reproducible

```bash
cd app
npm ci
npm run lint -- --max-warnings=0
npm run typecheck
npm run test
npm run build
npx playwright install chromium
npm run test:e2e
```

El workflow [CI](.github/workflows/ci.yml) ejecuta también auditoría de dependencias, instalación de Chromium y pruebas E2E. Las suites tienen fixtures de desarrollo y pruebas específicas del modo local; **no hace falta una cuenta real ni acceder a un backend de producción** para probar el modo local. Consulta el [historial de ejecuciones](https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran/actions) para los resultados actuales: las métricas históricas de catálogo, cobertura o rendimiento no se presentan como cifras vigentes.

## Documentación y decisiones de ingeniería

- [Memoria del proyecto](proyecto-fin-ciclo/00-README.md): capítulos 01–10 como fuente académica principal.
- [Evolución](EVOLUCION.md): historia del sistema.
- [Mapa del sistema](docs/system-map/README.md): documentación de componentes y dependencias.
- [Contribuir](CONTRIBUTING.md) · [Seguridad y datos](SECURITY.md).

## Alcance responsable

Proyecto académico, **no una certificación de ingeniería ni un producto de seguridad**. Las recomendaciones de IA sobre normativa, instalación, especificaciones y compatibilidad necesitan cotejo con las fuentes oficiales y revisión profesional. Los KPIs usan objetivos definidos en el código y los ejercicios de almacén son simulados. Las operaciones cloud dependen de la configuración real del backend y de sus políticas RLS; la presencia de autenticación en código no demuestra que esas políticas estén correctamente desplegadas. El rate limiter serverless es por instancia, no una cuota global durable. Los datos temporales del navegador no son estadísticas globales.

## Licencia

[MIT](LICENSE). Las dependencias y recursos externos conservan sus licencias respectivas.
