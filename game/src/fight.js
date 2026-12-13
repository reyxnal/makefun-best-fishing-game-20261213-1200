// The fight: a fish you must read, not mash. It telegraphs each surge with
// its shadow and a turn of its body; reeling through a surge spikes the
// tension toward a snap, easing off and leaning the rod against the surge
// bleeds tension away while the fish tires.

export function createFight(species, rng, gear) {
  return {
    species,
    distance: 0.72,          // 1 = far out at the cast point, 0 = at the boat
    stamina: 1,              // fish tires as you gain line in the safe zone
    tension: 0.32,           // 1 = line snaps
    surgeState: 'calm',      // calm -> telegraph -> surge -> rest
    surgeDir: 0,             // -1 runs left, +1 runs right
    surgeTimer: 1.6 + rng() * 1.6,
    fishX: 0, fishY: 0,      // filled by the caller from distance
    leap: 0,                 // 0..1 leap arc progress, 0 = in the water
    leapCooldown: 2.2,
    reelHeat: 0,             // mashing the reel heats it and wastes effort
    lastReelHeld: false,
    toggleCount: 0,
    toggleWindow: 0,
    outcome: null,           // 'caught' | 'snapped' | 'escaped'
    time: 0,
    gear,
    rng,
  };
}

// lean: -1 rod leaned left, +1 right. Correct lean is against the surge.
export function updateFight(fight, dt, input) {
  if (fight.outcome) return fight;
  const s = fight.species;
  fight.time += dt;
  fight.surgeTimer -= dt;

  // Surge cycle: calm, a readable telegraph, the surge itself, then rest.
  if (fight.surgeState === 'calm' && fight.surgeTimer <= 0) {
    fight.surgeState = 'telegraph';
    fight.surgeDir = fight.rng() < 0.5 ? -1 : 1;
    fight.surgeTimer = 0.85;
  } else if (fight.surgeState === 'telegraph' && fight.surgeTimer <= 0) {
    fight.surgeState = 'surge';
    fight.surgeTimer = 0.9 + s.surge * 0.7;
  } else if (fight.surgeState === 'surge' && fight.surgeTimer <= 0) {
    fight.surgeState = 'rest';
    fight.surgeTimer = 1.5 + fight.rng() * 1.2;
  } else if (fight.surgeState === 'rest' && fight.surgeTimer <= 0) {
    fight.surgeState = 'calm';
    fight.surgeDir = 0;
    fight.surgeTimer = (2.0 + fight.rng() * 1.8) / (0.6 + s.surge * 0.6);
  }
  const surging = fight.surgeState === 'surge';
  const telegraphing = fight.surgeState === 'telegraph';

  // Mashing detection: rapid reel toggles heat the reel and gain nothing.
  fight.toggleWindow -= dt;
  if (fight.toggleWindow <= 0) { fight.toggleCount = 0; fight.toggleWindow = 1; }
  if (input.reel !== fight.lastReelHeld) {
    fight.toggleCount += 1;
    if (fight.toggleCount > 5) fight.reelHeat = Math.min(1, fight.reelHeat + 0.34);
    fight.lastReelHeld = input.reel;
  }
  fight.reelHeat = Math.max(0, fight.reelHeat - dt * 0.32);

  const leanHelp = surging || telegraphing
    ? (input.lean === -fight.surgeDir ? 1 : input.lean === fight.surgeDir ? -0.7 : 0)
    : 0;
  const reelPower = (0.16 + fight.gear.reel * 0.035) * (1 - fight.reelHeat * 0.75);
  const lineStrength = 1 + fight.gear.rod * 0.16;

  if (input.reel) {
    if (surging) {
      // Reeling against a surge is how lines snap.
      fight.tension += dt * (0.62 * s.strength - leanHelp * 0.22) / lineStrength;
      fight.distance += dt * 0.05 * s.surge;
    } else {
      fight.distance -= dt * reelPower * (fight.surgeState === 'rest' ? 1.45 : 1);
      fight.tension += dt * (telegraphing ? 0.2 : 0.1) * s.strength / lineStrength;
      if (fight.tension < 0.78) {
        fight.stamina -= dt * (0.13 + fight.gear.reel * 0.02) * (fight.surgeState === 'rest' ? 1.6 : 1);
      }
    }
  } else {
    // Easing off: tension falls fast, the fish takes a little line back.
    fight.tension -= dt * (0.55 + leanHelp * 0.3);
    fight.distance += dt * (surging ? 0.11 * s.surge : 0.018);
    if (fight.surgeState === 'rest') fight.stamina -= dt * 0.03;
  }
  if (leanHelp > 0) fight.tension -= dt * 0.16;

  // A tired fish comes in even against light pressure; a fresh one at full
  // distance for too long shakes the hook.
  if (fight.stamina <= 0) fight.distance -= dt * 0.22;
  fight.distance = Math.max(0, Math.min(1.12, fight.distance));
  fight.tension = Math.max(0.05, fight.tension);
  fight.stamina = Math.max(0, Math.min(1, fight.stamina));

  // Leaps: big fish throw themselves clear, hardest when first hooked.
  fight.leapCooldown -= dt;
  if (fight.leap > 0) {
    fight.leap += dt / 0.95;
    if (fight.leap >= 1) fight.leap = 0;
  } else if (fight.leapCooldown <= 0 && s.size >= 0.95 && fight.distance > 0.25) {
    fight.leap = 0.001;
    fight.leapCooldown = 2.6 + fight.rng() * 2.4;
    fight.justLeapt = true;
  } else {
    fight.justLeapt = false;
  }

  if (fight.tension >= 1) fight.outcome = 'snapped';
  else if (fight.distance <= 0.02 && fight.stamina < 0.55) fight.outcome = 'caught';
  else if (fight.distance >= 1.1) fight.outcome = 'escaped';
  else if (fight.time > 75) fight.outcome = 'escaped';
  return fight;
}

// Where the fish is on screen, from its distance along the line to the spot.
// surgeOffset slides it sideways while it runs.
export function fightFishPosition(fight, boatX, spotX, waterY, time) {
  const along = fight.distance;
  const baseX = boatX + 190 + (spotX - (boatX + 190)) * along;
  const surgeSlide = fight.surgeState === 'surge' || fight.surgeState === 'telegraph'
    ? fight.surgeDir * (fight.surgeState === 'surge' ? 66 : 30)
    : Math.sin(time * 0.9) * 22;
  const x = baseX + surgeSlide * Math.min(1, along + 0.25);
  let y = waterY + 34 + Math.sin(time * 2.1) * 7;
  let angle = fight.surgeDir !== 0 ? fight.surgeDir * 0.16 : Math.sin(time * 1.3) * 0.1;
  let airborne = false;
  if (fight.leap > 0) {
    const t = fight.leap;
    const height = 215 * Math.min(1.25, fight.species.size);
    y = waterY + 6 - Math.sin(t * Math.PI) * height;
    angle = -0.95 + t * 1.9; // nose up out of the water, nose down back in
    airborne = t > 0.06 && t < 0.94;
  }
  return { x, y, angle, airborne };
}

export function tensionColour(tension) {
  if (tension > 0.8) return '#ff5a3c';
  if (tension > 0.55) return '#ffb84d';
  return '#eaf6f2';
}
