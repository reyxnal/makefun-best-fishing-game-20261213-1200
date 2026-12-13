// Three fishing spots inside one flooded tower, and the four bell phases
// that change the light through the rose window and which fish are feeding.
// Every spot-by-phase table sums to 100 across the twenty-four tower fish.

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
      { 'glass-tetra': 30, 'chime-minnow': 20, 'bell-carp': 14, 'verdigris-perch': 10, 'candlefish': 12, 'chapter-discus': 7, 'cloister-sole': 7 },
      { 'bell-carp': 26, 'verdigris-perch': 18, 'glass-tetra': 16, 'chime-minnow': 10, 'rosewindow-angel': 7, 'pendulum-pike': 5, 'chapter-discus': 10, 'sundial-sunfish': 8 },
      { 'bell-carp': 20, 'belfry-trout': 18, 'pendulum-pike': 16, 'glass-tetra': 10, 'verdigris-perch': 10, 'candlefish': 10, 'vesper-ray': 8, 'reliquary-koi': 8 },
      { 'choir-catfish': 28, 'hourglass-goby': 16, 'bell-carp': 14, 'the-sexton': 4, 'gear-eel': 10, 'chime-minnow': 8, 'vesper-ray': 12, 'curate-seahorse': 8 },
    ],
  },
  {
    id: 'bell-deep', name: 'Bell Deep', x: 905, signY: 486,
    depth: 'under the drowned bell', hint: 'Carp, angels, Old Verger',
    weights: [
      { 'bell-carp': 28, 'choir-catfish': 14, 'rosewindow-angel': 14, 'glass-tetra': 10, 'belfry-trout': 10, 'great-bell-carp': 4, 'old-verger': 2, 'chapter-discus': 10, 'reliquary-koi': 8 },
      { 'bell-carp': 32, 'rosewindow-angel': 16, 'choir-catfish': 14, 'pendulum-pike': 10, 'great-bell-carp': 7, 'old-verger': 4, 'glass-tetra': 3, 'sundial-sunfish': 8, 'chapter-discus': 6 },
      { 'bell-carp': 24, 'pendulum-pike': 20, 'belfry-trout': 16, 'choir-catfish': 12, 'great-bell-carp': 7, 'old-verger': 5, 'vesper-ray': 10, 'candlefish': 6 },
      { 'choir-catfish': 30, 'bell-carp': 16, 'great-bell-carp': 14, 'old-verger': 10, 'gear-eel': 12, 'vesper-ray': 10, 'abbot-sturgeon': 8 },
    ],
  },
  {
    id: 'gear-pool', name: 'Gear Pool', x: 1140, signY: 486,
    depth: 'between the slow gears', hint: 'Eels, pike, Mother Gear',
    weights: [
      { 'gear-eel': 28, 'mainspring-loach': 20, 'pendulum-pike': 14, 'glass-tetra': 12, 'verdigris-perch': 10, 'candlefish': 9, 'cloister-sole': 7 },
      { 'gear-eel': 26, 'pendulum-pike': 22, 'mainspring-loach': 16, 'belfry-trout': 10, 'bell-carp': 8, 'sundial-sunfish': 10, 'psalter-fan': 8 },
      { 'pendulum-pike': 32, 'gear-eel': 24, 'mainspring-loach': 14, 'belfry-trout': 12, 'vesper-ray': 10, 'candlefish': 8 },
      { 'gear-eel': 30, 'mainspring-loach': 18, 'choir-catfish': 16, 'mother-gear': 7, 'pendulum-pike': 12, 'curate-seahorse': 9, 'abbot-sturgeon': 8 },
    ],
  },
];

export const PHASE_SECONDS = 80; // real seconds per bell phase
export const CREEL_CAPACITY = 6;
