export type SectionId =
  'home' | 'about' | 'skills' | 'developments' | 'lab' | 'contact';

export interface NavigationItem {
  id: SectionId;
  label: string;
  subtitle: string;
}

// Identidad visual compartida por ambos idiomas; aún no se representa navegación.
export const navigation: readonly NavigationItem[] = [
  { id: 'home', label: 'Home', subtitle: 'Beyond the Interface' },
  { id: 'about', label: 'About Me', subtitle: 'The Human Behind the Code' },
  { id: 'skills', label: 'Skills', subtitle: 'Inside My Mind' },
  {
    id: 'developments',
    label: 'Developments',
    subtitle: 'Engineering Ideas into Reality',
  },
  { id: 'lab', label: 'Lab', subtitle: 'Beyond the Known' },
  { id: 'contact', label: 'Contact', subtitle: "Let's Build Something" },
];
