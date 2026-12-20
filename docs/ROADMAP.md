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

### PORTFOLIO-006 — Componentes de contenido y proyectos

- **Estado:** pendiente.
- **Objetivo y alcance:** crear componentes y datos mantenibles para contenido y proyectos personales y del ecosistema Vetrabyte.
- **Dependencias:** PORTFOLIO-003, PORTFOLIO-004 y PORTFOLIO-005.
- **Aceptación:** contenido separado de presentación, datos confirmados o marcados como provisionales, secciones legibles sin imágenes definitivas.
- **Validación:** tipos, build, revisión de contenido, teclado y responsive.

## Fase II — Producción visual

### PORTFOLIO-007 — Retrato y hero cinematográfico

- **Estado:** pendiente.
- **Objetivo y alcance:** completar la revisión e integración visual del Hero cinematográfico centrado en Nicolas, cuyo recurso y composición se adelantaron en PORTFOLIO-005A.
- **Dependencias:** fase I completada y recursos o autorizaciones necesarios.
- **Aceptación:** retrato humano sin despiece, identidad personal prioritaria, textos independientes y alternativa accesible.
- **Validación:** revisión de identidad y derechos, responsive, carga y movimiento reducido.

### PORTFOLIO-008 — Retrato cibernético y despiece facial

- **Estado:** pendiente.
- **Objetivo y alcance:** producir capas independientes y componer el despiece facial cibernético exclusivamente en Skills.
- **Dependencias:** fase I completada y retrato y capas autorizados.
- **Aceptación:** composición 2.5D progresiva y reversible, habilidades legibles y alternativa estática.
- **Validación:** scroll, movimiento reducido, responsive, carga y rendimiento de la composición.

### PORTFOLIO-009 — Despiece del logo Vetrabyte

- **Estado:** pendiente.
- **Objetivo y alcance:** producir la composición del monograma original para revelar proyectos.
- **Dependencias:** fase I completada y logo original autorizado.
- **Aceptación:** despiece reversible en Proyectos, geometría, proporciones y tipografía del logo respetadas, contenido accesible sin animación.
- **Validación:** fidelidad al original, scroll, movimiento reducido y responsive.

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
