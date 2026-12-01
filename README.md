# MULTIVERSO OCARINA

**Versión de la experiencia: 5.40**  
**Portal central de Ocarina Producciones · San Patricio del Chañar, Neuquén, Argentina**

> Historias, personas y territorio.  
> Raíces rurales. Mente creativa. Futuro digital.  
> *La tecnología también nace de la tierra.*

Multiverso Ocarina es el portal que reúne y conecta experiencias digitales, culturales, audiovisuales, educativas y comunitarias impulsadas por Ocarina Producciones. Su propósito es tender puentes hacia contenidos y herramientas útiles, mostrar lo que puede construirse desde el territorio y documentar ese recorrido.

## Acceso

- **Sitio publicado:** https://eliasmartinezcultural-glitch.github.io/MULTIVERSO-OCARINA/
- **Repositorio:** https://github.com/eliasmartinezcultural-glitch/MULTIVERSO-OCARINA
- **Rama principal:** `main`
- **Publicación:** GitHub Pages
- **Tipo de proyecto:** sitio estático; no requiere servidor propio ni base de datos.

## Las nueve puertas

| N.º | Mundo | Propósito |
|---:|---|---|
| 01 | LIBRITO | Leer: biblioteca, documentos y memoria. |
| 02 | OCARINA TV | Mirar: videoteca y cine documental. |
| 03 | OCARINA WILD | Observar: naturaleza, fauna, flora y ambientes. |
| 04 | ¿SABÍAS QUE? | Descubrir: curiosidades, preguntas y juegos. |
| 05 | CHAÑAR HUB | Conectar: guía local y referencias comunitarias. |
| 06 | CÓDIGO CERO | Orientarse: información práctica y recursos de consulta. |
| 07 | YOUTUBE | Seguir: canal y publicaciones audiovisuales. |
| 08 | RADIO ONLINE | Escuchar: señal de audio por internet. |
| 09 | OCARINA SOCIAL | Compartir: publicaciones y comunidad. |

Cada mundo conserva su identidad y su destino. Las salas integradas funcionan como una introducción y un puente; los proyectos originales mantienen sus propios repositorios y no deben modificarse desde este portal sin una decisión expresa.

## Criterios de producto

1. **Contenido con valor:** cada mundo debe ofrecer una lectura, recurso, experiencia o acceso útil; no ser solamente una tarjeta decorativa.
2. **Navegación comprensible:** una puerta por propósito, acciones claras y recorridos que permitan entrar, continuar y regresar.
3. **Móvil primero:** diseño adaptable, controles táctiles amplios y lectura cómoda en pantallas pequeñas.
4. **Accesibilidad práctica:** estructura semántica, navegación por teclado, foco visible, ampliación de texto, alto contraste y respeto por movimiento reducido.
5. **Privacidad por diseño:** sin registro de usuarios ni recolección deliberada de datos personales en el portal.
6. **Integraciones honestas:** reproductores y vistas externas dependen de la plataforma de origen, del navegador y de la conexión. Si una integración no está disponible, debe conservarse una alternativa directa cuando exista.
7. **Información responsable:** no inventar fuentes, teléfonos, contactos, estadísticas, horarios ni disponibilidad. Los datos sensibles o de emergencia requieren fuentes oficiales y revisión periódica.
8. **Autoría y procedencia:** respetar los créditos, materiales, imágenes, documentos y proyectos originales.
9. **Identidad territorial:** combinar raíces rurales, cultura local, paisaje patagónico y tecnología accesible, sin convertir la interfaz en una barrera.
10. **Continuidad:** priorizar mejoras estables, verificables y fáciles de mantener antes que sumar funciones por acumulación.

## Funciones presentes en la experiencia

La portada y las salas incluyen, según el mundo:

