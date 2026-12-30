//For changing the picture by hand. Load after app.js.
const panelName = kind => say(kind === 'dots' ? 'quests.title' : 'part.' + kind);
//All the titles
const TITLES = [['', 'Cleric'], ['The', 'Cleric'], ['', 'Rogue'], ['Dick-Ass', 'Rogue'], ['', 'Wizard'], ['Arcanist', 'Wizard'], ['', 'Druid'], ['Nature Loving', 'Druid'], ['', 'Barbarian'], ['Death-Defying', 'Barbarian'], ['', 'Bard'], ['Philogynistic', 'Bard'], ['Apolitical', 'Bard']];
const MOST = 6;
const layer = document.getElementById('spots');

function make(tag, props = {}, ...kids) {
  const el = document.createElement(tag), { data, aria, ...rest } = props;
  Object.assign(el, tag === 'button' ? { type: 'button' } : {}, rest);
  Object.assign(el.dataset, data);
  for (const k in aria) el.setAttribute('aria-' + k, aria[k]);
  el.append(...kids);
  return el;
}

const amount = {
  get(kind, id) { return kind === 'stats' ? EPG.look.scores[id] : kind === 'bars' ? EPG.look.bars.find(b => b.var === id).value : EPG.look[id]; },
  set(kind, id, value) {
    const old = this.get(kind, id);
    value = Math.max(0, Math.min(kind === 'stats' ? 999 : 99, value));
    if (value === old) return Promise.resolve();
    if (kind === 'stats') return EPG.change({ scores: { ...EPG.look.scores, [id]: value } });
    if (kind === 'title') return EPG.change({ [id]: value });
    //The title follows the bars, until you write your own.
    const bars = EPG.look.bars.map(b => b.var === id ? { ...b, value } : b), says = list => sheetTitle(v => list.find(b => b.var === v)?.value ?? EPG.save.story(v));
    const own = JSON.stringify(says(EPG.look.bars)) !== JSON.stringify(EPG.look.title);
    return EPG.change(own ? { bars } : { bars, title: says(bars) });
  },
};

//Keep going while you hold the arrow
let holding;
addEventListener('pointerdown', e => {
  const b = e.target.closest?.('[data-by]');
  if (!b || e.button) return;
  const mine = holding = {}, { kind, id, by } = b.dataset, step = () => amount.set(kind, id, amount.get(kind, id) + +by);
  (async () => {
    await Promise.all([step(), new Promise(ok => setTimeout(ok, 400))]);
    while (mine === holding && document.contains(b)) await Promise.all([step(), new Promise(ok => setTimeout(ok, 70))]);
  })();
});
for (const end of ['pointerup', 'pointercancel', 'blur']) addEventListener(end, () => { holding = null; });
//Keyboards only send clicks
addEventListener('click', e => {
  const b = e.target.closest?.('[data-by]');
  if (b && !e.detail) amount.set(b.dataset.kind, b.dataset.id, amount.get(b.dataset.kind, b.dataset.id) + +b.dataset.by);
});
addEventListener('contextmenu', e => { if (e.target.closest?.('[data-by]')) e.preventDefault(); });

const arrow = (kind, id, name, by, way) => make('button', { className: 'arrow ' + way, data: { kind, id, by, near: kind }, aria: { label: say(by > 0 ? 'aloud.up' : 'aloud.down', { name }) } });

function amountRow(kind, id, name, color) {
  const field = make('input', { inputMode: 'numeric', maxLength: 3, data: { kind, id }, aria: { label: name } });
  field.oninput = () => { if (/^\d+$/.test(field.value)) amount.set(kind, id, +field.value); };
  field.onfocus = () => field.select();
  field.onblur = () => EPG.refresh();
  const row = make('div', { className: 'amount' }, make('span', { textContent: name }), arrow(kind, id, name, -1, 'left'), field, arrow(kind, id, name, 1, 'right'));
  if (color) row.style.setProperty('--c', color);
  return row;
}

