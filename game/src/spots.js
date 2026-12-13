// Three fishing spots inside one flooded tower, and the four bell phases
// that change the light through the rose window and which fish are feeding.

export const PHASES = [
  {
    id: 'dawn', name: 'Dawn Bell', tolls: 6,
    sky: ['#1d3a4a', '#0d2231'], glow: '#ffd98a', water: ['#1b5e63', '#0a3238'],
    glass: ['#f2b544', '#e4572e', '#2e9db4', '#f6d365'],
    note: 'Tetras rise to the first light.',
  },
  {
    id: 'noon', name: 'Noon Bell', tolls: 12,
    sky: ['#27566b', '#12303f'], glow: '#fff3c4', water: ['#22707a', '#0d3d44'],
    glass: ['#ffd166', '#ef8354', '#3ec1d3', '#ffe8a3'],
    note: 'Bell carp cruise the open nave.',
  },
  {
    id: 'dusk', name: 'Dusk Bell', tolls: 18,
    sky: ['#3a2c50', '#181233'], glow: '#ff9e6a', water: ['#275a66', '#10283a'],
    glass: ['#e4572e', '#9b5de5', '#f15bb5', '#f2b544'],
    note: 'Pike swing out from the gears.',
  },
  {
    id: 'midnight', name: 'Midnight Bell', tolls: 12,
    sky: ['#101c33', '#060d1a'], glow: '#bcd8ff', water: ['#123c4c', '#061e2a'],
    glass: ['#4a6fa5', '#9b5de5', '#2e9db4', '#dbeafe'],
    note: 'Catfish sing. The Great Carp stirs.',
  },
];

// weights[phase] maps species id -> relative bite weight at that spot.
export const SPOTS = [
  {
    id: 'nave-shallows', name: 'Nave Shallows', x: 178, signY: 486,
    depth: 'shallow steps', hint: 'Tetras & the Sexton',
    weights: [
      { 'glass-tetra': 34, 'chime-minnow': 26, 'bell-carp': 18, 'verdigris-perch': 12, 'hourglass-goby': 7, 'gear-eel': 3 },
      { 'bell-carp': 30, 'verdigris-perch': 22, 'glass-tetra': 20, 'chime-minnow': 14, 'rosewindow-angel': 8, 'pendulum-pike': 6 },
      { 'bell-carp': 24, 'belfry-trout': 22, 'pendulum-pike': 20, 'glass-tetra': 14, 'verdigris-perch': 12, 'gear-eel': 8 },
      { 'choir-catfish': 34, 'hourglass-goby': 20, 'bell-carp': 18, 'the-sexton': 4, 'gear-eel': 14, 'chime-minnow': 10 },
    ],
  },
  {
    id: 'bell-deep', name: 'Bell Deep', x: 905, signY: 486,
    depth: 'under the drowned bell', hint: 'Carp, angels, Old Verger',
    weights: [
      { 'bell-carp': 34, 'choir-catfish': 18, 'rosewindow-angel': 16, 'glass-tetra': 12, 'belfry-trout': 12, 'great-bell-carp': 5, 'old-verger': 3 },
      { 'bell-carp': 38, 'rosewindow-angel': 18, 'choir-catfish': 16, 'pendulum-pike': 12, 'great-bell-carp': 8, 'old-verger': 5, 'glass-tetra': 3 },
      { 'bell-carp': 30, 'pendulum-pike': 24, 'belfry-trout': 18, 'choir-catfish': 14, 'great-bell-carp': 8, 'old-verger': 6 },
      { 'choir-catfish': 36, 'bell-carp': 20, 'great-bell-carp': 16, 'old-verger': 12, 'gear-eel': 16 },
    ],
  },
  {
    id: 'gear-pool', name: 'Gear Pool', x: 1140, signY: 486,
    depth: 'between the slow gears', hint: 'Eels, pike, Mother Gear',
    weights: [
      { 'gear-eel': 34, 'mainspring-loach': 24, 'pendulum-pike': 16, 'glass-tetra': 14, 'verdigris-perch': 12 },
      { 'gear-eel': 32, 'pendulum-pike': 26, 'mainspring-loach': 20, 'belfry-trout': 12, 'bell-carp': 10 },
      { 'pendulum-pike': 38, 'gear-eel': 28, 'mainspring-loach': 18, 'belfry-trout': 16 },
      { 'gear-eel': 36, 'mainspring-loach': 22, 'choir-catfish': 20, 'mother-gear': 8, 'pendulum-pike': 14 },
    ],
  },
];

export const PHASE_SECONDS = 80; // real seconds per bell phase
export const CREEL_CAPACITY = 6;
