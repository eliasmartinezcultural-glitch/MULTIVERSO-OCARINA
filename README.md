# MULTIVERSO OCARINA

**Versión pública actualizada: 2.24**  
**Origen: San Patricio del Chañar · Neuquén · Argentina**

## Registro de cambios · versión 2.24

Se unifica el controlador del explorador para que búsqueda, filtros temáticos y favoritos trabajen sobre el mismo estado visual, sin ocultar tarjetas de manera contradictoria. Se incorporan selectores accesibles compartidos entre módulos y una prueba de navegador que combina búsqueda, categoría y favoritos. Se mantiene el almacenamiento local, sin cuentas ni transmisión de preferencias.

## Registro de cambios · versión 2.23

Se incorpora un núcleo modular común para los servicios transversales del portal. Centraliza almacenamiento local con manejo de errores, un bus de eventos, registro de módulos, capacidades del dispositivo y diagnóstico de integridad del catálogo. Los módulos de catálogo, seguridad de enlaces, salas, experiencia universal y explorador informan su estado al núcleo. Los favoritos y preferencias de lectura utilizan el mismo adaptador de almacenamiento, sin cambiar sus claves existentes ni perder las selecciones guardadas. Las fotografías de las nueve iniciativas pasan a carga diferida y decodificación asíncrona para reducir trabajo inicial y consumo de datos. El núcleo no envía telemetría, no incorpora cuentas y no realiza llamadas externas.

## Registro de cambios · versión 2.22

Se mejora la experiencia transversal del portal con una barra universal de lectura y accesibilidad: ajuste de tamaño de texto, alto contraste y un único control para restablecer las preferencias. Las elecciones se guardan solo en el navegador y no requieren cuenta. Los atajos `/` y `Ctrl + K` llevan al buscador de iniciativas y `Esc` limpia la consulta; ahora funcionan también en la portada real, no únicamente cuando el buscador se crea dinámicamente. Se muestran las combinaciones de teclas junto al campo de búsqueda y se ajustan los controles flotantes para pantallas pequeñas. Se amplía la suite de navegador para cubrir estas funciones.

## Registro de cambios · versión 2.19

La portada suma un explorador personal de iniciativas. Cada una de las nueve puertas puede guardarse o quitarse de favoritos con un control accesible; el usuario puede filtrar la grilla para mostrar únicamente su selección. Los favoritos se almacenan en el navegador del dispositivo mediante almacenamiento local, no requieren cuenta y no se envían a servidores. La experiencia conserva la búsqueda por texto y los filtros por categoría existentes. Se mantienen los nueve proyectos autónomos, sus enlaces originales y la dedicatoria permanente.

## Registro de cambios · versión 2.18

La portada incorpora un acceso visible en el margen superior para consultar las novedades del portal. El registro se despliega sin abandonar la página y funciona con teclado y pantallas táctiles. Se corrige la convivencia del reproductor de Radiando Ando con las salas modales: mientras una sala está abierta, el reproductor y su lanzador se alojan dentro del diálogo para que sus controles no queden bloqueados por la capa modal; al cerrar la sala, vuelven al documento principal. En teléfonos, la navegación entre mundos se reorganiza en dos filas y se evita la superposición del botón de cierre con los controles de avance. Se sincronizan la versión pública, el runtime, el pie de página y las referencias de caché.

## Corrección del reproductor persistente · versión 2.16

Se corrige la interacción del reproductor flotante cuando una sala está abierta. El dock y su lanzador utilizan la capa superior del navegador para seguir siendo visibles y operables sobre el diálogo modal. Las pruebas de navegación identifican las tarjetas principales de forma específica para evitar confundirlas con botones de recorrido generados dentro de las salas. La aceptación de la versión queda sujeta a la ejecución completa de GitHub Actions y a la verificación de Pages.

## Base de recuperación técnica · versión 2.16

Esta versión establece una base de mantenimiento correctivo. Se priorizan la integridad de JavaScript, la detección real de las nueve puertas, la sincronización del versionado y la ejecución completa de las pruebas automáticas. No se fusionan ni modifican los repositorios de las iniciativas independientes.

