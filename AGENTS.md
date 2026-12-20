# Instrucciones para agentes

## Alcance y trabajo incremental

- Leer el README y la documentación pertinente antes de trabajar; inspeccionar solo lo necesario.
- Trabajar únicamente en el incremento autorizado y sus criterios de aceptación. No anticipar funcionalidades de incrementos posteriores ni cambiar decisiones aprobadas sin justificación y autorización previa.
- Preservar los cambios existentes y los archivos ajenos a la tarea. No hacer commits ni push automáticamente.
- Actualizar documentación y estado del roadmap cuando corresponda; distinguir resultados medidos de objetivos y registrar bloqueos.
- Al terminar, informar cambios, decisiones, validaciones y pendientes. Esperar autorización antes de iniciar el siguiente incremento.

## Restricciones técnicas

- Una sola landing estática con Svelte 5, Vite, TypeScript estricto, Tailwind CSS 4, GSAP y ScrollTrigger. Usar versiones estables y compatibles al inicializar.
- CSS 3D, SVG y recursos WebP/AVIF según necesidad; Canvas solo con necesidad justificada. Lucide es opcional. Nginx se reserva para el despliegue estático futuro.
- No incorporar backend, base de datos, SvelteKit, Three.js, Blender, WebGL, Docker, CMS, autenticación ni PWA. Cualquier cambio requiere justificación y aprobación previa.
- No instalar dependencias, inicializar el frontend, generar componentes o imágenes ni implementar animaciones durante PORTFOLIO-000.

## Convenciones

- Documentar en español; usar identificadores técnicos y nombres de archivos en inglés.
- Mantener componentes pequeños, contenido y datos separados de presentación y animación, y recursos gráficos independientes. Evitar dependencias y abstracciones prematuras.
- Preservar la geometría, proporciones y tipografía del logo original. No inventar datos personales, proyectos, enlaces ni métricas.
- Mantener el contenido disponible sin animación; respetar `prefers-reduced-motion`, teclado, HTML semántico y responsive desde 320 px. Las animaciones de scroll deben ser reversibles.

## Validación

- Aplicar las comprobaciones pertinentes al incremento y comunicar comandos, resultados y limitaciones. Para cambios futuros consultar [QUALITY.md](docs/QUALITY.md).
- No declarar cumplimiento de rendimiento, accesibilidad o compatibilidad sin mediciones o pruebas correspondientes.
