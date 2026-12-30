//Puts the whole picture together. Load save.js, cleric.js and tree.js first. All the numbers are for 3000 width, but the file is 2500 x 3500 (t-shirt size).
const PICTURE = { width: 3000, height: 4200, file: 2500, x: 1500, scale: 4.05, gap: 90, stretch: .62, bars: 3.88, air: 45 };
const INK = '#020E16', CREAM = '#DAE5CF';

const CLOTHS = {
  black: { light: false, cloth: INK },
  paper: { light: true, cloth: '#FBF8E5' },
  white: { light: true, cloth: '#FFFFFF' },
};
//What shows from the start. You can add feats and sheet here to get them back.
const SHOW = { title: true, stats: true, bars: true, zero: true, dots: true };
const ABILITIES = { str: 'Strength', dex: 'Dexterity', con: 'Constitution', int: 'Intelligence', wis: 'Wisdom', cha: 'Charisma' };

function mix(a, b, share) {
  const n = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), [p, q] = [n(a), n(b)];
  return '#' + p.map((v, i) => Math.round(v * share + q[i] * (1 - share)).toString(16).padStart(2, '0')).join('');
}

//Move all the quests outwards to make room for him
function openMiddle(data, gap, stretch) {
  const quests = data.quests.map(q => {
    const r = Math.hypot(q.x, q.y), k = (gap + r * stretch) / r;
    return { ...q, x: q.x * k, y: q.y * k };
  });
  return { ...data, quests };
}

//Colors for dark or light cloth, same as light mode in the game.
function pictureTree(data, back, light) {
  const tree = structuredClone(openMiddle(data, PICTURE.gap, PICTURE.stretch)), slot = tree.slot;
  tree.background.color = slot.blocker.color = back;
  tree.background.diameter = 0;
  for (const q of tree.quests) q.lineWidth *= 1.7;
  if (light) {
    tree.colors.default = slot.locked.color = slot.cooldown.color = INK;
    tree.colors.grey = '#8A8A86';
    tree.colors.lineGrey = '#BDBCB2';
    for (const q of tree.quests) if (q.lineColor === data.colors.default) q.lineColor = INK;
    for (const a in slot.splats) slot.splats[a].color = mix(tree.colors.abilities[a], back, .28);
    for (const b of tree.staples) b.trackColor = mix(b.color, back, .28);
  }
  return tree;
}

//Everything that you can change, from the save.
function saveLook(raw, save, quests) {
  return {
    scores: { ...save.sheetAbilities }, feats: save.feats.map(f => ({ name: f.name, ability: f.ability.toLowerCase() })), level: save.level, title: { ...save.title },
    proficient: [...save.proficiencies], stats: save.stats.slice(0, 4), bars: stapleStates(raw, quests), marks: {}, moved: {}, off: [], bends: {},
  };
}

//dot, open, done or an ability
function markOf(state, tree) {
  if (state.locked) return 'dot';
  return Object.keys(tree.colors.abilities).find(a => tree.colors.abilities[a] === state.color) ?? (state.color === tree.colors.default ? 'done' : 'open');
}

//The quests from the save, plus the ones you changed.
function markedStates(raw, tree, marks) {
  return questStates(raw, tree).map((s, i) => {
    const m = marks[s.id], c = tree.colors;
    if (!m) return s;
    const ability = c.abilities[m.look];
    return {
      ...s, locked: m.look === 'dot', color: ability ?? (m.look === 'done' ? c.default : c.grey), cooldown: false, splats: ability && m.splat ? [m.look] : [],
      lineColor: m.look === 'open' && !tree.quests[i].feats.length ? c.lineGrey : c.default,
    };
  });
}

//Same place as in the game, but a bit bigger.
function barSpots(values, quests) {
  //Cut the inner end a bit, so it's not too close to the quests.
  const k = PICTURE.bars, short = .8;
  return values.map(({ var: id, value }) => {
    const b = quests.staples.find(s => s.var === id), left = b.x < 0, turn = (90 + b.angle) * Math.PI / 180, far = left ? [b.x, b.y] : [b.x + b.h * Math.cos(turn), b.y + b.h * Math.sin(turn)];
    const near = [far[0] - (left ? -1 : 1) * Math.cos(turn) * b.h * short, far[1] - (left ? -1 : 1) * Math.sin(turn) * b.h * short];
    return { var: id, value, left, name: b.name.text, max: b.fill.maxValue, x: (near[0] + far[0]) / 2 * k, y: -(near[1] + far[1]) / 2 * k, length: b.h * k * short, turn: -turn };
  });
}

