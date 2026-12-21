export const contactChannels = [
  'email',
  'github',
  'linkedin',
  'vetrabyte',
  'cv',
] as const;

export type ContactChannel = (typeof contactChannels)[number];

export const contactDestinations: Partial<Record<ContactChannel, string>> = {};
