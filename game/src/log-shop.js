// The tower log book and the keeper's shop: what the day was worth, drawn as
// a painted book page with the actual fish you caught, the keeper's order,
// and gear upgrades that change the cast and the fight for real.

import { drawFish } from './render-fish.js';
import { SPECIES, speciesById } from './species.js';

export const UPGRADES = [
  {
    id: 'rod', name: 'Longer Rod', icon: 'rod',
    levels: ['Bamboo Rod', 'Ash Rod', 'Bellwood Rod', 'Keeper’s Rod'],
    costs: [30, 70, 140],
    effect: 'Casts farther; line holds through harder surges.',
  },
  {
    id: 'reel', name: 'Faster Reel', icon: 'reel',
    levels: ['Wooden Reel', 'Brass Reel', 'Gear Reel', 'Clockwork Reel'],
    costs: [25, 60, 120],
    effect: 'Gains line quicker and tires fish sooner.',
  },
  {
    id: 'bait', name: 'Richer Bait', icon: 'bait',
    levels: ['Bread Crumb', 'Worms', 'Glass Midge', 'Bell-Honey Lure'],
    costs: [20, 55, 110],
    effect: 'Bites come sooner; rare fish rise more often.',
  },
];

// The keeper's standing order for the day: a species he pays double for.
export function keeperOrderForDay(day, rng) {
  const wanted = ['bell-carp', 'glass-tetra', 'gear-eel', 'choir-catfish', 'pendulum-pike',
    'verdigris-perch', 'belfry-trout', 'mainspring-loach', 'rosewindow-angel',
    'candlefish', 'chapter-discus', 'reliquary-koi', 'sundial-sunfish', 'psalter-fan'];
  const id = wanted[Math.floor(rng() * wanted.length) % wanted.length];
  return { speciesId: id, count: 2 + (day % 2), bonusEach: 8, filled: 0 };
}

export function catchSaleValue(catchEntry, order) {
  let value = catchEntry.value;
  if (order && catchEntry.speciesId === order.speciesId && order.filled < order.count) {
    value += order.bonusEach;
  }
  return value;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawUpgradeIcon(ctx, kind, x, y, level) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = 'round';
  if (kind === 'rod') {
    ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-26, 22); ctx.quadraticCurveTo(6, -6, 30, -26); ctx.stroke();
    ctx.strokeStyle = 'rgba(240,248,250,0.9)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(30, -26); ctx.quadraticCurveTo(24, 2, 14, 16); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, 20, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#c94f30'; ctx.fill();
  } else if (kind === 'reel') {
    ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fillStyle = '#39434e'; ctx.fill();
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#d9e4e8'; ctx.fill();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + level;
      ctx.strokeStyle = '#8a713f'; ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
      ctx.lineTo(Math.cos(a) * 19, Math.sin(a) * 19);
      ctx.stroke();
    }
  } else {
    ctx.beginPath(); ctx.ellipse(0, 6, 15, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#a85c33'; ctx.fill();
    ctx.strokeStyle = 'rgba(50,28,10,0.8)'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#e8b48c'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.quadraticCurveTo(2, -24, 14, -16);
    ctx.quadraticCurveTo(22, -10, 12, -4);
    ctx.stroke();
  }
  ctx.restore();
}

