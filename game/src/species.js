// The six fish that live in the flooded clock tower. Each species has its own
// silhouette, colours, strength and surge habit, so a shadow under the water
// and a fish on the line can be read at a glance.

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
    id: 'great-bell-carp', name: 'Great Bell Carp', shape: 'bell',
    body: '#e0a52e', belly: '#ffe29a', fin: '#a86e12', accent: '#6e4708',
    size: 2.1, strength: 1.25, surge: 0.8, value: [55, 90], weight: [9, 16],
    blurb: 'The tower bell made flesh. The keeper pays a fortune for one.',
    rare: true,
  },
];

export function speciesById(id) {
  return SPECIES.find((s) => s.id === id) || SPECIES[0];
}

// Pick which species takes the bait. Spot and bell-phase both matter: the
// weights below are the whole reason to move the boat and wait for a toll.
export function pickSpecies(rng, spot, phaseIndex, baitLevel) {
  const table = spot.weights[phaseIndex] || spot.weights[0];
  let total = 0;
  const entries = Object.entries(table).map(([id, w]) => {
    let weight = w;
    if (id === 'great-bell-carp') weight *= 1 + baitLevel * 0.9;
    if (id === 'glass-tetra') weight *= 1 + baitLevel * 0.35;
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
