# Sistema de diseño

PORTFOLIO-002 presentó una muestra provisional, sustituida en PORTFOLIO-003 por la estructura de la landing. Los valores viven en `src/styles/app.css`: las variables CSS son la fuente única y `@theme inline` expone roles equivalentes a Tailwind 4 sin duplicar valores.

## Color y roles

| Paleta | Valor | Uso previsto |
| --- | --- | --- |
| Obsidian | `#040B15` | Fondo |
| Midnight | `#0A1422` | Superficie |
| Deep Navy | `#101E30` | Superficie elevada |
| Electric | `#005BFF` | Acento gráfico; no texto funcional predeterminado |
| Cyber Cyan | `#00D9FF` | Acento, enlaces, foco y botón primario |
| Steel Blue | `#3078D4` | Acento gráfico; no texto funcional predeterminado |
| Titanium | `#F5F8FC` | Texto principal |
| Silver | `#A5B4C8` | Texto secundario |
| Graphite | `#62748A` | Uso decorativo, no texto funcional |

Los roles incluyen fondo, superficies, texto principal/secundario/decorativo, borde, acento, interacción, hover y foco. El borde discreto es decorativo; los controles emplean bordes o focos de mayor contraste. Las combinaciones de texto Titanium/Silver sobre las tres superficies alcanzan al menos 7,97:1; Cyber Cyan sobre Obsidian y Midnight alcanza 11,63:1 y 10,89:1, respectivamente. Obsidian sobre Cyber Cyan alcanza 11,63:1. Cálculos sobre colores sólidos, no una auditoría integral de accesibilidad.

## Tipografía y composición

Display propone Space Grotesk, cuerpo Inter y etiquetas técnicas JetBrains Mono. Aún no se han incorporado archivos de fuentes: se usan fallbacks locales del sistema y no hay peticiones externas. Incorporar archivos WOFF2 con licencia y variantes justificadas en una etapa autorizada.

La escala usa `clamp()` para monumental, display, H1, H2, H3, destacado, cuerpo, secundario y técnico. Los roles incluyen interlineado y tracking; los títulos admiten división de palabras largas. Los espacios van de `--space-1` a `--space-6`, más un espaciado de sección fluido. El contenedor limita el ancho a 90 rem con márgenes fluidos; las secciones de viewport usan altura mínima `100svh`, sin altura fija. Hay tokens de borde, radio, sombra, capas, duración y curva, además de superficies y separadores.

## Componentes y estados

- `Container`: ancho y márgenes responsive, con contenido mediante snippet.
- `SectionHeading`: identificador opcional, título y descripción.
- `Button`: botón nativo con variantes primaria, secundaria y textual; soporta atributos nativos y disabled.
- `TextLink`: ancla nativa con destino obligatorio y atributos nativos.

Hover, foco visible y active usan colores y transiciones CSS; disabled tiene presentación propia. Las transiciones se reducen con `prefers-reduced-motion`. Los componentes siguen disponibles para incrementos posteriores; en PORTFOLIO-003 se reutiliza el enlace local. Las decisiones de interacción futuras deberán respetar semántica y contraste.

La cuadrícula y composición cambian a una columna en móviles estrechos; se contemplan 320 px como mínimo. La comprobación visual real, teclado y consola en navegador quedan pendientes cuando el entorno no disponga de navegador. Las comprobaciones automáticas no sustituyen esa revisión.
