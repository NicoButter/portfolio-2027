# Arquitectura

## Alcance

Una única landing estática, sin aplicación administrativa ni plataforma de gestión. Las secciones previstas son Hero, Sobre mí, Skills, Proyectos, Vetrabyte Labs y Contacto. La implementación comienza en PORTFOLIO-001; esta estructura es una guía, no un árbol de archivos ya existente.

## Stack aprobado

Svelte 5 y Vite, TypeScript en modo estricto, Tailwind CSS 4, GSAP con ScrollTrigger, CSS 3D, SVG y recursos WebP/AVIF. Canvas HTML5 se reserva para una necesidad justificada; Lucide es opcional. Se seleccionarán versiones estables y compatibles durante la inicialización. Nginx servirá el build estático en una etapa posterior.

No se incorporarán backend, base de datos, SvelteKit, Three.js, Blender, WebGL, Docker, CMS, autenticación ni PWA sin una modificación justificada y aprobada de estas decisiones.

## Organización prevista

- Componentes pequeños por responsabilidad y sección; estructura definitiva durante la inicialización.
- Contenido y datos de habilidades y proyectos independientes de los componentes visuales; enlaces y afirmaciones sujetos a información confirmada.
- Animaciones separadas de contenido y presentación, con inicialización y limpieza apropiadas al ciclo de vida. ScrollTrigger debe ser reversible y respetar movimiento reducido.
- Recursos gráficos independientes y reutilizables, con carga diferida para los pesados que no sean críticos. Reservar dimensiones para evitar cambios de layout.
- Contenido semántico accesible aunque falle o se desactive la animación. Navegación por teclado y adaptación desde 320 px.

## Composiciones futuras

El Hero utilizará un retrato humano independiente de textos y navegación. Skills compondrá capas transparentes 2.5D de un retrato cibernético con CSS y GSAP; Proyectos aplicará un despiece progresivo al monograma original. Ambos se planificarán con recursos independientes y estados legibles sin animación. No se implementan en este incremento.