- Buscador de las nueve puertas por nombre, tema y necesidad.
- Controles de lectura: ampliación de texto y alto contraste.
- Compartir el portal mediante las capacidades disponibles del navegador, con alternativa de copia.
- Salas integradas con navegación entre mundos y enlaces a los proyectos completos.
- Catálogo audiovisual con selección y reproducción en un reproductor integrado.
- Sala de radio con reproductor persistente y controles de reproducción y volumen.
- Enlaces a los perfiles y plataformas externas correspondientes.
- Accesos directos conservados como alternativa cuando un contenido integrado no puede mostrarse.

Las funciones que dependen de terceros no deben presentarse como garantizadas: YouTube, redes sociales y streaming pueden cambiar sus políticas, disponibilidad o comportamiento.

## Arquitectura del repositorio

- `index.html`: estructura de la portada, metadatos, nueve puertas y dedicatoria.
- `assets/js/proyectos.js`: catálogo de mundos, destinos e información de presentación.
- `assets/js/experiencia.js`: buscador, compartir y controles de accesibilidad.
- `assets/js/version.js`: versión de la experiencia.
- `assets/js/salas.js`: salas integradas, navegación, reproductores y experiencias.
- `assets/css/`: estilos generales, salas, identidades visuales y adaptaciones responsive.
- `assets/img/`: ilustraciones y recursos gráficos del portal.

### Principio de separación

Este repositorio es el portal central. Los proyectos enlazados son unidades independientes. Una mejora en Multiverso no autoriza a reemplazar, reorganizar ni alterar el contenido de los otros repositorios.

## Guía de mantenimiento

Antes de publicar una modificación:

1. Leer los archivos relacionados y confirmar la versión real de la rama `main`.
2. Identificar el alcance del cambio y evitar reemplazos generales innecesarios.
3. Mantener los nueve mundos, sus destinos y sus identidades, salvo decisión explícita.
4. Comprobar enlaces, rutas de imágenes, nombres de archivos y referencias de caché.
5. Revisar el diseño en móvil y escritorio, con teclado y controles táctiles.
6. Probar buscador, apertura y cierre de salas, navegación atrás/adelante, compartir y reproductores.
7. Verificar que las integraciones externas tengan un mensaje claro si no cargan.
8. Registrar los cambios reales; no declarar pruebas que no se hayan ejecutado.

### Lista de control de calidad

- [ ] La portada carga sin errores visibles.
- [ ] Las nueve puertas aparecen y conducen al destino correcto.
- [ ] El buscador filtra y permite limpiar la consulta.
- [ ] Los controles de lectura responden correctamente.
- [ ] Las salas se abren, se cierran y conservan una navegación coherente.
- [ ] El botón atrás del navegador no deja una sala bloqueada.
- [ ] Los reproductores muestran estados de carga, reproducción, pausa y error.
- [ ] Los enlaces externos usan atributos de seguridad apropiados.
- [ ] No hay desbordamiento horizontal en pantallas pequeñas.
- [ ] Los textos alternativos y estados accesibles son comprensibles.
- [ ] La versión de portada, recursos y documentación coincide.

## Registro de mantenimiento

### Versión 4.40 — 30 de noviembre de 2026

- Se incorpora una nueva capa de dirección de arte responsive para portada, selector de experiencias, paneles, navegación contextual, planetario, mapa de mundos y homenaje.
- Se refuerzan las identidades visuales: astronauta con lenguaje de observatorio espacial; aventurero con estética ilustrada, cálida y familiar; biblioteca con lenguaje editorial y de archivo.
- Cada modo incorpora una barra de orientación con su identidad y un acceso directo al mapa de los nueve mundos.
- Se conservan los nueve destinos, los proyectos externos independientes, los controles de sonido opcional, la búsqueda y la navegación accesible.
- Se sincronizan versión, documentación y referencias de caché en la portada.



### Versión 4.32 — 30 de noviembre de 2026