- La versión pública, el runtime y las referencias de caché deben declarar `2.16`.
- Las nueve puertas de la portada son enlaces semánticos y deben ser reconocidas por la auditoría.
- La dedicatoria a Rosa Benita Bustos, los nueve mundos, las salas, los regalos y el reproductor de Radiando Ando son componentes protegidos.
- La aceptación de esta versión depende de GitHub Actions y de la comprobación de publicación en GitHub Pages; un commit por sí solo no acredita que el sitio esté funcionando.


> Historias, personas y territorio.  
> Una sola identidad. Muchos proyectos. Una misión compartida: tender puentes.

Multiverso Ocarina es una iniciativa independiente de carácter cultural, educativo, comunicacional, creativo y tecnológico. Reúne proyectos y espacios que conservan su nombre, identidad, propósito, autoría y autonomía técnica, y que comparten una misión: conectar personas, conocimientos, historias, experiencias y oportunidades.

Su identidad nace en San Patricio del Chañar. Su vocación es local y comunitaria, sin impedir colaboraciones con personas e iniciativas de otros lugares.

Ocarina Producciones forma parte del mismo universo y aporta capacidades de producción audiovisual, fotografía, comunicación y desarrollo creativo. No existe una jerarquía de importancia entre los proyectos: cada uno es una expresión valiosa de la misión común.

## Identidad visual de los nueve mundos · versión 5.0

Se conserva como base congelada la versión 4.29, con nueve fotografías públicas referenciales de Unsplash, sus créditos y los enlaces de procedencia. La rama `archivo/v4.29-fotografias-publicas` preserva ese estado aprobado.

La versión 5.0 transforma la presentación interna de cada sala sin fusionar ni alterar los repositorios originales: LIBRITO adopta una estética editorial de archivo y papel; OCARINA TV, una sala cinematográfica oscura; OCARINA WILD, un atlas natural; ¿SABÍAS QUE?, una experiencia luminosa de aprendizaje; CHAÑAR HUB, una cartografía de conexiones; CÓDIGO CERO, una interfaz de orientación de alto contraste; YOUTUBE, una identidad de canal audiovisual; RADIO ONLINE, un estudio sonoro nocturno; y OCARINA SOCIAL, una galería editorial comunitaria.

Cada sala conserva sus herramientas, muestras, fuentes, enlaces y recorridos existentes. Se refuerzan la fotografía referencial con crédito visible dentro de cada sala, la jerarquía visual, el contraste, los estados de foco, el tamaño de los controles y la adaptación móvil. La navegación estructural sigue siendo consistente para que la estética distinta no se convierta en una barrera de uso.

Se añade una capa de validación de destinos HTTPS para los nueve proyectos y protección de pestañas externas con `noopener` y `noreferrer`. El catálogo de videos valida los identificadores antes de construir reproductores. El reproductor de Radiando Ando informa estados de conexión y ofrece el enlace oficial de Zeno cuando la señal no puede iniciarse. La disponibilidad del stream y de plataformas externas depende de sus proveedores y de la conexión del visitante.

## Actualización de portada · versión 4.27

Se unifica la identidad cromática de la portada bajo el concepto **Territorio + Cielo digital**. La navegación y las áreas de lectura usan beiges, arenas y marrones inspirados en el suelo y los materiales del territorio; la presentación, Ocarina Producciones, la dedicatoria y el cierre incorporan azules nocturnos profundos con acentos de cielo y tecnología. Los botones, filtros, tarjetas, estados de foco y controles de lectura comparten la misma familia cromática. Las salas internas mantienen sus paletas propias para conservar la identidad de cada iniciativa.

## Actualización pública · versión 4.26

La versión 4.26 incorpora una capa universal de experiencia y accesibilidad sobre la arquitectura existente. La navegación de iniciativas toma sus categorías del catálogo central de proyectos, por lo que los filtros no dependen de una lista duplicada. Se agregan búsqueda por nombre, descripción y categoría; recuento de resultados; limpieza rápida; atajos de teclado; progreso de lectura; controles locales de tamaño tipográfico; alto contraste; y retorno al inicio. La interfaz respeta la preferencia del sistema por movimiento reducido, mantiene controles táctiles amplios y conserva el funcionamiento esencial del sitio sin depender de las nuevas mejoras.

La portada mantiene su identidad institucional y las nueve puertas. Las salas conservan sus experiencias específicas, sus enlaces de origen y la posibilidad de compartir cada iniciativa. No se incorporan cuentas, seguimiento de visitantes ni servicios pagos. Las preferencias de lectura se guardan localmente en el dispositivo.

