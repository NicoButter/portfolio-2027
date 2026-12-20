import type { Locale } from './content';

export interface ProjectImage {
  path: string;
  width: number;
  height: number;
}

interface ProjectDetails {
  description?: string;
  category?: string;
  status?: string;
  screenshots?: readonly (ProjectImage & { alt: string })[];
  links?: readonly { label: string; href: string }[];
}

export interface Project {
  id: string;
  name: string;
  logo?: ProjectImage;
  presentation?: ProjectImage & { alt: string };
  technologies?: readonly string[];
  details?: Partial<Record<Locale, ProjectDetails>>;
}

function presentation(id: string, alt: string) {
  return {
    path: `assets/projects/${id}/presentation.webp`,
    width: 1672,
    height: 941,
    alt,
  };
}

export const projects: readonly [Project, ...Project[]] = [
  {
    id: 'runika',
    name: 'Rúnica',
    presentation: presentation(
      'runika',
      'Plataforma de gestión docente con agenda, planificación, asistencia, evaluaciones, calificaciones e informes familiares. En producción. runika.vetrabyte.com.ar',
    ),
  },
  {
    id: 'caelis',
    name: 'Caelis',
    presentation: presentation(
      'caelis',
      'Red social para compartir fotos del cielo, seguir perfiles, comentar y participar en un Top 10 mensual. caelis.vetrabyte.com.ar',
    ),
  },
  {
    id: 'sonar',
    name: 'Sonar',
    presentation: presentation(
      'sonar',
      'Comunidad para descubrir bandas locales, seguir artistas, dar likes, comentar, registrar bandas y compartir música. sonar.vetrabyte.com.ar',
    ),
  },
  {
    id: 'kinetra',
    name: 'Kinetra',
    presentation: presentation(
      'kinetra',
      'Plataforma de fitness para gestionar pacientes, evaluaciones, antropometría, planes, rutinas, agenda y turnos. kinetra.vetrabyte.com.ar',
    ),
  },
  {
    id: 'redux',
    name: 'Redux',
    presentation: presentation(
      'redux',
      'Comunidad para publicar y descubrir cómics, dar likes, comentar y participar en un Top 10 mensual. En producción. redux.vetrabyte.com.ar',
    ),
  },
  {
    id: 'beaconchat',
    name: 'BeaconChat',
    presentation: presentation(
      'beaconchat',
      'Prototipo experimental de código abierto con licencia MIT para comunicarse sin internet ni cobertura celular mediante chat Bluetooth BLE, señales Morse y alertas SOS. github.com/NicoButter/beaconchat',
    ),
  },
  {
    id: 'viajeseguro',
    name: 'ViajeSeguro',
    presentation: presentation(
      'viajeseguro',
      'Demo educativa de CityBus para promover el uso seguro del transporte público, con educación vial, charlas interactivas, evaluación y QR. viajeseguro.vetrabyte.com.ar',
    ),
  },
  {
    id: 'misgastos',
    name: 'MisGastos',
    presentation: presentation(
      'misgastos',
      'Finanzas del hogar: ingresos, gastos, saldo disponible, cuentas, control de cuotas y reportes. misgastos.vetrabyte.com.ar',
    ),
  },
  {
    id: 'petlink',
    name: 'PetLink',
    presentation: presentation(
      'petlink',
      'Plataforma en desarrollo avanzado para municipios, veterinarias y responsables de mascotas. Incluye identificación con QR, gestión municipal, historias clínicas y animales callejeros.',
    ),
  },
  {
    id: 'kinetra-resonance',
    name: 'Kinetra Resonance',
    presentation: presentation(
      'kinetra-resonance',
      'Proyecto en construcción del ecosistema Kinetra. Descompone canciones en voces, instrumentos y frecuencias, y las traduce en señales visuales, movimiento de labios y vibración para personas hipoacúsicas.',
    ),
  },
];
