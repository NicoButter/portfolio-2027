# Portfolio 2027 — Beyond the Interface

Landing personal y profesional de Nicolas, protagonista del portfolio, para presentar su trabajo, habilidades e iniciativas tecnológicas mediante una experiencia editorial cinematográfica. Vetrabyte es su marca de desarrollo de software y una identidad secundaria dentro del portfolio. El idioma predeterminado es español de Argentina (`es-AR`), con inglés (`en`) preparado como idioma secundario.

PORTFOLIO-000, PORTFOLIO-001 y PORTFOLIO-001A están aprobados. PORTFOLIO-002 estableció el sistema de diseño. PORTFOLIO-003 incorpora la estructura provisional de las seis secciones, con contenido y recursos definitivos pendientes; PORTFOLIO-004 añade navegación principal responsive y persistente; la revisión en navegador permanece pendiente. La infraestructura se completará antes de producir imágenes definitivas.

## Documentación

- [Instrucciones para agentes](AGENTS.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Arquitectura de información e idiomas](docs/INFORMATION-ARCHITECTURE.md)
- [Sistema de diseño](docs/DESIGN-SYSTEM.md)
- [Roadmap y criterios de aceptación](docs/ROADMAP.md)
- [Dirección visual](docs/DESIGN-DIRECTION.md)
- [Decisiones arquitectónicas](docs/DECISIONS.md)
- [Organización de recursos](docs/ASSETS.md)
- [Calidad y validación](docs/QUALITY.md)

El stack previsto es Svelte 5, Vite, TypeScript estricto, Tailwind CSS 4, GSAP y ScrollTrigger, con despliegue estático futuro en Nginx. Los objetivos de rendimiento y accesibilidad son metas, no resultados medidos.

## Desarrollo

Entorno utilizado: Node.js 22.23.0 y npm 10.9.8. Vite instalado requiere Node.js `^20.19.0` o `>=22.12.0`; su plugin de Svelte requiere `^20.19`, `^22.12` o `>=24`.

```bash
npm install
npm run dev
npm run check
npm run lint
npm run build
```

El servidor de desarrollo muestra su dirección local en la terminal. El build estático se genera en `dist/`; `check` valida Svelte y TypeScript, y `lint` ejecuta ESLint y Prettier sobre la configuración y el código del frontend.

Versiones instaladas: Svelte 5.63.0, Vite 8.4.4, TypeScript 6.0.3, Tailwind CSS y su integración Vite 4.3.5, plugin Svelte para Vite 7.3.3, GSAP 3.15.1 y @lucide/svelte 1.94.0. Herramientas: svelte-check 4.8.1, ESLint 10.17.0, @eslint/js 10.0.1, eslint-plugin-svelte 3.24.1, typescript-eslint 8.76.0, globals 17.15.0, Prettier 3.10.3 y prettier-plugin-svelte 4.2.0. Las versiones exactas de dependencias transitivas quedan registradas en `package-lock.json`.