Esta actualización no declara una auditoría visual o de accesibilidad completa: esas pruebas requieren revisar la publicación real en navegadores, tamaños de pantalla y tecnologías de asistencia.

## Acceso

- **Sitio publicado:** https://eliasmartinezcultural-glitch.github.io/MULTIVERSO-OCARINA/
- **Repositorio:** https://github.com/eliasmartinezcultural-glitch/MULTIVERSO-OCARINA
- **Rama principal:** `main`
- **Publicación:** GitHub Pages
- **Tipo:** sitio estático; no requiere servidor propio ni base de datos.

## Iniciativas

| Iniciativa | Propósito |
|---|---|
| LIBRITO | Biblioteca digital, documentos, publicaciones y memoria. |
| OCARINA TV | Espacio de producciones audiovisuales. |
| OCARINA WILD | Naturaleza, fauna, flora y territorio. |
| ¿SABÍAS QUE? | Curiosidades, preguntas y aprendizaje sobre San Patricio del Chañar. |
| CHAÑAR HUB | Recursos, referencias y vínculos comunitarios. |
| CÓDIGO CERO | Información y herramientas de orientación. |
| YOUTUBE | Canal y publicaciones audiovisuales. |
| RADIO ONLINE | Espacio de escucha y contenidos sonoros. |
| OCARINA SOCIAL | Publicaciones, fotografías, videos y comunicación comunitaria. |

La presencia de una iniciativa en el portal no significa que todas sus funciones estén disponibles en todo momento. Cada proyecto mantiene su propio repositorio y destino. La pertenencia al Multiverso no autoriza a fusionar ni modificar sus repositorios.

## Criterios institucionales

1. **Igual importancia:** ninguna iniciativa es principal o secundaria. Los recursos pueden distribuirse según necesidades y posibilidades, sin establecer jerarquías de valor.
2. **Independencia y pluralidad:** mantener una mirada propia, respetuosa y abierta a la diversidad de voces.
3. **Raíz territorial:** reconocer a San Patricio del Chañar como origen y ámbito prioritario.
4. **Tender puentes:** facilitar encuentros entre personas, conocimientos, historias y oportunidades.
5. **Accesibilidad:** lenguaje claro, navegación sencilla, lectura cómoda y experiencia móvil.
6. **Privacidad:** no exigir registros ni recolectar deliberadamente datos personales desde el portal.
7. **Autoría y procedencia:** respetar créditos, derechos, fuentes, imágenes y proyectos originales.
8. **Transparencia:** no atribuir personería jurídica, convenios, representaciones ni alianzas que no estén formalmente constituidas.
9. **Sostenibilidad responsable:** combinar cooperación, aportes y trabajo profesional sin confundir gratuidad con ausencia de costos.
10. **Continuidad:** priorizar mejoras verificables y mantenibles antes que acumular funciones.

La forma jurídica de la iniciativa permanece sin definición. Este repositorio no constituye un estatuto ni acredita personería jurídica.

## Ingeniería y evolución · paquete 5.0

Se incorpora una segunda auditoría automatizada orientada a preparación de producción. Además de la comprobación estructural existente, verifica recursos locales, carga diferida de scripts, sincronización de caché, orden de inicialización, correspondencia entre las nueve puertas y el catálogo, y protecciones de navegación, radio, video, regalos y dedicatoria.

- `scripts/auditoria_estatica.py`: integridad estructural, metadatos, rutas y catálogo.
- `scripts/auditoria_produccion.py`: controles de preparación de producción e integraciones.
- `.github/workflows/calidad.yml`: ejecuta ambas auditorías y la comprobación de sintaxis JavaScript.
- `docs/PLAN-EVOLUCION-5.0.md`: diagnóstico, prioridades, pruebas reales pendientes y condiciones de aceptación.

La auditoría automática no reemplaza las pruebas en navegador. La siguiente etapa debe verificar las salas, navegación, reproductores, descargas y adaptación móvil en dispositivos reales o navegadores automatizados. La consolidación de CSS y la refactorización de módulos quedan condicionadas a esas pruebas para evitar regresiones.

## Pruebas de navegador · paquete 5.0

Se incorpora Playwright con Chromium para escritorio y emulación móvil. La suite comprueba las nueve puertas y sus salas, devolución del foco, enlaces profundos, historial atrás/adelante, selección audiovisual, ausencia de reproducción automática de radio, vista previa y descarga PNG de regalos, acceso por teclado y desbordamiento horizontal en distintos anchos.

