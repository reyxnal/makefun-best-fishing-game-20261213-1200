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
    depth: 'shallow steps', hint: 'Tetras & young carp',
    weights: [
      { 'glass-tetra': 55, 'bell-carp': 30, 'gear-eel': 10, 'choir-catfish': 5 },
      { 'glass-tetra': 35, 'bell-carp': 45, 'gear-eel': 12, 'pendulum-pike': 8 },
      { 'glass-tetra': 25, 'bell-carp': 35, 'pendulum-pike': 25, 'gear-eel': 15 },
      { 'glass-tetra': 15, 'choir-catfish': 45, 'bell-carp': 25, 'gear-eel': 15 },
    ],
  },
  {
    id: 'bell-deep', name: 'Bell Deep', x: 905, signY: 486,
    depth: 'under the drowned bell', hint: 'Carp, catfish, the Great One',
    weights: [
      { 'bell-carp': 45, 'choir-catfish': 25, 'glass-tetra': 15, 'great-bell-carp': 3, 'pendulum-pike': 12 },
      { 'bell-carp': 55, 'choir-catfish': 20, 'pendulum-pike': 15, 'great-bell-carp': 4, 'glass-tetra': 6 },
      { 'bell-carp': 40, 'pendulum-pike': 30, 'choir-catfish': 20, 'great-bell-carp': 5, 'gear-eel': 5 },
      { 'choir-catfish': 45, 'bell-carp': 25, 'great-bell-carp': 12, 'gear-eel': 18 },
    ],
  },
  {
    id: 'gear-pool', name: 'Gear Pool', x: 1140, signY: 486,
    depth: 'between the slow gears', hint: 'Eels & pike',
    weights: [
      { 'gear-eel': 50, 'pendulum-pike': 20, 'glass-tetra': 20, 'bell-carp': 10 },
      { 'gear-eel': 45, 'pendulum-pike': 30, 'bell-carp': 15, 'glass-tetra': 10 },
      { 'pendulum-pike': 50, 'gear-eel': 35, 'bell-carp': 15 },
      { 'gear-eel': 55, 'choir-catfish': 25, 'pendulum-pike': 20 },
    ],
  },
];

export const PHASE_SECONDS = 80; // real seconds per bell phase
export const CREEL_CAPACITY = 6;