//Same icon as in the picture
function questIcon(q, mark) {
  const c = make('canvas', { width: 128, height: 128 }), { cloth, light } = CLOTHS[EPG.look.cloth], tree = pictureTree(EPG.quests, cloth, light);
  const own = { ...tree, quests: [{ ...tree.quests.find(x => x.id === q.id), x: 0, y: 0, lineTargets: [], lineEnd: null }] };
  drawTree(c.getContext('2d'), markedStates(EPG.raw, own, { [q.id]: mark }), own, { x: 64, y: 64, scale: 44 / own.quests[0].scale / 40, icons: EPG.icons });
  return c;
}
const questMark = q => {
  const s = questStates(EPG.raw, EPG.quests).find(x => x.id === q.id);
  return EPG.look.marks[q.id] ?? { look: markOf(s, EPG.quests), splat: s.splats.length > 0 };
};

//Get a new bend that's different from the old one
function newBend(old) {
  for (;;) {
    const wave = Math.random() * Math.PI * 2, much = Math.sin(wave + .5);
    if (Math.abs(much) > .45 && (old === undefined || Math.abs(much - Math.sin(old + .5)) > .3)) return wave;
  }
}
const allBends = (quests = EPG.quests) => Object.fromEntries(quests.quests.flatMap(q => [...q.lineTargets, ...(q.lineEnd ? [''] : [])].map(t => q.id + '>' + t)).map(key => [key, newBend(EPG.look.bends?.[key])]));

function homeOf(id) {
  const q = pictureTree(EPG.quests, INK, false).quests.find(q => q.id === id);
  return [PICTURE.x + q.x * PICTURE.scale, EPG.spots.y - q.y * PICTURE.scale];
}

//Find the closest free spot
function freeSpot(id, x, y) {
  const p = EPG.spots, r = p.quests.find(q => q.id === id).size / 2, solid = p.quests.filter(q => q.id !== id && !q.off).map(q => [q.x, q.y, q.x, q.y, q.size / 2 * 1.15]);
  //Its old spot is always ok
  const [homeX, homeY] = homeOf(id), him = (x, y) => Math.hypot(x - homeX, y - homeY) > 1 && p.figure.some(([a, b]) => Math.hypot(a - x, b - y) < r * .95 + 30);
  if (EPG.look.show.bars) for (const b of p.bars) if (b.value || EPG.look.show.zero) { const c = Math.cos(b.turn) * b.length / 2, s = Math.sin(b.turn) * b.length / 2; solid.push([b.x - c, b.y - s, b.x + c, b.y + s, 65]); }
  const edge = r + 40, inside = (v, a, b) => Math.max(a, Math.min(b, v));
  const free = (x, y) => !him(x, y) && solid.every(([ax, ay, bx, by, room]) => {
    const long = (bx - ax) ** 2 + (by - ay) ** 2, t = long ? inside(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long, 0, 1) : 0;
    return Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t) >= r + room;
  });
  for (let far = 0; far < 3000; far += 8) for (let i = 0, n = Math.max(1, Math.ceil(far / 6)); i < n; i++) {
    const a = i / n * Math.PI * 2, px = inside(x + Math.cos(a) * far, edge, PICTURE.width - edge), py = inside(y + Math.sin(a) * far, edge, p.end - r);
    if (free(px, py)) return [px, py];
  }
}
const moveQuest = (id, x, y, more) => {
  const [px, py] = freeSpot(id, x, y) ?? [x, y];
  return EPG.change({ ...more, moved: { ...EPG.look.moved, [id]: [(px - PICTURE.x) / PICTURE.scale, (EPG.spots.y - py) / PICTURE.scale] } });
};
//If another quest took its spot, get as close as possible.
function putBack(id, more = {}) {
  const [x, y] = homeOf(id), spot = freeSpot(id, x, y), { [id]: _, ...moved } = EPG.look.moved;
  return Math.hypot(spot[0] - x, spot[1] - y) < 1 ? EPG.change({ ...more, moved }) : moveQuest(id, x, y, more);
}
function showQuest(id, on) {
  if (!on) return EPG.change({ off: [...EPG.look.off, id] });
  const q = EPG.spots.quests.find(q => q.id === id);
  return moveQuest(id, q.x, q.y, { off: EPG.look.off.filter(x => x !== id) });
}
const questTouched = () => [EPG.look.marks, EPG.look.moved, EPG.look.off].some(x => Object.keys(x).length);

