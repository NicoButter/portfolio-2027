export type Locale = 'es-AR' | 'en';
export const defaultLocale: Locale = 'es-AR';

interface ShowcaseContent {
  eyebrow: string;
  foundationsLabel: string;
  typographyLabel: string;
  colorLabel: string;
  interactionLabel: string;
  intro: string;
  explore: string;
  index: string;
  foundation: string;
  foundationDescription: string;
  typography: string;
  typographyDescription: string;
  typeSamples: readonly string[];
  colors: string;
  colorsDescription: string;
  surfaces: string;
  surfacesDescription: string;
  surfaceLabels: readonly string[];
  interactions: string;
  interactionsDescription: string;
  primary: string;
  secondary: string;
  textButton: string;
  disabled: string;
  counter: string;
  reset: string;
  endnote: string;
}

export const content: Record<Locale, ShowcaseContent> = {
  'es-AR': {
    eyebrow: 'Sistema de diseño / 001',
    foundationsLabel: 'Fundamentos de diseño',
    typographyLabel: '02 / TIPOGRAFÍA',
    colorLabel: '03 / COLOR Y ESPACIO',
    interactionLabel: '04 / INTERACCIÓN',
    intro:
      'Una exploración de tipografía, color y composición para el portfolio personal de Nicolas.',
    explore: 'Explorar fundamentos',
    index: 'Muestra de infraestructura',
    foundation: 'Una base para lo que viene.',
    foundationDescription:
      'Una identidad editorial, construida con intención. Esta muestra es un espacio de prueba, no el hero definitivo.',
    typography: 'La forma de las palabras.',
    typographyDescription:
      'Una escala fluida que se adapta al espacio, desde una voz monumental hasta el detalle técnico.',
    typeSamples: [
      'Más allá.',
      'Ideas en movimiento.',
      'Diseñar con intención.',
      'Forma y función.',
      'Una mirada cercana.',
      'El detalle también cuenta.',
      'Una base clara para construir experiencias digitales.',
      'Un texto secundario para acompañar cada idea.',
      'SISTEMA / ETIQUETA TÉCNICA',
    ],
    colors: 'Luz sobre la oscuridad.',
    colorsDescription:
      'Una paleta de superficies profundas, acentos eléctricos y neutros de precisión.',
    surfaces: 'Espacio para respirar.',
    surfacesDescription:
      'Las superficies y el espacio establecen el ritmo sin competir con el contenido.',
    surfaceLabels: [
      'Obsidian / Fondo',
      'Midnight / Superficie',
      'Deep Navy / Superficie elevada',
    ],
    interactions: 'Cada detalle responde.',
    interactionsDescription:
      'Controles nativos con estados visibles para explorar con puntero o teclado.',
    primary: 'Sumar interacción',
    secondary: 'Reiniciar',
    textButton: 'Volver a tipografía',
    disabled: 'No disponible',
    counter: 'Interacciones',
    reset: 'La cuenta volvió a cero.',
    endnote: 'Portfolio 2027 / Fundamentos en evolución',
  },
  en: {
    eyebrow: 'Design system / 001',
    foundationsLabel: 'Design foundations',
    typographyLabel: '02 / TYPOGRAPHY',
    colorLabel: '03 / COLOR & SPACE',
    interactionLabel: '04 / INTERACTION',
    intro:
      'An exploration of typography, color and composition for Nicolas’s personal portfolio.',
    explore: 'Explore foundations',
    index: 'Infrastructure showcase',
    foundation: 'A foundation for what comes next.',
    foundationDescription:
      'An editorial identity, built with intent. This showcase is a testing space, not the final hero.',
    typography: 'The shape of words.',
    typographyDescription:
      'A fluid scale that adapts to its space, from a monumental voice to technical detail.',
    typeSamples: [
      'Beyond.',
      'Ideas in motion.',
      'Design with intent.',
      'Form and function.',
      'A closer look.',
      'Details matter too.',
      'A clear foundation for building digital experiences.',
      'Secondary text to accompany each idea.',
      'SYSTEM / TECHNICAL LABEL',
    ],
    colors: 'Light on darkness.',
    colorsDescription:
      'A palette of deep surfaces, electric accents and precise neutrals.',
    surfaces: 'Room to breathe.',
    surfacesDescription:
      'Surfaces and space set the rhythm without competing with content.',
    surfaceLabels: [
      'Obsidian / Background',
      'Midnight / Surface',
      'Deep Navy / Raised surface',
    ],
    interactions: 'Every detail responds.',
    interactionsDescription:
      'Native controls with visible states to explore with pointer or keyboard.',
    primary: 'Add interaction',
    secondary: 'Reset',
    textButton: 'Return to typography',
    disabled: 'Unavailable',
    counter: 'Interactions',
    reset: 'The count returned to zero.',
    endnote: 'Portfolio 2027 / Foundations in progress',
  },
};