// Draws the open log book. Returns clickable button rectangles so the caller
// can route mouse clicks: { sell, close, upgrades: [{id, rect, cost, maxed}] }
export function drawLogBook(ctx, state, time) {
  const { creel, coins, gear, order, day, phaseName, dayEarned, totalCaught,
    almanac = [] } = state;
  ctx.save();
  ctx.fillStyle = 'rgba(5,14,20,0.62)';
  ctx.fillRect(0, 0, 1280, 800);

  const bx = 150; const by = 46; const bw = 980; const bh = 692;
  // Cover boards and page.
  ctx.fillStyle = '#4c3319';
  roundRect(ctx, bx - 14, by - 12, bw + 28, bh + 24, 20); ctx.fill();
  const page = ctx.createLinearGradient(bx, by, bx + bw, by);
  page.addColorStop(0, '#f3e5c3');
  page.addColorStop(0.48, '#fbf3da');
  page.addColorStop(0.52, '#efe0ba');
  page.addColorStop(1, '#f7ecc9');
  ctx.fillStyle = page;
  roundRect(ctx, bx, by, bw, bh, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(122,90,48,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(122,90,48,0.45)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, by + 14); ctx.lineTo(640, by + bh - 14); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 40px Georgia, serif';
  ctx.fillText('The Tower Log', 395, by + 58);
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillStyle = '#7a5a30';
  ctx.fillText(`Day ${day} · ${phaseName} · ${totalCaught} fish landed all told`, 395, by + 88);

  // Caught fish, painted in rows with their weight and price.
  const listX = bx + 36; const listW = 428;
  if (creel.length === 0) {
    ctx.font = 'italic 21px Georgia, serif';
    ctx.fillStyle = '#8a713f';
    ctx.fillText('The creel is empty.', 395, by + 210);
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Cast into the nave and fill this page.', 395, by + 242);
    // A faint pencil sketch of the Great Carp, waiting.
    drawFish(ctx, speciesById('great-bell-carp'), 395, by + 360, 210,
      { alpha: 0.16, wag: Math.sin(time * 1.4) * 0.4 });
  } else {
    creel.forEach((entry, i) => {
      const rowY = by + 130 + i * 64;
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(190,155,90,0.16)';
        roundRect(ctx, listX, rowY - 34, listW, 68, 10); ctx.fill();
      }
      const entrySpecies = speciesById(entry.speciesId);
      drawFish(ctx, entrySpecies, listX + 78, rowY,
        entrySpecies.shape === 'ray' ? 76 : 96,
        { wag: Math.sin(time * 2.4 + i * 1.7) * 0.45 });
      ctx.textAlign = 'left';
      ctx.fillStyle = '#3d2c0d';
      ctx.font = '700 21px Georgia, serif';
      ctx.fillText(entry.name, listX + 152, rowY - 4);
      ctx.font = '17px Georgia, serif';
      ctx.fillStyle = '#7a5a30';
      const orderTag = order && entry.speciesId === order.speciesId ? ' · keeper wants it!' : '';
      ctx.fillText(`${entry.weight} kg${orderTag}`, listX + 152, rowY + 21);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#8a5a17';
      ctx.font = '800 23px Georgia, serif';
      ctx.fillText(`${catchSaleValue(entry, order)}`, listX + listW - 34, rowY + 6);
      ctx.beginPath(); ctx.arc(listX + listW - 16, rowY - 2, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#e8b83d'; ctx.fill();
      ctx.strokeStyle = '#a87c1e'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#7a5a10';
      ctx.font = '800 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('c', listX + listW - 16, rowY + 2.5);
    });
  }

  const creelValue = creel.reduce((sum, e) => sum + catchSaleValue(e, order), 0);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4c3319';
  ctx.font = '700 21px Georgia, serif';
  ctx.fillText(
    creel.length ? `Creel: ${creel.length} fish worth ${creelValue} coins` : 'Creel: empty',
    395, by + bh - 232);

  // Sell button.
  const sellRect = { x: 268, y: by + bh - 216, w: 254, h: 52 };
  ctx.fillStyle = creel.length ? '#2e7d4f' : '#9a8a68';
  roundRect(ctx, sellRect.x, sellRect.y, sellRect.w, sellRect.h, 13); ctx.fill();
  ctx.strokeStyle = 'rgba(20,40,24,0.7)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#f4ffe9';
  ctx.font = '800 23px Georgia, serif';
  ctx.fillText(creel.length ? `Sell the catch · ${creelValue}` : 'Nothing to sell',
    sellRect.x + sellRect.w / 2, sellRect.y + 36);

  // Right page: keeper's order and the shop.
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 34px Georgia, serif';
  ctx.fillText('Keeper’s Order', 885, by + 54);
  if (order) {
    const wanted = speciesById(order.speciesId);
    drawFish(ctx, wanted, 742, by + 112, 118, { wag: Math.sin(time * 2) * 0.4 });
    ctx.textAlign = 'left';
    ctx.font = '700 22px Georgia, serif';
    ctx.fillStyle = '#3d2c0d';
    ctx.fillText(`${order.count} × ${wanted.name}`, 822, by + 104);
    ctx.font = '18px Georgia, serif';
    ctx.fillStyle = '#7a5a30';
    ctx.fillText(`+${order.bonusEach} coins each, today only`, 822, by + 132);
    ctx.fillText(`Delivered so far: ${order.filled} of ${order.count}`, 822, by + 158);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 30px Georgia, serif';
  ctx.fillText('Gear for the Boat', 885, by + 208);
  ctx.font = '700 20px Georgia, serif';
  ctx.fillStyle = '#8a5a17';
  ctx.fillText(`Purse: ${coins} coins · earned today: ${dayEarned}`, 885, by + 236);

  const upgradeButtons = [];
  UPGRADES.forEach((upgrade, i) => {
    const rowY = by + 292 + i * 90;
    const level = gear[upgrade.id];
    const maxed = level >= upgrade.costs.length;
    const cost = maxed ? null : upgrade.costs[level];
    const affordable = !maxed && coins >= cost;
    ctx.fillStyle = 'rgba(190,155,90,0.16)';
    roundRect(ctx, 676, rowY - 44, 418, 90, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(122,90,48,0.4)'; ctx.lineWidth = 2; ctx.stroke();
    drawUpgradeIcon(ctx, upgrade.icon, 724, rowY + 4, level);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#3d2c0d';
    ctx.font = '700 21px Georgia, serif';
    ctx.fillText(upgrade.levels[level], 768, rowY - 14);
    ctx.font = '15.5px Georgia, serif';
    ctx.fillStyle = '#7a5a30';
    wrapText(ctx, upgrade.effect, 768, rowY + 10, 218, 19);
    // Level pips.
    for (let pip = 0; pip < 3; pip++) {
      ctx.beginPath(); ctx.arc(776 + pip * 22, rowY + 40, 7, 0, Math.PI * 2);
      ctx.fillStyle = pip < level ? '#c9862e' : 'rgba(150,125,80,0.35)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,64,24,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    const rect = { x: 996, y: rowY - 30, w: 86, h: 62 };
    ctx.fillStyle = maxed ? '#9a8a68' : affordable ? '#c9862e' : '#b8a888';
    roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 11); ctx.fill();
    ctx.strokeStyle = 'rgba(70,48,14,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff8e6';
    ctx.font = '800 19px Georgia, serif';
    if (maxed) ctx.fillText('Best', rect.x + rect.w / 2, rect.y + 38);
    else {
      ctx.fillText('Buy', rect.x + rect.w / 2, rect.y + 27);
      ctx.font = '800 17px Georgia, serif';
      ctx.fillText(`${cost} c`, rect.x + rect.w / 2, rect.y + 50);
    }
    upgradeButtons.push({ id: upgrade.id, rect, cost, maxed });
  });

  // Tower almanac: all twenty-four fish in two painted rows of twelve,
  // coloured in once landed, a pencil shadow until then. Legends starred.
  const stripTop = by + bh - 146;
  ctx.fillStyle = 'rgba(190,155,90,0.18)';
  roundRect(ctx, bx + 30, stripTop, bw - 60, 132, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(122,90,48,0.45)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4c3319';
  ctx.font = '800 18px Georgia, serif';
  ctx.fillText(`Tower almanac — ${almanac.length} of ${SPECIES.length} tower fish painted in`,
    bx + 48, stripTop + 26);
  SPECIES.forEach((species, i) => {
    const known = almanac.includes(species.id);
    const fx = bx + 78 + (i % 12) * 76;
    const fy = stripTop + 58 + Math.floor(i / 12) * 52;
    drawFish(ctx, species, fx, fy, species.legend ? 58 : 50, {
      alpha: known ? 1 : 0.16,
      shadow: !known,
      wag: known ? Math.sin(time * 2.6 + i * 1.3) * 0.5 : 0,
    });
    if (species.legend) {
      ctx.beginPath(); ctx.arc(fx + 26, fy - 20, 8, 0, Math.PI * 2);
      ctx.fillStyle = known ? '#e8b83d' : 'rgba(150,125,80,0.4)'; ctx.fill();
      ctx.fillStyle = '#7a5a10';
      ctx.font = '800 11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('★', fx + 26, fy - 16);
    }
  });

  // Close button.
  const closeRect = { x: bx + bw - 58, y: by + 16, w: 44, h: 44 };
  ctx.beginPath(); ctx.arc(closeRect.x + 22, closeRect.y + 22, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#8a4a2a'; ctx.fill();
  ctx.strokeStyle = '#ffeec4'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(closeRect.x + 14, closeRect.y + 14); ctx.lineTo(closeRect.x + 30, closeRect.y + 30);
  ctx.moveTo(closeRect.x + 30, closeRect.y + 14); ctx.lineTo(closeRect.x + 14, closeRect.y + 30);
  ctx.stroke();

  ctx.restore();
  return { sell: sellRect, close: closeRect, upgrades: upgradeButtons };
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word; yy += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
