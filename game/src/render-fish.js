// Drawing each species so its silhouette alone names it: bell-round carp,
// segmented gear eel, pane-divided glass tetra, whiskered catfish, long pike.

function bodyPath(ctx, shape, L) {
  const h = L * 0.5;
  ctx.beginPath();
  if (shape === 'bell') {
    // Deep bell dome: high crown, flared skirt toward the tail.
    ctx.moveTo(h * 0.95, 0);
    ctx.bezierCurveTo(h * 0.8, -h * 0.52, h * 0.15, -h * 0.6, -h * 0.35, -h * 0.47);
    ctx.bezierCurveTo(-h * 0.62, -h * 0.4, -h * 0.62, -h * 0.14, -h * 0.8, 0);
    ctx.bezierCurveTo(-h * 0.62, h * 0.14, -h * 0.62, h * 0.4, -h * 0.35, h * 0.52);
    ctx.bezierCurveTo(h * 0.15, h * 0.6, h * 0.8, h * 0.52, h * 0.95, 0);
  } else if (shape === 'tetra') {
    ctx.moveTo(h, 0);
    ctx.quadraticCurveTo(h * 0.2, -h * 0.68, -h * 0.55, -h * 0.2);
    ctx.quadraticCurveTo(-h * 0.75, 0, -h * 0.55, h * 0.25);
    ctx.quadraticCurveTo(h * 0.2, h * 0.68, h, 0);
  } else if (shape === 'catfish') {
    ctx.moveTo(h * 0.95, 0);
    ctx.bezierCurveTo(h * 0.8, -h * 0.62, h * 0.1, -h * 0.55, -h * 0.5, -h * 0.34);
    ctx.quadraticCurveTo(-h * 0.85, -h * 0.12, -h * 0.85, 0);
    ctx.quadraticCurveTo(-h * 0.85, h * 0.12, -h * 0.5, h * 0.34);
    ctx.bezierCurveTo(h * 0.1, h * 0.55, h * 0.8, h * 0.62, h * 0.95, 0);
  } else if (shape === 'pike') {
    ctx.moveTo(h, 0);
    ctx.bezierCurveTo(h * 0.55, -h * 0.3, -h * 0.2, -h * 0.34, -h * 0.8, -h * 0.14);
    ctx.quadraticCurveTo(-h * 0.92, 0, -h * 0.8, h * 0.14);
    ctx.bezierCurveTo(-h * 0.2, h * 0.34, h * 0.55, h * 0.3, h, 0);
  } else { // eel handled as segments, fallback slim body
    ctx.moveTo(h, 0);
    ctx.quadraticCurveTo(0, -h * 0.34, -h, -h * 0.08);
    ctx.quadraticCurveTo(-h * 1.05, 0, -h, h * 0.08);
    ctx.quadraticCurveTo(0, h * 0.34, h, 0);
  }
  ctx.closePath();
}

function tailPath(ctx, shape, L, wag) {
  const h = L * 0.5;
  const sway = wag * h * 0.18;
  ctx.beginPath();
  if (shape === 'bell') {
    ctx.moveTo(-h * 0.7, 0);
    ctx.quadraticCurveTo(-h * 1.1, -h * 0.36 + sway, -h * 1.2, -h * 0.54 + sway);
    ctx.quadraticCurveTo(-h * 0.98, sway, -h * 1.2, h * 0.54 + sway);
    ctx.quadraticCurveTo(-h * 1.1, h * 0.36 + sway, -h * 0.7, 0);
  } else if (shape === 'pike') {
    ctx.moveTo(-h * 0.8, 0);
    ctx.lineTo(-h * 1.28, -h * 0.55 + sway);
    ctx.lineTo(-h * 1.12, sway);
    ctx.lineTo(-h * 1.28, h * 0.55 + sway);
    ctx.closePath();
  } else if (shape === 'catfish') {
    ctx.moveTo(-h * 0.8, 0);
    ctx.quadraticCurveTo(-h * 1.3, -h * 0.5 + sway, -h * 1.34, -h * 0.62 + sway);
    ctx.quadraticCurveTo(-h * 1.1, sway, -h * 1.34, h * 0.62 + sway);
    ctx.quadraticCurveTo(-h * 1.3, h * 0.5 + sway, -h * 0.8, 0);
  } else {
    ctx.moveTo(-h * 0.6, 0);
    ctx.lineTo(-h * 1.18, -h * 0.48 + sway);
    ctx.lineTo(-h * 1.0, sway);
    ctx.lineTo(-h * 1.18, h * 0.48 + sway);
    ctx.closePath();
  }
}

