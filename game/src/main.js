// The Drowned Bell Fishery: fishing from a small boat inside a flooded clock
// tower. Choose a spot, cast, read the bite, fight the fish by easing and
// leaning against its surges, then sell the catch to the tower keeper.

import { SPECIES, speciesById, pickSpecies, rollCatch } from './species.js';
import { PHASES, SPOTS, PHASE_SECONDS, CREEL_CAPACITY } from './spots.js';
import { drawFish, fishMouth } from './render-fish.js';
import {
  W, H, WATER_Y, BOAT_X, drawTowerScene, drawBoatAndFisher,
  drawSpotSign, drawRipple,
} from './render-tower.js';
import { createFight, updateFight, fightFishPosition, tensionColour } from './fight.js';
import { UPGRADES, keeperOrderForDay, catchSaleValue, drawLogBook, pointInRect } from './log-shop.js';
import { createInput } from './input.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(canvas, W, H);
const params = new URLSearchParams(location.search);

// Seeded randomness so a cast can be replayed exactly in playtests.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(params.has('seed') ? Number(params.get('seed')) : (Date.now() % 2147483647));

const game = {
  mode: 'menu',           // menu spot aim cast wait bite fight caught lost log dayend
  modeBeforeLog: 'spot',
  time: 0,
  day: 1,
  phaseIndex: 0,
  phaseTime: 0,
  weather: 'clear', // 'clear' | 'rain' — rain leaks through the tower roof
  coins: 24,
  dayEarned: 0,
  caughtToday: 0,
  totalCaught: 0,
  almanac: [], // species ids landed at least once, for the tower almanac
  creel: [],
  gear: { rod: 0, reel: 0, bait: 0 },
  order: null,
  spotIndex: 1,
  message: '',
  messageTimer: 0,
  // Cast and bite state.
  power: 0,
  powerDir: 1,
  charging: false,
  aimReady: false, // the press that opened aim must be released first
  aimOffset: 0,
  castT: 0,
  castFrom: { x: 0, y: 0 },
  bobber: { x: 905, y: WATER_Y + 4 },
  bobberDip: 0,
  accuracy: 0,
  waitTimer: 0,
  nibbleTimer: 0,
  biteTimer: 0,
  approaching: null,      // { species, progress }
  fight: null,
  caughtEntry: null,
  lostReason: '',
  particles: [],
  ripples: [],
  floaters: [],
  logButtons: null,
  reelClickTimer: 0,
  tiringAnnounced: 0,
  frozen: params.has('pose'),
};
game.order = keeperOrderForDay(game.day, rng);

function phase() { return PHASES[game.phaseIndex]; }
function spot() { return SPOTS[game.spotIndex]; }
function raining() { return game.weather === 'rain'; }
// Each toll rolls the roof weather: rain streaks through the leaks, bites
// come quicker, and the rain-loving fish rise to the drips.
function rollWeather() {
  game.weather = rng() < 0.42 ? 'rain' : 'clear';
  return game.weather;
}
rollWeather();
function say(message, seconds = 3.2) {
  game.message = message;
  game.messageTimer = seconds;
}

function saveProgress() {
  try {
    localStorage.setItem('drowned-bell-fishery', JSON.stringify({
      coins: game.coins, gear: game.gear, day: game.day, totalCaught: game.totalCaught,
      almanac: game.almanac,
    }));
  } catch { /* the game plays fine without storage */ }
}
function loadProgress() {
  if (params.has('pose') || params.has('fresh')) return;
  try {
    const saved = JSON.parse(localStorage.getItem('drowned-bell-fishery') || 'null');
    if (!saved) return;
    game.coins = saved.coins ?? game.coins;
    game.gear = { ...game.gear, ...saved.gear };
    game.day = saved.day ?? game.day;
    game.totalCaught = saved.totalCaught ?? 0;
    game.almanac = Array.isArray(saved.almanac) ? saved.almanac : [];
  } catch { /* fresh start */ }
}
loadProgress();

// ---------- day and bell phases ----------

function advancePhase() {
  game.phaseTime = 0;
  if (game.phaseIndex >= PHASES.length - 1) {
    endDay();
    return;
  }
  game.phaseIndex += 1;
  rollWeather();
  sfx.playBellToll(game.phaseIndex === PHASES.length - 1);
  say(raining()
    ? `🔔 ${phase().name} — rain through the roof! Rain fish rise, bites come quick.`
    : `🔔 ${phase().name} — ${phase().note}`, 4.5);
  spawnRipple(BOAT_X + 200, WATER_Y + 30, 130);
}

function endDay() {
  game.mode = 'dayend';
  sfx.playBellToll(true);
}

function startNextDay() {
  game.day += 1;
  game.phaseIndex = 0;
  game.phaseTime = 0;
  rollWeather();
  game.dayEarned = 0;
  game.caughtToday = 0;
  game.order = keeperOrderForDay(game.day, rng);
  game.mode = 'spot';
  sfx.playBellToll(false);
  say(`Day ${game.day}. The keeper wants ${game.order.count} ${speciesById(game.order.speciesId).name}.`, 4.5);
  saveProgress();
}

// ---------- casting, waiting, biting ----------

function idealPowerForSpot() {
  const distance = Math.abs(spot().x - BOAT_X) / 760;
  return Math.max(0.22, Math.min(0.96, 0.24 + distance * 0.78 - game.gear.rod * 0.07));
}

function beginAim() {
  if (game.creel.length >= CREEL_CAPACITY) {
    say('The creel is full — open the log (L) and sell the catch.', 4);
    return;
  }
  game.mode = 'aim';
  game.power = 0;
  game.powerDir = 1;
  game.charging = false;
  game.aimReady = false;
  game.aimOffset = 0;
}

function releaseCast(power) {
  const ideal = idealPowerForSpot();
  game.accuracy = Math.max(0, 1 - Math.abs(power - ideal) * 2.4);
  const error = (power - ideal) * 340;
  const targetX = Math.max(120, Math.min(1210,
    spot().x + game.aimOffset * 80 + Math.sign(spot().x - BOAT_X || 1) * error));
  game.bobber = { x: targetX, y: WATER_Y + 4 };
  game.castFrom = { x: BOAT_X + 150, y: 330 };
  game.castT = 0;
  game.mode = 'cast';
  sfx.playCastWhoosh();
}