const ableDot = a => make('button', { className: 'ring', title: say('stat.proficiency'), data: { able: a, near: 'stats' }, aria: { label: say('aloud.proficient', { name: ABILITIES[a.toLowerCase()] }) },
  onclick: () => EPG.change({ proficient: EPG.look.proficient.includes(a) ? EPG.look.proficient.filter(x => x !== a) : [...EPG.look.proficient, a] }) });

const panels = {
  stats: () => [make('p', { className: 'over', textContent: say('stat.proficiency') }), ...Object.keys(EPG.look.scores).map(a => {
    const row = amountRow('stats', a, ABILITIES[a.toLowerCase()], EPG.quests.colors.abilities[a.toLowerCase()]);
    row.prepend(ableDot(a));
    return row;
  })],
  bars: () => EPG.quests.staples.map(b => ({ b, side: b.x < 0 })).sort((a, b) => b.side - a.side).map(({ b }) => amountRow('bars', b.var, b.name.text, b.color)),

  title() {
    const field = (key, name) => {
      const f = make('input', { value: EPG.look.title[key], maxLength: 30, spellcheck: false, data: { title: key }, aria: { label: name } });
      f.oninput = () => EPG.change({ title: { ...EPG.look.title, [key]: f.value } });
      return make('label', { className: 'field' }, make('span', { textContent: name }), f);
    };
    return [amountRow('title', 'level', say('title.level')), field('small', say('title.small')), field('name', say('title.name')),
      make('div', { className: 'picks' }, ...TITLES.map(([small, name]) => make('button', { className: 'text', textContent: `${small} ${name}`.trim(), onclick: () => EPG.change({ title: { small, name } }) })))];
  },

  sheet() {
    const all = EPG.look.stats, set = (i, what) => EPG.change({ stats: EPG.look.stats.map((r, n) => n === i ? { ...r, ...what } : r) });
    const rows = all.map((r, i) => {
      const [name, value] = ['name', 'value'].map(k => {
        const f = make('input', { value: r[k], maxLength: 24, spellcheck: false, data: { stat: i, k }, aria: { label: k === 'name' ? say('aloud.statname', { number: i + 1 }) : say('aloud.statvalue', { name: r.name }) } });
        f.oninput = () => set(i, { [k]: f.value });
        return f;
      });
      return make('div', { className: 'stat' }, name, value, make('button', { className: 'text', textContent: say('remove'), onclick: () => EPG.change({ stats: EPG.look.stats.filter((_, n) => n !== i) }) }));
    });
    if (all.length >= MOST) return rows;
    const add = (name, value) => EPG.change({ stats: [...EPG.look.stats, { name, value }], show: { ...EPG.look.show, sheet: true } });
    const done = questStates(EPG.raw, EPG.quests).filter(q => q.finished).length;
    const more = [...EPG.save.stats, { name: say('stat.quests'), value: `${done}/${EPG.quests.quests.length}` }].filter(s => !all.some(r => r.name === s.name));
    return [...rows, make('p', { className: 'add', textContent: say('sheet.add') }), make('div', { className: 'picks' }, ...more.map(s => make('button', { className: 'text', textContent: s.name, onclick: () => add(s.name, s.value) })),
      make('button', { className: 'text', textContent: say('sheet.own'), onclick: () => {
        add(say('sheet.new'), '1');
        [...document.querySelectorAll('.stat input[data-k=name]')].at(-1).select();
      } }))];
  },

  feats() {
    const set = (i, what) => EPG.change({ feats: EPG.look.feats.map((f, n) => n === i ? { ...f, ...what } : f) });
    const rows = EPG.look.feats.map((f, i) => {
      const name = make('input', { value: f.name, maxLength: 40, spellcheck: false, data: { feat: i }, aria: { label: say('aloud.featname', { number: i + 1 }) } });
      name.oninput = () => set(i, { name: name.value });
      const colors = Object.keys(ABILITIES).map(a => {
        const b = make('button', { title: ABILITIES[a], onclick: () => set(i, { ability: a }), data: { color: i, a }, aria: { label: ABILITIES[a] } });
        b.style.setProperty('--c', EPG.quests.colors.abilities[a]);
        return b;
      });
      return make('div', { className: 'feat' }, name, make('div', { className: 'colors' }, ...colors, make('button', { className: 'text', textContent: say('remove'), onclick: () => EPG.change({ feats: EPG.look.feats.filter((_, n) => n !== i) }) })));
    });
    if (rows.length < MOST) rows.push(make('button', { className: 'text', textContent: say('feats.add'), onclick: () => {
      EPG.change({ feats: [...EPG.look.feats, { name: say('feats.new'), ability: 'str' }], show: { ...EPG.look.show, feats: true } });
      const all = document.querySelectorAll('.feat input');
      all[all.length - 1].select();
    } }));
    return rows;
  },

  dots() {
    const all = EPG.quests.quests, at = all.findIndex(q => q.id === EPG.quest), q = all[at];
    const go = by => { EPG.quest = all.at((at + by) % all.length).id; EPG.refresh(); };
    const looks = { dot: say('quests.dot'), open: say('quests.open'), done: say('quests.done'), ...ABILITIES };
    const choose = Object.keys(looks).map(l => make('button', { data: { look: l }, onclick: () => EPG.change({ marks: { ...EPG.look.marks, [q.id]: { look: l, splat: !!ABILITIES[l] && questMark(q).splat } }, off: EPG.look.off.filter(x => x !== q.id) }) }, questIcon(q, { look: l }), make('span', { textContent: looks[l] })));
    const splat = make('button', { data: { splat: '' }, onclick: () => { const m = questMark(q); EPG.change({ marks: { ...EPG.look.marks, [q.id]: { ...m, splat: !m.splat } } }); } }, make('span', { textContent: say('quests.paint') }));
    const there = make('button', { data: { there: '' }, onclick: () => showQuest(q.id, EPG.look.off.includes(q.id)) }, make('span', { textContent: say('quests.show') }));
    return [
      make('div', { className: 'which' }, make('button', { className: 'arrow left', onclick: () => go(-1), aria: { label: say('aloud.previous') } }), make('strong', { textContent: q.title }), make('button', { className: 'arrow right', onclick: () => go(1), aria: { label: say('aloud.next') } })),
      make('div', { className: 'grid looks' }, ...choose), make('div', { className: 'rings' }, there, splat),
      make('p', { className: 'tip', textContent: say('quests.tip') }),
      make('div', { className: 'picks' }, make('button', { className: 'text', textContent: say('quests.back'), data: { back: 'one' }, onclick: () => putBack(q.id) }),
        make('button', { className: 'text', textContent: say('quests.allback'), data: { back: 'all' }, onclick: () => EPG.change({ moved: {} }) })),
    ];
  },
};

