import type { Locale } from './content';

export const labTopics = [
  'terminal',
  'experiments',
  'dossier',
  'library',
] as const;
export type LabTopic = (typeof labTopics)[number];
export type LabZone = LabTopic | 'light';

export const labZones: readonly {
  id: LabZone;
  x: number;
  y: number;
  width: number;
  height: number;
}[] = [
  { id: 'terminal', x: 20, y: 45, width: 25, height: 34 },
  { id: 'experiments', x: 52, y: 57, width: 24, height: 35 },
  { id: 'dossier', x: 77.5, y: 41, width: 23, height: 30 },
  { id: 'library', x: 17, y: 81, width: 22, height: 21 },
  { id: 'light', x: 66.5, y: 20.5, width: 14, height: 10 },
];

interface LabCopy {
  description: string;
  instruction: string;
  image: string;
  light: string;
  close: string;
  topics: Record<LabTopic, { title: string; introduction: string }>;
}

export const labContent: Record<Locale, LabCopy> = {
  'es-AR': {
    description:
      'La curiosidad no necesita un laboratorio perfecto. Solo necesita un lugar donde experimentar.',
    instruction: 'Explorá los elementos del escritorio.',
    image:
      'Escritorio con dos monitores, una notebook, discos duros y una lámpara verde.',
    light: 'Iluminación del escritorio',
    close: 'Cerrar panel',
    topics: {
      terminal: {
        title: 'Historias desde la Terminal',
        introduction:
          'Un espacio para bitácoras sobre la terminal, Linux y los aprendizajes que surgen al resolver problemas.',
      },
      experiments: {
        title: 'Experimental Lab',
        introduction:
          'Un espacio para probar ideas, explorar herramientas y dar forma a prototipos.',
      },
      dossier: {
        title: 'Expediente Digital',
        introduction:
          'Un espacio para investigaciones y notas que documenten decisiones, preguntas y hallazgos técnicos.',
      },
      library: {
        title: 'Technical Library',
        introduction:
          'Un espacio para reunir documentación, manuales y referencias técnicas para consultar y volver a usar.',
      },
    },
  },
  en: {
    description:
      "Curiosity doesn't need a perfect laboratory. It only needs a place to experiment.",
    instruction: 'Explore the objects on the desk.',
    image: 'Desk with two monitors, a laptop, hard drives and a green lamp.',
    light: 'Desk lighting',
    close: 'Close panel',
    topics: {
      terminal: {
        title: 'Stories from the Terminal',
        introduction:
          'A place for notes on the terminal, Linux, and lessons learned while solving problems.',
      },
      experiments: {
        title: 'Experimental Lab',
        introduction:
          'A place to test ideas, explore tools, and build prototypes.',
      },
      dossier: {
        title: 'Digital Dossier',
        introduction:
          'A place for research and notes that document technical decisions, questions, and findings.',
      },
      library: {
        title: 'Technical Library',
        introduction:
          'A place to collect technical documentation, manuals, and references for future use.',
      },
    },
  },
};
