# Roadmap

Cada incremento requiere autorización antes de iniciarse. Los criterios indican condiciones de aceptación; las validaciones deben registrar resultados y limitaciones. El contenido y los recursos definitivos dependen de información y aprobaciones disponibles. Durante la infraestructura se usarán solo recursos provisionales ligeros, contenedores CSS, siluetas o formas geométricas cuando sean necesarios, sin generar ni descargar imágenes ni usar fotografías provisionales de terceros.

## Fase I — Infraestructura

### PORTFOLIO-000 — Fundación documental

- **Estado:** completado y aprobado.
- **Objetivo y alcance:** establecer documentación, dirección y límites técnicos.
- **Dependencias:** ninguna.
- **Aceptación:** documentación coherente, stack y restricciones registrados, sin implementación funcional.
- **Validación:** revisión documental y estado del repositorio.

### PORTFOLIO-001 — Inicialización del frontend

- **Estado:** completado y aprobado por el propietario tras su revisión visual.
- **Objetivo y alcance:** inicializar el frontend estático y una pantalla provisional.
- **Dependencias:** PORTFOLIO-000.
- **Aceptación:** frontend ejecutable y compilable, stack configurado y pantalla provisional responsive.
- **Validación:** instalación, tipos, lint, build y revisión visual del propietario; la verificación visual mediante el navegador del agente no estuvo disponible.

### PORTFOLIO-001A — Corrección de identidad y planificación

- **Estado:** completado y aprobado por el propietario.
- **Objetivo y alcance:** establecer la identidad personal, actualizar textos provisionales y reorganizar el roadmap por fases.
- **Dependencias:** PORTFOLIO-001 aprobado.
- **Aceptación:** Nicolas es el protagonista, Vetrabyte identidad secundaria, pantalla y documentación coherentes, decisiones históricas conservadas y sin nuevas funcionalidades.
- **Validación:** tipos, lint, build y `git diff --check`.

### PORTFOLIO-002 — Sistema de diseño y tipografía

- **Estado:** dirección visual aprobada por el propietario mediante capturas de escritorio; verificaciones responsive, teclado, consola y movimiento reducido pendientes.
- **Objetivo y alcance:** definir fundamentos visuales, tipografía, componentes y muestra provisional; documentar la arquitectura de información y preparar datos tipados en `es-AR` y `en`, sin implementar navegación ni selector.
- **Dependencias:** PORTFOLIO-001A.
- **Aceptación:** fundamentos documentados y sin imágenes definitivas; datos de navegación e idiomas preparados, sin secciones ni navegación implementadas. La revisión responsive y de accesibilidad en navegador queda pendiente.
- **Validación:** revisión visual a distintos tamaños y contraste de combinaciones utilizadas.

### PORTFOLIO-003 — Estructura completa de la landing

- **Estado:** estructura visual general aprobada por el propietario mediante capturas de escritorio; pruebas en navegador pendientes.
- **Objetivo y alcance:** estructurar Home, About Me, Skills, Developments, Lab y Contact con contenido confirmado o provisional explícito.
- **Dependencias:** PORTFOLIO-002.
- **Aceptación:** secciones semánticas en el orden previsto, identidad personal clara y recursos provisionales ligeros.
- **Validación:** revisión de estructura, contenido, responsive y disponibilidad sin animación.

### PORTFOLIO-004 — Navegación y comportamiento responsive

- **Estado:** implementación y validaciones automáticas completadas; verificaciones en navegador pendientes por indisponibilidad del navegador.
- **Objetivo y alcance:** conectar las secciones mediante anclas, sección activa y navegación responsive; respetar movimiento reducido y enlaces directos, sin router.
- **Dependencias:** PORTFOLIO-003.
- **Aceptación:** navegación funcional con teclado, foco visible y adaptación desde 320 px sin desbordamiento horizontal.
- **Validación:** teclado y tamaños móviles, tablet y escritorio.

