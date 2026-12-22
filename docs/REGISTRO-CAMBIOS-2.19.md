# Multiverso Ocarina · versión 2.19

## Alcance

La versión 2.19 agrega una capa de exploración personal a la portada institucional, sin modificar el propósito ni los destinos de las nueve iniciativas.

## Funciones

- Guardar y quitar cada iniciativa de favoritos desde un control individual.
- Consultar el número de iniciativas guardadas.
- Activar un filtro para mostrar únicamente los favoritos.
- Persistir la selección en el almacenamiento local del navegador del dispositivo.
- Mantener la búsqueda por texto, los filtros de categoría, la navegación por salas y los enlaces externos.
- Sin cuenta, sin backend y sin transmisión de preferencias personales.

## Diseño y accesibilidad

Los controles usan botones nativos, etiquetas accesibles, estado `aria-pressed`, foco visible y adaptación a pantallas pequeñas. La capa respeta la preferencia de movimiento reducido.

## Archivos

- `assets/js/explorador-219.js`: estado local, controles de favoritos y filtro.
- `assets/css/explorador-219.css`: presentación responsive y estados interactivos.
- `assets/js/version.js`: versión pública 2.19.
- `index.html`: carga de recursos, registro público de cambios y metadatos.
- `tests/browser/portal.spec.js`: prueba automatizada del guardado, filtrado y persistencia.

## Privacidad y límites

Los favoritos permanecen en el navegador utilizado. No se sincronizan entre dispositivos ni se recuperan si se borra el almacenamiento del sitio o se usa otro navegador. El usuario puede quitar cada favorito desde la misma tarjeta.

## Criterio de aceptación

La versión se considera validada cuando la auditoría estática y la suite Playwright terminan con resultado satisfactorio. La ejecución de Actions debe consultarse antes de declarar aprobadas las pruebas.
