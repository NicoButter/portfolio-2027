# Calidad y validación

## Objetivos

- Responsive desde 320 px, sin desbordamiento horizontal ni desplazamientos inesperados del layout.
- Animaciones fluidas con objetivo de 60 FPS en dispositivos compatibles y LCP objetivo de hasta 2,5 segundos. Son objetivos, no mediciones ni garantías.
- Carga progresiva y diferida de imágenes según prioridad; reservar espacio para recursos.
- HTML semántico, navegación y foco visibles por teclado, contraste adecuado y contenido disponible sin animaciones. Respetar `prefers-reduced-motion`.
- SEO y metadatos sociales apropiados al contenido y dominio confirmados.

## Validaciones por incremento

En la inicialización, documentar y ejecutar los comandos de instalación, comprobación de tipos, build y demás verificaciones que existan; no inventar comandos antes de configurar el proyecto. Para cambios visuales, comprobar anchos representativos desde 320 px y ausencia de desbordamiento. Para animaciones, comprobar avance y retroceso, limpieza, navegación con teclado y movimiento reducido; verificar contenido sin JavaScript o sin animaciones cuando corresponda.

Antes de producción, medir LCP y estabilidad visual en condiciones y dispositivos documentados, evaluar fluidez con herramientas de rendimiento, revisar accesibilidad y contraste con herramientas y pruebas manuales, y comprobar metadatos, enlaces y recursos en el build servido. Registrar entorno, método, resultados y limitaciones; corregir problemas o declarar pendientes. Las comprobaciones automáticas no sustituyen la revisión manual.

## PORTFOLIO-000

Validar existencia y coherencia de la documentación, cobertura de los criterios solicitados y ausencia de implementación funcional. No hay build, pruebas de interfaz ni mediciones de rendimiento en esta etapa.
