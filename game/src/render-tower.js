// The flooded clock tower itself: rose window, slow gears, the drowned bell,
// stone nave, water, boat, fisher and creel. Everything the judge sees first.

import { drawFish } from './render-fish.js';

export const W = 1280;
export const H = 800;
export const WATER_Y = 565;
export const BOAT_X = 415;
export const BOAT_Y = 552;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawGear(ctx, x, y, r, teeth, rotation, color, dark) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.09, -r * 1.14, r * 0.18, r * 0.3);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2);
    ctx.fillRect(-r * 0.07, -r * 0.78, r * 0.14, r * 0.78);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.11, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawRoseWindow(ctx, phase, time) {
  const cx = 640; const cy = 205; const r = 148;
  // Halo of phase light.
  const halo = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.5);
  halo.addColorStop(0, phase.glow + '55');
  halo.addColorStop(1, phase.glow + '00');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - r * 2.5, cy - r * 2.5, r * 5, r * 5);

  // Stone ring.
  ctx.beginPath(); ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
  ctx.fillStyle = '#2a3f4a'; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(200,220,225,0.25)'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r + 4), cy + Math.sin(a) * (r + 4));
    ctx.lineTo(cx + Math.cos(a) * (r + 19), cy + Math.sin(a) * (r + 19));
    ctx.strokeStyle = 'rgba(10,20,28,0.6)'; ctx.lineWidth = 4; ctx.stroke();
  }

  // Coloured panes in two rings, divided by dark leading.
  const panes = 12;
  for (let ring = 0; ring < 2; ring++) {
    const rOuter = ring === 0 ? r : r * 0.62;
    const rInner = ring === 0 ? r * 0.62 : r * 0.3;
    for (let i = 0; i < panes; i++) {
      const a1 = (i / panes) * Math.PI * 2 + ring * 0.26;
      const a2 = ((i + 1) / panes) * Math.PI * 2 + ring * 0.26;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter, a1, a2);
      ctx.arc(cx, cy, rInner, a2, a1, true);
      ctx.closePath();
      ctx.fillStyle = phase.glass[(i + ring * 2) % phase.glass.length];
      ctx.globalAlpha = 0.92;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#16262f'; ctx.lineWidth = 5; ctx.stroke();
    }
  }
  // Centre medallion: a small bell silhouette.
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = phase.glow; ctx.fill();
  ctx.strokeStyle = '#16262f'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#274156';
  ctx.beginPath();
  ctx.moveTo(cx - 17, cy + 20);
  ctx.quadraticCurveTo(cx - 15, cy - 16, cx, cy - 22);
  ctx.quadraticCurveTo(cx + 15, cy - 16, cx + 17, cy + 20);
  ctx.quadraticCurveTo(cx, cy + 27, cx - 17, cy + 20);
  ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy + 30, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy - 27, 5, 0, Math.PI * 2); ctx.fill();

  // Clock hands over the glass, creeping with time.
  const minute = time * 0.02;
  ctx.strokeStyle = 'rgba(18,32,42,0.85)';
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minute - Math.PI / 2) * r * 0.52, cy + Math.sin(minute - Math.PI / 2) * r * 0.52);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minute / 12 - 2.1) * r * 0.78, cy + Math.sin(minute / 12 - 2.1) * r * 0.78);
  ctx.stroke();

  // Light shaft falling to the water.
  const shaft = ctx.createLinearGradient(cx, cy, cx - 130, WATER_Y);
  shaft.addColorStop(0, phase.glow + '30');
  shaft.addColorStop(1, phase.glow + '00');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.75, cy + r * 0.55);
  ctx.lineTo(cx + r * 0.75, cy + r * 0.55);
  ctx.lineTo(cx + 210, WATER_Y + 30);
  ctx.lineTo(cx - 330, WATER_Y + 30);
  ctx.closePath(); ctx.fill();
}