//Two tabs, one for what's in his hand and one for everything else.
function itemsList(el) {
  const icon = i => `items/${i.key}.webp`, name = i => i.name, key = i => i.layer, { on, weapon } = EPG.look;
  if (!el.children.length) {
    const grid = kind => make('div', { className: 'grid items', data: { kind } });
    el.append(
      make('div', { className: 'pair' }, ...['held', 'worn'].map(t => make('button', { textContent: say('items.' + t), data: { items: t }, onclick: () => { EPG.items = t; EPG.refresh(); } })), make('button', { className: 'brief', textContent: say('items.change'), onclick: () => openPanel('items') }), make('button', { className: 'full', textContent: say('done'), onclick: () => openPanel('') })),
      make('div', { className: 'brief now' }, grid('now'), make('p', { textContent: say('items.none') })),
      make('div', { className: 'full', data: { part: 'held' } }, grid('hold')),
      make('div', { className: 'full', data: { part: 'worn' } }, make('div', { className: 'rings' }, make('button', { data: { more: '' }, onclick: () => EPG.carryMore(!EPG.look.more) }, make('span', { textContent: say('items.more') }))),
        ...Object.keys(SLOTS).map(k => make('div', { className: 'slot', data: { slot: k } }, make('h3', {}, make('span', { textContent: say('items.' + k) }), make('span')), grid(k)))));
  }
  if (!EPG.save) return;
  const held = EPG.items === 'held', limits = EPG.limits(), seen = EPG.visible(), grid = kind => el.querySelector(`[data-kind=${kind}]`);
  const about = i => ({ missing: !i.looted, note: i.layer === weapon && !held ? say('items.hand') : on.includes(i.layer) && !seen.includes(i.layer) ? say('items.under') : i.looted ? '' : say('items.missing') });
  const now = EPG.things.filter(i => held ? i.layer === weapon : on.includes(i.layer) && i.layer !== weapon);
  for (const b of el.querySelectorAll('[data-items]')) b.setAttribute('aria-pressed', b.dataset.items === EPG.items);
  for (const p of el.querySelectorAll('[data-part]')) p.hidden = p.dataset.part !== EPG.items;
  choices(grid('now'), now, key, name, () => true, () => openPanel('items'), icon, about);
  grid('now').nextSibling.hidden = now.length > 0;
  choices(grid('hold'), EPG.things.filter(i => i.holds), key, name, i => i.layer === weapon, i => EPG.hold(i.layer), icon, about);
  for (const k in SLOTS) {
    const used = EPG.worn(k).length, part = el.querySelector(`[data-slot=${k}]`);
    part.querySelector('h3').lastChild.textContent = say('items.count', { used, all: limits[k] });
    part.classList.toggle('stuffed', EPG.full === k);
    choices(grid(k), EPG.things.filter(i => EPG.kind(i.layer) === k), key, name, i => on.includes(i.layer), i => EPG.wear(i), icon, about);
  }
  el.querySelector('[data-more]').setAttribute('aria-pressed', EPG.look.more);
}