function drawBars(ctx, bars, tree, cy, zero) {
  for (const b of bars) {
    if (b.value <= 0 && !zero) continue;
    const look = tree.staples.find(s => s.var === b.var), half = b.length / 2, full = Math.max(12, Math.min(b.value, b.max) / b.max * b.length);
    ctx.save();
    ctx.translate(PICTURE.x + b.x, cy + b.y);
    ctx.rotate(b.turn);
    const line = (from, to, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(from, -6, to - from, 12, 6); ctx.fill(); };
    line(-half, half, look.trackColor);
    //Fill up from the inside
    if (b.value > 0) line(b.left ? half - full : -half, b.left ? half : full - half, look.color);
    ctx.fillStyle = look.color;
    ctx.font = '42px Averia';
    for (const [text, side] of [[b.name, b.left ? -1 : 1], [b.value, b.left ? 1 : -1]]) {
      ctx.textAlign = side < 0 ? 'left' : 'right';
      ctx.fillText(text, side * (half - 10), -18);
    }
    ctx.restore();
  }
}

//Line with thin ends, like on the character sheet.
function stroke(ctx, x, y, w, h) {
  const flat = w > h, a = flat ? w : h, t = (flat ? h : w) / 2;
  ctx.beginPath();
  for (const [p, q] of [[0, -.3], [.06, -1], [.9, -.8], [1, -.2], [1, .3], [.5, 1], [.04, .8]]) ctx.lineTo(...(flat ? [x + p * a, y + q * t] : [x + q * t, y + p * a]));
  ctx.fill();
}

//Where everything goes. Turning one off doesn't move the others.
function pictureText(ctx, look, tree) {
  const { show } = look, own = list => list.map((r, i) => ({ ...r, i, name: r.name.trim() })).filter(r => r.name);
  const stats = show.sheet ? own(look.stats) : [], feats = show.feats ? own(look.feats) : [], rows = Math.max(stats.length, feats.length);
  const lines = 5, high = 92, row = Math.min(high, lines * high / rows), size = Math.round(row * .72), named = show.title && (look.title.name + look.title.small).trim();
  const up = Math.max(...tree.quests.map(q => q.y)) * PICTURE.scale + 75, low = -Math.min(...tree.quests.map(q => q.y)) * PICTURE.scale + 75;
  const gap = 130, title = 230, scores = 'feats' in SHOW || 'sheet' in SHOW ? 310 : 235, all = up + low + gap + title + scores + (scores > 235 ? 85 + lines * high : 0);
  const y = (PICTURE.height - all) / 2 + up, top = y + low + gap, both = stats.length && feats.length;
  return { y, end: named || show.stats || rows ? y + low : PICTURE.height, title: named && top, scores: show.stats && top + title, rows: rows && top + title + scores, stats, feats, row, size, statsX: both ? 830 : 1500, featsX: both ? 2170 : 1500 };
}

//This is the slow part, so save it.
let lastFigure = {};
async function drawFigure(size, options) {
  const key = JSON.stringify([size, options]);
  if (lastFigure.key === key) return lastFigure.canvas;
  const canvas = document.createElement('canvas');
  Object.assign(canvas, size);
  await drawCleric(canvas.getContext('2d', { willReadFrequently: true }), options);
  lastFigure = size.width > 2000 ? {} : { key, canvas };
  return canvas;
}

//Points all over him, so nothing ends up behind him.
function figurePoints(figure) {
  const c = document.createElement('canvas'), w = c.width = PICTURE.width / 40, h = c.height = Math.ceil(PICTURE.height / 40), g = c.getContext('2d');
  g.drawImage(figure, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data, out = [];
  for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 40) out.push([(i % w + .5) * 40, (Math.floor(i / w) + .5) * 40]);
  return out;
}

//His outline, a bit bigger. It cuts the lines.
let lastOutline = {};
function outline(figure, back) {
  if (lastOutline.figure === figure && lastOutline.back === back) return lastOutline.canvas;
  let shape = figure;
  //Three small steps, since one big one leaves holes.
  for (const turn of [0, 1, 2]) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), r = PICTURE.air / 3 * figure.width / PICTURE.width;
    c.width = figure.width;
    c.height = figure.height;
    g.drawImage(shape, 0, 0);
    for (let i = turn / 3; i < 12; i++) g.drawImage(shape, Math.cos(i * Math.PI / 6) * r, Math.sin(i * Math.PI / 6) * r);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = back;
    g.fillRect(0, 0, c.width, c.height);
    shape = c;
  }
  lastOutline = figure.width > 2000 ? {} : { figure, back, canvas: shape };
  return shape;
}