function drawEel(ctx, species, L, wag, shadow) {
  const h = L * 0.5;
  const segments = 9;
  // Gear teeth along the back first, so the body overlaps their roots.
  if (!shadow) {
    ctx.fillStyle = species.fin;
    for (let i = 1; i < segments - 1; i++) {
      const t = i / (segments - 1);
      const x = h - t * L * 0.98;
      const y = Math.sin(t * 5.2 + wag * 2) * h * 0.16;
      const r = h * 0.3 * (1 - t * 0.55);
      ctx.save(); ctx.translate(x, y - r * 0.85); ctx.rotate(wag + t * 2);
      for (let tooth = 0; tooth < 6; tooth++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillRect(-r * 0.14, -r * 0.62, r * 0.28, r * 0.34);
      }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
  for (let i = segments - 1; i >= 0; i--) {
    const t = i / (segments - 1);
    const x = h - t * L * 0.98;
    const y = Math.sin(t * 5.2 + wag * 2) * h * 0.16;
    const r = h * 0.34 * (1 - t * 0.62) + 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = shadow ? 'rgba(6,32,40,0.55)'
      : (i % 2 ? species.body : species.accent === '#173f3c' ? '#3aa79b' : species.body);
    ctx.fill();
    if (!shadow) {
      ctx.strokeStyle = 'rgba(10,40,40,0.45)'; ctx.lineWidth = Math.max(1, L * 0.012); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y - r * 0.25, r * 0.45, Math.PI * 1.05, Math.PI * 1.75);
      ctx.strokeStyle = 'rgba(220,255,240,0.5)'; ctx.stroke();
    }
  }
  if (!shadow) drawEyeAndMouth(ctx, species, L, h * 0.82, -h * 0.08);
}

function drawEyeAndMouth(ctx, species, L, ex, ey) {
  const r = Math.max(2, L * 0.033);
  ctx.beginPath(); ctx.arc(ex, ey, r * 1.5, 0, Math.PI * 2);
  ctx.fillStyle = '#fff8e6'; ctx.fill();
  ctx.beginPath(); ctx.arc(ex + r * 0.3, ey, r, 0, Math.PI * 2);
  ctx.fillStyle = '#14202a'; ctx.fill();
  ctx.beginPath(); ctx.arc(ex + r * 0.55, ey - r * 0.35, r * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff'; ctx.fill();
  // Mouth at the very front, where the hook sits.
  ctx.beginPath();
  ctx.arc(L * 0.46, L * 0.02, L * 0.055, -0.7, 0.9);
  ctx.strokeStyle = 'rgba(20,24,30,0.75)';
  ctx.lineWidth = Math.max(1.4, L * 0.016);
  ctx.stroke();
}

function drawSpeciesDetails(ctx, species, L, wag) {
  const h = L * 0.5;
  ctx.save();
  bodyPath(ctx, species.shape, L);
  ctx.clip();
  // Belly light from below, back shade from above.
  const grad = ctx.createLinearGradient(0, -h, 0, h);
  grad.addColorStop(0, 'rgba(255,255,255,0.28)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0)');
  grad.addColorStop(1, species.belly);
  ctx.fillStyle = grad;
  ctx.fillRect(-h * 1.4, -h * 1.2, L * 1.4, L * 1.2);

  if (species.shape === 'bell') {
    // Brass scale arcs in rows, like a cast bell's bands.
    ctx.strokeStyle = 'rgba(94,60,13,0.55)';
    ctx.lineWidth = Math.max(1.2, L * 0.014);
    for (let row = -3; row <= 3; row++) {
      for (let col = 0; col < 5; col++) {
        const x = h * 0.55 - col * h * 0.3 + (row % 2) * h * 0.12;
        const y = row * h * 0.17;
        ctx.beginPath(); ctx.arc(x, y, h * 0.14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      }
    }
    ctx.strokeStyle = 'rgba(255,226,154,0.8)';
    ctx.lineWidth = Math.max(2, L * 0.03);
    ctx.beginPath(); ctx.arc(h * 0.05, 0, h * 0.6, -1.15, 1.15); ctx.stroke();
  } else if (species.shape === 'tetra') {
    // Stained-glass panes: coloured wedges divided by dark leading.
    const panes = ['#e4572e', '#f6d365', '#2e9db4', '#9b5de5', '#3ec1d3', '#f15bb5'];
    ctx.globalAlpha = 0.75;
    for (let i = 0; i < panes.length; i++) {
      ctx.fillStyle = panes[i];
      ctx.beginPath();
      ctx.moveTo(h * 0.75, 0);
      const a1 = -1.25 + i * (2.5 / panes.length);
      const a2 = -1.25 + (i + 1) * (2.5 / panes.length);
      ctx.lineTo(h * 0.75 + Math.cos(a1 + Math.PI) * L * 0.75, Math.sin(a1) * h * 1.1);
      ctx.lineTo(h * 0.75 + Math.cos(a2 + Math.PI) * L * 0.75, Math.sin(a2) * h * 1.1);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(30,40,55,0.8)';
    ctx.lineWidth = Math.max(1.2, L * 0.018);
    for (let i = 0; i <= panes.length; i++) {
      const a = -1.25 + i * (2.5 / panes.length);
      ctx.beginPath(); ctx.moveTo(h * 0.75, 0);
      ctx.lineTo(h * 0.75 + Math.cos(a + Math.PI) * L * 0.75, Math.sin(a) * h * 1.1);
      ctx.stroke();
    }
  } else if (species.shape === 'catfish') {
    ctx.fillStyle = 'rgba(232,221,255,0.35)';
    for (let i = 0; i < 14; i++) {
      const x = h * 0.6 - (i % 7) * h * 0.22;
      const y = (Math.floor(i / 7) ? 1 : -1) * h * (0.18 + (i % 3) * 0.1);
      ctx.beginPath(); ctx.arc(x, y, Math.max(1.5, L * 0.02), 0, Math.PI * 2); ctx.fill();
    }
  } else if (species.shape === 'pike') {
    ctx.strokeStyle = 'rgba(230,242,245,0.65)';
    ctx.lineWidth = Math.max(1.4, L * 0.02);
    for (let i = 0; i < 6; i++) {
      const x = h * 0.45 - i * h * 0.24;
      ctx.beginPath(); ctx.moveTo(x, -h * 0.24); ctx.quadraticCurveTo(x - h * 0.08, 0, x, h * 0.24); ctx.stroke();
    }
    // Teeth along the long jaw.
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 5; i++) {
      const x = h * (0.98 - i * 0.09);
      ctx.beginPath();
      ctx.moveTo(x, h * 0.03); ctx.lineTo(x - h * 0.035, h * 0.03); ctx.lineTo(x - h * 0.015, h * 0.13);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();

  // Pectoral fin, beating with the tail wag.
  ctx.save();
  ctx.translate(h * 0.28, h * 0.22);
  ctx.rotate(0.7 + wag * 0.35);
  ctx.beginPath();
  ctx.ellipse(0, h * 0.15, h * 0.09, h * 0.21, 0, 0, Math.PI * 2);
  ctx.fillStyle = species.fin; ctx.globalAlpha = 0.9; ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;

  if (species.shape === 'bell') {
    // The crown loop on top, like the bell it is named for.
    ctx.beginPath(); ctx.arc(h * 0.08, -h * 0.62, h * 0.11, 0, Math.PI * 2);
    ctx.strokeStyle = species.accent; ctx.lineWidth = Math.max(2.5, L * 0.035); ctx.stroke();
    ctx.beginPath(); ctx.arc(h * 0.08, -h * 0.62, h * 0.045, 0, Math.PI * 2);
    ctx.fillStyle = species.fin; ctx.fill();
  }
  if (species.shape === 'catfish') {
    // Four long whiskers sweeping back from the mouth.
    ctx.strokeStyle = species.accent;
    ctx.lineWidth = Math.max(1.6, L * 0.02);
    ctx.lineCap = 'round';
    for (const [dy, len, lift] of [[-0.05, 1.15, -0.5], [0.08, 1.3, 0.35], [-0.16, 0.85, -0.75], [0.2, 0.9, 0.7]]) {
      ctx.beginPath();
      ctx.moveTo(h * 0.88, h * dy);
      ctx.quadraticCurveTo(h * 0.4, h * (dy + lift * 0.4) + wag * h * 0.08,
        h * (0.88 - len), h * (dy + lift) + wag * h * 0.14);
      ctx.stroke();
    }
  }
  if (species.shape === 'pike') {
    // Red fins set far back, pendulum-style.
    ctx.fillStyle = species.fin;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(-h * 0.42, s * h * 0.2);
      ctx.lineTo(-h * 0.72, s * h * 0.62);
      ctx.lineTo(-h * 0.78, s * h * 0.16);
      ctx.closePath(); ctx.fill();
    }
  }
}

// Draw one fish centred at (x, y), head toward +x before rotation.
// opts: { angle, flip, wag (-1..1 tail beat), shadow, alpha }
export function drawFish(ctx, species, x, y, length, opts = {}) {
  const { angle = 0, flip = false, wag = 0, shadow = false, alpha = 1, faceLeft = false } = opts;
  ctx.save();
  ctx.translate(x, y);
  if (faceLeft) ctx.scale(-1, 1);
  ctx.rotate(angle);
  if (flip) ctx.scale(1, -1);
  ctx.globalAlpha = alpha;

  if (species.shape === 'eel') {
    drawEel(ctx, species, length, wag, shadow);
    ctx.restore();
    return;
  }

  tailPath(ctx, species.shape, length, wag);
  ctx.fillStyle = shadow ? 'rgba(6,32,40,0.55)' : species.fin;
  ctx.fill();
  if (!shadow) {
    ctx.strokeStyle = 'rgba(20,30,40,0.35)';
    ctx.lineWidth = Math.max(1, length * 0.01);
    ctx.stroke();
  }

  bodyPath(ctx, species.shape, length);
  if (shadow) {
    ctx.fillStyle = 'rgba(6,32,40,0.55)';
    ctx.fill();
  } else {
    const grad = ctx.createLinearGradient(0, -length * 0.5, 0, length * 0.5);
    grad.addColorStop(0, species.body);
    grad.addColorStop(1, species.belly);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,30,40,0.45)';
    ctx.lineWidth = Math.max(1.2, length * 0.014);
    ctx.stroke();
    drawSpeciesDetails(ctx, species, length, wag);
    drawEyeAndMouth(ctx, species, length, length * 0.34, -length * 0.09);
  }
  ctx.restore();
}

// Mouth position in world space, for attaching the line.
export function fishMouth(x, y, length, angle, flip, faceLeft = false) {
  const local = length * 0.48;
  const dir = flip ? -1 : 1;
  return {
    x: x + (faceLeft ? -1 : 1) * Math.cos(angle) * local,
    y: y + Math.sin(angle) * local * dir,
  };
}