const resets = { title: ['level', 'title'], stats: ['scores', 'proficient'], sheet: ['stats'], feats: ['feats'], bars: ['bars'] };
function reset() {
  const was = saveLook(EPG.raw, EPG.save, EPG.quests), kind = EPG.edit;
  if (kind === 'dots') { const { [EPG.quest]: _, ...marks } = EPG.look.marks; return putBack(EPG.quest, { marks, off: EPG.look.off.filter(x => x !== EPG.quest) }); }
  EPG.panelKey = '';
  EPG.change(Object.fromEntries(resets[kind].map(k => [k, was[k]])));
}

EPG.lists.edit = el => {
  const kind = EPG.edit;
  document.body.dataset.edit = kind;
  if (!kind || kind === 'items' || !EPG.save) { el.replaceChildren(); EPG.panelKey = ''; return; }
  //Only rebuild if the rows have changed
  const key = JSON.stringify([kind, EPG.file?.name, kind === 'dots' && [EPG.quest, EPG.look.cloth], kind === 'feats' && EPG.look.feats.length, kind === 'sheet' && EPG.look.stats.map((_, i) => i)]);
  if (key !== EPG.panelKey) {
    const again = document.activeElement?.closest('.which') && document.activeElement.getAttribute('aria-label');
    EPG.panelKey = key;
    el.className = 'panel ' + kind;
    el.replaceChildren(make('div', { className: 'head' }, make('h2', { textContent: panelName(kind) }), make('button', { className: 'line', textContent: say('done'), onclick: () => openPanel('') })), ...panels[kind](), make('button', { className: 'text', textContent: say(kind === 'dots' ? 'quests.undo' : 'undo'), onclick: reset }),
      ...(kind === 'dots' ? [make('button', { className: 'text', textContent: say('quests.allundo'), data: { all: '' }, onclick: () => EPG.change({ marks: {}, moved: {}, off: [] }) })] : []));
    if (again) el.querySelector(`[aria-label="${again}"]`)?.focus();
  }
  for (const f of el.querySelectorAll('input[data-kind]')) if (f !== document.activeElement) f.value = amount.get(f.dataset.kind, f.dataset.id);
  for (const f of el.querySelectorAll('[data-title]')) if (f !== document.activeElement) f.value = EPG.look.title[f.dataset.title];
  for (const b of el.querySelectorAll('[data-able]')) b.setAttribute('aria-pressed', EPG.look.proficient.includes(b.dataset.able));
  for (const b of el.querySelectorAll('[data-color]')) b.setAttribute('aria-pressed', EPG.look.feats[b.dataset.color]?.ability === b.dataset.a);
  if (kind === 'dots') {
    const m = questMark(EPG.quests.quests.find(q => q.id === EPG.quest)), splat = el.querySelector('[data-splat]');
    for (const b of el.querySelectorAll('[data-look]')) b.setAttribute('aria-pressed', b.dataset.look === m.look);
    el.querySelector('[data-there]').setAttribute('aria-pressed', !EPG.look.off.includes(EPG.quest));
    el.querySelector('[data-back=one]').disabled = !EPG.look.moved[EPG.quest];
    el.querySelector('[data-back=all]').disabled = !Object.keys(EPG.look.moved).length;
    el.querySelector('[data-all]').hidden = !questTouched();
    splat.setAttribute('aria-pressed', !!m.splat);
    splat.disabled = !ABILITIES[m.look];
  }
};

