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
    brand: string;
    logo: string;
    featured: string;
    catalog: string;
    pending: string;
  };
  lab: { description: string; areas: readonly string[] };
  contact: { description: string; invitation: string; pending: string };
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
      description: 'Ideas que toman forma a través del desarrollo de software.',
      brand: 'Vetrabyte es la marca de desarrollo de software de Nicolas.',
      logo: 'Espacio reservado para el logo original de Vetrabyte',
      featured: 'Proyectos destacados',
      catalog: 'Catálogo de desarrollos',
      pending: 'Detalles de los proyectos pendientes de confirmación.',
    },
    lab: {
      description:
        'Un espacio abierto a preguntas, pruebas y nuevas posibilidades.',
      areas: [
        'Investigación',
        'Experimentación',
        'Prototipos',
        'Software libre',
        'Documentación técnica',
        'Divulgación tecnológica',
      ],
    },
    contact: {
      description: 'Las mejores ideas empiezan con una conversación.',
      invitation: 'Construyamos algo juntos.',
      pending: 'Canales de contacto pendientes de confirmación.',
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
      description: 'Ideas taking shape through software development.',
      brand: 'Vetrabyte is Nicolas’s software development brand.',
      logo: 'Space reserved for the original Vetrabyte logo',
      featured: 'Featured projects',
      catalog: 'Development catalog',
      pending: 'Project details awaiting confirmation.',
    },
    lab: {
      description:
        'An open space for questions, experiments and new possibilities.',
      areas: [
        'Research',
        'Experimentation',
        'Prototypes',
        'Open-source software',
        'Technical documentation',
        'Technology communication',
      ],
    },
    contact: {
      description: 'The best ideas begin with a conversation.',
      invitation: 'Let’s build something together.',
      pending: 'Contact channels awaiting confirmation.',
    },
  },
};

export const projectNames = [
  'Rúnica',
  'Caelis',
  'Sonar',
  'Kinetra',
  'Redux',
  'BeaconChat',
  'ViajeSeguro',
] as const;
export const contactChannels = ['GitHub', 'LinkedIn', 'Email'] as const;
