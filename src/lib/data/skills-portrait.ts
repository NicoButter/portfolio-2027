import type { SkillArea } from './content';

type Point = readonly [x: number, y: number];

type FragmentId =
  | 'forehead'
  | 'left-eye'
  | 'right-eye'
  | 'nose'
  | 'left-cheek'
  | 'right-cheek'
  | 'jaw';

interface PortraitFragment {
  id: FragmentId;
  vertices: readonly Point[];
  offset: Point;
  rotation: number;
}

const foreheadLeft = [0, 34] as const;
const templeLeft = [22, 33] as const;
const browLeft = [43, 34] as const;
const bridge = [51, 32] as const;
const browRight = [59, 35] as const;
const templeRight = [79, 34] as const;
const foreheadRight = [100, 35] as const;

const eyeLeftOuter = [0, 44] as const;
const eyeLeftLower = [26, 43] as const;
const noseLeftUpper = [44, 42] as const;
const noseRightUpper = [57, 43] as const;
const eyeRightLower = [78, 44] as const;
const eyeRightOuter = [100, 45] as const;

const jawLeftOuter = [0, 63] as const;
const jawLeftMiddle = [24, 61] as const;
const jawLeftInner = [34, 55] as const;
const noseLeftLower = [41, 51] as const;
const noseBase = [51, 54] as const;
const noseRightLower = [60, 51] as const;
const jawRightInner = [69, 55] as const;
const jawRightMiddle = [79, 61] as const;
const jawRightOuter = [100, 64] as const;

// Coordinates follow the face as viewed on screen. Shared vertices form the
// same edges in reverse order on adjacent fragments.
export const portraitFragments: readonly PortraitFragment[] = [
  {
    id: 'forehead',
    vertices: [
      [0, 0],
      [100, 0],
      foreheadRight,
      templeRight,
      browRight,
      bridge,
      browLeft,
      templeLeft,
      foreheadLeft,
    ],
    offset: [-1, -9],
    rotation: -4,
  },
  {
    id: 'left-eye',
    vertices: [
      foreheadLeft,
      templeLeft,
      browLeft,
      noseLeftUpper,
      eyeLeftLower,
      eyeLeftOuter,
    ],
    offset: [-10, -3],
    rotation: -7,
  },
  {
    id: 'right-eye',
    vertices: [
      browRight,
      templeRight,
      foreheadRight,
      eyeRightOuter,
      eyeRightLower,
      noseRightUpper,
    ],
    offset: [10, -2],
    rotation: 6,
  },
  {
    id: 'nose',
    vertices: [
      browLeft,
      bridge,
      browRight,
      noseRightUpper,
      noseRightLower,
      noseBase,
      noseLeftLower,
      noseLeftUpper,
    ],
    offset: [0, 2],
    rotation: 3,
  },
  {
    id: 'left-cheek',
    vertices: [
      eyeLeftOuter,
      eyeLeftLower,
      noseLeftUpper,
      noseLeftLower,
      jawLeftInner,
      jawLeftMiddle,
      jawLeftOuter,
    ],
    offset: [-12, 4],
    rotation: -9,
  },
  {
    id: 'right-cheek',
    vertices: [
      noseRightUpper,
      eyeRightLower,
      eyeRightOuter,
      jawRightOuter,
      jawRightMiddle,
      jawRightInner,
      noseRightLower,
    ],
    offset: [12, 5],
    rotation: 8,
  },
  {
    id: 'jaw',
    vertices: [
      jawLeftOuter,
      jawLeftMiddle,
      jawLeftInner,
      noseLeftLower,
      noseBase,
      noseRightLower,
      jawRightInner,
      jawRightMiddle,
      jawRightOuter,
      [100, 100],
      [0, 100],
    ],
    offset: [1, 11],
    rotation: -3,
  },
];

interface SkillReveal {
  area: SkillArea;
  fragment: FragmentId;
  side: 'left' | 'right';
  level: number;
  start: number;
}

export const skillReveals: readonly SkillReveal[] = [
  {
    area: 'architecture',
    fragment: 'forehead',
    side: 'left',
    level: -0.51,
    start: 0.25,
  },
  {
    area: 'frontend',
    fragment: 'left-eye',
    side: 'left',
    level: -0.19,
    start: 0.34,
  },
  {
    area: 'backend',
    fragment: 'right-eye',
    side: 'right',
    level: -0.16,
    start: 0.45,
  },
  {
    area: 'infrastructure',
    fragment: 'left-cheek',
    side: 'left',
    level: 0.12,
    start: 0.54,
  },
  {
    area: 'databases',
    fragment: 'right-cheek',
    side: 'right',
    level: 0.14,
    start: 0.65,
  },
  { area: 'design', fragment: 'jaw', side: 'right', level: 0.48, start: 0.74 },
];