//Remove the bits of the line that show between his arm and body
function lineCutter(cover, cy) {
  const step = 3, w = PICTURE.width / step, h = PICTURE.height / step, c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), k = PICTURE.scale;
  c.width = w;
  c.height = h;
  g.drawImage(cover, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data;
  const covered = (x, y) => {
    const px = Math.floor((PICTURE.x + x * k) / step), py = Math.floor((cy - y * k) / step);
    return px >= 0 && px < w && py >= 0 && py < h && d[(py * w + px) * 4 + 3] > 60;
  };
  //If the line only touches the outline then stop before it
  const end = (line, wide) => {
    const across = line.map(([x, y], i) => {
      const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]], long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[1] - a[1]) / long * wide, dy = (a[0] - b[0]) / long * wide;
      return [-1, -.5, 0, .5, 1].filter(t => covered(x + dx * t, y + dy * t)).length;
    });
    const out = across.findIndex(n => n), full = across.indexOf(5, out), clean = out >= 0 && full >= 0 && full - out < 8 && across.slice(out, full + 6).every((n, i, all) => !i || n >= all[i - 1]);
    return { long: out, part: line.slice(0, clean ? full + 5 : Math.max(0, out - 1)) };
  };
  //Too short, so skip it.
  return (points, from, to, width) => {
    const all = points.slice(0, 1);
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])));
      for (let j = 1; j <= n; j++) all.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    const wide = width / 2 + 1, a = end(all, wide);
    if (a.long < 0) return [points];
    const b = end(all.reverse(), wide);
    return [a.long > from + 15 && a.part, b.long > to + 15 && b.part.reverse()].filter(Boolean);
  };
}