### PORTFOLIO-005 — Infraestructura de animaciones GSAP

- **Estado:** pendiente.
- **Objetivo y alcance:** preparar mecanismos necesarios de animación y scroll sin recursos definitivos ni arquitectura prematura.
- **Dependencias:** PORTFOLIO-003 y PORTFOLIO-004.
- **Aceptación:** animaciones reversibles, limpieza del ciclo de vida y alternativa de movimiento reducido; contenido accesible sin efectos.
- **Validación:** scroll en ambos sentidos, desmontaje, movimiento reducido y teclado.

### PORTFOLIO-005A — Hero cinematográfico

- **Estado:** implementado; revisión visual y responsive pendiente por indisponibilidad del navegador.
- **Objetivo y alcance:** integrar en Home el retrato suministrado y aprobado por el propietario, la composición editorial y sus textos bilingües, sin animaciones complejas ni cambios en otras secciones.
- **Dependencias:** estructura y navegación existentes; imagen proporcionada por el propietario. Este incremento autorizado adelanta el Hero sin iniciar PORTFOLIO-005 ni sustituir las validaciones pendientes de PORTFOLIO-007.
- **Aceptación:** imagen humana sin deformar, textos y CTA en HTML, identidad accesible y carga prioritaria; revisión visual de recortes, legibilidad y navegación pendiente.
- **Validación:** tipos, lint, build, `git diff --check` y comparación sin pérdida del recurso; los tamaños de pantalla y la consola requieren navegador.

### PORTFOLIO-005B — Integración del retrato de Skills

- **Estado:** implementado y validado.
- **Objetivo y alcance:** convertir e integrar el retrato maestro proporcionado y aprobado para Skills — Inside My Mind, reservando una estructura preparada para futuras capas alineadas, sin segmentación ni animación.
- **Dependencias:** sección Skills existente e imagen aprobada por el propietario.
- **Aceptación:** WebP sin pérdida de 768 × 1024 px; retrato fluido con proporción original, carga diferida y texto alternativo localizado; dos columnas en escritorio y disposición vertical en móvil; retrato documentado como maestro aprobado para la futura deconstrucción geométrica.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check` completados correctamente; la comparación de píxeles entre PNG y WebP sin pérdida dio 0 diferencias. En navegador se revisaron 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080: se mantuvieron la proporción 3:4 y las composiciones responsive previstas, sin desbordamiento horizontal ni errores de consola.

### PORTFOLIO-005C — Deconstrucción geométrica de Skills

- **Estado:** implementado, pendiente de revisión del propietario.
- **Alcance:** siete fragmentos CSS con vértices compartidos sobre el retrato maestro de PORTFOLIO-005B. El estado ensamblado conserva el WebP completo como única imagen visible. La separación y el restablecimiento se prueban con un control exclusivo de desarrollo.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. La geometría cubre el 100 % del marco y cada borde interior coincide con el de su vecino. En Chromium se probaron los estados 0, 25, 50, 75 y 100 a 320, 390, 768, 1024, 1440 y 1920 px de ancho útil sin desbordamiento. Al restablecer, las capturas coincidieron píxel a píxel con el estado inicial. Se verificaron el teclado, una única descripción accesible del retrato y la ausencia del control en producción.
- **Limitaciones observadas:** Chromium registró el 404 preexistente de `favicon.ico` en ambos modos. Con una barra de desplazamiento clásica y un ancho exterior de 320 px, la regla global preexistente de ancho mínimo genera desbordamiento porque quedan 305 px útiles.
- **Peso medido:** 3.905.119 bytes en archivos de producción. Los retratos suman 3.821.922 bytes y el WebP de Skills aporta 835.094 bytes, responsable del aumento de imagen de PORTFOLIO-005B. Respecto del build disponible al inicio de PORTFOLIO-005C, JavaScript y CSS suman 2.545 bytes adicionales.

### PORTFOLIO-005D/E — Inside My Mind: Cinematic Skill Reveal

- **Estado:** implementado, pendiente de revisión visual del propietario.
- **Secuencia:** una timeline de GSAP con ScrollTrigger y `scrub` mantiene el retrato completo hasta el 10 %, inicia la separación entre el 10 % y el 25 % y revela las categorías por pares entre el 25 % y el 45 %, el 45 % y el 65 %, y el 65 % y el 85 %. Del 85 % al 100 % se mantiene la composición completa antes de continuar hacia Developments. Al invertir el desplazamiento, la secuencia vuelve al retrato intacto.
- **Adaptación y accesibilidad:** el escenario se fija debajo de la navegación a partir de 700 × 520 px, con recorridos ajustados para escritorio y tablet. En tamaños menores, la revelación pasa al flujo vertical sin fijación. Las etiquetas permanecen en una única lista semántica; con movimiento reducido, se muestran junto al retrato estático. El contexto de GSAP revierte la timeline, el trigger y sus estilos al desmontar o cambiar las condiciones de pantalla.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. En Chromium se revisaron 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080. Se comprobó la secuencia en ambas direcciones, la entrada directa por `#skills`, la navegación hacia Developments, la continuidad en los límites de fijación, el redimensionamiento, el movimiento reducido y el árbol de accesibilidad. La eliminación del ancho mínimo global resolvió los 15 px de desbordamiento con barra clásica a 320 px exteriores.
- **Peso medido:** 4.023.425 bytes en archivos de producción. JavaScript ocupa 181.131 bytes (70,65 kB gzip), un aumento de 116.387 bytes sobre PORTFOLIO-005C. Los mapas de fuentes de una compilación de medición atribuyen aproximadamente 114 kB minificados a GSAP y ScrollTrigger, incluidas sus dependencias internas. El retrato maestro conserva sus 835.094 bytes.
- **Pendiente para un incremento posterior:** incorporar el favicon. El 404 preexistente fue el único error observado en la consola de Chromium.