- Mejora de accesibilidad: la tecla Escape permite volver al selector desde cualquiera de los tres modos, sin interferir con cuadros de diálogo abiertos ni con campos de edición.
- Al volver al selector, el foco regresa al modo que se había elegido, en lugar de saltar siempre al primer botón.
- La búsqueda de la biblioteca ahora ignora diferencias entre letras acentuadas y no acentuadas, facilitando encontrar puertas y contenidos.



### Versión 4.31 — 30 de noviembre de 2026

- El selector planetario ahora abre primero la sala integrada del mundo elegido dentro de Multiverso Ocarina, en lugar de sacar inmediatamente a la persona hacia otro sitio.
- Se conserva el acceso al proyecto completo como alternativa de respaldo si no existe una puerta interna disponible.
- Se sincronizan la versión visible y las referencias de caché de la portada con la versión 4.31.



### Versión 3.89 — 27 de noviembre de 2026

- Se agregan `robots.txt` y `sitemap.xml` para facilitar el rastreo correcto de la portada pública.
- El mapa del sitio declara únicamente la URL canónica principal; no inventa páginas ni rutas que no existen.



### Versión 3.88 — 27 de noviembre de 2026

- Se incorpora una comprobación automática de calidad en GitHub Actions para cada cambio en `main` y para solicitudes de integración.
- El control revisa la sintaxis de todos los JavaScript, comprueba que los recursos locales referenciados por la portada existan y detecta IDs duplicados y enlaces internos sin destino.
- El flujo es de solo lectura: verifica el proyecto, no modifica ni publica archivos por su cuenta.



### Versión 3.87 — 27 de noviembre de 2026

- Al abrir una sala, el foco del teclado se ubica en el control de cierre para facilitar la orientación inmediata.
- Al pasar de un mundo a otro sin cerrar la sala, el foco se desplaza al título del nuevo mundo, evitando que el usuario quede en un elemento que ya fue reemplazado.
- Se conserva el cierre mediante Escape, el botón de cierre y la restauración del foco al punto desde donde se ingresó.



### Versión 3.86 — 27 de noviembre de 2026

- Se reforzó la copia de enlaces: si el portapapeles moderno está disponible pero el navegador rechaza el permiso, el portal intenta el método alternativo antes de informar un error.
- La mejora alcanza tanto el enlace general como los enlaces directos de cada mundo.



### Versión 3.85 — 27 de noviembre de 2026

- Cada sala incorpora una acción para compartir su enlace directo. El enlace conserva el identificador del mundo y permite abrir esa experiencia desde otro dispositivo.
- Se utiliza el menú nativo de compartir cuando el navegador lo ofrece; en caso contrario se intenta copiar el enlace y se informa el resultado.
- El acceso al proyecto completo se mantiene como alternativa. Compartir una sala no sustituye ni altera los enlaces originales.



### Versión 3.84 — 27 de noviembre de 2026

- Se incorporaron cuatro recorridos rápidos: aprender, orientarse, descubrir y conectar. Son atajos de búsqueda, no reemplazan ni ocultan las nueve puertas.
- El buscador ahora admite varias palabras en cualquier orden, conserva las búsquedas por tema y ofrece una sugerencia concreta cuando no hay coincidencias.
- Se agregó limpieza de búsqueda con Escape y estados accesibles para las puertas filtradas.
- Se aclaró en portada que cada mundo es una experiencia independiente y que se puede volver para elegir otro recorrido.
- Se reforzó el diseño táctil de los nuevos accesos en móvil y el respeto por movimiento reducido.



### Antecedentes de mantenimiento — versiones anteriores

- En la versión 3.83: las preferencias de lectura y contraste se guardan localmente cuando el navegador lo permite; se ampliaron controles táctiles y se aclaró la identificación de teléfonos de emergencia. La disponibilidad local del 911 se marca expresamente como no confirmada por las fuentes provinciales consultadas.

- Se verificó el repositorio público, la rama principal `main` y los permisos de administración/escritura.
- En una auditoría anterior se constató que la experiencia todavía declaraba 3.81; esa línea base se actualizó posteriormente.
- Se detectó que esta documentación estaba atrasada y declaraba 3.62.
- La documentación de esta etapa registró la corrección del README y agregó criterios de mantenimiento y control de calidad. **Este antecedente no certifica pruebas de navegador.**