- Configuración: `playwright.config.js`.
- Pruebas: `tests/browser/portal.spec.js`.
- Ejecución: nuevo job `navegador` dentro de `.github/workflows/calidad.yml`, condicionado a que las auditorías estáticas aprueben.

La suite bloquea solicitudes a servicios externos: valida el comportamiento del portal sin confundirlo con la disponibilidad de YouTube, Zeno u otras plataformas. La primera ejecución debe revisarse antes de considerar aprobada la experiencia real.

## Medición de rendimiento · línea de base

Se incorpora `scripts/inventario_rendimiento.py` al workflow. El informe mide el peso real de cada hoja CSS y script JavaScript enlazado por la portada, calcula una estimación gzip individual, identifica los cinco recursos más pesados y advierte sobre exceso de hojas CSS o peso inicial elevado.

Esta medición es una línea de base de recursos, no una puntuación Lighthouse ni una medición de Core Web Vitals. La optimización debe decidirse después de comparar el informe con pruebas de navegador y mediciones reales de carga.

## Historial de actualización · versión 3.14

La portada incorpora una selección ampliada de seis producciones del canal oficial de Ocarina y una colección de seis regalos gráficos originales descargables en PNG de alta resolución. Las piezas se inspiran en registros identificables del archivo audiovisual: Cosechas Chañarenses, Escuela 273, Colonia japonesa, Feria Franca, Puesto Chañar y Festival de la Ñuke Mapu. Los enlaces conducen a los videos originales; las piezas gráficas son ilustraciones editoriales, no fotografías documentales ni sustitutos de los registros.

La versión visible del sitio en aquella etapa fue 3.14. El portal conserva sus nueve iniciativas, la autonomía de cada proyecto y la dedicatoria permanente.

## Experiencia del sitio · versión 6.30

La adaptación responsive usa medidas fluidas, contenedores con ancho máximo, tipografía escalable, áreas táctiles amplias y reorganización de secciones por rangos de pantalla. En celulares prioriza una sola columna, navegación clara y tarjetas legibles; en escritorio distribuye el contenido sin estirarlo en exceso.

La página pública adopta una única presentación institucional. Se eliminaron los tres modos de visualización, el selector de experiencias y el planetario como interfaz de entrada.

La portada contiene:

- Presentación institucional y propósito.
- Principios de trabajo.
- Accesos equivalentes a las iniciativas.
- Participación y enlaces de contacto público.
- Tres regalitos descargables, gratuitos y sin registro.
- Dedicatoria permanente a Rosa Benita Bustos.

Las salas integradas permiten conocer cada iniciativa dentro del portal y conservan un enlace alternativo al proyecto original. Las integraciones de terceros dependen de sus políticas, disponibilidad, navegador y conexión.

## Estructura del repositorio

La página pública se mantiene deliberadamente breve: presentación, nueve accesos, colección de regalos, dedicatoria y canales de contacto. La descripción de Ocarina Producciones aclara su aporte al universo sin establecer una jerarquía sobre los demás proyectos.


- `index.html`: portada institucional, metadatos, navegación, iniciativas y dedicatoria.
- `assets/css/institucional-670.css`: sistema visual institucional consolidado, responsive y accesible.
- `assets/css/salas.css` y `assets/css/salas-540.css`: presentación y adaptación de las salas integradas.
- `assets/css/dedicatoria-estable.css`: tratamiento visual de la dedicatoria.
- `assets/css/regalos-560.css`: presentación de los regalitos.
- `assets/js/proyectos.js`: catálogo de iniciativas y destinos.
- `assets/js/salas.js`: apertura y cierre de salas, integraciones y reproductores.
- `assets/js/regalos-600.js`: generación local de los tres regalitos.
- `assets/js/version.js`: versión publicada.
- `assets/img/`: identidad gráfica, ilustraciones y retrato de la dedicatoria.
- `scripts/auditoria_estatica.py`: comprobaciones de estructura, rutas, metadatos y catálogo.
- `.github/workflows/calidad.yml`: comprobación de sintaxis JavaScript y auditoría estática.

## Mantenimiento

Antes de cada modificación:

