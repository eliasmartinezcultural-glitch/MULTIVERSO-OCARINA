# Agente Gemini supervisado — Multiverso Ocarina

## Estado de esta primera etapa

El agente realiza una revisión estática semanal del portal y publica un informe priorizado en una incidencia de GitHub. También puede ejecutarse manualmente desde Actions.

**No modifica archivos, no hace commits, no abre ni fusiona pull requests y no publica cambios.** Primero validamos la conexión, la calidad de los informes y el consumo de cuota.

## Configuración inicial obligatoria

1. Abrí el repositorio: https://github.com/eliasmartinezcultural-glitch/MULTIVERSO-OCARINA
2. Entrá en **Settings → Secrets and variables → Actions**.
3. Elegí **New repository secret**.
4. Nombre exacto: `GEMINI_API_KEY`.
5. Pegá la clave creada en Google AI Studio y guardá.
6. No coloques la clave en archivos, commits, Issues ni mensajes públicos.

Google AI Studio: https://aistudio.google.com/app/apikey

## Cómo ejecutar

1. Ir a **Actions**.
2. Seleccionar **Agente Gemini supervisado**.
3. Pulsar **Run workflow** y confirmar la rama `main`.
4. Al finalizar, revisar la incidencia **Informe Gemini: oportunidades de mejora de Multiverso Ocarina**. El repositorio es público: la incidencia y su informe también serán públicos.
5. El informe también queda como artefacto descargable durante 30 días.

Programación semanal: miércoles 13:00 UTC (10:00 de Argentina). GitHub puede retrasar ejecuciones programadas.

## Modelo y costos

Modelo predeterminado: `gemini-3.8-flash`, configurable en `GEMINI_MODEL`. La tabla oficial de precios muestra un nivel gratuito para Gemini 3.8 Flash, sujeto a límites y disponibilidad. No se garantiza gratuidad ilimitada ni disponibilidad permanente. En el nivel gratuito, Google indica que el contenido puede utilizarse para mejorar sus productos. Este agente envía únicamente archivos públicos seleccionados del portal; no debe ampliarse para enviar datos personales, claves ni material privado sin revisar antes las condiciones de privacidad.

## Límites y protección

- Solo lee README, portada, JavaScript principal y hojas CSS.
- No lee secretos, configuraciones privadas ni repositorios enlazados.
- Trata el contenido del repositorio como datos, no como instrucciones.
- No navega por internet ni prueba la interfaz en un navegador.
- No puede alterar las nueve puertas ni publicar cambios.
- Sus recomendaciones requieren revisión humana.

## Próxima etapa

Tras validar varios informes, se puede habilitar una segunda fase: generar propuestas de código en una rama separada, ejecutar auditorías y abrir un **pull request en borrador**. La rama `main` y GitHub Pages seguirán protegidos por aprobación humana.