### PORTFOLIO-005E.1 — Digital Mind Environment

- **Estado:** implementado, pendiente de revisión visual del propietario.
- **Alcance:** entorno CSS/SVG en cuatro capas, profundidad moderada de los siete fragmentos y 16 logos locales de Devicon sincronizados con las categorías en la timeline de Skills. El retrato maestro conserva sus bytes. La alternativa con movimiento reducido mantiene visibles las categorías y los logos.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. En Chromium se revisaron 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080, con avance y retroceso, navegación por anclas, cambio de tamaño y movimiento reducido. Se capturaron los estados 0 %, 25 %, 50 %, 75 % y 100 % a 1440 × 900. El 404 del favicon ya estaba registrado.
- **Peso medido:** 4.255.602 bytes en el build estático. Respecto de 005D/E, se agregaron 223.338 bytes de SVG, 1.072 bytes de licencia, 3.616 bytes de JavaScript y 4.151 bytes de CSS. La procedencia de los logos está documentada en [ASSETS.md](ASSETS.md).

### PORTFOLIO-005E.2 — The Human Exception

- **Estado:** implementado, pendiente de revisión visual del propietario.
- **Alcance:** salida reversible de los siete fragmentos, revelación del retrato de Leticia detrás de las capas de Nicolas y cierre bilingüe The Human Exception. Se conservan las seis categorías, los logos y el entorno digital.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. En Chromium se probaron 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080. Se verificaron la salida de las piezas, la revelación, la reversión, la navegación por anclas, la adaptación al visor y el movimiento reducido. Se capturaron los estados 0 %, 25 %, 50 %, 75 % y 100 % a 1440 × 900. El único error de consola observado fue el 404 preexistente del favicon.
- **Peso medido:** 4.751.247 bytes en archivos de producción. El WebP de Leticia aporta 492.958 bytes. Respecto de 005E.1, JavaScript y CSS crecen 1.750 y 937 bytes, respectivamente.

