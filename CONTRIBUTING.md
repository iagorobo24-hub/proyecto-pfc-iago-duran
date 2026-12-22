# Contribuir

Gracias por contribuir al proyecto académico PFC Tools. Antes de abrir un cambio:

1. Crea una rama desde `main`, instala con `npm ci` en `app/` y activa el modo local explícito (`VITE_SUPABASE_ENABLED=false`).
2. Describe el problema, el módulo y el resultado esperado. Usa datos completamente ficticios.
3. No incluyas archivos `.env`, tokens, perfiles reales, volcados de base de datos, prompts privados ni capturas con datos de personas.
4. Si cambias un flujo, añade o actualiza la prueba de regresión pertinente. Distingue cálculo local, cloud, fixture y respuesta IA.
5. Ejecuta las comprobaciones:

```bash
cd app
npm run lint -- --max-warnings=0
npm run typecheck
npm run test
npm run build
npx playwright install chromium
npm run test:e2e
```

Abre una PR concreta con evidencias, límites y posibles regresiones. No presupongas acceso a Vercel ni a Supabase de producción; cualquier cambio de esos entornos requiere una decisión y verificación separadas.

Para informar de una vulnerabilidad, consulta [SECURITY.md](SECURITY.md) antes de publicar detalles.
