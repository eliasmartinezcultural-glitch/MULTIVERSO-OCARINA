# Plan profesional de evolución · Multiverso Ocarina

**Base de trabajo:** rama `main` · GitHub Pages · sitio estático  
**Versión de referencia:** 4.15  
**Propósito:** evolucionar el portal sin reemplazar su identidad ni absorber los proyectos que conecta.

## Principio rector

Multiverso Ocarina es una puerta de entrada y una experiencia compartida, no un catálogo de enlaces. Cada iniciativa conserva su identidad, autoría, destino y autonomía técnica. La portada debe seguir siendo comprensible para personas con baja alfabetización digital, especialmente desde teléfonos y enlaces compartidos por WhatsApp.

## Estado verificado

- Nueve iniciativas presentes en la portada y en el catálogo JavaScript.
- Salas dinámicas con navegación por historial, cierre y devolución del foco.
- Reproductor persistente de Radiando Ando.
- Selección audiovisual de Ocarina con reproductor YouTube.
- Sala Ocarina Social con selección de publicaciones audiovisuales y enlaces a redes.
- Colección de seis regalos gráficos, con generación local de imágenes.
- Dedicatoria permanente a Rosa Benita Bustos.
- GitHub Actions ejecuta comprobación de sintaxis JavaScript y auditoría estática.

La verificación estática no equivale a una prueba visual o funcional en un navegador real. Las integraciones externas dependen de las políticas y disponibilidad de cada plataforma.

## Paquete de mejoras priorizado

### P0 · Calidad y protección contra regresiones — iniciado

- Comprobar que todos los recursos locales existen.
- Exigir carga diferida no bloqueante para scripts.
- Mantener sincronizadas las versiones de caché de CSS y JavaScript.
- Proteger el orden de inicialización de los módulos.
- Verificar que las nueve puertas coincidan con el catálogo.
- Proteger navegación, devolución del foco, radio, video, regalos y dedicatoria.
- Mantener estas verificaciones en GitHub Actions para cada cambio en `main`.

### P1 · Pruebas reales de experiencia — implementadas en CI

Se incorporó Playwright con Chromium en escritorio y emulación móvil. La batería automatizada cubre:

1. La portada carga sin errores JavaScript.
2. Las nueve puertas abren la sala correcta.
3. Cerrar una sala devuelve el foco a su puerta.
4. Atrás y adelante del navegador mantienen el estado correcto.
5. Los enlaces profundos `#mundo=` abren la sala correspondiente.
6. El reproductor no inicia audio sin acción de la persona.
7. Elegir un video actualiza el reproductor y su título.
8. Las vistas previas y descargas de regalos funcionan.
9. El diseño no presenta desbordamiento horizontal en pantallas pequeñas.
10. La navegación por teclado y el movimiento reducido siguen funcionando.

Archivos: `playwright.config.js` y `tests/browser/portal.spec.js`. El workflow ejecuta las pruebas después de aprobar las auditorías estáticas. La suite se considera validada solamente cuando el job de navegador finaliza correctamente.

### P2 · Rendimiento y estabilidad — línea de base instrumentada

- Medir carga inicial, peso de imágenes, CSS y JavaScript. Ya se incorporó un inventario automático de los recursos CSS y JavaScript enlazados, con tamaños originales, estimación gzip individual y aviso por exceso de hojas de estilo.
- Optimizar imágenes pesadas y formatos cuando exista una mejora medible.
- Evitar cargar reproductores o iframes de terceros antes de que la persona abra la sala correspondiente.
- Medir el impacto de las hojas de estilo acumuladas antes de consolidarlas.
- Establecer presupuestos de rendimiento después de obtener una línea de base real.

### P3 · Integraciones y contenido

- Probar periódicamente los destinos de los nueve proyectos.
- Mantener una alternativa externa visible cuando una plataforma impida la incrustación.
- Diferenciar claramente contenido propio, contenido enlazado e integraciones de terceros.
- No inventar estados de transmisión, canciones, programas ni publicaciones.
- Mantener la radio identificada como Radiando Ando, sin atribuir su producción a Ocarina.

### P4 · Identidad, difusión y accesibilidad

- Preparar una imagen social PNG/JPG de 1200 × 630 para mejorar la compatibilidad de las vistas previas.
- Revisar textos alternativos, contraste, foco, tamaño táctil y lectura móvil.
- Probar el enlace compartido en WhatsApp y otras plataformas.
- Mantener el retrato y la dedicatoria de Rosa Benita Bustos sin alteraciones ni sustituciones.
- Incorporar fotografía territorial propia solamente cuando se disponga del archivo original y sus permisos.

### P5 · Mantenimiento y crecimiento

- Documentar cada módulo, sus responsabilidades y dependencias.
- Definir un procedimiento de actualización y reversión.
- Registrar cambios, pruebas realizadas y limitaciones conocidas.
- No sumar mundos, modos de entrada ni funciones redundantes sin una necesidad comprobable.

## Secuencia de ejecución

1. Blindar las comprobaciones automáticas — completado.
2. Incorporar pruebas automatizadas de navegador en escritorio y móvil — implementado; pendiente confirmar el resultado de la primera ejecución de CI.
3. Resolver fallos funcionales detectados por la suite.
4. Medir rendimiento y accesibilidad.
5. Consolidar arquitectura y recursos con pruebas de regresión.
6. Publicar y verificar la versión visible en GitHub Pages.

## Condiciones de aceptación

Un cambio se considera terminado únicamente cuando:

- Está guardado en la rama `main`.
- La automatización correspondiente finaliza correctamente.
- La publicación de GitHub Pages se completa.
- La página pública muestra la versión nueva.
- Las funciones afectadas fueron probadas.
- No se perdió ninguna iniciativa, destino, crédito o dedicatoria.

**Regla de trabajo:** no confundir commit exitoso con producto publicado y funcionando.