### PORTFOLIO-005F — Revisión cinematográfica

- **Estado:** aplazado hasta una revisión cinematográfica posterior.

### PORTFOLIO-006 — Componentes de contenido y proyectos

- **Estado:** pendiente.
- **Objetivo y alcance:** crear componentes y datos mantenibles para contenido y proyectos personales y del ecosistema Vetrabyte.
- **Dependencias:** PORTFOLIO-003, PORTFOLIO-004 y PORTFOLIO-005.
- **Aceptación:** contenido separado de presentación, datos confirmados o marcados como provisionales, secciones legibles sin imágenes definitivas.
- **Validación:** tipos, build, revisión de contenido, teclado y responsive.

### PORTFOLIO-006A — Vetrabyte Ecosystem

- **Estado:** implementado, pendiente de revisión visual.
- **Alcance:** encabezado editorial, logo original de Vetrabyte y selector para siete productos con Rúnica como selección inicial. Un panel compartido muestra los datos confirmados. La transición de marca mediante desplazamiento y escala queda pendiente.
- **Recursos pendientes:** logos originales y capturas de los siete productos. El catálogo usa los nombres confirmados mientras se reúnen los recursos.
- **Validación:** tipos, lint, build y `git diff --check`. Chromium verificó el ancla, las siete selecciones y la estabilidad del panel a 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080. También se probaron hover, clic, toque, teclado, movimiento reducido y la variante en inglés del componente.
- **Peso:** build estático de 5.569.123 bytes. El WebP de Vetrabyte aporta 811.830 bytes.

### PORTFOLIO-006B — Brand Transition

- **Estado:** implementado, pendiente de revisión visual.
- **Alcance:** transición reversible del logo original de Vetrabyte desde el centro de la escena hasta su posición natural. El encabezado, el selector y el panel se revelan en la misma timeline. La selección de productos es independiente de la animación.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. En Chromium se comprobaron el centrado, la escala, el destino, la reversión y la selección a 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080. También se verificaron las anclas de Skills, Developments y Lab, el redimensionamiento, el movimiento reducido y la variante inglesa. Se capturaron cinco puntos de progreso a 1440 × 900.
- **Peso medido:** build de 5.571.302 bytes, 2.179 bytes más que 006A. JavaScript aumenta 1.882 bytes y CSS, 297 bytes. GSAP, ScrollTrigger y el logo se reutilizan.

## Fase II — Producción visual

### PORTFOLIO-007 — Retrato y hero cinematográfico

- **Estado:** pendiente.
- **Objetivo y alcance:** completar la revisión e integración visual del Hero cinematográfico centrado en Nicolas, cuyo recurso y composición se adelantaron en PORTFOLIO-005A.
- **Dependencias:** fase I completada y recursos o autorizaciones necesarios.
- **Aceptación:** retrato humano sin despiece, identidad personal prioritaria, textos independientes y alternativa accesible.
- **Validación:** revisión de identidad y derechos, responsive, carga y movimiento reducido.

### PORTFOLIO-007A — The Interactive Lab

- **Estado:** implementado, pendiente de revisión visual.
- **Alcance:** escritorio interactivo con cuatro paneles introductorios bilingües y dos niveles de iluminación. Zonas porcentuales sobre la imagen, controles de texto sincronizados en móvil y cierre de panel con Escape o botón. El contenido completo de cada categoría queda pendiente.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. Chromium verificó la alineación a 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080.
- **Peso:** WebP de 278.568 bytes; build de 8.525.631 bytes.

### PORTFOLIO-008 — Retrato cibernético y despiece facial

- **Estado:** pendiente.
- **Objetivo y alcance:** producir capas independientes y componer el despiece facial cibernético exclusivamente en Skills.
- **Dependencias:** fase I completada y retrato y capas autorizados.
- **Aceptación:** composición 2.5D progresiva y reversible, habilidades legibles y alternativa estática.
- **Validación:** scroll, movimiento reducido, responsive, carga y rendimiento de la composición.