function landBobber() {
  game.mode = 'wait';
  const species = pickSpecies(rng, spot(), game.phaseIndex, game.gear.bait, raining());
  game.approaching = { species, progress: 0 };
  const patience = 3.4 + rng() * 4.2 - game.gear.bait * 0.55 - game.accuracy * 1.1;
  game.waitTimer = Math.max(1.1, patience * (raining() ? 0.6 : 1));
  game.nibbleTimer = 0.9 + rng() * 1.2;
  game.bobberDip = 0;
  sfx.playPlip();
  spawnSplash(game.bobber.x, WATER_Y + 4, false);
  spawnRipple(game.bobber.x, WATER_Y + 8, 46);
  if (game.accuracy > 0.86) {
    addFloater(game.bobber.x, WATER_Y - 56, 'Perfect cast!', '#ffd98a', 30);
    game.waitTimer *= 0.7;
  }
}

function triggerBite() {
  game.mode = 'bite';
  game.biteTimer = 0.9;
  game.bobberDip = 1;
  sfx.playBite();
  spawnSplash(game.bobber.x, WATER_Y + 2, false);
  spawnRipple(game.bobber.x, WATER_Y + 8, 70);
}

function hookFish() {
  const species = game.approaching.species;
  game.fight = createFight(species, rng, game.gear);
  game.fight.distance = Math.max(0.45, Math.min(1, Math.abs(game.bobber.x - BOAT_X) / 720));
  game.tiringAnnounced = 0;
  game.mode = 'fight';
  sfx.playHook();
  spawnSplash(game.bobber.x, WATER_Y + 4, species.size > 1);
  say(species.legend ? `${species.name} — ${species.legend}! Ease off when he surges!`
    : species.rare ? `The ${species.name}! Ease off when it surges!`
    : `${species.name} on! Reel in the calm, ease off the surge.`, 3.6);
}

function scareFish(reason) {
  game.approaching = null;
  game.mode = 'spot';
  sfx.playSplash(false);
  say(reason, 3.4);
}

// ---------- fight outcome, creel, shop ----------

function finishFight() {
  const fight = game.fight;
  if (fight.outcome === 'caught') {
    const entry = rollCatch(rng, fight.species);
    game.caughtEntry = entry;
    game.creel.push(entry);
    game.totalCaught += 1;
    game.caughtToday += 1;
    if (!game.almanac.includes(entry.speciesId)) game.almanac.push(entry.speciesId);
    game.phaseTime += 7; // a landed fish takes time; the bell keeps its hours
    game.mode = 'caught';
    sfx.playCatchChime(fight.species.rare);
    spawnSplash(BOAT_X + 215, WATER_Y + 6, fight.species.size > 1);
    saveProgress();
  } else {
    game.lostReason = fight.outcome === 'snapped'
      ? 'The line snapped! Ease off the reel while it surges.'
      : 'It shook the hook and slipped back under the bell.';
    game.mode = 'lost';
    if (fight.outcome === 'snapped') sfx.playLineSnap();
    else sfx.playSplash(true);
  }
  game.fight = null;
  game.approaching = null;
}

function sellCreel() {
  if (!game.creel.length) return 0;
  let total = 0;
  for (const entry of game.creel) {
    total += catchSaleValue(entry, game.order);
    if (game.order && entry.speciesId === game.order.speciesId
      && game.order.filled < game.order.count) game.order.filled += 1;
  }
  game.creel = [];
  game.coins += total;
  game.dayEarned += total;
  sfx.playCoin();
  say(`Sold for ${total} coins. The keeper nods from the stairs.`, 3.6);
  saveProgress();
  return total;
}

function buyUpgrade(id) {
  const upgrade = UPGRADES.find((u) => u.id === id);
  const level = game.gear[id];
  if (level >= upgrade.costs.length) return false;
  const cost = upgrade.costs[level];
  if (game.coins < cost) {
    say(`Not enough coins for the ${upgrade.levels[level + 1]} yet.`, 2.6);
    return false;
  }
  game.coins -= cost;
  game.gear[id] += 1;
  sfx.playCoin();
  say(`${upgrade.levels[level + 1]} fitted to the boat.`, 3);
  saveProgress();
  return true;
}

function openLog() {
  if (game.mode === 'log') return;
  game.modeBeforeLog = game.mode === 'menu' ? 'spot' : game.mode;
  game.mode = 'log';
}
function closeLog() {
  game.mode = game.modeBeforeLog === 'log' ? 'spot' : game.modeBeforeLog;
}

// ---------- particles, ripples, floating words ----------

