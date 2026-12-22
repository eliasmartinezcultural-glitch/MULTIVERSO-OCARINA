# Registro de cambios · Multiverso Ocarina 2.18

**Fecha:** 22 de diciembre de 2026  
**Rama:** `main`  
**Portal:** https://eliasmartinezcultural-glitch.github.io/MULTIVERSO-OCARINA/

## Cambios incorporados

### Encabezado y transparencia
- Se incorpora un control visible «VERSIÓN 2.18» en el margen superior derecho.
- El control despliega un historial breve dentro de la misma portada.
- Se conserva el acceso por teclado, el foco visible y la adaptación a pantallas pequeñas.

### Reproductor de Radiando Ando
- Se elimina la dependencia del orden de popovers frente a diálogos modales.
- Mientras una sala está abierta, el reproductor y el lanzador pasan a ser hijos del diálogo modal, por lo que sus controles quedan dentro de la capa interactiva permitida.
- Al cerrar la sala, ambos elementos regresan al documento principal.
- Se conserva el mismo elemento de audio y su estado de reproducción.

### Navegación de las salas en móvil
- Se reorganiza la barra de navegación en dos filas.
- El botón de cierre queda en la primera fila y el selector de mundo en la segunda.
- Se evita que el botón flotante de cierre tape el control de avance.

### Control de calidad
- Se agregan pruebas automatizadas del registro de cambios, versión y ubicación del reproductor.
- Se conserva el catálogo de nueve iniciativas y sus destinos originales.
- Se sincronizan metadatos, runtime, caché, README y pie de página.

## Componentes protegidos
- Nueve iniciativas autónomas.
- Dedicatoria permanente a Rosa Benita Bustos.
- Regalos gratuitos y sin registro.
- Radio Radiando Ando.
- Separación absoluta de Sentinel y SHARBIS.

## Criterio de publicación
La versión solo se considera validada cuando las auditorías estáticas, las pruebas Playwright de escritorio y móvil y el despliegue de GitHub Pages finalizan correctamente. Un commit no equivale por sí solo a una publicación confirmada.
