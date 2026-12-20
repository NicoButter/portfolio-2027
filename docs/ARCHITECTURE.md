# Arquitectura

## Alcance

Una única landing estática personal y profesional de Nicolas, con `es-AR` como idioma predeterminado y `en` como secundario, sin aplicación administrativa ni plataforma de gestión. Vetrabyte es su marca de desarrollo de software y una identidad secundaria. Las secciones son Home, About Me, Skills, Developments, Lab y Contact, en ese orden; sus identificadores y propósitos se detallan en [INFORMATION-ARCHITECTURE.md](INFORMATION-ARCHITECTURE.md). La infraestructura se construirá antes de la producción visual definitiva.

## Stack aprobado

Svelte 5 y Vite, TypeScript en modo estricto, Tailwind CSS 4, GSAP con ScrollTrigger, CSS 3D, SVG y recursos WebP/AVIF. Canvas HTML5 se reserva para una necesidad justificada; Lucide es opcional. Las versiones efectivamente instaladas están registradas en el README y el lockfile. Nginx servirá el build estático en una etapa posterior.

No se incorporarán backend, base de datos, SvelteKit, Three.js, Blender, WebGL, Docker, CMS, autenticación ni PWA sin una modificación justificada y aprobada de estas decisiones.

## Organización prevista

- Componentes pequeños por responsabilidad y sección; estructura ampliada por incrementos según necesidad.
- Navegación e idiomas definidos en datos tipados centralizados, sin router ni biblioteca de internacionalización; selector y mecanismo global quedan para etapas posteriores.
- Contenido y datos de habilidades y proyectos independientes de los componentes visuales; enlaces y afirmaciones sujetos a información confirmada.
- Animaciones separadas de contenido y presentación, con inicialización y limpieza apropiadas al ciclo de vida. ScrollTrigger debe ser reversible y respetar movimiento reducido.
- Recursos gráficos independientes y reutilizables, con carga diferida para los pesados que no sean críticos. Reservar dimensiones para evitar cambios de layout.
- Contenido semántico accesible aunque falle o se desactive la animación. Navegación por teclado y adaptación desde 320 px.

## Composiciones futuras

El Hero priorizará la identidad personal de Nicolas y utilizará posteriormente un retrato humano independiente de textos y navegación. Durante la infraestructura se emplearán solo recursos provisionales ligeros, contenedores CSS, siluetas o formas geométricas; no se generarán ni descargarán imágenes ni se usarán fotografías provisionales de terceros. Skills compondrá capas transparentes 2.5D de un retrato cibernético con CSS y GSAP; Proyectos aplicará un despiece progresivo al monograma original. Ambos se planificarán con recursos independientes y estados legibles sin animación. No se implementan en este incremento.
