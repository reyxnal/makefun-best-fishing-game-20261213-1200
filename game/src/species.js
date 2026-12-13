// The twenty-four fish that live in the flooded clock tower: twenty-one
// species plus three named legends the keeper knows by name. Each has its
// own silhouette, colours, strength and surge habit, so a shadow under the
// water and a fish on the line can be read at a glance. Every bell toll
// changes what rises, and rain through the leaking roof brings its own fish up.

export const SPECIES = [
  {
    id: 'bell-carp', name: 'Bell Carp', shape: 'bell',
    body: '#c98a2e', belly: '#f0c66a', fin: '#8a5a17', accent: '#5e3c0d',
    size: 1.0, strength: 0.55, surge: 0.55, value: [9, 16], weight: [1.2, 3.4],
    blurb: 'Brass scales, bell-round body. Tolls faintly when it turns.',
  },
  {
    id: 'gear-eel', name: 'Gear Eel', shape: 'eel',
    body: '#2e7f7a', belly: '#9fd8c9', fin: '#d9a441', accent: '#173f3c',
    size: 1.15, strength: 0.7, surge: 0.85, value: [12, 22], weight: [0.8, 2.6],
    blurb: 'Segmented like a chain. Surges in short, grinding bursts.',
  },
  {
    id: 'glass-tetra', name: 'Stained-Glass Tetra', shape: 'tetra',
    body: '#7fd4e8', belly: '#f6d365', fin: '#e4572e', accent: '#274156',
    size: 0.62, strength: 0.32, surge: 0.4, value: [7, 14], weight: [0.2, 0.7],
    blurb: 'Translucent panes of rose-window colour. Quick, light, valuable.',
  },
  {
    id: 'choir-catfish', name: 'Choir Catfish', shape: 'catfish',
    body: '#5b4a8a', belly: '#b8a9dd', fin: '#3a2d5e', accent: '#e8ddff',
    size: 1.1, strength: 0.8, surge: 0.5, value: [14, 26], weight: [2.0, 5.5],
    blurb: 'Long whiskers, low hum. Pulls steady and deep, rarely leaps.',
  },
  {
    id: 'pendulum-pike', name: 'Pendulum Pike', shape: 'pike',
    body: '#7fa6b8', belly: '#e6f2f5', fin: '#c94f30', accent: '#274b5c',
    size: 1.25, strength: 0.9, surge: 1.0, value: [16, 30], weight: [1.5, 4.8],
    blurb: 'A silver pendulum with teeth. Swings wide, then lunges.',
  },
  {
    id: 'chime-minnow', name: 'Chime Minnow', shape: 'tetra',
    body: '#d9e4e8', belly: '#fff3c4', fin: '#c9a24a', accent: '#5d6b74',
    size: 0.45, strength: 0.22, surge: 0.35, value: [4, 8], weight: [0.1, 0.4],
    blurb: 'A silver note with fins. Rings against the shallows steps.',
  },
  {
    id: 'verdigris-perch', name: 'Verdigris Perch', shape: 'bell',
    body: '#4f9a7a', belly: '#cfe8c9', fin: '#2e6b52', accent: '#173f2e',
    size: 0.85, strength: 0.48, surge: 0.5, value: [8, 15], weight: [0.7, 2.2],
    blurb: 'Green as the old bell bronze. Grazes the nave steps.',
  },
  {
    id: 'hourglass-goby', name: 'Hourglass Goby', shape: 'catfish',
    body: '#c9a86a', belly: '#f2e3c0', fin: '#8a6a38', accent: '#5e4517',
    size: 0.7, strength: 0.4, surge: 0.45, value: [7, 13], weight: [0.5, 1.6],
    blurb: 'Sand runs through it both ways. Waits by the stair foot.',
  },
  {
    id: 'belfry-trout', name: 'Belfry Trout', shape: 'pike',
    body: '#8a7a9e', belly: '#e8ddff', fin: '#e4572e', accent: '#3a2d5e',
    size: 0.95, strength: 0.62, surge: 0.75, value: [11, 20], weight: [0.9, 3.0],
    blurb: 'Spotted like pigeon feathers. Darts between the arches.',
  },
  {
    id: 'mainspring-loach', name: 'Mainspring Loach', shape: 'eel',
    body: '#b87333', belly: '#f0c9a0', fin: '#6e3c14', accent: '#3d2008',
    size: 0.9, strength: 0.58, surge: 0.95, value: [10, 19], weight: [0.6, 2.0],
    blurb: 'Coiled copper. Unwinds in one sudden spring.',
  },
  {
    id: 'rosewindow-angel', name: 'Rosewindow Angel', shape: 'tetra',
    body: '#f15bb5', belly: '#ffe29a', fin: '#9b5de5', accent: '#5e2a6e',
    size: 0.8, strength: 0.45, surge: 0.4, value: [16, 30], weight: [0.4, 1.2],
    blurb: 'A pane of the rose window, swimming. Only rises in coloured light.',
  },
  {
    id: 'great-bell-carp', name: 'Great Bell Carp', shape: 'bell',
    body: '#e0a52e', belly: '#ffe29a', fin: '#a86e12', accent: '#6e4708',
    size: 2.1, strength: 1.25, surge: 0.8, value: [55, 90], weight: [9, 16],
    blurb: 'The tower bell made flesh. The keeper pays a fortune for one.',
    rare: true,
  },
  {
    id: 'candlefish', name: 'Candlefish', shape: 'needle',
    body: '#f2d492', belly: '#fff6d8', fin: '#e4572e', accent: '#8a5a17',
    size: 0.8, strength: 0.38, surge: 0.6, value: [9, 17], weight: [0.3, 1.1],
    blurb: 'A taper of a fish, flame fin lit. Rises when rain drips through the roof.',
    rainLover: true,
  },
  {
    id: 'vesper-ray', name: 'Vesper Ray', shape: 'ray',
    body: '#4a5a8a', belly: '#c9d4f2', fin: '#2e3a5e', accent: '#ffd98a',
    size: 1.3, strength: 0.85, surge: 0.55, value: [20, 38], weight: [3.0, 8.0],
    blurb: 'Wings like a folded psalter. Glides up to drink the roof rain.',
    rainLover: true,
  },
  {
    id: 'cloister-sole', name: 'Cloister Sole', shape: 'sole',
    body: '#9a7a52', belly: '#e8d8b8', fin: '#6e5436', accent: '#4c3319',
    size: 0.85, strength: 0.42, surge: 0.3, value: [10, 19], weight: [0.6, 2.0],
    blurb: 'Flat as a flagstone, both eyes heavenward. Waits under the drips.',
    rainLover: true,
  },
  {
    id: 'curate-seahorse', name: 'Curate Seahorse', shape: 'seahorse',
    body: '#e8a13d', belly: '#ffe2a8', fin: '#c96a2e', accent: '#7a4510',
    size: 0.55, strength: 0.3, surge: 0.35, value: [18, 34], weight: [0.1, 0.5],
    blurb: 'Upright, curled, patient. The keeper keeps one in a jar of bell water.',
    rainLover: true,
  },
  {
    id: 'chapter-discus', name: 'Chapter Discus', shape: 'disc',
    body: '#3ec1a8', belly: '#d8f6ec', fin: '#1f7a66', accent: '#e4572e',
    size: 0.75, strength: 0.4, surge: 0.45, value: [14, 26], weight: [0.4, 1.4],
    blurb: 'A round chapter seal with stripes. Turns broadside to the glass light.',
  },
  {
    id: 'abbot-sturgeon', name: 'Abbot Sturgeon', shape: 'sturgeon',
    body: '#5e6b74', belly: '#d8e2e6', fin: '#39434e', accent: '#c9a24a',
    size: 1.45, strength: 1.05, surge: 0.7, value: [30, 55], weight: [5.0, 12.0],
    blurb: 'Armoured in brass plates, barbels like a beard. Older than the stairs.',
    rare: true,
  },
  {
    id: 'psalter-fan', name: 'Psalter Fan', shape: 'fan',
    body: '#f2e3c0', belly: '#fffaf0', fin: '#e88ab0', accent: '#b85a82',
    size: 0.7, strength: 0.34, surge: 0.4, value: [12, 22], weight: [0.3, 1.0],
    blurb: 'Tail like a choir fan, opening and closing with the hours.',
  },
  {
    id: 'reliquary-koi', name: 'Reliquary Koi', shape: 'koi',
    body: '#f6f0e2', belly: '#ffffff', fin: '#e4572e', accent: '#c93a22',
    size: 1.05, strength: 0.6, surge: 0.5, value: [22, 42], weight: [1.5, 4.5],
    blurb: 'White and vermilion, fins like altar cloth. Surfaces for the rain.',
    rainLover: true,
  },
  {
    id: 'sundial-sunfish', name: 'Sundial Sunfish', shape: 'sun',
    body: '#e8b83d', belly: '#ffeec4', fin: '#c9862e', accent: '#8a5a17',
    size: 0.9, strength: 0.5, surge: 0.42, value: [15, 28], weight: [0.8, 2.6],
    blurb: 'Round as the rose window at noon, ray fins for the hours.',
  },
  // The three named legends: one haunts each spot, and the keeper pays a
  // named price for a named fish. Landing one fills its almanac portrait.
  {
    id: 'old-verger', name: 'Old Verger', shape: 'bell',
    body: '#f0b83d', belly: '#fff0b8', fin: '#b87a12', accent: '#6e4708',
    size: 2.35, strength: 1.4, surge: 0.85, value: [120, 180], weight: [14, 22],
    blurb: 'The Great Bell Carp himself, older than the flood. He tolls.',
    rare: true, legend: 'the Great Bell Carp of Bell Deep',
  },
  {
    id: 'mother-gear', name: 'Mother Gear', shape: 'eel',
    body: '#1f6b66', belly: '#bfe6d8', fin: '#e8b83d', accent: '#0d2e2c',
    size: 1.9, strength: 1.35, surge: 1.1, value: [100, 160], weight: [7, 12],
    blurb: 'The first gear the tower ever cut, grown fins. She grinds.',
    rare: true, legend: 'the first gear of the Gear Pool',
  },
  {
    id: 'the-sexton', name: 'The Sexton', shape: 'catfish',
    body: '#463a75', belly: '#d8ccff', fin: '#241a4a', accent: '#f2eaff',
    size: 1.95, strength: 1.3, surge: 0.6, value: [95, 150], weight: [10, 17],
    blurb: 'He buries every lost hook in the nave. He hums the hours.',
    rare: true, legend: 'the hook-burier of the Nave Shallows',
  },
];