async function paint(canvas, o, back) {
  const { raw, quests, icons, pose, weapon, layers, show, cloth, scores, spots, style } = o, light = CLOTHS[cloth].light;
  const s = o.width / PICTURE.width, cream = light ? INK : CREAM, colors = quests.colors.abilities;
  canvas.width = o.width;
  canvas.height = Math.round(PICTURE.height * s);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = back;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const tree = pictureTree(quests, back, light), bars = barSpots(o.bars, tree);
  const text = pictureText(ctx, o, tree);

  const k = PICTURE.scale * s, cx = PICTURE.x * s, cy = text.y * s;
  for (const q of tree.quests) if (o.moved[q.id]) [q.x, q.y] = o.moved[q.id];
  const size = .39 * s;
  const figure = await drawFigure({ width: canvas.width, height: canvas.height }, { pose, weapon, layers, x: cx - 1600 * size, y: cy + 50 * s - 1650 * size, scale: size, ...(style === 'line' ? { line: cream, fill: back, rim: false } : { line: light ? INK : back, fill: CREAM, rim: !light }), thick: 1.45 });

  //The top line goes to the middle, and gets cut by him.
  tree.quests.find(q => q.id === 'Q_TeaShop').lineEnd = [0, 0];
  const states = markedStates(raw, tree, o.marks).map(q => ({ ...q, off: o.off.includes(q.id) })), look = { x: cx, y: cy, scale: k, icons, locked: show.dots, bends: o.bends, cut: lineCutter(outline(figure, back), text.y), over: () => ctx.drawImage(outline(figure, back), 0, 0) };
  drawTree(ctx, states, tree, look);
  ctx.drawImage(figure, 0, 0);

  ctx.setTransform(s, 0, 0, s, 0, 0);
  ctx.textBaseline = 'alphabetic';
  if (show.bars) drawBars(ctx, bars, tree, text.y, show.zero);
  const sheet = size => { ctx.font = `small-caps ${size}px Ebberia`; }, areas = { title: null, scores: [], stats: [], feats: [] };

  if (text.title) {
    const words = [[say('print.level'), .2], [String(o.level), .42], [o.title.small.trim(), .26], [o.title.name.trim(), 0]].filter(w => w[0]);
    const width = big => { sheet(big); return words.reduce((sum, [t, gap]) => sum + ctx.measureText(t).width + gap * big, 0); };
    const big = Math.min(180, 180 * 2600 / width(180)), all = width(big);
    let x = PICTURE.x - all / 2;
    ctx.fillStyle = cream;
    ctx.textAlign = 'left';
    for (const [t, gap] of words) { ctx.fillText(t, x, text.title + 140); x += ctx.measureText(t).width + gap * big; }
    areas.title = { x: PICTURE.x - all / 2 - 20, y: text.title - 10, width: all + 40, height: 180 };
  }

  if (show.stats) Object.keys(scores).forEach((a, i) => {
    const x = PICTURE.x + (i - 2.5) * 410, y = text.scores, bonus = parseInt(o.stats.find(r => r.name === say('stat.proficiency'))?.value) || o.save.proficiency, able = o.proficient.includes(a);
    const mod = Math.floor((scores[a] - 10) / 2) + (able ? bonus : 0);
    ctx.textAlign = 'center';
    ctx.fillStyle = colors[a.toLowerCase()];
    sheet(56);
    ctx.fillText(ABILITIES[a.toLowerCase()], x, y + 40);
    ctx.font = 'bold 140px Ebberia';
    ctx.fillText(scores[a], x, y + 153);
    const wide = ctx.measureText(scores[a]).width;
    ctx.fillStyle = cream;
    ctx.font = '62px Ebberia';
    ctx.fillText((mod < 0 ? '' : '+') + mod, x, y + 222);
    if (able) { ctx.beginPath(); ctx.arc(x - wide / 2 - 42, y + 106, 17, 0, Math.PI * 2); ctx.fill(); }
    areas.scores.push({ a, x: x - 205, y, width: 410, height: 235, dot: [x - wide / 2 - 42, y + 106] });
  });

  const head = (word, x) => { sheet(50); ctx.textAlign = 'left'; ctx.fillStyle = cream; ctx.fillText(word, x - 440, text.rows + 38); stroke(ctx, x - 500, text.rows + 56, 1000, 9); };
  const base = i => text.rows + 70 + (i + .8) * text.row;
  if (text.stats.length) {
    head(say('print.stats'), text.statsX);
    text.stats.forEach((r, i) => {
      const x = text.statsX + 60;
      sheet(text.size);
      ctx.textAlign = 'right';
      ctx.fillText(r.name, x - 34, base(i), 460);
      ctx.textAlign = 'left';
      ctx.fillText(r.value, x + 34, base(i), 420);
      stroke(ctx, x, base(i) - text.row * .62, 9, text.row * .8);
      areas.stats.push({ i: r.i, x: x - 520, y: base(i) - text.row * .72, width: 980, height: text.row });
    });
  }
  if (text.feats.length) {
    head(say('print.feats'), text.featsX);
    text.feats.forEach((f, i) => {
      sheet(text.size);
      ctx.textAlign = 'center';
      ctx.fillStyle = colors[f.ability] ?? cream;
      const wide = Math.min(1060, ctx.measureText(f.name).width);
      ctx.fillText(f.name, text.featsX, base(i), 1060);
      ctx.fillRect(text.featsX - wide / 2, base(i) + text.size * .14, wide, 5);
      areas.feats.push({ i: f.i, x: text.featsX - wide / 2 - 20, y: base(i) - text.row * .72, width: wide + 40, height: text.row });
    });
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  //Save where everything is, for the buttons.
  if (spots) Object.assign(spots, areas, {
    quests: tree.quests.map(q => ({ id: q.id, title: q.title, x: PICTURE.x + q.x * PICTURE.scale, y: text.y - q.y * PICTURE.scale, size: tree.slot.blocker.w * q.scale * PICTURE.scale, off: o.off.includes(q.id) })),
    lines: treeLines(states, tree, look).flatMap(l => l.parts.map(part => ({ key: l.key, points: part.map(([x, y]) => [PICTURE.x + x * PICTURE.scale, text.y - y * PICTURE.scale]) }))),
    y: text.y, end: text.end, figure: figurePoints(figure),
    bars: bars.map(b => ({ ...b, x: PICTURE.x + b.x, y: text.y + b.y })),
  });
  return canvas;
}

function drawPicture(canvas, { width = PICTURE.file, cloth = 'black', show = {}, weapon = '', style = 'fill', ...o }) {
  o = { ...o, width, cloth, weapon, style, ...{ ...saveLook(o.raw, o.save, o.quests), ...o }, layers: o.layers ?? o.save.layers, show: { ...SHOW, ...show } };
  return paint(canvas, o, CLOTHS[cloth].cloth);
}
