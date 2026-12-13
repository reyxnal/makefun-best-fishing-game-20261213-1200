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
  } else if (shape === 'needle') {
    // A taper: long, pencil-slim, pointed at both ends.
    ctx.moveTo(h, 0);
    ctx.quadraticCurveTo(h * 0.1, -h * 0.17, -h * 0.92, -h * 0.05);
    ctx.quadraticCurveTo(-h, 0, -h * 0.92, h * 0.05);
    ctx.quadraticCurveTo(h * 0.1, h * 0.17, h, 0);
  } else if (shape === 'ray') {
    // Diamond wings sweeping back from a blunt head.
    ctx.moveTo(h * 0.92, 0);
    ctx.quadraticCurveTo(h * 0.35, -h * 0.78, -h * 0.62, -h * 0.52);
    ctx.quadraticCurveTo(-h * 0.3, -h * 0.1, -h * 0.42, 0);
    ctx.quadraticCurveTo(-h * 0.3, h * 0.1, -h * 0.62, h * 0.52);
    ctx.quadraticCurveTo(h * 0.35, h * 0.78, h * 0.92, 0);
  } else if (shape === 'sole') {
    // Flat flagstone oval, head barely wider than the tail end.
    ctx.moveTo(h * 0.9, 0);
    ctx.bezierCurveTo(h * 0.75, -h * 0.46, -h * 0.4, -h * 0.5, -h * 0.82, -h * 0.2);
    ctx.quadraticCurveTo(-h * 0.95, 0, -h * 0.82, h * 0.2);
    ctx.bezierCurveTo(-h * 0.4, h * 0.5, h * 0.75, h * 0.46, h * 0.9, 0);
  } else if (shape === 'seahorse') {
    // Upright S: horse head, swollen belly, curling tail.
    ctx.moveTo(h * 0.62, -h * 0.42);
    ctx.quadraticCurveTo(h * 0.3, -h * 0.55, h * 0.12, -h * 0.34);
    ctx.quadraticCurveTo(-h * 0.22, -h * 0.05, -h * 0.05, h * 0.3);
    ctx.quadraticCurveTo(h * 0.08, h * 0.62, h * 0.42, h * 0.66);
    ctx.quadraticCurveTo(h * 0.72, h * 0.68, h * 0.66, h * 0.42);
    ctx.quadraticCurveTo(h * 0.62, h * 0.24, h * 0.44, h * 0.3);
    ctx.quadraticCurveTo(h * 0.3, h * 0.05, h * 0.42, -h * 0.2);
    ctx.quadraticCurveTo(h * 0.52, -h * 0.3, h * 0.62, -h * 0.42);
  } else if (shape === 'disc' || shape === 'sun') {
    // A round seal of a body, near-circular.
    ctx.moveTo(h * 0.78, 0);
    ctx.bezierCurveTo(h * 0.72, -h * 0.72, -h * 0.3, -h * 0.88, -h * 0.68, -h * 0.42);
    ctx.quadraticCurveTo(-h * 0.85, 0, -h * 0.68, h * 0.42);
    ctx.bezierCurveTo(-h * 0.3, h * 0.88, h * 0.72, h * 0.72, h * 0.78, 0);
  } else if (shape === 'sturgeon') {
    // Armoured shark: pointed snout, ridged back, shark tail root.
    ctx.moveTo(h, h * 0.04);
    ctx.bezierCurveTo(h * 0.6, -h * 0.34, -h * 0.1, -h * 0.4, -h * 0.62, -h * 0.2);
    ctx.quadraticCurveTo(-h * 0.85, -h * 0.06, -h * 0.85, h * 0.06);
    ctx.bezierCurveTo(-h * 0.2, h * 0.34, h * 0.55, h * 0.3, h, h * 0.04);
  } else if (shape === 'fan' || shape === 'koi') {
    // Plump carp body; the tail does the talking.
    ctx.moveTo(h * 0.92, 0);
    ctx.bezierCurveTo(h * 0.7, -h * 0.52, -h * 0.15, -h * 0.58, -h * 0.55, -h * 0.3);
    ctx.quadraticCurveTo(-h * 0.75, 0, -h * 0.55, h * 0.3);
    ctx.bezierCurveTo(-h * 0.15, h * 0.58, h * 0.7, h * 0.52, h * 0.92, 0);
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
  } else if (shape === 'fan') {
    // A choir fan: huge translucent semicircle opening behind the body.
    ctx.moveTo(-h * 0.55, 0);
    ctx.bezierCurveTo(-h * 1.05, -h * 0.85 + sway, -h * 1.5, -h * 0.55 + sway, -h * 1.48, sway);
    ctx.bezierCurveTo(-h * 1.5, h * 0.55 + sway, -h * 1.05, h * 0.85 + sway, -h * 0.55, 0);
  } else if (shape === 'koi') {
    // Long flowing altar-cloth tail, two ribbons.
    ctx.moveTo(-h * 0.55, -h * 0.1);
    ctx.bezierCurveTo(-h * 1.1, -h * 0.6 + sway, -h * 1.45, -h * 0.35 + sway, -h * 1.3, sway);
    ctx.bezierCurveTo(-h * 1.45, h * 0.35 + sway, -h * 1.1, h * 0.6 + sway, -h * 0.55, h * 0.1);
    ctx.quadraticCurveTo(-h * 0.85, sway, -h * 0.55, -h * 0.1);
  } else if (shape === 'ray') {
    // Whip tail trailing far behind the wings.
    ctx.moveTo(-h * 0.4, 0);
    ctx.quadraticCurveTo(-h * 1.1, h * 0.12 + sway, -h * 1.75, h * 0.3 + sway);
    ctx.quadraticCurveTo(-h * 1.1, h * 0.02 + sway, -h * 0.4, -h * 0.06);
    ctx.closePath();
  } else if (shape === 'sturgeon') {
    // Shark tail: long upper lobe, short lower.
    ctx.moveTo(-h * 0.8, 0);
    ctx.lineTo(-h * 1.35, -h * 0.68 + sway);
    ctx.lineTo(-h * 1.08, -h * 0.05 + sway);
    ctx.lineTo(-h * 1.22, h * 0.42 + sway);
    ctx.closePath();
  } else if (shape === 'seahorse') {
    // No tail fin; the curl is the silhouette. A small dorsal flutter.
    ctx.moveTo(-h * 0.08, -h * 0.18);
    ctx.quadraticCurveTo(-h * 0.42, -h * 0.3 + sway, -h * 0.4, h * 0.08 + sway);
    ctx.quadraticCurveTo(-h * 0.18, h * 0.12, -h * 0.02, h * 0.02);
    ctx.closePath();
  } else if (shape === 'needle') {
    ctx.moveTo(-h * 0.9, 0);
    ctx.lineTo(-h * 1.22, -h * 0.3 + sway);
    ctx.lineTo(-h * 1.1, sway);
    ctx.lineTo(-h * 1.22, h * 0.3 + sway);
    ctx.closePath();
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
  } else if (species.shape === 'needle') {
    // Wax drips running down the taper.
    ctx.fillStyle = 'rgba(255,246,216,0.85)';
    for (let i = 0; i < 5; i++) {
      const x = h * (0.55 - i * 0.3);
      ctx.beginPath();
      ctx.ellipse(x, -h * 0.05, h * 0.05, h * (0.1 + (i % 3) * 0.05), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species.shape === 'ray') {
    // Gold spots scattered over the wings, like candle flames from above.
    ctx.fillStyle = 'rgba(255,217,138,0.8)';
    for (let i = 0; i < 12; i++) {
      const x = h * (0.55 - (i % 4) * 0.34);
      const y = (i < 6 ? -1 : 1) * h * (0.16 + (i % 3) * 0.15);
      ctx.beginPath(); ctx.arc(x, y, Math.max(1.6, L * 0.024), 0, Math.PI * 2); ctx.fill();
    }
  } else if (species.shape === 'sole') {
    // Flagstone speckles and a pale lateral line.
    ctx.fillStyle = 'rgba(76,51,25,0.5)';
    for (let i = 0; i < 16; i++) {
      const x = h * (0.6 - (i % 8) * 0.19);
      const y = (Math.floor(i / 8) ? 1 : -1) * h * (0.14 + (i % 3) * 0.09);
      ctx.beginPath(); ctx.arc(x, y, Math.max(1.4, L * 0.018), 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(232,216,184,0.8)';
    ctx.lineWidth = Math.max(1.4, L * 0.02);
    ctx.beginPath(); ctx.moveTo(h * 0.75, 0); ctx.lineTo(-h * 0.8, 0); ctx.stroke();
  } else if (species.shape === 'disc') {
    // Vertical chapter stripes.
    ctx.fillStyle = 'rgba(20,60,52,0.55)';
    for (let i = 0; i < 5; i++) {
      const x = h * (0.45 - i * 0.3);
      ctx.beginPath();
      ctx.ellipse(x, 0, h * 0.09, h * 0.8, 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species.shape === 'sun') {
    // Hour rays radiating from the centre.
    ctx.strokeStyle = 'rgba(138,90,23,0.65)';
    ctx.lineWidth = Math.max(1.6, L * 0.024);
    for (let i = 0; i < 9; i++) {
      const a = -1.2 + i * 0.3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * h * 0.12, Math.sin(a) * h * 0.12);
      ctx.lineTo(Math.cos(a) * h * 0.78, Math.sin(a) * h * 0.78);
      ctx.stroke();
    }
  } else if (species.shape === 'sturgeon') {
    // Brass armour plates in a row along the flank.
    for (let i = 0; i < 6; i++) {
      const x = h * (0.45 - i * 0.24);
      ctx.beginPath();
      ctx.moveTo(x, -h * 0.2); ctx.lineTo(x + h * 0.11, 0); ctx.lineTo(x, h * 0.2);
      ctx.lineTo(x - h * 0.11, 0); ctx.closePath();
      ctx.fillStyle = 'rgba(201,162,74,0.85)'; ctx.fill();
      ctx.strokeStyle = 'rgba(40,48,54,0.7)';
      ctx.lineWidth = Math.max(1, L * 0.012); ctx.stroke();
    }
  } else if (species.shape === 'koi') {
    // Vermilion patches on white, like wax seals.
    ctx.fillStyle = 'rgba(201,58,34,0.88)';
    for (const [px, py, pr] of [[0.35, -0.18, 0.24], [-0.05, 0.16, 0.3], [-0.42, -0.12, 0.2], [0.62, 0.14, 0.15]]) {
      ctx.beginPath();
      ctx.ellipse(h * px, h * py, h * pr, h * pr * 0.72, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species.shape === 'fan') {
    ctx.fillStyle = 'rgba(232,138,176,0.5)';
    for (let i = 0; i < 7; i++) {
      const x = h * (0.5 - (i % 4) * 0.3);
      const y = (i < 4 ? -1 : 1) * h * 0.2;
      ctx.beginPath(); ctx.arc(x, y, Math.max(1.8, L * 0.03), 0, Math.PI * 2); ctx.fill();
    }
  } else if (species.shape === 'seahorse') {
    // Segment rings down the curled body.
    ctx.strokeStyle = 'rgba(122,69,16,0.65)';
    ctx.lineWidth = Math.max(1.4, L * 0.022);
    for (let i = 0; i < 6; i++) {
      const y = -h * 0.3 + i * h * 0.17;
      ctx.beginPath(); ctx.arc(h * 0.14, y, h * 0.3, -0.5, 1.1); ctx.stroke();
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

  if (species.shape === 'needle') {
    // The flame: a teardrop fin burning above the taper's head.
    ctx.save();
    ctx.translate(h * 0.52, -h * 0.2);
    ctx.rotate(Math.sin(wag * 3) * 0.18);
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.42);
    ctx.quadraticCurveTo(h * 0.16, -h * 0.12, h * 0.09, h * 0.06);
    ctx.quadraticCurveTo(0, h * 0.14, -h * 0.09, h * 0.06);
    ctx.quadraticCurveTo(-h * 0.16, -h * 0.12, 0, -h * 0.42);
    ctx.fillStyle = '#e4572e'; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.06, h * 0.055, h * 0.13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd93d'; ctx.fill();
    ctx.restore();
  }
  if (species.shape === 'sole') {
    // Both eyes on top, heavenward, side by side.
    for (const dx of [0.52, 0.34]) {
      ctx.beginPath(); ctx.arc(h * dx, -h * 0.3, Math.max(2.4, L * 0.042), 0, Math.PI * 2);
      ctx.fillStyle = '#fff8e6'; ctx.fill();
      ctx.beginPath(); ctx.arc(h * dx, -h * 0.32, Math.max(1.4, L * 0.026), 0, Math.PI * 2);
      ctx.fillStyle = '#14202a'; ctx.fill();
    }
    // Fringe fins rippling round the flagstone edge.
    ctx.strokeStyle = species.fin;
    ctx.lineWidth = Math.max(2, L * 0.03);
    ctx.beginPath();
    ctx.ellipse(0, 0, h * 0.92, h * 0.52, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, h * 0.92, h * 0.52, 0, 1.15 * Math.PI, 1.85 * Math.PI);
    ctx.stroke();
  }
  if (species.shape === 'seahorse') {
    // Coronet spikes and the little trumpet snout.
    ctx.fillStyle = species.fin;
    for (let i = 0; i < 4; i++) {
      const x = h * (0.02 + i * 0.13);
      ctx.beginPath();
      ctx.moveTo(x, -h * 0.44); ctx.lineTo(x + h * 0.05, -h * 0.66); ctx.lineTo(x + h * 0.11, -h * 0.42);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = species.accent;
    ctx.lineWidth = Math.max(2.4, L * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(h * 0.55, -h * 0.34); ctx.lineTo(h * 0.92, -h * 0.3); ctx.stroke();
  }
  if (species.shape === 'sturgeon') {
    // Beard barbels under the pointed snout.
    ctx.strokeStyle = species.accent;
    ctx.lineWidth = Math.max(1.6, L * 0.02);
    ctx.lineCap = 'round';
    for (const dx of [0.72, 0.6]) {
      ctx.beginPath();
      ctx.moveTo(h * dx, h * 0.16);
      ctx.quadraticCurveTo(h * (dx - 0.08), h * 0.4, h * (dx - 0.2), h * 0.46 + wag * h * 0.05);
      ctx.stroke();
    }
  }
  if (species.shape === 'sun') {
    // Ray fins all round the disc, like the sundial's gnomon marks.
    ctx.fillStyle = species.fin;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + wag * 0.06;
      if (Math.cos(a) > 0.72) continue; // keep the face clear
      ctx.save();
      ctx.translate(Math.cos(a) * h * 0.78, Math.sin(a) * h * 0.8);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.07); ctx.lineTo(h * 0.24, 0); ctx.lineTo(0, h * 0.07);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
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
    const eyeAt = {
      disc: [0.26, -0.1], sun: [0.26, -0.1], ray: [0.36, -0.07],
      seahorse: [0.16, -0.2], needle: [0.4, -0.03], sturgeon: [0.34, -0.07],
    }[species.shape] || [0.34, -0.09];
    drawEyeAndMouth(ctx, species, length, length * eyeAt[0], length * eyeAt[1]);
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
