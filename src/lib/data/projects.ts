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
  technologies?: readonly string[];
  details?: Partial<Record<Locale, ProjectDetails>>;
}

export const projects: readonly [Project, ...Project[]] = [
  { id: 'runika', name: 'Rúnica' },
  { id: 'caelis', name: 'Caelis' },
  { id: 'sonar', name: 'Sonar' },
  { id: 'kinetra', name: 'Kinetra' },
  { id: 'redux', name: 'Redux' },
  { id: 'beaconchat', name: 'BeaconChat' },
  { id: 'viajeseguro', name: 'ViajeSeguro' },
];