function spawnSplash(x, y, big) {
  const count = big ? 90 : 34;
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (rng() - 0.5) * 1.7;
    const speed = (big ? 300 : 170) * (0.35 + rng() * 0.85);
    game.particles.push({
      x: x + (rng() - 0.5) * (big ? 90 : 26), y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 0, maxLife: 0.55 + rng() * 0.6,
      size: 2 + rng() * (big ? 5 : 3.4),
    });
  }
  spawnRipple(x, y + 6, big ? 120 : 58);
}
function spawnRipple(x, y, maxRadius) {
  game.ripples.push({ x, y, radius: 8, maxRadius, life: 0 });
}
function addFloater(x, y, text, colour, size = 26) {
  game.floaters.push({ x, y, text, colour, size, life: 0 });
}
function updateEffects(dt) {
  for (const p of game.particles) {
    p.life += dt;
    p.vy += 880 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
  game.particles = game.particles.filter((p) => p.life < p.maxLife && p.y < WATER_Y + 26);
  for (const r of game.ripples) {
    r.life += dt;
    r.radius += dt * 95;
  }
  game.ripples = game.ripples.filter((r) => r.radius < r.maxRadius);
  for (const f of game.floaters) { f.life += dt; f.y -= dt * 34; }
  game.floaters = game.floaters.filter((f) => f.life < 1.7);
}

// ---------- per-mode updates ----------

function update(dt) {
  game.time += dt;
  if (game.messageTimer > 0) game.messageTimer -= dt;
  updateEffects(dt);

  const clockRunning = ['spot', 'aim', 'cast', 'wait', 'bite', 'fight'].includes(game.mode);
  if (clockRunning) {
    game.phaseTime += dt;
    if (game.phaseTime >= PHASE_SECONDS) advancePhase();
  }
  if (input.wasPressed('m')) sfx.ensureAudio();

  switch (game.mode) {
    case 'menu': {
      if (input.actionPressed() || input.wasPressed('enter')) {
        sfx.ensureAudio();
        game.mode = 'spot';
        sfx.playBellToll(false);
        say(`${phase().name}. Pick a spot — 1, 2, 3 or click a sign.`, 4);
      }
      break;
    }
    case 'spot': {
      if (input.wasPressed('1')) game.spotIndex = 0;
      if (input.wasPressed('2')) game.spotIndex = 1;
      if (input.wasPressed('3')) game.spotIndex = 2;
      if (input.wasPressed('arrowleft') || input.wasPressed('a')) {
        game.spotIndex = (game.spotIndex + SPOTS.length - 1) % SPOTS.length;
      }
      if (input.wasPressed('arrowright') || input.wasPressed('d')) {
        game.spotIndex = (game.spotIndex + 1) % SPOTS.length;
      }
      if (input.mouse.clicked) {
        const clicked = SPOTS.findIndex((s) => Math.abs(input.mouse.x - s.x) < 105
          && input.mouse.y > 420 && input.mouse.y < 640);
        if (clicked >= 0) {
          if (clicked === game.spotIndex) { beginAim(); break; }
          game.spotIndex = clicked;
          sfx.playPlip();
          break;
        }
        if (pointInRect(input.mouse.x, input.mouse.y, logButtonRect())) { openLog(); break; }
      }
      if (input.wasPressed('l')) openLog();
      else if (input.wasPressed('space') || input.wasPressed('enter')) beginAim();
      break;
    }
    case 'aim': {
      game.aimOffset = Math.max(-1, Math.min(1,
        game.aimOffset + input.lean() * dt * 1.6));
      if (!input.actionHeld()) game.aimReady = true;
      if (game.aimReady && (input.mouse.down || input.held('space'))) {
        if (!game.charging) { game.charging = true; game.power = 0; game.powerDir = 1; }
        game.power += game.powerDir * dt * 0.85;
        if (game.power >= 1) { game.power = 1; game.powerDir = -1; }
        if (game.power <= 0) { game.power = 0; game.powerDir = 1; }
      } else if (game.charging) {
        game.charging = false;
        releaseCast(game.power);
      }
      if (input.wasPressed('escape')) game.mode = 'spot';
      break;
    }
    case 'cast': {
      game.castT += dt / 0.72;
      if (game.castT >= 1) landBobber();
      break;
    }
    case 'wait': {
      const a = game.approaching;
      a.progress = Math.min(1, a.progress + dt / Math.max(1.2, game.waitTimer));
      game.waitTimer -= dt;
      game.nibbleTimer -= dt;
      game.bobberDip = Math.max(0, game.bobberDip - dt * 3);
      if (game.nibbleTimer <= 0 && game.waitTimer > 0.7) {
        game.nibbleTimer = 0.8 + rng() * 1.5;
        game.bobberDip = 0.55;
        sfx.playNibble();
        spawnRipple(game.bobber.x, WATER_Y + 8, 38);
      }
      if (input.actionPressed()) {
        scareFish('Too soon — the shadow veers away. Wait for the bobber to plunge.');
      } else if (game.waitTimer <= 0) triggerBite();
      break;
    }
    case 'bite': {
      game.biteTimer -= dt;
      game.bobberDip = 1;
      if (input.actionPressed()) hookFish();
      else if (game.biteTimer <= 0) {
        scareFish('It took the bait and left. Strike when the bobber plunges!');
      }
      break;
    }
    case 'fight': {
      const fight = game.fight;
      const wasLeaping = fight.leap > 0;
      updateFight(fight, dt, { reel: input.actionHeld(), lean: input.lean() });
      if (fight.justLeapt) {
        const pos = fightFishPosition(fight, BOAT_X, spot().x, WATER_Y, game.time);
        spawnSplash(pos.x, WATER_Y + 6, fight.species.size > 1);
        sfx.playSplash(fight.species.size > 1);
      }
      if (wasLeaping && fight.leap === 0) {
        const pos = fightFishPosition(fight, BOAT_X, spot().x, WATER_Y, game.time);
        spawnSplash(pos.x, WATER_Y + 6, fight.species.size > 1);
        sfx.playSplash(fight.species.size > 1);
      }
      if (input.actionHeld() && fight.surgeState !== 'surge') {
        game.reelClickTimer -= dt;
        if (game.reelClickTimer <= 0) { game.reelClickTimer = 0.13; sfx.playReelClick(); }
      }
      if (fight.stamina < 0.5 && game.tiringAnnounced < 1) {
        game.tiringAnnounced = 1;
        addFloater(BOAT_X + 330, 330, 'It’s tiring…', '#bfe6ea', 27);
      }
      if (fight.stamina < 0.22 && game.tiringAnnounced < 2) {
        game.tiringAnnounced = 2;
        addFloater(BOAT_X + 330, 330, 'Nearly yours!', '#ffd98a', 29);
      }
      if (fight.outcome) finishFight();
      break;
    }
    case 'caught':
    case 'lost': {
      if (input.actionPressed() || input.wasPressed('enter')) {
        if (game.mode === 'caught' && game.creel.length >= CREEL_CAPACITY) openLog();
        else game.mode = 'spot';
      }
      if (input.wasPressed('l')) openLog();
      break;
    }
    case 'log': {
      if (input.wasPressed('escape') || input.wasPressed('l')) closeLog();
      else if (input.wasPressed('s')) sellCreel();
      else if (input.wasPressed('1')) buyUpgrade('rod');
      else if (input.wasPressed('2')) buyUpgrade('reel');
      else if (input.wasPressed('3')) buyUpgrade('bait');
      else if (input.mouse.clicked && game.logButtons) {
        const b = game.logButtons;
        if (pointInRect(input.mouse.x, input.mouse.y, b.close)) closeLog();
        else if (pointInRect(input.mouse.x, input.mouse.y, b.sell)) sellCreel();
        else {
          const hit = b.upgrades.find((u) => pointInRect(input.mouse.x, input.mouse.y, u.rect));
          if (hit) buyUpgrade(hit.id);
        }
      }
      break;
    }
    case 'dayend': {
      if (input.actionPressed() || input.wasPressed('enter')) startNextDay();
      break;
    }
    default: break;
  }
}

// ---------- drawing ----------

function logButtonRect() { return { x: 1096, y: 16, w: 168, h: 46 }; }

function pill(x, y, w, h, fill) {
  ctx.beginPath();
  ctx.moveTo(x + h / 2, y);
  ctx.arcTo(x + w, y, x + w, y + h, h / 2);
  ctx.arcTo(x + w, y + h, x, y + h, h / 2);
  ctx.arcTo(x, y + h, x, y, h / 2);
  ctx.arcTo(x, y, x + w, y, h / 2);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,238,196,0.4)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
}