export const LEGEND_IDS = SPECIES.filter((s) => s.legend).map((s) => s.id);

export function speciesById(id) {
  return SPECIES.find((s) => s.id === id) || SPECIES[0];
}

// Pick which species takes the bait. Spot and bell-phase both matter: the
// weights below are the whole reason to move the boat and wait for a toll.
export function pickSpecies(rng, spot, phaseIndex, baitLevel, raining = false) {
  const table = spot.weights[phaseIndex] || spot.weights[0];
  let total = 0;
  const entries = Object.entries(table).map(([id, w]) => {
    let weight = w;
    const species = speciesById(id);
    if (species.legend) weight *= 1 + baitLevel * 1.4;
    else if (species.rare) weight *= 1 + baitLevel * 0.9;
    if (id === 'glass-tetra' || id === 'rosewindow-angel') weight *= 1 + baitLevel * 0.35;
    // Roof rain: the rain-lovers rise to the drips, everything else sulks deep.
    if (raining) weight *= species.rainLover ? 2.3 : 0.8;
    total += weight;
    return [id, weight];
  });
  let roll = rng() * total;
  for (const [id, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return speciesById(id);
  }
  return speciesById(entries[entries.length - 1][0]);
}

export function rollCatch(rng, species) {
  const t = rng();
  const weight = species.weight[0] + (species.weight[1] - species.weight[0]) * t;
  const value = Math.round(species.value[0] + (species.value[1] - species.value[0]) * t);
  return { speciesId: species.id, name: species.name, weight: Math.round(weight * 10) / 10, value };
}
