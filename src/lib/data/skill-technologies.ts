import type { SkillArea } from './content';

interface Technology {
  name: string;
  icon: `${string}.svg`;
}

export const skillTechnologies: Record<SkillArea, readonly Technology[]> = {
  architecture: [],
  frontend: [
    { name: 'Angular', icon: 'angular.svg' },
    { name: 'Svelte', icon: 'svelte.svg' },
    { name: 'JavaScript', icon: 'javascript.svg' },
    { name: 'TypeScript', icon: 'typescript.svg' },
    { name: 'HTML5', icon: 'html5.svg' },
    { name: 'CSS', icon: 'css3.svg' },
    { name: 'Tailwind CSS', icon: 'tailwindcss.svg' },
  ],
  backend: [
    { name: 'Python', icon: 'python.svg' },
    { name: 'Java', icon: 'java.svg' },
    { name: 'Django', icon: 'django.svg' },
  ],
  infrastructure: [
    { name: 'Linux', icon: 'linux.svg' },
    { name: 'Fedora', icon: 'fedora.svg' },
    { name: 'openSUSE', icon: 'opensuse.svg' },
    { name: 'Nginx', icon: 'nginx.svg' },
    { name: 'Git', icon: 'git.svg' },
  ],
  databases: [{ name: 'PostgreSQL', icon: 'postgresql.svg' }],
  design: [],
};
