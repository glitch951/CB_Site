//Draws the cleric from the pictures in Images. Load save.js first.
const imagesUrl = new URL('Images/', document.currentScript.src);
const poseInfos = {};

//Poses without weapons always work, the others need something to hold.
async function posesFor(save) {
  return (await gameData()).poses
    .map(p => ({ folder: p.folder, name: p.name, needsWeapon: p.weapons.length > 0, weapons: save.weapons.filter(w => p.weapons.includes(w.layer)) }))
    .filter(p => !p.needsWeapon || p.weapons.length);
}

//fetch doesn't give an error if the file is missing
async function fetchImage(path) {
  const r = await fetch(new URL(path, imagesUrl));
  if (!r.ok) throw new Error(`Could not load ${path}.`);
  return r;
}

//Forget it if it fails, so that it can try again.
function poseInfo(pose) {
  return poseInfos[pose] ??= fetchImage(`${pose}/layers.json`).then(r => r.json()).catch(e => { delete poseInfos[pose]; throw e; });
}

//Pick which pictures to use
function pickLayers(info, weapon, items) {
  if (weapon && !info.weapons.includes(weapon)) throw new Error(`${weapon} can't be held in the pose ${info.pose}.`);
  const picked = new Map();
  for (const l of info.layers) {
    if (l.weapon && l.weapon !== weapon) continue;
    if (l.kind === 'item' && !items.includes(l.name)) continue;
    if (!picked.has(l.name) || l.weapon) picked.set(l.name, l);
  }
  for (const name of items) {
    const item = picked.get(name);
    if (!item) throw new Error(`No picture of ${name} in the pose ${info.pose}.`);
    if (item.group) for (const [other, l] of picked) if (l.group === item.group && other !== name) picked.delete(other);
  }
  if (weapon) picked.delete(weapon);
  return [...picked.values()];
}

//These pictures are data, so don't let the browser change the colors.
async function readPixels(blob) {
  const image = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const c = canvas.getContext('2d', { willReadFrequently: true });
  c.drawImage(image, 0, 0);
  image.close();
  return c.getImageData(0, 0, canvas.width, canvas.height).data;
}

//Draw him in full size. gray is 0 on a line, front is 0 outside of him.
async function stackCleric(pose, weapon, items, rimmed = false, painted = false, thick = 1) {
  const info = await poseInfo(pose);
  const layers = pickLayers(info, weapon, items);
  const files = await Promise.all(layers.map(l => Promise.all([l.color, l.data].map(async f => (await fetchImage(`${pose}/${f}`)).blob()))));

  const line = info.lineWidth * thick, reach = line + .5, R = Math.ceil(reach), margin = R + 1;
  const left = Math.min(...layers.map(l => l.x)) - margin, top = Math.min(...layers.map(l => l.y)) - margin;
  const width = Math.max(...layers.map(l => l.x + l.width)) + margin - left, height = Math.max(...layers.map(l => l.y + l.height)) + margin - top;
  const front = new Uint8Array(width * height), depth = new Uint16Array(width * height).fill(65535), gray = new Uint8Array(width * height).fill(255);
  const paint = painted ? new Uint8Array(width * height * 3) : null;
  const inkGray = Uint8Array.from({ length: 256 }, (_, b) => 255 * (1 - b / 255));

  for (let n = 0; n < layers.length; n++) {
    const l = layers[n], color = await readPixels(files[n][0]), data = await readPixels(files[n][1]);
    files[n] = null;
    for (let y = 0, p = 0; y < l.height; y++) {
      let i = (l.y - top + y) * width + l.x - left;
      for (let x = 0; x < l.width; x++, i++, p += 4) {
        if (color[p + 3] < 128) continue;
        const z = data[p] * 256 + data[p + 1];
        if (z >= depth[i]) continue;
        front[i] = n + 1;
        depth[i] = z;
        //The game colors already have the ink in them
        gray[i] = paint ? 255 : inkGray[data[p + 2]];
        if (paint) { paint[i * 3] = color[p]; paint[i * 3 + 1] = color[p + 1]; paint[i * 3 + 2] = color[p + 2]; }
      }
    }
  }

  const brush = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const q = Math.sqrt(dx * dx + dy * dy);
    if (q > 0 && q <= reach) brush.push([dy * width + dx, Math.floor(255 * (1 - Math.min(1, reach - q))), q]);
  }
  const rim = new Uint8Array(rimmed ? width * height : 0), rimWidth = line * .6;
  const rimShades = Uint8Array.from(brush, b => 255 * Math.max(0, Math.min(1, rimWidth + .5 - b[2])));
  const steps = Int32Array.from(brush, b => b[0]), shades = Uint8Array.from(brush, b => b[1]);
  for (let y = 1; y < height - 1; y++) for (let x = 1, i = y * width + 1; x < width - 1; x++, i++) {
    const own = front[i];
    if (front[i - 1] === own && front[i + 1] === own && front[i - width] === own && front[i + width] === own) continue;
    const behind = own ? depth[i] - info.depthEps : Infinity;
    for (let k = 0; k < steps.length; k++) {
      const j = i + steps[k];
      if (!front[j] || front[j] === own) continue;
      if (!own && rimmed) { if (rimShades[k] > rim[j]) rim[j] = rimShades[k]; }
      else if (depth[j] < behind && shades[k] < gray[j]) gray[j] = shades[k];
    }
  }
  if (rimmed) for (let i = 0; i < gray.length; i++) if (rim[i] > gray[i]) gray[i] = rim[i];
  return { left, top, width, height, gray, front, paint };
}

