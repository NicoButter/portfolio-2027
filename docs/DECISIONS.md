# Decisiones arquitectónicas

## D-001 — Landing estática

Una sola landing personal y profesional, generada con Vite y servida como archivos estáticos. No hay backend, base de datos, CMS ni autenticación. Nginx queda previsto para el despliegue posterior.

## D-002 — Stack y límites

Svelte 5, TypeScript estricto, Tailwind CSS 4, GSAP y ScrollTrigger son el stack aprobado. CSS 3D, SVG y WebP/AVIF complementan la presentación; Lucide es opcional y Canvas requiere necesidad justificada. No usar SvelteKit, Three.js, Blender, WebGL, Docker ni PWA. Cualquier modificación requiere justificación y aprobación previa. Las versiones estables y compatibles se determinarán al implementar, no en esta fase documental.

## D-003 — Separación y progresión

Contenido, datos, presentación, animaciones y recursos se mantienen separados, sin abstracciones prematuras. Los componentes tendrán responsabilidades claras. Las secciones se desarrollarán por incrementos autorizados según el roadmap.

## D-004 — Movimiento y accesibilidad

El contenido debe ser accesible independientemente de las animaciones. Las animaciones de scroll serán reversibles y tendrán una alternativa para `prefers-reduced-motion`. Los objetivos de calidad no constituyen resultados medidos.

## D-005 — Identidad y recursos

El Hero muestra un retrato humano; el despiece cibernético queda para Skills. El monograma original de Vetrabyte se conserva sin reinterpretación y se empleará en Proyectos. Los recursos, textos y enlaces definitivos requieren fuentes o aprobación antes de su uso.

## D-006 — Fundación documental

PORTFOLIO-000 se limita a documentación: no se instalan dependencias, inicializa Svelte, implementan componentes o animaciones ni generan imágenes. No se realizan commits ni push automáticamente.

## D-007 — Base de frontend

PORTFOLIO-001 inicializa directamente en la raíz con npm, Vite y la integración oficial de Tailwind para Vite. La pantalla provisional es la única interfaz; no inicializa GSAP ni ScrollTrigger al cargar. Se usa `@lucide/svelte`, paquete oficial vigente, porque `lucide-svelte` está obsoleto. ESLint y Prettier comprueban el código y la configuración del frontend. Las carpetas futuras vacías no se versionan artificialmente.