function drawHud() {
  if (game.mode === 'menu' || game.mode === 'log') return;
  // Phase pill with a bell and the phase's progress.
  pill(18, 16, raining() ? 348 : 252, 46, 'rgba(9,28,38,0.78)');
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.moveTo(38, 44);
  ctx.quadraticCurveTo(40, 26, 48, 24);
  ctx.quadraticCurveTo(56, 26, 58, 44);
  ctx.quadraticCurveTo(48, 48, 38, 44);
  ctx.fill();
  ctx.beginPath(); ctx.arc(48, 49, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = '700 20px Georgia, serif';
  ctx.fillStyle = '#ffeec4';
  ctx.fillText(raining()
    ? `${phase().name} · Day ${game.day} · 🌧 roof rain`
    : `${phase().name} · Day ${game.day}`, 68, 40);
  ctx.fillStyle = 'rgba(255,238,196,0.25)';
  ctx.fillRect(68, 48, raining() ? 280 : 184, 5);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(68, 48, (raining() ? 280 : 184) * Math.min(1, game.phaseTime / PHASE_SECONDS), 5);

  // Purse, creel and the log button.
  pill(842, 16, 238, 46, 'rgba(9,28,38,0.78)');
  ctx.beginPath(); ctx.arc(868, 39, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#e8b83d'; ctx.fill();
  ctx.strokeStyle = '#a87c1e'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#7a5a10';
  ctx.font = '800 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('c', 868, 44);
  ctx.textAlign = 'left';
  ctx.font = '700 20px Georgia, serif';
  ctx.fillStyle = '#ffeec4';
  ctx.fillText(`${game.coins}`, 888, 46);
  ctx.fillStyle = 'rgba(255,238,196,0.75)';
  ctx.font = '17px Georgia, serif';
  ctx.fillText(`creel ${game.creel.length}/${CREEL_CAPACITY}`, 952, 45);

  const rect = logButtonRect();
  pill(rect.x, rect.y, rect.w, rect.h, 'rgba(76,51,25,0.9)');
  ctx.textAlign = 'center';
  ctx.font = '700 20px Georgia, serif';
  ctx.fillStyle = '#ffeec4';
  ctx.fillText('📖 Log & Shop', rect.x + rect.w / 2, rect.y + 30);

  // Day-log tag: what today has been worth so far.
  pill(18, H - 108, 342, 42, 'rgba(9,28,38,0.72)');
  ctx.textAlign = 'left';
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = 'rgba(255,238,196,0.92)';
  ctx.fillText(`Day log: ${game.caughtToday} landed · ${game.dayEarned} coins earned`, 36, H - 81);
}

function hintForMode() {
  switch (game.mode) {
    case 'spot': return '1 · 2 · 3 or click a sign to choose a spot — Space to cast there · L for the log';
    case 'aim': return 'Hold Space or mouse to charge the cast, release to throw · A/D nudge the aim';
    case 'cast': return 'Away it goes…';
    case 'wait': return raining()
      ? 'Rain on the roof — rain fish rise to the drips and bites come quick…'
      : 'Watch the shadow and the bobber. Do not strike at nibbles…';
    case 'bite': return 'NOW! Space or click to strike!';
    case 'fight': return 'Hold to reel in the calm · release through a SURGE · lean A/D against its run';
    case 'caught': return 'Space to keep fishing · L to open the log';
    case 'lost': return 'Space to cast again';
    case 'log': return 'S sell · 1/2/3 buy gear · L or Esc back to the boat';
    case 'dayend': return 'Space to ring in the next day';
    default: return '';
  }
}

function drawHintAndMessage() {
  if (game.mode === 'menu') return;
  ctx.fillStyle = 'rgba(6,18,26,0.78)';
  ctx.fillRect(0, H - 52, W, 52);
  ctx.textAlign = 'center';
  ctx.font = '600 20px Georgia, serif';
  ctx.fillStyle = '#eaf6f2';
  ctx.fillText(hintForMode(), W / 2, H - 19);
  if (game.messageTimer > 0 && game.message) {
    ctx.font = '700 25px Georgia, serif';
    const w = ctx.measureText(game.message).width + 52;
    pill(W / 2 - w / 2, 70, w, 46, 'rgba(9,28,38,0.85)');
    ctx.fillStyle = '#ffeec4';
    ctx.fillText(game.message, W / 2, 101);
  }
}

function drawAmbientShadows() {
  SPOTS.forEach((s, spotIdx) => {
    const table = s.weights[game.phaseIndex];
    const ids = Object.entries(table).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([id]) => id);
    ids.forEach((id, i) => {
      const species = speciesById(id);
      const swim = Math.sin(game.time * (0.32 + i * 0.13) + spotIdx * 2.1 + i * 2.7);
      const x = s.x + swim * 74;
      const y = WATER_Y + 54 + i * 50 + Math.sin(game.time * 1.1 + i) * 5;
      const flip = Math.cos(game.time * (0.32 + i * 0.13) + spotIdx * 2.1 + i * 2.7) < 0;
      drawFish(ctx, species, x, y, 80 * species.size, {
        shadow: true, alpha: game.mode === 'spot' ? 0.52 : 0.26,
        flip, angle: flip ? Math.PI : 0,
        wag: Math.sin(game.time * 4 + i * 2) * 0.7,
      });
    });
  });
}

function rodPose() {
  const sway = Math.sin(game.time * 1.25) * 0.02;
  switch (game.mode) {
    case 'aim':
      return { angle: -0.62 - game.power * 0.55 + sway, bend: 0.14 + game.power * 0.34, lean: -game.power * 0.35 };
    case 'cast': {
      const t = Math.min(1, game.castT);
      return { angle: -1.17 + t * 0.95, bend: 0.42 * (1 - t) + 0.1, lean: 0.25 * t };
    }
    case 'wait':
      return { angle: -0.42 + sway, bend: 0.16 + game.bobberDip * 0.1, lean: 0.08 };
    case 'bite':
      return { angle: -0.3, bend: 0.48, lean: 0.22 };
    case 'fight': {
      const f = game.fight;
      return {
        angle: -0.68 + input.lean() * 0.22,
        bend: 0.34 + f.tension * 0.58,
        lean: -0.34 - f.tension * 0.55 + input.lean() * 0.3,
      };
    }
    case 'caught':
      return { angle: -0.95 + sway, bend: 0.2, lean: -0.15 };
    default:
      return { angle: -0.56 + sway, bend: 0.1, lean: 0 };
  }
}

function drawLine(tip, to, tension, sagAmount) {
  const midX = (tip.x + to.x) / 2;
  const midY = (tip.y + to.y) / 2 + sagAmount;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo(midX, midY, to.x, to.y);
  ctx.strokeStyle = 'rgba(10,26,34,0.55)';
  ctx.lineWidth = tension === null ? 3.6 : 4.4 + tension * 2.6;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo(midX, midY, to.x, to.y);
  ctx.strokeStyle = tension === null ? 'rgba(240,248,250,0.95)' : tensionColour(tension);
  ctx.lineWidth = tension === null ? 2 : 2.2 + tension * 2.6;
  ctx.lineCap = 'round';
  ctx.stroke();
  if (tension !== null && tension > 0.55) {
    // A second, vibrating strand as the line strains.
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo(midX + Math.sin(game.time * 46) * 3, midY, to.x, to.y);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

function drawBobber(x, y, dip) {
  const bobY = y + Math.sin(game.time * 2.2) * 2.4 + dip * 13;
  drawRipple(ctx, x, WATER_Y + 9, 22 + dip * 16 + Math.sin(game.time * 3) * 3, 0.55);
  ctx.save();
  ctx.translate(x, bobY);
  ctx.rotate(Math.sin(game.time * 2.2) * 0.14 + dip * 0.3);
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#f4efe2'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 11, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#d64533'; ctx.fill();
  ctx.strokeStyle = 'rgba(30,30,36,0.6)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#39434e'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, -24); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -27, 4.6, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd98a'; ctx.fill();
  ctx.restore();
  return { x, y: bobY - 24 };
}

function drawAimGuide() {
  const s = spot();
  const ideal = idealPowerForSpot();
  // Gold ring on the water where a perfect cast lands.
  const ringX = s.x + game.aimOffset * 80;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(ringX, WATER_Y + 12, 58, 14, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,217,138,0.9)';
  ctx.lineWidth = 3.4;
  ctx.setLineDash([12, 8]);
  ctx.lineDashOffset = -game.time * 26;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.ellipse(ringX, WATER_Y + 12, 16, 4.5, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,217,138,0.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  // Power arc beside the fisher, with the sweet spot marked.
  const cx = BOAT_X + 118; const cy = 430; const r = 74;
  const start = Math.PI * 0.85; const sweep = Math.PI * 1.3;
  ctx.lineCap = 'round';
  ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(cx, cy, r, start, start + sweep);
  ctx.strokeStyle = 'rgba(10,30,40,0.72)'; ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, start + (ideal - 0.09) * sweep, start + (ideal + 0.09) * sweep);
  ctx.strokeStyle = '#57b96a'; ctx.stroke();
  if (game.charging || game.power > 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + game.power * sweep);
    ctx.strokeStyle = Math.abs(game.power - ideal) < 0.09 ? '#7ddc8a' : '#ffd98a';
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.font = '700 19px Georgia, serif';
  ctx.fillStyle = '#ffeec4';
  ctx.fillText('CAST', cx, cy + 8);
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillStyle = 'rgba(255,238,196,0.85)';
  ctx.fillText(s.name, cx, cy + 32);
}

function drawMenu() {
  ctx.save();
  ctx.fillStyle = 'rgba(5,16,24,0.34)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#ffeec4';
  ctx.font = '800 76px Georgia, serif';
  ctx.fillText('The Drowned Bell', W / 2, 150);
  ctx.fillText('Fishery', W / 2, 232);
  ctx.shadowBlur = 10;
  ctx.font = 'italic 27px Georgia, serif';
  ctx.fillStyle = '#d9f0ee';
  ctx.fillText('Every toll changes what rises — and rain through the roof brings its own fish.', W / 2, 288);
  ctx.shadowBlur = 0;
  const pulse = 1 + Math.sin(game.time * 2.6) * 0.025;
  ctx.save();
  ctx.translate(W / 2, 668);
  ctx.scale(pulse, pulse);
  pill(-190, -34, 380, 68, 'rgba(46,125,79,0.94)');
  ctx.font = '800 30px Georgia, serif';
  ctx.fillStyle = '#f4ffe9';
  ctx.fillText('⛵  Cast off — Space', 0, 11);
  ctx.restore();
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = 'rgba(234,246,242,0.92)';
  ctx.fillText('Keyboard & mouse · hold to charge a cast · hold to reel, release through surges · L opens the log',
    W / 2, 740);
  ctx.restore();
}

function drawCaughtCard() {
  const entry = game.caughtEntry;
  const species = speciesById(entry.speciesId);
  const x = 742; const y = 128; const w = 452; const h = 300;
  ctx.save();
  ctx.fillStyle = 'rgba(251,243,218,0.96)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = '#7a5a30'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 34px Georgia, serif';
  ctx.fillText(species.legend ? `${species.name} landed!` : species.rare ? 'The Great Bell Carp!' : 'Landed!', x + w / 2, y + 50);
  drawFish(ctx, species, x + w / 2, y + 138, Math.min(300, 190 * species.size),
    { wag: Math.sin(game.time * 5) * 0.65, angle: Math.sin(game.time * 2.2) * 0.07 });
  ctx.font = '700 27px Georgia, serif';
  ctx.fillStyle = '#3d2c0d';
  ctx.fillText(entry.name, x + w / 2, y + 222);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = '#7a5a30';
  const wanted = game.order && entry.speciesId === game.order.speciesId
    ? ' · the keeper wants this one!' : '';
  ctx.fillText(`${entry.weight} kg · worth ${catchSaleValue(entry, game.order)} coins${wanted}`,
    x + w / 2, y + 254);
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(species.blurb, x + w / 2, y + 282);
  ctx.restore();
}

function drawLostCard() {
  ctx.save();
  ctx.textAlign = 'center';
  const w = 640;
  pill(W / 2 - w / 2, 150, w, 92, 'rgba(60,26,20,0.88)');
  ctx.fillStyle = '#ffe3d9';
  ctx.font = '800 32px Georgia, serif';
  ctx.fillText('Gone…', W / 2, 190);
  ctx.font = '20px Georgia, serif';
  ctx.fillText(game.lostReason, W / 2, 222);
  ctx.restore();
}

function drawDayEnd() {
  ctx.save();
  ctx.fillStyle = 'rgba(5,14,20,0.58)';
  ctx.fillRect(0, 0, W, H);
  const x = 330; const y = 150; const w = 620; const h = 430;
  ctx.fillStyle = '#fbf3da';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.fill();
  ctx.strokeStyle = '#7a5a30'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 44px Georgia, serif';
  ctx.fillText(`Day ${game.day} — the last toll`, W / 2, y + 72);
  const creelValue = game.creel.reduce((sum, e) => sum + catchSaleValue(e, game.order), 0);
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#3d2c0d';
  const lines = [
    `Fish landed today: ${game.caughtToday}`,
    `Coins earned today: ${game.dayEarned}`,
    `Still in the creel: ${game.creel.length} fish (${creelValue} coins)`,
    `Purse: ${game.coins} coins`,
    game.order && game.order.filled >= game.order.count
      ? 'The keeper’s order was filled. He is pleased.'
      : `Keeper’s order: ${game.order ? game.order.filled : 0} of ${game.order ? game.order.count : 0} delivered.`,
  ];
  lines.forEach((line, i) => ctx.fillText(line, W / 2, y + 142 + i * 44));
  pill(W / 2 - 190, y + h - 86, 380, 58, 'rgba(46,125,79,0.95)');
  ctx.font = '800 25px Georgia, serif';
  ctx.fillStyle = '#f4ffe9';
  ctx.fillText('Ring in the next day — Space', W / 2, y + h - 49);
  ctx.restore();
}

// Roof rain: diagonal streaks through the nave, three leak streams pouring
// from the vault, and drip ripples where they strike the flood.
function drawRain() {
  if (!raining()) return;
  ctx.save();
  ctx.fillStyle = 'rgba(18,34,52,0.16)';
  ctx.fillRect(0, 0, W, WATER_Y);
  ctx.strokeStyle = 'rgba(190,225,245,0.5)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const seed = i * 197.3;
    const x = ((seed * 7) % (W + 120)) - 60 + (game.time * 130 + seed) % 90;
    const y = ((seed * 13 + game.time * 620) % (WATER_Y + 40)) - 20;
    ctx.globalAlpha = 0.25 + (i % 4) * 0.13;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 26);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const lx of [302, 648, 986]) {
    const wob = Math.sin(game.time * 2.2 + lx) * 3;
    const grad = ctx.createLinearGradient(lx, 0, lx, WATER_Y);
    grad.addColorStop(0, 'rgba(190,225,245,0.05)');
    grad.addColorStop(1, 'rgba(190,225,245,0.5)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(lx - 5 + wob, 0);
    ctx.lineTo(lx + 5 + wob, 0);
    ctx.lineTo(lx + 13, WATER_Y + 4);
    ctx.lineTo(lx - 13, WATER_Y + 4);
    ctx.closePath(); ctx.fill();
    for (let r = 0; r < 3; r++) {
      const rr = ((game.time * 46 + r * 34 + lx) % 102) + 8;
      drawRipple(ctx, lx, WATER_Y + 10, rr, 0.5 * (1 - rr / 110));
    }
    ctx.fillStyle = 'rgba(228,250,252,0.85)';
    for (let d = 0; d < 7; d++) {
      const dy = ((game.time * 300 + d * 83 + lx) % 60);
      ctx.beginPath();
      ctx.arc(lx + Math.sin(d * 2.4 + lx) * 15, WATER_Y - dy * 0.55, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function draw() {
  drawTowerScene(ctx, phase(), game.time);
  drawAmbientShadows();
  drawRain();

  if (['spot', 'aim', 'menu'].includes(game.mode)) {
    SPOTS.forEach((s, i) => {
      drawSpotSign(ctx, s, i === game.spotIndex && game.mode !== 'menu', game.time, false);
    });
  }

  if (game.mode === 'aim') drawAimGuide();

  // Approaching shadow while waiting / at the bite.
  if ((game.mode === 'wait' || game.mode === 'bite') && game.approaching) {
    const a = game.approaching;
    const fromX = game.bobber.x - 300;
    const x = fromX + (game.bobber.x - 34 - fromX) * a.progress;
    const y = WATER_Y + 58 + Math.sin(game.time * 2.4) * 5;
    drawFish(ctx, a.species, x, y, 118 * a.species.size, {
      shadow: true, alpha: 0.42 + a.progress * 0.3,
      wag: Math.sin(game.time * 5) * 0.8,
      angle: Math.sin(game.time * 2) * 0.06,
    });
    if (game.mode === 'bite') {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '900 64px Georgia, serif';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffd93d';
      const bounce = Math.abs(Math.sin(game.time * 9)) * 10;
      ctx.fillText('!', game.bobber.x, WATER_Y - 58 - bounce);
      ctx.restore();
    }
  }

  const pose = rodPose();
  const fight = game.mode === 'fight' ? game.fight : null;
  const boat = drawBoatAndFisher(ctx, {
    time: game.time,
    lean: pose.lean,
    rodAngle: pose.angle,
    rodBend: pose.bend,
    creel: game.creel.map((e) => speciesById(e.speciesId)),
    creelCount: game.creel.length,
    tension: fight ? fight.tension : null,
    surgeDir: fight && fight.surgeState !== 'calm' && fight.surgeState !== 'rest'
      ? fight.surgeDir : 0,
  });

  // Line and whatever is on the end of it.
  if (game.mode === 'cast') {
    const t = Math.min(1, game.castT);
    const x = boat.tip.x + (game.bobber.x - boat.tip.x) * t;
    const y = boat.tip.y + (WATER_Y + 2 - boat.tip.y) * t - Math.sin(t * Math.PI) * 130;
    drawLine(boat.tip, { x, y }, null, 26 * (1 - t));
    drawBobber(x, y, 0);
  } else if (game.mode === 'wait' || game.mode === 'bite') {
    const bobberTop = drawBobber(game.bobber.x, WATER_Y + 4, game.bobberDip);
    drawLine(boat.tip, bobberTop, game.mode === 'bite' ? 0.62 : null,
      game.mode === 'bite' ? 4 : 42);
  } else if (fight) {
    const pos = fightFishPosition(fight, BOAT_X, spot().x, WATER_Y, game.time);
    const length = 124 * fight.species.size;
    // Shadow under the fish and surge direction chevrons in the water.
    drawFish(ctx, fight.species, pos.x, WATER_Y + 50, length * 0.8, {
      shadow: true, alpha: pos.airborne ? 0.3 : 0.45,
      wag: Math.sin(game.time * 6) * 0.8,
    });
    if (pos.airborne) {
      // The leap mirrored in the flood, broken by the surface.
      drawFish(ctx, fight.species, pos.x + Math.sin(game.time * 3) * 6,
        WATER_Y + (WATER_Y - pos.y) * 0.34, length * 0.72, {
          angle: -pos.angle, faceLeft: true, flip: true, alpha: 0.13,
          wag: Math.sin(game.time * 9) * 0.8,
        });
    }
    if (fight.surgeState === 'telegraph' || fight.surgeState === 'surge') {
      ctx.save();
      ctx.fillStyle = fight.surgeState === 'surge' ? '#ff8a5c' : '#ffd98a';
      ctx.globalAlpha = 0.9;
      for (let i = 0; i < 3; i++) {
        const cx = pos.x + fight.surgeDir * (86 + i * 34)
          + Math.sin(game.time * 7 - i) * 4;
        const cy = WATER_Y + 30;
        ctx.beginPath();
        ctx.moveTo(cx + fight.surgeDir * 14, cy);
        ctx.lineTo(cx - fight.surgeDir * 8, cy - 13);
        ctx.lineTo(cx - fight.surgeDir * 8, cy + 13);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    const mouth = fishMouth(pos.x, pos.y, length, pos.angle, false, true);
    drawLine(boat.tip, mouth, fight.tension, Math.max(2, 30 * (1 - fight.tension)));
    drawFish(ctx, fight.species, pos.x, pos.y, length, {
      angle: pos.angle, faceLeft: true,
      wag: Math.sin(game.time * (pos.airborne ? 11 : 6.5)) * 0.85,
    });
    if (pos.airborne) {
      // Droplets sheeting off the leaping fish.
      ctx.save();
      ctx.strokeStyle = 'rgba(215,245,248,0.5)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      for (let i = 0; i < 16; i++) {
        const dx = (i - 7.5) * length * 0.055;
        const dy = Math.abs(i - 7.5) * 3;
        const fall = Math.max(24, (WATER_Y - pos.y) * (0.28 + (i % 4) * 0.13));
        ctx.beginPath();
        ctx.moveTo(pos.x + dx, pos.y + length * 0.2 + dy);
        ctx.lineTo(pos.x + dx - 7, pos.y + length * 0.2 + dy + fall);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (game.mode === 'caught' && game.caughtEntry) {
    const species = speciesById(game.caughtEntry.speciesId);
    const leapT = (game.time % 1.6) / 1.6;
    const x = BOAT_X + 228;
    const y = WATER_Y - Math.sin(leapT * Math.PI) * 120;
    drawLine(boat.tip, { x, y }, 0.4, 10);
    drawFish(ctx, species, x, y, 118 * species.size, {
      angle: -0.7 + leapT * 1.4, wag: Math.sin(game.time * 10) * 0.8, faceLeft: true,
    });
  }

  // Splash particles and ripples over everything in the water.
  for (const r of game.ripples) {
    drawRipple(ctx, r.x, r.y, r.radius, 0.55 * (1 - r.radius / r.maxRadius));
  }
  ctx.save();
  ctx.fillStyle = 'rgba(228,250,252,0.92)';
  for (const p of game.particles) {
    ctx.globalAlpha = 1 - p.life / p.maxLife;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.textAlign = 'center';
  for (const f of game.floaters) {
    ctx.globalAlpha = 1 - f.life / 1.7;
    ctx.font = `800 ${f.size}px Georgia, serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.restore();

  drawHud();
  if (game.mode === 'menu') drawMenu();
  if (game.mode === 'caught') drawCaughtCard();
  if (game.mode === 'lost') drawLostCard();
  if (game.mode === 'dayend') drawDayEnd();
  if (game.mode === 'log') {
    game.logButtons = drawLogBook(ctx, {
      creel: game.creel, coins: game.coins, gear: game.gear, order: game.order,
      day: game.day, phaseName: phase().name, dayEarned: game.dayEarned,
      totalCaught: game.totalCaught, almanac: game.almanac,
    }, game.time);
  }
  drawHintAndMessage();
}

// ---------- screenshot poses: real states reached through gameplay calls ---

function seedCreel(entries) {
  game.creel = entries.map(([id, weight, value]) => ({
    speciesId: id, name: speciesById(id).name, weight, value,
  }));
  game.caughtToday = entries.length;
}

function applyPose(name) {
  game.time = 2.35;
  if (name === 'cover') {
    game.weather = 'clear';
    game.phaseIndex = 1; // Noon Bell: brightest glass behind the leap
    game.coins = 47; game.dayEarned = 42; game.totalCaught = 9;
    seedCreel([['glass-tetra', 0.5, 11], ['bell-carp', 2.6, 14], ['choir-catfish', 3.8, 21]]);
    game.spotIndex = 1;
    game.approaching = { species: speciesById('old-verger'), progress: 1 };
    game.bobber = { x: 905, y: WATER_Y + 4 };
    hookFish();
    game.fight.distance = 0.88;
    game.fight.tension = 0.74;
    game.fight.stamina = 0.58;
    game.fight.surgeState = 'surge';
    game.fight.surgeDir = 1;
    game.fight.leap = 0.38;
    game.almanac = ['glass-tetra', 'bell-carp', 'choir-catfish', 'chime-minnow',
      'verdigris-perch', 'gear-eel', 'rosewindow-angel', 'belfry-trout'];
    say('OLD VERGER — every toll changes what rises', 99);
    const pos = fightFishPosition(game.fight, BOAT_X, spot().x, WATER_Y, game.time);
    spawnSplash(pos.x, WATER_Y + 6, true);
    spawnRipple(pos.x, WATER_Y + 14, 170);
    for (let i = 0; i < 13; i++) updateEffects(1 / 60);
  } else if (name === 'spots') {
    game.weather = 'rain';
    game.phaseIndex = 0;
    game.coins = 24; game.dayEarned = 0; game.totalCaught = 1;
    seedCreel([['glass-tetra', 0.4, 9]]);
    game.caughtToday = 1;
    game.spotIndex = 1;
    game.mode = 'spot';
  } else if (name === 'bite') {
    game.weather = 'rain';
    game.phaseIndex = 2; // Dusk Bell, rain through the roof
    game.coins = 38; game.dayEarned = 26; game.totalCaught = 6;
    seedCreel([['bell-carp', 2.2, 13], ['gear-eel', 1.7, 17]]);
    game.spotIndex = 1;
    game.bobber = { x: 826, y: WATER_Y + 4 };
    game.approaching = { species: speciesById('vesper-ray'), progress: 0.96 };
    game.mode = 'bite';
    game.biteTimer = 0.9;
    game.bobberDip = 1;
    spawnSplash(game.bobber.x, WATER_Y + 2, false);
    spawnRipple(game.bobber.x, WATER_Y + 10, 96);
    for (let i = 0; i < 10; i++) updateEffects(1 / 60);
    say('Rain on the roof — a Vesper Ray takes the bait. Strike!', 99);
  } else if (name === 'log') {
    game.phaseIndex = 2;
    game.coins = 86; game.dayEarned = 58; game.totalCaught = 14; game.day = 2;
    game.gear = { rod: 1, reel: 1, bait: 0 };
    seedCreel([
      ['bell-carp', 2.9, 15], ['glass-tetra', 0.6, 13],
      ['vesper-ray', 5.6, 31], ['reliquary-koi', 3.1, 34],
    ]);
    game.caughtToday = 4;
    game.order = { speciesId: 'bell-carp', count: 3, bonusEach: 8, filled: 1 };
    game.almanac = ['bell-carp', 'glass-tetra', 'gear-eel', 'pendulum-pike',
      'chime-minnow', 'verdigris-perch', 'hourglass-goby', 'belfry-trout',
      'mainspring-loach', 'rosewindow-angel', 'choir-catfish', 'candlefish',
      'vesper-ray', 'cloister-sole', 'chapter-discus', 'psalter-fan',
      'reliquary-koi', 'sundial-sunfish', 'the-sexton'];
    game.mode = 'log';
    game.modeBeforeLog = 'spot';
  }
}
if (params.has('pose')) applyPose(params.get('pose'));

// Playtest hooks: read state and drive the same functions a player drives.
window.__bellFishery = {
  state: () => ({
    mode: game.mode, coins: game.coins, creel: game.creel.length,
    creelValue: game.creel.reduce((s, e) => s + catchSaleValue(e, game.order), 0),
    phase: phase().name, phaseIndex: game.phaseIndex, day: game.day,
    weather: game.weather, waitTimer: game.waitTimer,
    gear: { ...game.gear }, spot: spot().name, dayEarned: game.dayEarned,
    totalCaught: game.totalCaught, almanac: game.almanac.length,
    speciesCount: SPECIES.length,
    fight: game.fight ? {
      species: game.fight.species.name, tension: game.fight.tension,
      distance: game.fight.distance, stamina: game.fight.stamina,
      surge: game.fight.surgeState, surgeDir: game.fight.surgeDir,
      outcome: game.fight.outcome,
    } : null,
    message: game.message,
  }),
  start: () => { if (game.mode === 'menu') { game.mode = 'spot'; } },
  chooseSpot: (i) => { game.spotIndex = i; },
  beginAim,
  castAtPower: (power) => { if (game.mode === 'aim') releaseCast(power); },
  idealPower: () => idealPowerForSpot(),
  openLog, closeLog, sellCreel, buyUpgrade,
  // Fast-forward timers the way waiting would, for automated playtests.
  skipWait: () => { if (game.mode === 'wait') game.waitTimer = 0.01; },
  forceSpecies: (id) => {
    if (game.approaching) game.approaching.species = speciesById(id);
  },
  speciesIds: SPECIES.map((s) => s.id),
  forceWeather: (w) => { game.weather = w; },
  ringBell: () => advancePhase(),
};

let lastTimestamp = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
  lastTimestamp = now;
  if (!game.frozen) update(dt);
  draw();
  input.endFrame();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
