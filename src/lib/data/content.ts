import type { ContactChannel } from './contact';

export type Locale = 'es-AR' | 'en';
export const defaultLocale: Locale = 'es-AR';

export type SkillArea =
  | 'architecture'
  | 'frontend'
  | 'backend'
  | 'infrastructure'
  | 'databases'
  | 'design';

interface LandingContent {
  metaDescription: string;
  navigation: {
    label: string;
    open: string;
    close: string;
    home: string;
    skip: string;
  };
  home: {
    role: string;
    introduction: string;
    explore: string;
    themes: readonly string[];
    scroll: string;
  };
  about: {
    introduction: string;
    paragraphs: readonly string[];
    conclusion: string;
    portrait: string;
  };
  skills: {
    description: string;
    portrait: string;
    areas: Record<SkillArea, string>;
    humanException: {
      title: string;
      name: string;
      portrait: string;
      mastery: string;
      love: string;
      description: string;
      note: string;
    };
  };
  developments: {
    description: string;
    catalog: string;
    openPresentation: string;
    pending: string;
    category: string;
    status: string;
    technologies: string;
  };
  contact: {
    title: readonly [string, string];
    description: string;
    invitation: string;
    channels: Record<ContactChannel, string>;
    home: string;
  };
}

export const content: Record<Locale, LandingContent> = {
  'es-AR': {
    navigation: {
      label: 'Navegación principal',
      open: 'Abrir menú',
      close: 'Cerrar menú',
      home: 'Volver a Home',
      skip: 'Saltar al contenido principal',
    },
    metaDescription:
      'Portfolio personal de Nicolas, dedicado al desarrollo de software, proyectos e ideas.',
    home: {
      role: 'SOFTWARE · ENGINEERING · INNOVATION',
      introduction:
        'Desarrollo software. Diseño soluciones. Transformo ideas en tecnología.',
      explore: 'Explorar mi universo',
      themes: ['IDEAS', 'CÓDIGO', 'PRODUCTOS', 'SOLUCIONES'],
      scroll: 'Desplazarse',
    },
    about: {
      introduction:
        'La tecnología nunca fue solamente una herramienta. Fue mi manera de explorar el mundo.',
      paragraphs: [
        'Mi historia con la informática comenzó mucho antes de escribir mi primera línea de código. Entre computadoras de los años 80, sistemas operativos, terminales y una curiosidad difícil de apagar, descubrí un universo de posibilidades.',
        'Con el tiempo, aquella curiosidad se convirtió en una forma de pensar, aprender y construir.',
        'Hoy desarrollo software, diseño soluciones, exploro nuevas tecnologías y transformo ideas en productos a través de Vetrabyte, mi marca de desarrollo de software.',
        'Creo en el conocimiento compartido, el software libre, la experimentación y el aprendizaje continuo.',
        'No me interesa únicamente cómo funciona la tecnología, sino también qué podemos llegar a construir con ella.',
      ],
      conclusion: 'La curiosidad fue el comienzo. La innovación es el camino.',
      portrait: 'Retrato de Nicolas con una gorra de Vetrabyte',
    },
    skills: {
      description:
        'Un espacio para explorar conocimientos, herramientas y capacidades.',
      portrait:
        'Retrato cibernético de Nicolas con expresiones matemáticas luminosas.',
      humanException: {
        title: 'THE HUMAN EXCEPTION',
        name: 'Leticia',
        portrait: 'Retrato de Leticia con armadura azul y luces cálidas.',
        mastery: 'Mastery Level',
        love: 'Love Level',
        description:
          'No todo puede comprenderse. Algunas cosas simplemente se aman.',
        note: 'Indicadores en tono de humor.',
      },
      areas: {
        architecture: 'Arquitectura de software',
        frontend: 'Frontend',
        backend: 'Backend',
        infrastructure: 'Linux e infraestructura',
        databases: 'Bases de datos',
        design: 'Diseño e inteligencia artificial',
      },
    },
    developments: {
      description: 'Diferentes desafíos. Una misma visión.',
      catalog: 'Proyectos de Vetrabyte',
      openPresentation: 'Ver tarjeta a tamaño completo',
      pending: 'Detalles del proyecto pendientes de confirmación.',
      category: 'Categoría',
      status: 'Estado del proyecto',
      technologies: 'Tecnologías',
    },
    contact: {
      title: ['CONSTRUYAMOS', 'EL FUTURO.'],
      description: 'Las grandes ideas comienzan con una conversación.',
      invitation: 'Hablemos de tu próximo proyecto.',
      channels: {
        email: 'Correo electrónico',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        vetrabyte: 'Vetrabyte',
        cv: 'Descargar CV',
      },
      home: 'Volver al inicio',
    },
  },
  en: {
    navigation: {
      label: 'Main navigation',
      open: 'Open menu',
      close: 'Close menu',
      home: 'Back to Home',
      skip: 'Skip to main content',
    },
    metaDescription:
      'Nicolas’s personal portfolio, dedicated to software development, projects and ideas.',
    home: {
      role: 'SOFTWARE · ENGINEERING · INNOVATION',
      introduction:
        'I develop software. I design solutions. I turn ideas into technology.',
      explore: 'Explore my universe',
      themes: ['IDEAS', 'CODE', 'PRODUCTS', 'SOLUTIONS'],
      scroll: 'Scroll',
    },
    about: {
      introduction:
        'Technology was never just a tool. It was my way of exploring the world.',
      paragraphs: [
        'My story with computing began long before I wrote my first line of code. Among computers from the 1980s, operating systems, terminals and an insatiable curiosity, I discovered a universe of possibilities.',
        'Over time, that curiosity became a way of thinking, learning and building.',
        'Today I develop software, design solutions, explore new technologies and turn ideas into products through Vetrabyte, my software development brand.',
        'I believe in shared knowledge, open-source software, experimentation and continuous learning.',
        'I am interested not only in how technology works, but also in what we can build with it.',
      ],
      conclusion: 'Curiosity was the beginning. Innovation is the way forward.',
      portrait: 'Portrait of Nicolas wearing a Vetrabyte cap',
    },
    skills: {
      description: 'A space to explore knowledge, tools and capabilities.',
      portrait:
        'Cybernetic portrait of Nicolas with glowing mathematical expressions.',
      humanException: {
        title: 'THE HUMAN EXCEPTION',
        name: 'Leticia',
        portrait: 'Portrait of Leticia in blue armor with warm lighting.',
        mastery: 'Mastery Level',
        love: 'Love Level',
        description:
          'Not everything can be understood. Some things are simply loved.',
        note: 'Playful indicators.',
      },
      areas: {
        architecture: 'Software architecture',
        frontend: 'Frontend',
        backend: 'Backend',
        infrastructure: 'Linux and infrastructure',
        databases: 'Databases',
        design: 'Design and artificial intelligence',
      },
    },
    developments: {
      description: 'Different challenges. One vision.',
      catalog: 'Vetrabyte projects',
      openPresentation: 'View full-size card',
      pending: 'Project details awaiting confirmation.',
      category: 'Category',
      status: 'Project status',
      technologies: 'Technologies',
    },
    contact: {
      title: ["LET'S BUILD", 'THE FUTURE.'],
      description: 'Great things begin with a conversation.',
      invitation: "Let's talk about your next project.",
      channels: {
        email: 'Email',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        vetrabyte: 'Vetrabyte',
        cv: 'Download CV',
      },
      home: 'Back to top',
    },
  },
};