1. Inspeccionar los archivos actuales de `main`.
2. Definir el alcance y conservar las funciones que no forman parte del cambio.
3. Verificar destinos, rutas, recursos, metadatos y versión.
4. Comprobar sintaxis JavaScript y ejecutar la auditoría estática.
5. Revisar en móvil y escritorio, con teclado y controles táctiles.
6. Probar apertura y cierre de salas, navegación del navegador, enlaces, reproductores y descargas.
7. No declarar pruebas visuales o funcionales que no se hayan realizado.

## Dedicatoria

La dedicatoria a **Rosa Benita Bustos** es permanente y debe conservarse en futuras versiones, independientemente de cambios de diseño, contenido o tecnología.

---

**Un desarrollo tecnológico de Universo Ocarina · Elías Martínez**  
San Patricio del Chañar · Neuquén · Argentina


## Sistema visual institucional 7.00

La portada conserva una dirección de arte editorial sobria y cálida. Las cinco hojas institucionales acumuladas entre 6.10 y 6.50 se consolidaron en `assets/css/institucional-670.css`, manteniendo el orden de cascada y sumando un refinamiento de foco visible, legibilidad, controles táctiles y movimiento reducido. La ilustración de portada se usa como recurso transitorio de identidad; será reemplazada por fotografía territorial propia cuando se incorpore el original.


## Experiencia breve y cercana 7.00

La portada se reorganiza para que las personas comprendan rápidamente qué es el Multiverso, elijan una de sus iniciativas, accedan a los regalitos gratuitos o encuentren cómo conectar. Se redujo el texto repetido y la altura de las secciones, se simplificaron las llamadas a la acción y se mantuvo la igualdad visual entre las nueve iniciativas. La capa está en `assets/css/institucional-670.css`.


## Consolidación técnica 7.00

- Se consolidaron las cinco hojas de estilo institucionales en un único archivo para reducir solicitudes y simplificar el mantenimiento.
- Se evolucionó el símbolo circular de la marca conservando su lenguaje cromático y su silueta reconocible.
- Se corrigieron los metadatos de vista previa para que no utilicen el retrato personal de la dedicatoria como imagen institucional.
- Se reforzaron los estados de foco de teclado, la lectura móvil, las áreas táctiles y la preferencia de movimiento reducido.
- La fotografía propia de portada sigue pendiente de incorporación; no se presenta una imagen de archivo como fotografía local.


## Dirección de arte editorial 7.00

La versión 7.00 refina la experiencia visual sin alterar el propósito ni la autonomía de las nueve iniciativas. La portada adopta una composición editorial con mayor contraste tipográfico, paleta territorial sobria, jerarquía clara, ritmo de lectura y espacios de descanso. Las tarjetas de iniciativas ganan consistencia visual, foco y estados de interacción; los regalitos reciben una presentación más cuidada; la dedicatoria mantiene su retrato original y su carácter íntimo.

La ilustración de portada sigue identificada como ilustración y no se presenta como fotografía documental. La fotografía territorial propia queda pendiente de incorporación cuando se entregue el archivo original. La hoja 7.00 funciona como capa de dirección de arte sobre la base 6.70 para evitar reescribir de golpe el sistema funcional y reducir el riesgo de regresiones.


## Experiencia de regalos 7.00

La sección de regalos incorpora vistas previas ampliables, tres composiciones gráficas originales y descargas PNG de alta resolución generadas localmente en el dispositivo, con SVG como alternativa. No requiere registro ni recopila datos. Se mejoraron la jerarquía editorial, las tarjetas, la navegación móvil y los mensajes accesibles de estado.


## Calidad integral 7.00

La versión 7.00 incorpora una capa final de calidad de experiencia: navegación con estado de sección para lectores de pantalla, foco visible consistente, objetivos de anclaje compatibles con el encabezado fijo, estados de interacción más claros y ajustes de lectura y movimiento reducido. Las imágenes ilustrativas de las tarjetas se declaran decorativas cuando el nombre del proyecto ya aporta la información accesible. La portada identifica explícitamente su paisaje como ilustración editorial. Se mantiene pendiente la fotografía territorial original para sustituirla cuando sea entregada; no se utiliza fotografía de archivo como si fuera propia.


## Recorrido integral y orden visual 7.10