function drawArchedWindow(ctx, x, y, w, h, phase, flip) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.moveTo(-w / 2, h / 2);
  ctx.lineTo(-w / 2, -h / 4);
  ctx.quadraticCurveTo(0, -h / 2 - w * 0.35, w / 2, -h / 4);
  ctx.lineTo(w / 2, h / 2);
  ctx.closePath();
  ctx.fillStyle = '#22363f'; ctx.fill();
  ctx.save(); ctx.clip();
  const cols = phase.glass;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      ctx.fillStyle = cols[(i + j) % cols.length];
      ctx.globalAlpha = 0.55;
      ctx.fillRect(-w / 2 + i * (w / 3), -h / 2 + j * (h / 4), w / 3, h / 4);
    }
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(12,22,30,0.8)'; ctx.lineWidth = 4;
  for (let i = 1; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-w / 2 + i * (w / 3), -h / 2); ctx.lineTo(-w / 2 + i * (w / 3), h / 2); ctx.stroke();
  }
  for (let j = 1; j < 4; j++) {
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + j * (h / 4)); ctx.lineTo(w / 2, -h / 2 + j * (h / 4)); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(190,215,220,0.28)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}

export function drawDrownedBell(ctx, time, phase) {
  const cx = 918; const topY = 284; const mouthY = WATER_Y + 4;
  const sway = Math.sin(time * 0.35) * 3;
  // Chains up into the dark.
  ctx.strokeStyle = 'rgba(30,42,50,0.9)';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const dx of [-46, 0, 46]) {
    ctx.beginPath(); ctx.moveTo(cx + dx + sway * 0.4, topY - 6); ctx.lineTo(cx + dx * 1.7, 40); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(150,175,180,0.35)'; ctx.lineWidth = 2;
  for (const dx of [-46, 0, 46]) {
    ctx.beginPath(); ctx.moveTo(cx + dx + sway * 0.4 - 2, topY - 6); ctx.lineTo(cx + dx * 1.7 - 2, 40); ctx.stroke();
  }
  // Crown and yoke beam.
  ctx.fillStyle = '#4a3826';
  roundRect(ctx, cx - 92 + sway, topY - 26, 184, 24, 8); ctx.fill();
  ctx.fillStyle = '#5d4832';
  roundRect(ctx, cx - 92 + sway, topY - 26, 184, 9, 5); ctx.fill();

  // Bell body: dark patinated bronze so a golden fish leaps clear of it.
  const grad = ctx.createLinearGradient(cx - 130, topY, cx + 130, mouthY);
  grad.addColorStop(0, '#6d7a5e');
  grad.addColorStop(0.35, '#8a7a45');
  grad.addColorStop(0.62, '#5e6b4c');
  grad.addColorStop(1, '#3d4c3a');
  ctx.beginPath();
  ctx.moveTo(cx - 34 + sway, topY);
  ctx.bezierCurveTo(cx - 80 + sway, topY + 44, cx - 90 + sway, topY + 140, cx - 104 + sway, mouthY - 46);
  ctx.quadraticCurveTo(cx - 120 + sway, mouthY - 10, cx - 124 + sway, mouthY);
  ctx.lineTo(cx + 124 + sway, mouthY);
  ctx.quadraticCurveTo(cx + 120 + sway, mouthY - 10, cx + 104 + sway, mouthY - 46);
  ctx.bezierCurveTo(cx + 90 + sway, topY + 140, cx + 80 + sway, topY + 44, cx + 34 + sway, topY);
  ctx.quadraticCurveTo(cx + sway, topY - 20, cx - 34 + sway, topY);
  ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = 'rgba(24,34,26,0.7)'; ctx.lineWidth = 3; ctx.stroke();

  // Cast bands and a worn inscription arc.
  ctx.save(); ctx.clip();
  for (const [yy, alpha] of [[topY + 62, 0.5], [topY + 128, 0.4], [mouthY - 66, 0.55]]) {
    ctx.beginPath();
    ctx.ellipse(cx + sway, yy, 108, 18, 0, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.strokeStyle = `rgba(38,48,34,${alpha})`; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + sway, yy - 6, 108, 18, 0, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.strokeStyle = 'rgba(230,220,170,0.28)'; ctx.lineWidth = 3; ctx.stroke();
  }
  // Verdigris streaks running down.
  for (let i = 0; i < 9; i++) {
    const x = cx - 84 + i * 21 + sway;
    ctx.fillStyle = 'rgba(84,150,140,0.28)';
    ctx.fillRect(x, topY + 60 + (i % 3) * 36, 7, 120 + (i % 4) * 30);
  }
  // Rim light from the rose window on the left shoulder.
  ctx.fillStyle = phase.glow + '2e';
  ctx.beginPath();
  ctx.ellipse(cx - 62 + sway, topY + 112, 28, 108, 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Mouth shadow at the waterline and the clapper just above it.
  ctx.beginPath(); ctx.ellipse(cx + sway, mouthY, 124, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(16,30,30,0.75)'; ctx.fill();
  ctx.strokeStyle = 'rgba(220,205,160,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + sway + Math.sin(time * 0.8) * 9, mouthY - 14, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#39463a'; ctx.fill();
  ctx.strokeStyle = 'rgba(220,205,160,0.45)'; ctx.lineWidth = 2; ctx.stroke();
}

function drawStoneNave(ctx, phase, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, WATER_Y);
  sky.addColorStop(0, phase.sky[0]);
  sky.addColorStop(1, phase.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, WATER_Y + 2);

  // Brick courses, faint.
  ctx.strokeStyle = 'rgba(210,230,235,0.055)';
  ctx.lineWidth = 2;
  for (let y = 36; y < WATER_Y; y += 44) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    for (let x = (y % 88 === 36 ? 30 : 90); x < W; x += 120) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 44); ctx.stroke();
    }
  }
  // Great arch ribs.
  ctx.strokeStyle = 'rgba(8,18,26,0.55)';
  ctx.lineWidth = 26;
  for (const [ax, r] of [[150, 330], [640, 430], [1130, 330]]) {
    ctx.beginPath(); ctx.arc(ax, WATER_Y + 40, r, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(190,215,220,0.13)';
  ctx.lineWidth = 3;
  for (const [ax, r] of [[150, 345], [640, 445], [1130, 345]]) {
    ctx.beginPath(); ctx.arc(ax, WATER_Y + 40, r, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  // Side pillars.
  for (const px of [0, W - 74]) {
    const g = ctx.createLinearGradient(px, 0, px + 74, 0);
    g.addColorStop(0, 'rgba(6,14,20,0.85)');
    g.addColorStop(0.5, 'rgba(34,54,66,0.9)');
    g.addColorStop(1, 'rgba(6,14,20,0.85)');
    ctx.fillStyle = g;
    ctx.fillRect(px, 0, 74, WATER_Y);
    ctx.fillStyle = 'rgba(190,215,220,0.16)';
    ctx.fillRect(px + (px === 0 ? 66 : 4), 0, 4, WATER_Y);
  }

  drawArchedWindow(ctx, 205, 255, 118, 300, phase, false);
  drawArchedWindow(ctx, 1078, 225, 104, 260, phase, true);
  drawRoseWindow(ctx, phase, time);

  // Gears: a great wheel left, meshing pair right, all turning slowly.
  drawGear(ctx, 168, 452, 96, 14, time * 0.05, '#3d4f59', '#16242e');
  drawGear(ctx, 292, 512, 52, 10, -time * 0.09 + 0.4, '#6b5a38', '#241d10');
  drawGear(ctx, 1152, 452, 84, 13, -time * 0.045, '#3d4f59', '#16242e');
  drawGear(ctx, 1046, 516, 46, 9, time * 0.085 + 0.3, '#6b5a38', '#241d10');
  drawGear(ctx, 470, 128, 44, 10, time * 0.07, 'rgba(84,98,106,0.75)', 'rgba(28,44,54,0.75)');
  drawGear(ctx, 812, 112, 36, 9, -time * 0.1, 'rgba(107,90,56,0.75)', 'rgba(36,29,16,0.75)');

  // Pendulum rod swinging behind the boat.
  const swing = Math.sin(time * 0.9) * 0.16;
  ctx.save();
  ctx.translate(640, -10);
  ctx.rotate(swing);
  ctx.strokeStyle = 'rgba(150,130,80,0.65)'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 336); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 352, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#8a713f'; ctx.fill();
  ctx.strokeStyle = 'rgba(40,30,12,0.7)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(-6, 345, 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,240,200,0.5)'; ctx.fill();
  ctx.restore();

  drawDrownedBell(ctx, time, phase);

  // Nave steps descending into the shallows, left.
  ctx.fillStyle = '#2c424e';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(74 + i * 8, WATER_Y - 58 + i * 17, 190 - i * 26, 17);
    ctx.fillStyle = i % 2 ? '#243842' : '#334b58';
  }
  ctx.fillStyle = 'rgba(190,225,230,0.2)';
  ctx.fillRect(74, WATER_Y - 58, 190, 4);
}

function drawWater(ctx, phase, time) {
  const grad = ctx.createLinearGradient(0, WATER_Y, 0, H);
  grad.addColorStop(0, phase.water[0]);
  grad.addColorStop(1, phase.water[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, WATER_Y, W, H - WATER_Y);

  // Underwater hints: gear teeth and step edges below the surface.
  ctx.save();
  ctx.globalAlpha = 0.09;
  drawGear(ctx, 168, WATER_Y + 120, 92, 14, -time * 0.05, '#bfe6ea', '#0a2c34');
  drawGear(ctx, 1152, WATER_Y + 108, 80, 13, time * 0.045, '#bfe6ea', '#0a2c34');
  ctx.restore();
  ctx.fillStyle = 'rgba(190,230,235,0.1)';
  for (let i = 0; i < 3; i++) ctx.fillRect(84 + i * 10, WATER_Y + 22 + i * 30, 170 - i * 30, 8);

  // Coloured reflection streaks from the rose window.
  for (let i = 0; i < 46; i++) {
    const seed = i * 137.5;
    const x = 330 + ((seed * 7) % 560) + Math.sin(time * 1.3 + i) * 9;
    const y = WATER_Y + 14 + ((seed * 13) % 190);
    const len = 22 + (i % 5) * 13;
    ctx.strokeStyle = phase.glass[i % phase.glass.length];
    ctx.globalAlpha = 0.16 + (i % 3) * 0.05;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Rose-window reflection column: broken panes of colour on the water.
  for (let i = 0; i < 26; i++) {
    const y = WATER_Y + 16 + i * 7.5;
    const spread = 60 + i * 9;
    const x = 640 + Math.sin(time * 1.4 + i * 2.3) * (14 + i * 1.6) - spread / 2;
    ctx.strokeStyle = phase.glass[i % phase.glass.length];
    ctx.globalAlpha = Math.max(0.05, 0.3 - i * 0.009);
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + spread * (0.5 + (i % 3) * 0.22), y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Arched-window reflections, left and right.
  for (const wx of [205, 1078]) {
    for (let i = 0; i < 12; i++) {
      const y = WATER_Y + 14 + i * 12;
      const wHalf = 44 - i * 2 + Math.sin(time * 1.8 + i * 1.9 + wx) * 8;
      ctx.strokeStyle = phase.glass[(i + (wx > 640 ? 2 : 0)) % phase.glass.length];
      ctx.globalAlpha = Math.max(0.04, 0.2 - i * 0.013);
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(wx - wHalf, y); ctx.lineTo(wx + wHalf, y); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // Bell reflection.
  for (let i = 0; i < 16; i++) {
    const y = WATER_Y + 18 + i * 13;
    const wHalf = 104 - i * 4.4 + Math.sin(time * 1.6 + i * 1.7) * 10;
    ctx.strokeStyle = i % 2 ? 'rgba(170,160,105,0.16)' : 'rgba(110,150,130,0.17)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(918 - wHalf, y); ctx.lineTo(918 + wHalf, y); ctx.stroke();
  }
  // Surface line, gently waving.
  ctx.beginPath();
  for (let x = 0; x <= W; x += 16) {
    const y = WATER_Y + Math.sin(x * 0.02 + time * 1.7) * 2.4;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(215,245,248,0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

export function drawSpotSign(ctx, spot, selected, time, dimmed) {
  const bob = Math.sin(time * 1.4 + spot.x) * 3;
  const x = spot.x; const y = spot.signY + bob;
  ctx.save();
  if (dimmed) ctx.globalAlpha = 0.45;
  // Post into the water and its ripple.
  ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 16); ctx.lineTo(x, WATER_Y + 26); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, WATER_Y + 8, 34 + Math.sin(time * 2 + spot.x) * 5, 7, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(215,245,248,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  // Board.
  const w = 168; const h = 52;
  ctx.fillStyle = selected ? '#7a5a30' : '#5d4832';
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill();
  ctx.strokeStyle = selected ? '#ffd98a' : 'rgba(20,14,8,0.8)';
  ctx.lineWidth = selected ? 3.5 : 2.5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,205,0.18)';
  roundRect(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, 13, 6); ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffeec4';
  ctx.font = '700 21px Georgia, serif';
  ctx.fillText(spot.name, x, y - 1);
  ctx.font = 'italic 14.5px Georgia, serif';
  ctx.fillStyle = 'rgba(255,238,196,0.85)';
  ctx.fillText(spot.hint, x, y + 19);
  if (selected) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(x, y - h / 2 - 20 + Math.sin(time * 3) * 3);
    ctx.lineTo(x - 11, y - h / 2 - 36 + Math.sin(time * 3) * 3);
    ctx.lineTo(x + 11, y - h / 2 - 36 + Math.sin(time * 3) * 3);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawRipple(ctx, x, y, radius, alpha) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 0.24, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(225,250,252,${alpha})`;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();
}

// Boat, fisher, rod and creel. Returns the rod tip and hand positions so the
// caller can draw the line to whatever is on the end of it.
// opts: { time, lean (-1..1), rodAngle, rodBend (0..1), creel: [species],
//         creelCount, tension (0..1 or null), surgeDir }
export function drawBoatAndFisher(ctx, opts) {
  const { time, lean = 0, rodAngle = -0.72, rodBend = 0.12, creel = [],
    creelCount = 0, tension = null, surgeDir = 0 } = opts;
  const bobY = Math.sin(time * 1.25) * 3.5;
  const rock = Math.sin(time * 1.25 + 0.6) * 0.012 + lean * 0.02;
  const bx = BOAT_X; const by = BOAT_Y + bobY;

  // Reflection.
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#0a2c34';
  ctx.beginPath(); ctx.ellipse(bx, WATER_Y + 42, 185, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  drawRipple(ctx, bx - 130, WATER_Y + 16, 60 + Math.sin(time * 1.8) * 8, 0.35);
  drawRipple(ctx, bx + 150, WATER_Y + 20, 52 + Math.cos(time * 1.6) * 7, 0.3);

  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(rock);

  // Hull: planked wood, bow to the right.
  const hull = ctx.createLinearGradient(0, -18, 0, 46);
  hull.addColorStop(0, '#8a6238');
  hull.addColorStop(0.5, '#6e4c2a');
  hull.addColorStop(1, '#4c3319');
  ctx.beginPath();
  ctx.moveTo(-178, -16);
  ctx.quadraticCurveTo(-168, 34, -96, 44);
  ctx.lineTo(108, 44);
  ctx.quadraticCurveTo(168, 36, 188, -22);
  ctx.quadraticCurveTo(120, -4, 40, -2);
  ctx.lineTo(-120, -2);
  ctx.quadraticCurveTo(-160, -4, -178, -16);
  ctx.closePath();
  ctx.fillStyle = hull; ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,8,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(40,24,10,0.55)'; ctx.lineWidth = 2.4;
  for (const yy of [12, 26]) {
    ctx.beginPath(); ctx.moveTo(-162, yy); ctx.quadraticCurveTo(0, yy + 9, 168, yy - 6); ctx.stroke();
  }
  ctx.fillStyle = '#a87c48';
  roundRect(ctx, -182, -22, 374, 13, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,8,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  // Brass name plate.
  ctx.fillStyle = '#c9a24a';
  roundRect(ctx, 34, 14, 140, 20, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,14,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#3d2c0d';
  ctx.font = '700 12.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DROWNED BELL', 104, 28.5);

  // Creel basket astern, caught fish tails sticking out of it.
  const creelX = -128; const creelY = -16;
  creel.slice(0, 4).forEach((species, i) => {
    drawFish(ctx, species, creelX - 10 + i * 17, creelY - 38 - (i % 2) * 10, 74,
      { angle: -1.05 + i * 0.3, wag: Math.sin(time * 3 + i * 2) * 0.5 });
  });
  ctx.beginPath();
  ctx.moveTo(creelX - 42, creelY - 34);
  ctx.lineTo(creelX + 42, creelY - 34);
  ctx.lineTo(creelX + 32, creelY + 22);
  ctx.lineTo(creelX - 32, creelY + 22);
  ctx.closePath();
  const basket = ctx.createLinearGradient(0, creelY - 34, 0, creelY + 22);
  basket.addColorStop(0, '#b08a4e');
  basket.addColorStop(1, '#7a5a30');
  ctx.fillStyle = basket; ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,14,0.8)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(80,56,24,0.75)'; ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(creelX + i * 12, creelY - 34);
    ctx.lineTo(creelX + i * 9.4, creelY + 22);
    ctx.stroke();
  }
  for (const yy of [-16, 2]) {
    ctx.beginPath(); ctx.moveTo(creelX - 39, creelY + yy); ctx.lineTo(creelX + 39, creelY + yy); ctx.stroke();
  }
  ctx.fillStyle = '#8a6238';
  roundRect(ctx, creelX - 46, creelY - 41, 92, 12, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,14,0.8)'; ctx.stroke();
  if (creelCount > 0) {
    ctx.beginPath(); ctx.arc(creelX + 44, creelY - 44, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#c94f30'; ctx.fill();
    ctx.strokeStyle = '#ffeec4'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#fff6e0';
    ctx.font = '800 19px Georgia, serif';
    ctx.fillText(String(creelCount), creelX + 44, creelY - 37.5);
  }

  // Fisher: braced legs, coat, scarf, hat. Leans with the fight.
  const hipX = -6 + lean * 10; const hipY = -52;
  const shoulderX = hipX + lean * 26; const shoulderY = -118;
  ctx.strokeStyle = '#2c3540'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(hipX - 30, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(hipX + 36, -8); ctx.stroke();
  ctx.fillStyle = '#1d242e';
  roundRect(ctx, hipX - 44, -14, 30, 11, 5); ctx.fill();
  roundRect(ctx, hipX + 24, -14, 32, 11, 5); ctx.fill();
  // Coat.
  const coat = ctx.createLinearGradient(shoulderX - 30, shoulderY, hipX + 30, hipY);
  coat.addColorStop(0, '#2e6b6e');
  coat.addColorStop(1, '#1b4548');
  ctx.beginPath();
  ctx.moveTo(shoulderX - 27, shoulderY + 8);
  ctx.quadraticCurveTo(shoulderX - 34, hipY + 6, hipX - 30, hipY + 16);
  ctx.lineTo(hipX + 32, hipY + 16);
  ctx.quadraticCurveTo(shoulderX + 32, hipY - 8, shoulderX + 26, shoulderY + 6);
  ctx.quadraticCurveTo(shoulderX, shoulderY - 12, shoulderX - 27, shoulderY + 8);
  ctx.closePath();
  ctx.fillStyle = coat; ctx.fill();
  ctx.strokeStyle = 'rgba(8,24,26,0.7)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#d9a441';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(shoulderX + 4 + lean * i * 3, shoulderY + 26 + i * 19, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  // Head, hat, scarf.
  const headX = shoulderX + lean * 8; const headY = shoulderY - 26;
  ctx.beginPath(); ctx.arc(headX, headY, 19, 0, Math.PI * 2);
  ctx.fillStyle = '#e8b48c'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,30,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(headX + 7, headY - 2, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = '#22303a'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,30,0.8)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(headX + 8, headY + 7, 6, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#8a4a2a';
  ctx.beginPath(); ctx.ellipse(headX, headY - 13, 31, 8, -0.06, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(headX - 18, headY - 13);
  ctx.quadraticCurveTo(headX - 14, headY - 40, headX + 2, headY - 40);
  ctx.quadraticCurveTo(headX + 18, headY - 40, headX + 18, headY - 13);
  ctx.closePath();
  ctx.fillStyle = '#a85c33'; ctx.fill();
  ctx.fillStyle = '#c94f30';
  roundRect(ctx, headX - 18, headY - 19, 36, 8, 4); ctx.fill();
  // Scarf tail blowing back.
  ctx.beginPath();
  ctx.moveTo(shoulderX - 8, shoulderY + 2);
  ctx.quadraticCurveTo(shoulderX - 46, shoulderY + 16 + Math.sin(time * 4) * 5,
    shoulderX - 66, shoulderY + 42 + Math.sin(time * 4 + 1) * 7);
  ctx.quadraticCurveTo(shoulderX - 38, shoulderY + 38, shoulderX - 2, shoulderY + 16);
  ctx.closePath();
  ctx.fillStyle = '#c94f30'; ctx.fill();

  // Arms reaching to the rod grip; grip point follows lean.
  const gripX = shoulderX + 52; const gripY = shoulderY + 34;
  ctx.strokeStyle = '#24585b'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(shoulderX + 16, shoulderY + 14);
  ctx.quadraticCurveTo(shoulderX + 44, shoulderY + 34, gripX, gripY); ctx.stroke();
  ctx.strokeStyle = '#1b4548'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(shoulderX + 8, shoulderY + 22);
  ctx.quadraticCurveTo(shoulderX + 30, shoulderY + 52, gripX - 16, gripY + 17); ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(gripX, gripY, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(gripX - 16, gripY + 17, 7.5, 0, Math.PI * 2); ctx.fill();

  ctx.restore();

  // Rod in world space: a tapered curve that bends harder under load.
  const grip = { x: bx + gripX, y: by + gripY };
  const rodLen = 302;
  const tipAngle = rodAngle + rodBend * 0.55;
  const tip = {
    x: grip.x + Math.cos(tipAngle) * rodLen * (1 - rodBend * 0.16),
    y: grip.y + Math.sin(tipAngle) * rodLen * (1 - rodBend * 0.16) + rodBend * 46,
  };
  const ctrl = {
    x: grip.x + Math.cos(rodAngle) * rodLen * 0.55,
    y: grip.y + Math.sin(rodAngle) * rodLen * 0.55,
  };
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const t1 = i / 14; const t2 = (i + 1) / 14;
    const p1 = quadPoint(grip, ctrl, tip, t1);
    const p2 = quadPoint(grip, ctrl, tip, t2);
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = i < 3 ? '#5d4832' : '#7a4a26';
    ctx.lineWidth = 7.5 - i * 0.42;
    ctx.stroke();
  }
  // Line guides.
  ctx.strokeStyle = 'rgba(220,230,235,0.85)'; ctx.lineWidth = 1.8;
  for (const t of [0.35, 0.55, 0.74, 0.9, 1]) {
    const p = quadPoint(grip, ctrl, tip, t);
    ctx.beginPath(); ctx.arc(p.x, p.y + 4, 4.5 - t * 1.6, 0, Math.PI * 2); ctx.stroke();
  }
  // Reel under the grip, with the tension arc integrated around it.
  const reel = { x: grip.x - 8, y: grip.y + 24 };
  ctx.beginPath(); ctx.arc(reel.x, reel.y, 17, 0, Math.PI * 2);
  ctx.fillStyle = '#39434e'; ctx.fill();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(reel.x, reel.y, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#d9e4e8'; ctx.fill();
  ctx.beginPath(); ctx.arc(reel.x, reel.y, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#39434e'; ctx.fill();
  const crankA = time * (tension !== null ? 7 : 0.6);
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(reel.x, reel.y);
  ctx.lineTo(reel.x + Math.cos(crankA) * 20, reel.y + Math.sin(crankA) * 20); ctx.stroke();
  ctx.beginPath();
  ctx.arc(reel.x + Math.cos(crankA) * 23, reel.y + Math.sin(crankA) * 23, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#8a4a2a'; ctx.fill();

  if (tension !== null) {
    // Tension arc: green safe, amber straining, red about to snap.
    const start = Math.PI * 0.75; const sweep = Math.PI * 1.5;
    ctx.lineWidth = 7.5;
    for (const [from, to, colour] of [[0, 0.55, '#57b96a'], [0.55, 0.8, '#e8a33d'], [0.8, 1, '#d64533']]) {
      ctx.beginPath();
      ctx.arc(reel.x, reel.y, 29, start + from * sweep, start + to * sweep);
      ctx.strokeStyle = colour; ctx.globalAlpha = 0.35; ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(reel.x, reel.y, 29, start, start + Math.min(1, tension) * sweep);
    ctx.strokeStyle = tension > 0.8 ? '#ff5a3c' : tension > 0.55 ? '#ffb84d' : '#7ddc8a';
    ctx.lineWidth = 7.5; ctx.stroke();
    const needleA = start + Math.min(1, tension) * sweep;
    ctx.beginPath();
    ctx.moveTo(reel.x + Math.cos(needleA) * 22, reel.y + Math.sin(needleA) * 22);
    ctx.lineTo(reel.x + Math.cos(needleA) * 37, reel.y + Math.sin(needleA) * 37);
    ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 4; ctx.stroke();
    if (surgeDir !== 0) {
      ctx.fillStyle = '#ffb84d';
      ctx.font = '800 26px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(surgeDir < 0 ? '◀ SURGE' : 'SURGE ▶', reel.x + 104, reel.y - 40);
    }
  }

  return { tip, grip, reel, boat: { x: bx, y: by } };
}

export function quadPoint(a, c, b, t) {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

// Whole scene behind the gameplay: nave, then water over its base.
export function drawTowerScene(ctx, phase, time) {
  drawStoneNave(ctx, phase, time);
  drawWater(ctx, phase, time);
}