//Keep the newest one, since its needed again for the file.
let lastKey, lastFull;
function lastStack(...wish) {
  const key = JSON.stringify(wish);
  if (key !== lastKey) {
    const full = stackCleric(...wish);
    lastKey = key;
    lastFull = full;
    full.catch(() => { if (lastFull === full) lastKey = null; });
  }
  return lastFull;
}

//Browsers are bad at shrinking thin lines, so do it here instead.
function shrink(full, x, y, scale) {
  const startX = x + full.left * scale, startY = y + full.top * scale, left = Math.floor(startX), top = Math.floor(startY);
  const width = Math.ceil(startX + full.width * scale) - left + 1, height = Math.ceil(startY + full.height * scale) - top + 1;
  const ink = new Float32Array(width * height), body = new Float32Array(width * height), paint = full.paint && new Float32Array(width * height * 3);
  const split = (n, start) => {
    const a = start + n * scale, cell = Math.floor(a);
    return [cell, Math.min(scale, cell + 1 - a), Math.max(0, a + scale - cell - 1)];
  };
  const columns = Array.from({ length: full.width }, (_, n) => split(n, startX - left));
  const cells = Int32Array.from(columns, c => c[0]), first = Float64Array.from(columns, c => c[1]), second = Float64Array.from(columns, c => c[2]);
  for (let sy = 0, i = 0; sy < full.height; sy++) {
    const [row, upper, lower] = split(sy, startY - top);
    for (let sx = 0; sx < full.width; sx++, i++) {
      if (!full.front[i]) continue;
      const dark = 1 - full.gray[i] / 255, t = row * width + cells[sx], a = first[sx], b = second[sx];
      for (let r = 0, at = t, h = upper; r < 2; r++, at += width, h = lower) {
        body[at] += a * h; body[at + 1] += b * h;
        ink[at] += a * h * dark; ink[at + 1] += b * h * dark;
        if (paint) for (let n = 0; n < 3; n++) {
          const v = full.paint[i * 3 + n] * (1 - dark) * h;
          paint[at * 3 + n] += a * v; paint[at * 3 + 3 + n] += b * v;
        }
      }
    }
  }
  return { left, top, width, height, ink, body, paint };
}

//Turn any color into #rrggbb
function rgb(color) {
  const c = document.createElement('canvas').getContext('2d');
  c.fillStyle = color;
  return [1, 3, 5].map(n => parseInt(c.fillStyle.slice(n, n + 2), 16));
}

//x and y is the corner of the full picture (3200 x 3300), so that all the poses line up. No fill means only lines.
async function drawCleric(ctx, { pose, weapon = '', layers = [], x = 0, y = 0, scale = 1, line = '#000', fill = null, rim = !!fill && fill !== 'game', thick = 1 }) {
  const painted = fill === 'game', full = await lastStack(pose, weapon, layers, rim, painted, thick);
  const size = Math.min(scale, 1), grow = scale / size;
  const small = shrink(full, x / grow, y / grow, size);
  const canvas = document.createElement('canvas');
  canvas.width = small.width;
  canvas.height = small.height;
  const c = canvas.getContext('2d'), image = c.createImageData(small.width, small.height);
  const l = rgb(line), f = fill && !painted ? rgb(fill) : l;
  for (let i = 0, p = 0; i < small.ink.length; i++, p += 4) {
    const alpha = fill ? small.body[i] : small.ink[i];
    if (!alpha) continue;
    const share = small.ink[i] / alpha;
    for (let n = 0; n < 3; n++) image.data[p + n] = l[n] * share + (painted ? small.paint[i * 3 + n] / alpha : f[n] * (1 - share));
    image.data[p + 3] = alpha * 255;
  }
  c.putImageData(image, 0, 0);
  ctx.save();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, small.left * grow, small.top * grow, small.width * grow, small.height * grow);
  ctx.restore();
}