La versión 7.10 ordena la experiencia de principio a fin: propósito, iniciativas, regalitos, participación/contacto y dedicatoria. La navegación principal respeta esa secuencia y utiliza nombres directos. Se ajustan los puntos de quiebre para tabletas y teléfonos, el reparto de espacio en encabezados, tarjetas y botones, la prevención de desbordes horizontales, el tamaño de objetivos táctiles, los márgenes de anclaje y la convivencia de los elementos flotantes. La auditoría incorpora una comprobación explícita del orden de lectura y navegación.


## Acceso directo y foco 7.20

Se corrige el enlace de salto «Ir directamente a las iniciativas»: permanece fuera de la vista mientras no se utiliza y aparece al recibir foco de teclado, evitando superponerse al encabezado. La sección de iniciativas pasa a ser un destino enfocable para que el salto traslade también el foco y no solo el desplazamiento visual. Se conserva el acceso desde la navegación principal y desde la llamada a la acción de portada.


## Integración de redes, radio y regalos · versión 7.30

Se conectan los accesos públicos de Instagram, Facebook, YouTube y Radiando Ando, conservando cada plataforma como origen de sus publicaciones y emisiones. La sala Ocarina Social incorpora una selección audiovisual del canal público (Cosechas Chañarenses, 50 años · Escuela 273 y Colonia japonesa), miniaturas enlazadas a sus videos originales y accesos directos a las cuatro plataformas. Las vistas incrustadas de Instagram y Facebook dependen de las políticas de cada servicio y mantienen enlaces alternativos.

El reproductor persistente se identifica como Radiando Ando, nombre de la emisora pública en Zeno. Se conserva el control de reproducción, pausa y volumen; no se inventan datos de canción o programa que la señal no proporcione.

Los tres regalitos se rediseñan con identidad editorial de Universo Ocarina y códigos QR generados localmente hacia contenido público: una postal al registro Cosechas Chañarenses, un fondo a Radiando Ando y una tarjeta a Instagram. Las piezas siguen descargándose sin registro ni servicios externos. No se presenta una ilustración como fotografía documental; las fotografías originales para nuevas ediciones quedan pendientes de incorporar desde el archivo propio.


La versión 7.31 ajusta la composición de la postal para mantener el código QR, su leyenda y el pie editorial en áreas separadas, y alinea el dial gráfico de la sala de radio con el nombre Radiando Ando.


La versión 7.32 amplía el área blanca de los códigos QR de los regalos para mantener también dentro de ella las leyendas de lectura y mejorar su separación del pie gráfico.


La versión 7.33 simplifica la lectura de las matrices QR para ampliar compatibilidad con navegadores móviles antiguos, manteniendo los códigos generados localmente y sin dependencias externas.


## Versión 7.40 · Ocarina Producciones y regalos documentales

- Se incorporó una presentación explícita de Ocarina Producciones como línea de producción audiovisual, fotográfica y comunicacional, diferenciada de las demás iniciativas independientes del Multiverso.
- Se sumaron seis fotogramas/enlaces de producciones públicas en la sala social y tres registros destacados en la portada. Las miniaturas se sirven desde YouTube; no se presentan como fotografías originales descargadas.
- Los tres regalos ahora enlazan mediante QR a registros locales concretos: Cosechas Chañarenses, 50 años de la Escuela 273 y Colonia japonesa.
- Radiando Ando permanece como señal de escucha independiente, con su reproductor en la sala de radio; no se atribuye su producción a Ocarina.
- Los QR se ajustaron para representar exactamente el ancho de módulos declarado.
- Las fotografías originales de Ocarina todavía deben incorporarse desde el archivo propio del productor. No se reutiliza el retrato de la dedicatoria.


## Versión 2.20 · Buscador y filtros temáticos

Se incorpora un buscador accesible para localizar las nueve iniciativas por nombre, descripción y palabras visibles, junto con filtros temáticos para cultura, audiovisual, naturaleza, comunidad, herramientas y redes. El recuento informa cuántos resultados permanecen visibles al combinar búsqueda, categoría y favoritos. Se corrige la inicialización del explorador: los favoritos ya no dependen de un contenedor que no estaba presente en la portada y ahora se integran con el filtrado sin perder las preferencias guardadas localmente. No se agregan cuentas, seguimiento ni servicios externos.

La prueba funcional de navegador y la verificación visual en dispositivos reales quedan pendientes de ejecución; la escritura de los archivos y el commit no equivalen a una validación de publicación.
