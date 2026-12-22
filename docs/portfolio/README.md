# Evidencia visual reproducible

`architecture.svg` es un mapa explicativo de los componentes y rutas del código público. Las tres imágenes de `screens/` proceden de una aplicación local real con modo cloud explícitamente desactivado; no son mockups. La captura usa un navegador efímero, un operario ficticio y el cálculo de KPIs con datos de ejemplo. La interfaz se recorta al área de trabajo para no incluir identificadores de sesión, perfiles ni barra de navegador.

## Regenerar las capturas

En `app/`, instala con `npm ci`. En Linux/macOS:

```bash
VITE_SUPABASE_ENABLED=false npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

En PowerShell:

```powershell
$env:VITE_SUPABASE_ENABLED = 'false'
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

En otra terminal, desde `app/`:

```bash
npx playwright install chromium
node scripts/capture-portfolio.mjs ../demo-captures 4173
```

La carpeta de salida debe ser nueva. El script admite exclusivamente un servidor HTTP en loopback (`127.0.0.1`), bloquea solicitudes a otros orígenes, solicitudes a `/api/` y métodos distintos de GET. No usa sesiones reales, no llama a proveedores de IA ni a una base de datos. Opcionalmente permite usar un navegador Chromium instalado mediante `PFC_CHROME_EXECUTABLE`.

El script verifica que la etiqueta de modo local aparece y que el cálculo devuelve seis KPIs. El objetivo es evidenciar el flujo local; la captura no acredita funcionalidades cloud, seguridad, exactitud de los datos de producto ni aceptación industrial.