## Identidad y propósito

Multiverso Ocarina nace desde San Patricio del Chañar para conectar conocimiento, cultura, memoria, naturaleza, producción audiovisual y comunidad. Busca demostrar que es posible crear tecnología útil desde un territorio rural, con herramientas accesibles y una mirada propia.

**Ocarina Producciones · Elías Martínez**  
San Patricio del Chañar · Neuquén · Argentina


## Versión 4.60 · experiencia compartible y accesible
- Acceso rápido por teclado para saltar directamente al selector de experiencias.
- Compartir el portal o el recorrido activo mediante el menú nativo del dispositivo; si no está disponible, copia el enlace.
- Mensajes accesibles para anunciar cambios de experiencia y resultado de compartir.
- Cierre editorial unificado con identidad, procedencia y acceso rápido al selector.
- Capa visual responsive, foco visible y respeto por la preferencia de movimiento reducido.


## Versión 4.60 · estabilización y recuperación
- Vigilancia de fallos críticos de scripts y hojas de estilo, con aviso de recuperación comprensible.
- Detección de carga incompleta del selector de experiencias y opción de reintento.
- Estado de conexión sin bloquear la navegación cuando se pierde Internet.
- Recuperación al volver desde caché del navegador y limpieza de avisos obsoletos.
- Auditoría técnica discreta de anclas internas e identificadores duplicados.
- Carga ordenada del sistema de estabilidad después de los módulos principales.


## Versión 4.70 · rediseño de las tres puertas
- Se refuerza la presentación inicial con tres tarjetas de entrada claramente diferenciadas: exploración cósmica, aventura familiar y biblioteca editorial.
- Cada puerta recibe una dirección de arte propia, jerarquía tipográfica, imagen protagonista, llamada a la acción y estados de interacción.
- Los paneles internos adoptan paletas y tratamientos visuales coherentes con cada recorrido; se mejora la orientación y la presentación de las nueve puertas.
- Se ajusta el diseño para móvil, teclado, contraste forzado y preferencia de movimiento reducido.
- La capa se agrega sin eliminar los contenidos ni cambiar los destinos de los nueve mundos.


## Versión 4.80 · inmersión y navegación sencilla
- Las tres puertas reciben una composición cinematográfica de imagen completa, capas de luz, profundidad, foco visual y llamadas a la acción legibles.
- Cada recorrido incorpora atmósferas y transiciones diferenciadas, con respeto por la preferencia de movimiento reducido.
- Se incorpora búsqueda rápida de mundos en los tres recorridos, integrada con el filtro editorial existente de la biblioteca.
- Se refuerzan orientación, navegación por teclado y presentación adaptable.
- Se corrige el salto de línea accidental en la referencia de estilos de la portada.


## Versión 4.90 · dirección de arte y diseño por experiencia
- Se incorpora una capa visual dedicada, sin cambios en la navegación ni en los destinos.
- La portada gana una composición panorámica editorial, jerarquía tipográfica y una entrada visual más clara.
- Las tres puertas se trabajan como piezas de arte diferenciadas: observatorio cósmico, aventura ilustrada y archivo editorial.
- Se profundiza la identidad de cada sala mediante materiales, iluminación, profundidad, composición, tratamiento de tarjetas y estados de interacción propios.
- Se refinan las nueve puertas, los espacios de lectura, el mapa planetario y los elementos de orientación.
- Se mantienen los criterios de legibilidad, adaptación móvil, teclado, contraste forzado y movimiento reducido.


