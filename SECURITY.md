# Seguridad y tratamiento de datos

PFC Tools es un proyecto académico. No está certificado como herramienta de seguridad eléctrica ni debe usarse como sustituto de documentación oficial o revisión profesional.

## Informar de vulnerabilidades

Utiliza [GitHub Security Advisories](https://github.com/iagorobo24-hub/proyecto-pfc-iago-duran/security/advisories) y la opción de informe privado si está habilitada. Si no está disponible, abre una incidencia pública que solicite un canal privado, sin revelar secretos, datos personales, exploit ni pasos sensibles.

No pruebes ataques contra la aplicación publicada, sus cuentas, Vercel o Supabase. Reproduce el problema en un entorno local aislado y comparte solamente evidencias necesarias y saneadas.

## Límites operativos

- No deben publicarse tokens, claves de proveedores, datos de cuentas, información laboral real o volcados de catálogo privado.
- Las llamadas de IA requieren la sesión que valida el gateway; su diseño no certifica por sí solo las políticas de la base de datos desplegada.
- Las variables `VITE_*` son visibles al cliente. Solo deben contener parámetros públicos de frontend.
- La persistencia local pertenece al navegador; cerrar sesión o cambiar de dispositivo no equivale automáticamente a borrar esos datos.
- Los resultados de la IA y los datos de productos requieren revisión, especialmente cuando afectan a seguridad eléctrica, compatibilidad o normativa.
- Las dependencias tienen su propio ciclo de seguridad. Las comprobaciones CI no son una auditoría de seguridad exhaustiva.