function openPanel(kind, id) {
  EPG.edit = kind;
  if (kind) EPG.tab = kind === 'items' ? 'gear' : 'show';
  if (id) EPG.quest = id;
  if (kind === 'dots') EPG.quest ??= 'Q_TeaShop';
  EPG.refresh();
  if (kind) document.querySelector('.scroll').scrollTop = document.querySelector('.right').scrollTop = 0;
}

//The buttons on top of the picture. Keep them between drawings.
const pieces = new Map();
function putSpots() {
  const p = EPG.spots, used = new Set(), show = EPG.look.show, pc = (v, of) => v / of * 100 + '%';
  if (!p || EPG.step !== 'picture') return;
  const put = (key, build, x, y, w, h) => {
    if (!pieces.has(key)) { const el = build(); pieces.set(key, el); layer.append(el); }
    const el = pieces.get(key);
    used.add(key);
    Object.assign(el.style, { left: pc(x, PICTURE.width), top: pc(y, PICTURE.height), width: pc(w, PICTURE.width), height: pc(h, PICTURE.height) });
    return el;
  };
  const block = (key, kind, a, to) => put(key, () => make('button', { className: 'block', data: { near: kind }, onclick: () => { openPanel(kind); if (to) document.querySelector(to)?.focus(); }, aria: { label: say('aloud.change', { name: panelName(kind) }) } }), a.x, a.y, a.width, a.height);
  putLines(p.lines);
  if (p.title) block('title', 'title', p.title);
  if (p.scores.length) {
    const [first, last] = [p.scores[0], p.scores.at(-1)];
    put('scores', () => make('div', { className: 'area', data: { near: 'stats' } }), first.x, first.y - 60, last.x + last.width - first.x, 350);
    for (const { a, dot: [dx, dy], ...s } of p.scores) {
      const name = ABILITIES[a.toLowerCase()];
      block('score ' + a, 'stats', s);
      put('able ' + a, () => ableDot(a), dx - 45, dy - 45, 90, 90).setAttribute('aria-pressed', EPG.look.proficient.includes(a));
      put('up ' + a, () => arrow('stats', a, name, 1, 'up'), s.x + 60, s.y - 46, 290, 91);
      put('down ' + a, () => arrow('stats', a, name, -1, 'down'), s.x + 60, s.y + 170, 290, 90);
    }
  }
  if (show.bars) {
    for (const left of [true, false]) {
      const all = p.bars.filter(b => b.left === left), x = Math.min(...all.map(b => b.x)) - 320, y = Math.min(...all.map(b => b.y)) - 130;
      put('area ' + left, () => make('div', { className: 'area', data: { near: 'bars' } }), x, y, Math.max(...all.map(b => b.x)) + 320 - x, Math.max(...all.map(b => b.y)) + 60 - y);
    }
    for (const b of p.bars) {
      const tilt = (el, along) => {
        el.style.left = pc(b.x + along * Math.cos(b.turn) + 24 * Math.sin(b.turn), PICTURE.width);
        el.style.top = pc(b.y + along * Math.sin(b.turn) - 24 * Math.cos(b.turn), PICTURE.height);
        el.style.transform = `translate(-50%, -50%) rotate(${b.turn}rad)`;
        el.classList.toggle('empty', !b.value && !show.zero);
      };
      tilt(put('bar ' + b.var, () => make('button', { className: 'block', data: { near: 'bars' }, onclick: () => openPanel('bars'), aria: { label: say('aloud.change', { name: b.name }) } }), 0, 0, b.length, 64), 0);
      if (!b.value && !show.zero) { const z = put('zero ' + b.var, () => make('span', { className: 'zero', textContent: b.name }), 0, 0, b.length, 50); z.style.textAlign = b.left ? 'left' : 'right'; tilt(z, 0); }
      //Between the bar and the quests, so it doesn't cover a name.
      const past = (b.left ? 1 : -1) * (b.length / 2 + 62);
      tilt(put('less ' + b.var, () => arrow('bars', b.var, b.name, -1, 'left'), 0, 0, 60, 74), past - 30);
      tilt(put('more ' + b.var, () => arrow('bars', b.var, b.name, 1, 'right'), 0, 0, 60, 74), past + 30);
    }
  }
  for (const f of p.stats) block('stat ' + f.i, 'sheet', f, `[data-stat="${f.i}"][data-k=value]`);
  for (const f of p.feats) block('feat ' + f.i, 'feats', f, `[data-feat="${f.i}"]`);
  const open = EPG.edit === 'dots' && EPG.quest;
  for (const q of p.quests) {
    const size = Math.max(q.size, 110), el = put(q.id, () => make('button', { className: 'quest', title: q.title, data: { quest: q.id }, onclick: () => { if (!pull?.far) openPanel('dots', q.id); }, aria: { label: q.title } }), q.x - size / 2, q.y - size / 2, size, size);
    el.setAttribute('aria-pressed', q.id === open);
    el.classList.toggle('gone', q.off);
  }
  for (const [key, el] of pieces) if (!used.has(key)) { el.remove(); pieces.delete(key); }
}