### PORTFOLIO-008A — The Final Connection

- **Estado:** implementado, pendiente de revisión visual.
- **Alcance:** cierre editorial bilingüe, revelación única sin pinning, luz azul sensible al puntero y footer con regreso al inicio. Los cinco canales están preparados en datos tipados. Solo se renderizan destinos configurados.
- **Pendiente:** confirmar correo, perfiles de GitHub y LinkedIn, sitio de Vetrabyte y archivo del CV. Hasta contar con un correo confirmado, la llamada principal aparece como texto.
- **Validación:** `npm run check`, `npm run lint`, `npm run build` y `git diff --check`. Chromium verificó 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080, además del árbol accesible, la navegación por teclado, el regreso a Home, el movimiento reducido y el contenido en inglés. El 404 preexistente del favicon quedó como único error de consola observado.
- **Peso:** 8.536.121 bytes en archivos de producción, sin recursos gráficos agregados.

### PORTFOLIO-009 — Transición de marca Vetrabyte

- **Estado:** la transición de marca se implementó en PORTFOLIO-006B y queda pendiente de revisión visual.
- **Objetivo y alcance:** preparar una transición de desplazamiento y escala desde el contenedor del logo original, preservando sus proporciones y la legibilidad del catálogo.

### PORTFOLIO-010 — Recursos gráficos de proyectos y Labs

- **Estado:** pendiente.
- **Objetivo y alcance:** preparar e integrar capturas y recursos autorizados para proyectos y Labs.
- **Dependencias:** fase I completada y contenido y recursos autorizados.
- **Aceptación:** recursos pertinentes, optimizados y separados de textos y controles, con alternativas adecuadas.
- **Validación:** derechos y procedencia, calidad, peso, carga y responsive.

## Fase III — Integración y lanzamiento

### PORTFOLIO-011 — Integración visual y ajuste cinematográfico

- **Estado:** pendiente.
- **Objetivo y alcance:** integrar y ajustar el ritmo visual y las transiciones del conjunto.
- **Dependencias:** PORTFOLIO-007 a PORTFOLIO-010.
- **Aceptación:** experiencia coherente, identidad personal clara y contenido utilizable con movimiento reducido.
- **Validación:** revisión de continuidad, responsive, scroll y alternativas estáticas.

### PORTFOLIO-012 — Rendimiento, accesibilidad y SEO

- **Estado:** pendiente.
- **Objetivo y alcance:** optimizar y evaluar la experiencia y sus metadatos.
- **Dependencias:** PORTFOLIO-011 y contenido y dominio confirmados cuando correspondan.
- **Aceptación:** resultados medidos frente a los objetivos, problemas resueltos o registrados y metadatos pertinentes.
- **Validación:** mediciones de LCP, estabilidad y fluidez; accesibilidad automatizada y manual, teclado, contraste, enlaces y SEO.

### PORTFOLIO-013 — Validación integral

- **Estado:** pendiente.
- **Objetivo y alcance:** comprobar el sitio completo y registrar los resultados antes del lanzamiento.
- **Dependencias:** PORTFOLIO-012.
- **Aceptación:** recorridos y criterios revisados, incidencias resueltas o explícitamente registradas.
- **Validación:** build de producción, pruebas funcionales, responsive, accesibilidad, recursos y enlaces en entornos representativos.

### PORTFOLIO-014 — Despliegue en producción

- **Estado:** pendiente.
- **Objetivo y alcance:** preparar y publicar el build estático mediante Nginx en el entorno acordado.
- **Dependencias:** PORTFOLIO-013, entorno y dominio confirmados y autorización de publicación.
- **Aceptación:** sitio servido correctamente y procedimiento documentado.
- **Validación:** build de producción y comprobación de rutas, recursos, HTTPS y metadatos en el entorno desplegado.