## Versión 5.00 · contraste, legibilidad e inmersión
- Se corrigen los colores de texto y superficies por experiencia con paletas explícitas para astronauta, aventurero y biblioteca.
- Se refuerza el contraste de títulos, descripciones, botones, buscadores, etiquetas, puertas y controles internos.
- Se añaden atmósferas visuales por modo: profundidad espacial, luz de cuento y textura editorial.
- Se mejoran los estados de foco, las superficies de lectura y la presencia visual del planetario, mapa de aventura y sala de biblioteca.
- Se incorporan microanimaciones suaves que respetan la preferencia del sistema por movimiento reducido.
- Se conserva la navegación, el contenido y los destinos existentes; no se añaden pasos de uso.
\n\n## Versión 5.10 · navegación universal y continuidad\n- Cada modo incorpora una única barra de orientación persistente con salida clara al selector.\n- El botón de retorno funciona con clic, tecla Escape y navegación atrás/adelante del navegador.\n- Los mundos y enlaces externos se abren en una pestaña nueva para conservar el Multiverso y el recorrido activo.\n- El destino seleccionado en el planetario incorpora un cierre explícito y recupera el foco de forma accesible.\n- Se conservan los contenidos, los nueve destinos y las tres identidades visuales.\n- La capa respeta móvil, teclado, contraste forzado y movimiento reducido.\n- Verificación estática de referencias y sintaxis; no se certifica render visual en navegador.\n

## Versión 5.20 · reconexión directa de los nueve mundos
- Los nueve planetas pasan a ser enlaces reales: abrir el destino ya no depende de ejecutar JavaScript ni de confirmar un segundo botón.
- Cada planeta apunta al mismo destino que sus puertas equivalentes en los recorridos de aventura y biblioteca.
- Se elimina el paso intermedio de selección y lanzamiento: un toque abre el mundo en otra pestaña y conserva el Multiverso abierto.
- Se corrige la jerarquía tipográfica del título planetario y se refuerzan área táctil, foco, etiquetas, indicación de apertura y adaptación móvil.
- Radio Online dirige a la página de la emisora en Zeno, no a la URL cruda del flujo de audio.
- Los enlaces externos del portal abren en pestaña nueva y preservan el recorrido original.
- Validación estática de los nueve destinos, estructura, referencias y enlaces; la prueba visual en navegador queda pendiente.


## Versión 5.40 · exploración integrada dentro del Multiverso
- Se recupera y activa el sistema de salas internas: los nueve mundos se abren como experiencias dentro del portal, con cierre y regreso al recorrido.
- Se cargan el catálogo de proyectos y el motor de salas, junto con sus estilos específicos; antes estaban desarrollados pero no conectados a la portada.
- Los planetas, puertas del modo aventurero y puertas de biblioteca dejan de enviar a otra pestaña y abren la sala correspondiente.
- LIBRITO, OCARINA WILD, ¿SABÍAS QUE?, CHAÑAR HUB y CÓDIGO CERO se muestran mediante vistas integradas; OCARINA TV y YOUTUBE permiten reproducir videos dentro del portal; RADIO ONLINE conserva su reproductor interno; las redes muestran sus vistas insertables cuando la plataforma lo permite.
- Se mantiene el acceso al proyecto original únicamente como alternativa de respaldo cuando una plataforma impide insertar o mostrar un contenido.
- Se amplía la navegación para que las puertas funcionen desde todos los modos y no dependan de una grilla antigua que ya no está en la portada.
- La versión se sincroniza en metadatos, recursos y documentación. La prueba visual en navegador debe completarse después de la publicación.