//Invisible lines that are easier to click
const wires = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
wires.setAttribute('viewBox', `0 0 ${PICTURE.width} ${PICTURE.height}`);
wires.setAttribute('aria-hidden', 'true');
layer.prepend(wires);
function putLines(lines) {
  while (wires.children.length > lines.length) wires.lastChild.remove();
  lines.forEach((l, i) => {
    const el = wires.children[i] ?? wires.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'polyline'));
    el.dataset.line = l.key;
    el.setAttribute('points', l.points.map(p => p.map(Math.round).join()).join(' '));
  });
}

//Don't start dragging right away, since you always slip a little.
let pull = null;
layer.addEventListener('pointerdown', e => {
  const b = e.target.closest('.quest');
  pull = null;
  if (!b || e.button || b.classList.contains('gone')) return;
  const q = EPG.spots.quests.find(q => q.id === b.dataset.quest), k = PICTURE.width / layer.clientWidth;
  pull = { id: q.id, el: b, pointer: e.pointerId, x: e.clientX, y: e.clientY, dx: q.x - e.clientX * k, dy: q.y - e.clientY * k, k, slack: e.pointerType === 'mouse' ? 8 : 14, far: false };
  b.setPointerCapture(e.pointerId);
});
layer.addEventListener('pointermove', async e => {
  const m = pull;
  if (!m || m.done || e.pointerId !== m.pointer || !m.far && Math.hypot(e.clientX - m.x, e.clientY - m.y) < m.slack) return;
  m.far = true;
  m.el.dataset.held = '';
  m.to = [e.clientX * m.k + m.dx, e.clientY * m.k + m.dy];
  if (m.busy) return;
  m.busy = true;
  while (m.to) { const to = m.to; m.to = null; await moveQuest(m.id, ...to); }
  m.busy = false;
});
for (const end of ['pointerup', 'pointercancel']) layer.addEventListener(end, () => { if (pull) { pull.done = true; delete pull.el.dataset.held; } });
layer.addEventListener('keydown', e => {
  const id = e.target.dataset?.quest, by = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
  if (!id || !by) return;
  e.preventDefault();
  const q = EPG.spots.quests.find(q => q.id === id);
  moveQuest(id, q.x + by[0], q.y + by[1]);
});

//Fingers are big, so take the closest quest.
layer.addEventListener('click', e => {
  if (!EPG.spots) return;
  const line = e.target.dataset?.line;
  if (e.target !== layer && e.target !== wires && line === undefined) return;
  const box = layer.getBoundingClientRect(), k = box.width / PICTURE.width;
  const [far, q] = EPG.spots.quests.map(q => [Math.hypot(box.left + q.x * k - e.clientX, box.top + q.y * k - e.clientY), q]).sort((a, b) => a[0] - b[0])[0];
  if (far < (line === undefined ? 26 : 16)) openPanel('dots', q.id);
  else if (line !== undefined) EPG.change({ bends: { ...EPG.look.bends, [line]: newBend(EPG.look.bends[line]) } });
});
addEventListener('keydown', e => { if (e.key === 'Escape' && EPG.edit) openPanel(''); });
EPG.on(putSpots);
