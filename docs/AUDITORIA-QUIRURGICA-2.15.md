# Auditoría quirúrgica y recuperación · MULTIVERSO OCARINA 2.15

**Fecha:** 22 de diciembre de 2026  
**Repositorio:** `eliasmartinezcultural-glitch/MULTIVERSO-OCARINA`  
**Rama:** `main`  
**Versión de recuperación:** `2.15`

## Alcance protegido

La intervención se limita al portal Multiverso Ocarina. No modifica los repositorios ni el código de LIBRITO, OCARINA TV, OCARINA WILD, ¿SABÍAS QUE?, CHAÑAR HUB, CÓDIGO CERO, YouTube, Radiando Ando ni Ocarina Social. Se preservan las nueve puertas, las salas integradas, los regalos y la dedicatoria a Rosa Benita Bustos.

## Correcciones realizadas

1. Se corrigió la construcción de la ficha práctica de cada sala en `assets/js/salas.js`, que impedía superar la comprobación de sintaxis JavaScript.
2. Se corrigió `scripts/auditoria_estatica.py`: las puertas de la portada son enlaces `<a>`, no exclusivamente botones. El auditor ahora reconoce enlaces y botones que declaren `data-room-open`.
3. Se unificó la versión declarada por el HTML, `assets/js/version.js`, el pie de página y README en `2.15`.
4. Se actualizaron las referencias de caché de las hojas CSS y scripts cargados por la portada a `v=2.15`.
5. Se agregó al auditor un control para detectar discrepancias futuras entre la versión del pie de página y la versión pública.

## Verificaciones realizadas en esta intervención

- Se recuperó el último registro de GitHub Actions y se identificó el fallo original: error de sintaxis en `assets/js/salas.js`. Las pruebas de navegador habían quedado omitidas por dependencia del primer trabajo.
- Se comprobó la compilación sintáctica de los 22 archivos JavaScript del repositorio enumerados por el workflow; no se detectaron errores después de la corrección.
- Se comprobó la existencia de las hojas de estilo requeridas por el auditor y de la página del cuaderno.
- Se incorporó una prueba de regresión Playwright para mostrar, ocultar y recuperar el reproductor flotante de Radiando Ando.
- Se comprobó que las referencias CSS/JS de la portada declaran `v=2.15` y que el HTML, runtime, README y pie de página coinciden.

## Pendiente de aceptación final

La conexión disponible permitió inspeccionar y escribir en GitHub, pero los commits realizados desde esta integración no generaron una nueva ejecución de Actions visible. Por eso, todavía no se declara aprobada la suite Playwright ni verificada la publicación pública de Pages en esta versión.

La versión 2.15 se considera lista como base de recuperación técnica, pero su aceptación integral requiere:
- Una ejecución exitosa del workflow `Calidad del portal` sobre el commit actual.
- Ejecutar las 17 pruebas de navegador, incluidas apertura/cierre de las nueve salas, navegación por historial, foco, radio flotante y regalos.
- Comprobación de la versión 2.15 en la URL pública de GitHub Pages, tanto en escritorio como en móvil.

**Regla de mantenimiento:** no sumar funciones nuevas hasta que la automatización y la publicación de 2.15 queden verificadas.