## Versión 5.40 · salas inmersivas, rutas corregidas y capa de estabilidad
- Se unifica la navegación de sala: orientación de recorrido, progreso entre los nueve mundos y accesos anterior/siguiente, sin perder el botón de cierre.
- Los enlaces a la raíz de otro proyecto del universo se convierten en navegación interna; las subpáginas documentales y los enlaces de respaldo conservan su comportamiento explícito.
- La radio publica como destino la página de la emisora en Zeno; la URL de streaming queda reservada para el reproductor de audio.
- Se eliminan cifras de catálogo antiguas o no sincronizadas de las salas. El contenido vivo de cada proyecto es la referencia.
- Cada marco integrado incorpora una salida de respaldo contextual si el proveedor bloquea la inserción o el navegador no muestra el contenido.
- Se suma una capa de diseño de sala: cabecera editorial, orientación, superficies y ritmos visuales por mundo, accesibilidad táctil, foco visible y adaptación móvil.
- La auditoría estática verifica la presencia de la capa 5.40, las nueve rutas internas y que no queden métricas históricas fijas en la presentación.
- Las integraciones de terceros dependen de sus políticas de inserción; el portal informa el respaldo sin simular que controla esas plataformas.


## Versión 5.50 · planetas estables y respuesta táctil clara
- Se corrige la causa del desplazamiento: los estilos de hover, foco y selección ya no reemplazan la transformación que centra cada planeta en su posición orbital.
- Los nueve planetas conservan exactamente su ubicación al tocar, hacer clic, enfocar con teclado o mantener el puntero encima.
- La respuesta de interacción se traslada al halo del planeta; no hay rebotes, escalados ni saltos del objeto o de su etiqueta.
- Se evita el estado de hover pegado en pantallas táctiles y se mantienen áreas de toque, foco visible, contraste forzado y movimiento reducido.
- La nueva capa se carga al final de las hojas anteriores para neutralizar conflictos de transformaciones sin alterar las salas ni sus destinos.
- Se actualizan los recursos con control de caché y la versión visible a 5.50.
- La corrección estática queda incorporada; la comprobación visual en navegador debe realizarse después de publicar.


## Versión 5.60 · recorrido universal y regalitos gratuitos
- Se ordena la experiencia completa en cuatro momentos: introducción, puertas, regalitos y dedicatoria final.
- Los tres modos conservan sus puertas y su personalidad, pero comparten una misma sección de regalitos con idéntica función y tres descargas gratuitas.
- Cada modo ambienta los regalos con su propia identidad: espacial, ilustrada o editorial, sin duplicar la lógica ni pedir registros o datos personales.
- Los visitantes pueden llevarse una postal, un fondo vertical para el teléfono o una tarjeta para compartir. Los archivos SVG se generan localmente en el dispositivo, sin servicios pagos ni dependencias externas.
- Se incorpora una descarga alternativa para navegadores sin soporte de URL de objeto.
- La capa correctora verifica los tres modos, repara la ausencia de una sección de regalos, normaliza accesibilidad, revisa anclas, vigila imágenes y deja enlaces directos de respaldo si una sala integrada no inicia.
- La auditoría automática comprueba la presencia de los cuatro recursos nuevos, las tres secciones, los nueve botones de descarga, el orden de navegación y la sincronización de versión.
- Se mantiene la dedicatoria final a Rosa Benita Bustos como cierre común de la experiencia.
- La validación visual en dispositivos reales debe completarse después de la publicación; las descargas y las integraciones de terceros requieren prueba práctica en navegador.


## Versión 5.70 · descargas más claras y auditoría tolerante a errores
- Los tres regalitos ahora incluyen título y descripción accesibles dentro de cada SVG, además de conservar sus dimensiones y paletas según el modo elegido.
- Se escapan los caracteres especiales del texto insertado en el SVG para evitar que un cambio editorial rompa el archivo.
- La descarga informa que el archivo fue preparado y dónde buscarlo; no afirma que el navegador lo guardó, porque eso depende del dispositivo y de sus permisos.
- Se refuerza la limpieza de las URL temporales y se comunica el estado de preparación a tecnologías de asistencia.
- La auditoría estructural ya no se interrumpe si encuentra un enlace con codificación porcentual inválida.
- La auditoría automática incorpora controles para comprobar los metadatos accesibles de los regalos, la comunicación honesta del estado de descarga y la tolerancia a fragmentos mal formados.
- Se sincronizan versión, recursos con caché y documentación. La prueba visual y la descarga real deben verificarse en navegador y teléfono.
