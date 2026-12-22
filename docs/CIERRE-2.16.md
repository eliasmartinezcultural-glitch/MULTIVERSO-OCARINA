# Multiverso Ocarina · versión 2.16

**Estado:** corrección técnica en validación.  
**Rama:** `main`.

## Alcance de esta entrega

Esta versión se concentra en corregir problemas reproducibles de navegación y del reproductor persistente antes de ampliar la experiencia pública.

### 1. Reproductor de Radiando Ando sobre las salas

- El reproductor flotante y su lanzador usan la capa superior del navegador mediante `popover="manual"`.
- Esto evita que una sala modal deje al reproductor detrás del diálogo y bloquee sus controles.
- Se conserva el mismo elemento de audio persistente: no se crea una segunda señal ni se interrumpe la escucha al cambiar de sala.
- Se mantiene el control de mostrar, minimizar, quitar y recuperar el reproductor.
- Se ajusta el posicionamiento CSS para el comportamiento de los popovers.

### 2. Pruebas de navegación sin selectores ambiguos

- Las pruebas que recorren las nueve iniciativas identifican las tarjetas de portada mediante `.initiative-card`.
- Se evita que botones de navegación generados dentro de una sala cerrada se confundan con las puertas principales.
- La prueba del reproductor verifica que tanto el dock como el lanzador entren en la capa superior y puedan accionarse mientras la sala está abierta.

### 3. Versión y caché

- Se sincronizan los metadatos, recursos versionados y pie de página con la versión 2.16.
- Se actualiza el identificador de versión del sitio.

## Criterios de aceptación pendientes

No se considera cerrada esta entrega hasta que GitHub Actions confirme:

1. Auditorías estáticas correctas.
2. Sintaxis de todos los archivos JavaScript.
3. Catálogo de nueve iniciativas íntegro y en orden.
4. Pruebas Playwright de escritorio y móvil aprobadas.
5. Publicación de GitHub Pages completada.
6. Comprobación pública de la versión y de las funciones del reproductor.

## Principios que no se modifican

- Las nueve iniciativas mantienen identidad, autoría y destino propios.
- Multiverso Ocarina funciona como portal de encuentro y acceso; no absorbe los proyectos.
- Ocarina Producciones conserva su rol audiovisual, fotográfico y comunicacional sin subordinar las demás iniciativas.
- La dedicatoria permanente a Rosa Benita Bustos se conserva.
- No se incorporan cuentas, registro de visitantes ni servicios pagos.
- Sentinel y SHARBIS permanecen completamente separados.

## Próxima etapa

Una vez aprobada la base 2.16, avanzar con buscador universal, fichas editoriales consistentes para los nueve mundos, archivo de memoria con consentimiento, colecciones temáticas, accesibilidad ampliada, modo de bajo consumo y mejoras de rendimiento. Cada módulo deberá tener contenido verificable, responsable editorial y una vía clara para corregir o retirar información.
