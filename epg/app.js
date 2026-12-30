//Runs the page. data-act is what the button does, data-on is which steps it shows on.
const FOLDER = String.raw`%USERPROFILE%\AppData\LocalLow\Christoffer Bodegard\Esoteric Ebb\SaveFiles`;
const DECK = '~/.local/share/Steam/steamapps/compatdata/2057760/pfx/drive_c/users/steamuser/AppData/LocalLow/Christoffer Bodegard/Esoteric Ebb/SaveFiles';
const artUrl = new URL('art/', document.currentScript.src);
const shown = document.getElementById('shown');

const EPG = {
  step: 'start', error: '', note: '', file: null, save: null, raw: null, saves: [], poses: [], things: [], tab: 'pose', edit: '', items: 'worn', full: '', quest: null, spots: null, making: false,
  look: { pose: null, weapon: '', style: 'fill', on: [], more: false, show: SHOW, cloth: 'black' },
  drawn: null, blob: null, listeners: [],

  on(f) { this.listeners.push(f); },

  //start, find, saves, reading, picture, error
  go(step) {
    const before = this.step;
    this.step = step;
    this.refresh(before);
  },

  refresh(before = this.step) {
    Object.assign(document.body.dataset, { step: this.step, tab: this.tab });
    document.documentElement.dataset.cloth = this.look.cloth;
    document.querySelector('meta[name=theme-color]').content = CLOTHS[this.look.cloth].cloth;
    for (const el of document.querySelectorAll('[data-on]')) el.hidden = !el.dataset.on.split(' ').includes(this.step);
    const words = {
      error: this.error, file: this.file?.name ?? '', folder: FOLDER, deck: say('find.deck', { path: DECK }), note: this.note,
      download: say(this.making ? 'download.busy' : this.blob ? 'download.ready' : 'download'),
    };
    for (const el of document.querySelectorAll('[data-text]')) if (el.textContent !== words[el.dataset.text]) el.textContent = words[el.dataset.text];
    for (const el of document.querySelectorAll('[data-list]')) this.lists[el.dataset.list](el);
    for (const el of document.querySelectorAll('[data-tab]')) if (el !== document.body) el.setAttribute('aria-pressed', el.dataset.tab === this.tab);
    for (const f of this.listeners) f(this, before);
  },

  lists: {
    poses(el) {
      const set = poseSet(EPG.look.style);
      choices(el, EPG.save ? EPG.poses : [], p => set + p.folder + EPG.fits(p), p => say('pose.' + p.folder), p => p.folder === EPG.look.pose, p => EPG.strike(p),
        p => EPG.posePicture(set, p), p => p.weapons.length && !EPG.has(EPG.fits(p)) ? { missing: true, note: say('items.missing') } : {});
    },
    style(el) {
      const now = EPG.poses.find(p => p.folder === EPG.look.pose);
      if (now) choices(el, ['fill', 'line'], s => poseSet(s) + now.folder + EPG.fits(now), s => say('style.' + s), s => s === EPG.look.style, s => EPG.change({ style: s }), s => EPG.posePicture(poseSet(s), now));
    },
    items(el) { itemsList(el); },
    show(el) {
      if (!el.children.length) for (const k in SHOW) el.append(
        make('button', { data: { ring: k }, onclick: () => EPG.show(k) }, make('span', { textContent: say('part.' + k) })),
        k === 'zero' ? make('span') : make('button', { className: 'text', textContent: say(k === 'dots' ? 'edit.dots' : 'edit'), onclick: () => openPanel(k), aria: { label: say('aloud.edit', { name: panelName(k) }) } }));
      if (!el.querySelector('[data-bent]')) el.append(
        make('button', { data: { bent: '' }, onclick: () => EPG.change({ bends: Object.keys(EPG.look.bends).length ? {} : allBends() }) }, make('span', { textContent: say('lines.bent') })),
        make('button', { className: 'text', textContent: say('lines.shuffle'), onclick: () => EPG.change({ bends: allBends() }), aria: { label: say('aloud.shuffle') } }));
      el.querySelector('[data-bent]').setAttribute('aria-pressed', Object.keys(EPG.look.bends ?? {}).length > 0);
      for (const b of el.querySelectorAll('[data-ring]')) b.setAttribute('aria-pressed', EPG.shows(b.dataset.ring));
    },
    cloth(el) {
      choices(el, Object.keys(CLOTHS), k => k, k => say('cloth.' + k), k => k === EPG.look.cloth, k => EPG.change({ cloth: k }), k => CLOTHS[k].cloth);
    },
  },

  //Worn items first, then the bag, then the stuff he never found.
  sortThings(data) {
    const seen = new Set(), rank = i => this.save.layers.includes(i.layer) ? 0 : i.looted ? 1 : 2;
    this.things = Object.entries(data.items).filter(([, i]) => i.layer && !i.after12)
      .map(([key, i]) => ({ key, ...i, looted: this.save.looted.includes(key), holds: i.type === 'Weapon' && data.poses.some(p => p.weapons.includes(i.layer)) }))
      .sort((a, b) => rank(a) - rank(b) || a.holds - b.holds || a.type.localeCompare(b.type) || (a.group ?? '').localeCompare(b.group ?? ''))
      //Two Kattegatts look the same
      .filter(i => !seen.has(i.layer) && seen.add(i.layer));
  },
  //Only show the empty bars if the others are showing
  shows(k) { const { show } = this.look; return show[k] && (k !== 'zero' || show.bars); },
  show(k) { const on = !this.shows(k); this.change({ show: { ...this.look.show, [k]: on, ...(k === 'zero' && on && { bars: true }) } }); },
  posePicture(set, p) { return `poses/${set}/${p.folder}${this.fits(p) && '-' + this.fits(p)}.webp`; },
  has(layer) { return !!this.things.find(i => i.layer === layer)?.looted; },
  //Use the weapon in his hand if it fits the pose, otherwise find another one.
  fits(pose) {
    const { on, weapon } = this.own();
    if (pose.weapons.includes(weapon)) return weapon;
    const can = this.things.filter(i => pose.weapons.includes(i.layer));
    return (can.find(i => on.includes(i.layer)) ?? can[0])?.layer ?? '';
  },

  //If he never found the weapon then it only comes with the pose
  own() {
    const { on, weapon, lent } = this.look;
    if (!lent) return { on, weapon };
    const left = on.filter(l => l !== lent.weapon && l !== lent.out);
    if (lent.out) left.push(lent.out);
    return { on: left, weapon: left.includes(lent.held) ? lent.held : '' };
  },
  strike(pose) {
    const own = this.own(), weapon = this.fits(pose), { out, ...grip } = this.grip(weapon), looted = this.things.find(i => i.layer === weapon)?.looted;
    this.change({ ...grip, pose: pose.folder, lent: weapon && !looted && !own.on.includes(weapon) ? { weapon, out, held: own.weapon } : null });
  },

  kind(layer) { const type = this.things.find(i => i.layer === layer)?.type; return type in SLOTS ? type : 'Misc'; },
  worn(kind) { return this.look.on.filter(l => this.kind(l) === kind); },
  //Changed scores can also open slots
  limits() { return slotLimits(Object.fromEntries(Object.entries(this.save.slotScores).map(([a, n]) => [a, n + this.look.scores[a] - this.save.sheetAbilities[a]]))); },
  isFull(kind) { return !this.look.more && this.worn(kind).length >= this.limits()[kind]; },
  //Only the last helmet or cloak shows, same as in the game.
  visible() { return wornLayers(this.look.on.map(l => this.things.find(i => i.layer === l)).filter(Boolean)); },

  wear({ layer }) {
    const { on, weapon, lent } = this.look, kind = this.kind(layer);
    if (on.includes(layer)) return this.change({ ...(layer === weapon && this.emptyHands()), on: on.filter(l => l !== layer), ...(layer === lent?.weapon && { lent: null }) });
    if (this.isFull(kind)) return this.sayFull(kind);
    this.change({ on: [...on, layer] });
  },

  //Equip what he's holding. If there's no slot, swap it with the old weapon.
  grip(weapon) {
    const { on, weapon: old } = this.own(), weapons = on.filter(l => this.kind(l) === 'Weapon');
    if (!weapon || on.includes(weapon)) return { weapon, on, lent: null };
    const out = !this.look.more && weapons.length >= this.limits().Weapon ? weapons.includes(old) ? old : weapons.at(-1) : undefined;
    return { weapon, on: [...on.filter(l => l !== out), weapon], lent: null, out };
  },
  //Goes away by itself
  sayFull(kind) {
    this.full = kind;
    this.note = say('items.full');
    this.refresh();
    clearTimeout(this.quiet);
    this.quiet = setTimeout(() => { if (this.full) { this.note = this.full = ''; this.refresh(); } }, 4000);
  },
  emptyHands() { return { on: this.own().on, lent: null, weapon: '', pose: this.poses.find(p => p.folder === 'Salute').folder }; },

  hold(weapon) {
    if (weapon === this.look.weapon) return this.change(this.emptyHands());
    const can = p => p.weapons.includes(weapon), now = this.poses.find(p => p.folder === this.look.pose);
    const { out, ...grip } = this.grip(weapon);
    this.change({ ...grip, pose: (can(now) ? now : this.poses.find(can)).folder });
  },

  //Same rules as the game, so the first item stays.
  carryMore(more) {
    if (more) return this.change({ more });
    const left = this.limits(), { on, weapon } = this.look;
    if (on.includes(weapon)) left.Weapon--;
    this.change({ more, on: on.filter(l => l === weapon || left[this.kind(l)]-- > 0) });
  },

  change(what) {
    const before = this.look;
    this.look = { ...this.look, ...what };
    this.blob = null;
    this.note = this.full = '';
    return this.draw().catch(e => {
      console.error(e);
      this.look = before;
      this.note = say('error.load');
      this.refresh();
    });
  },

  wish() {
    return { raw: this.raw, save: this.save, quests: this.quests, icons: this.icons, ...this.look, layers: this.visible().filter(l => l !== this.look.weapon) };
  },

  //Don't let an old drawing replace a newer one
  async draw() {
    const turn = this.drawing = (this.drawing ?? 0) + 1, spots = {};
    this.refresh();
    await document.fonts.load('50px Averia');
    const canvas = document.createElement('canvas'), width = Math.min(1600, Math.max(400, Math.round(frame.clientWidth * devicePixelRatio)));
    await drawPicture(canvas, { ...this.wish(), width, spots });
    if (turn < (this.newest ?? 0)) return;
    this.newest = turn;
    this.spots = spots;
    shown.width = canvas.width;
    shown.height = canvas.height;
    shown.getContext('2d').drawImage(canvas, 0, 0);
    this.refresh();
  },

  async open(file) {
    this.file = file;
    this.save = null;
    this.things = [];
    this.poses = [];
    this.edit = '';
    this.go('reading');
    const started = performance.now(), turn = this.turn = {};
    try {
      const text = await saveText(file), save = await readSave(text), raw = parseSave(text), data = await gameData();
      const quests = await loadQuests();
      this.icons ??= await loadIcons(quests, 'icons/');
      if (turn !== this.turn) return;
      Object.assign(this, { save, raw, poses: data.poses, quests, blob: null, note: '', tab: 'pose', edit: '', panelKey: '' });
      this.sortThings(data);
      const weapon = this.things.find(i => i.holds && save.layers.includes(i.layer))?.layer ?? '', pose = data.poses.find(p => p.weapons.includes(weapon))?.folder ?? 'Thumbs_up';
      this.look = { ...this.look, pose, weapon, lent: null, more: false, on: [...new Set(save.items.map(i => i.layer))].filter(l => this.things.some(i => i.layer === l)), ...saveLook(raw, save, quests), bends: allBends(quests) };
      const limits = this.limits();
      this.look.more = Object.keys(limits).some(k => this.worn(k).length > limits[k]);
      await this.draw();
      //Wait a bit so that you can see the quests light up
      await new Promise(ok => setTimeout(ok, this.readingTime - (performance.now() - started)));
      if (turn === this.turn) this.go('picture');
    } catch (e) {
      if (turn !== this.turn) return;
      console.error(e);
      this.save = this.raw = null;
      this.error = e.told ? e.message : say('error.load');
      this.go('error');
    }
  },

  async download() {
    if (this.making) return;
    const look = this.look, name = `${this.file.name.replace(/\.[^.]*$/, '') || 'Esoteric Ebb'}.png`;
    try {
      if (!this.blob) {
        this.making = true;
        this.note = '';
        this.refresh();
        //Let the button change first
        await new Promise(ok => setTimeout(ok, 40));
        const canvas = document.createElement('canvas');
        await drawPicture(canvas, this.wish());
        const blob = await new Promise(ok => canvas.toBlob(ok));
        canvas.width = canvas.height = 0;
        if (!blob) throw new Error('This browser ran out of memory while drawing.');
        if (look !== this.look) return;
        this.blob = blob;
      }
      if (await hand(this.blob, name)) this.blob = null;
    } catch (e) {
      console.error(e);
      this.note = say('error.save');
    } finally {
      this.making = false;
      this.refresh();
    }
  },

  //Most saves have a screenshot with the same name
  list(files) {
    files = oneFolder(files);
    const shots = new Map(files.filter(f => /\.jpg$/i.test(f.name)).map(f => [f.name.slice(0, -4), f]));
    const saves = files.filter(f => /\.es3$/i.test(f.name) && !/^(settings|strings|___corrupt___)/i.test(f.name));
    if (!saves.length) {
      this.file = null;
      this.error = say('error.empty');
      return this.go('error');
    }
    this.saves = saves.sort((a, b) => b.lastModified - a.lastModified).map(file => ({ file, name: file.name.slice(0, -4).replace(/(\d\d)_(\d\d)/g, '$1:$2'), date: saveDate(file.lastModified), shot: shots.get(file.name.slice(0, -4)) }));
    this.go('saves');
  },

  take(files) {
    files = [...files];
    if (files.length === 1) this.open(files[0]);
    else if (files.length) this.list(files);
  },
};

const poseSet = style => `${CLOTHS[EPG.look.cloth].light ? 'light' : 'dark'}-${style}`;

let questsPromise;
function loadQuests() {
  return questsPromise ??= fetch('quests.json').then(r => { if (!r.ok) throw new Error('Could not load quests.json.'); return r.json(); }).catch(e => { questsPromise = null; throw e; });
}

//Phones have to use the share menu to save the picture
async function hand(blob, name) {
  const file = new File([blob], name, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true; } catch (e) {
      if (e.name === 'NotAllowedError') return false;
      if (e.name === 'AbortError') return true;
      console.error(e);
    }
  }
  const a = document.createElement('a'), url = URL.createObjectURL(blob);
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

//Keep the buttons if nothing changed
function choices(el, list, key, name, chosen, pick, picture, about) {
  const keys = JSON.stringify(list.map(key));
  if (el.dataset.keys !== keys) {
    el.dataset.keys = keys;
    const at = [...el.children].indexOf(document.activeElement);
    el.replaceChildren(...list.map(x => {
      const b = document.createElement('button');
      b.type = 'button';
      if (picture?.(x)[0] === '#') {
        b.append(document.createElement('i'));
        b.firstChild.style.setProperty('--block', picture(x));
      } else if (picture) {
        const img = Object.assign(new Image(), { alt: '' }), at = p => new URL(p.split('/').map(encodeURIComponent).join('/'), artUrl).href;
        //Use the question mark if there's no icon. New icons go in art/items.
        const tries = [picture(x), picture(x).replace(/webp$/, 'png'), 'placeholder.webp'];
        img.onerror = () => { if (!tries.length) return; img.src = at(tries.shift()); img.classList.toggle('none', !tries.length); };
        img.onerror();
        b.append(img);
      }
      b.append(Object.assign(document.createElement('span'), { textContent: name(x) }), document.createElement('small'));
      return b;
    }));
    if (at >= 0) el.children[at]?.focus();
  }
  list.forEach((x, i) => {
    const b = el.children[i], { missing, note = '' } = about?.(x) ?? {};
    b.setAttribute('aria-pressed', !!chosen(x));
    b.classList.toggle('missing', !!missing);
    b.lastChild.textContent = note;
    b.onclick = () => pick(x);
  });
}

//Same date as on the load screen
function saveDate(ms) {
  const d = new Date(ms), two = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}\n${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`;
}

//People can have copies of the folder, so find the real SaveFiles.
function oneFolder(files) {
  const folders = new Map();
  for (const f of files) {
    const path = (f.where ?? f.webkitRelativePath ?? '').split('/').slice(0, -1), key = path.join('/');
    if (!folders.has(key)) folders.set(key, { path, files: [] });
    folders.get(key).files.push(f);
  }
  const some = [...folders.values()].filter(f => f.files.some(x => /\.es3$/i.test(x.name) && !/^(settings|strings)/i.test(x.name)));
  some.sort((a, b) => (b.path.at(-1) === 'SaveFiles') - (a.path.at(-1) === 'SaveFiles') || a.path.length - b.path.length);
  return some[0]?.files ?? [];
}

//Only gives 100 at a time, so keep asking.
async function filesIn(entry) {
  if (entry.isFile) {
    const file = await new Promise((ok, bad) => entry.file(ok, bad));
    file.where = entry.fullPath.slice(1);
    return [file];
  }
  const reader = entry.createReader(), out = [];
  for (;;) {
    const some = await new Promise((ok, bad) => reader.readEntries(ok, bad));
    if (!some.length) return out;
    for (const e of some) out.push(...await filesIn(e));
  }
}

function input(folder) {
  const i = document.createElement('input');
  i.type = 'file';
  //Otherwise phones gray out the saves
  if (folder) i.webkitdirectory = true; else if (matchMedia('(pointer: fine)').matches) i.accept = '.es3';
  i.hidden = true;
  i.onchange = () => { if (folder) EPG.list([...i.files]); else EPG.take(i.files); i.value = ''; };
  document.body.append(i);
  return i;
}

function startPage({ readingTime }) {
  EPG.readingTime = readingTime;
  const file = input(false), folder = input(true);
  const acts = {
    file: () => file.click(),
    find: () => EPG.go('find'),
    //Copy the path, so that you can paste it in the window.
    folder: () => { navigator.clipboard?.writeText(FOLDER).catch(() => {}); folder.click(); },
    start: () => EPG.go('start'),
    back: () => EPG.go(EPG.saves.length ? 'saves' : 'start'),
    download: () => EPG.download(),
    tab: b => { EPG.tab = b.dataset.tab; EPG.edit = ''; EPG.refresh(); document.querySelector('.scroll').scrollTop = 0; },
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b) acts[b.dataset.act](b);
  });
  //So that you don't drag the picture by accident
  addEventListener('dragstart', e => e.preventDefault());
  //You can drop the save anywhere on the page
  let inside = 0;
  addEventListener('dragenter', e => { e.preventDefault(); inside++; document.body.dataset.drag = ''; });
  addEventListener('dragleave', () => { if (!--inside) delete document.body.dataset.drag; });
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', async e => {
    e.preventDefault();
    inside = 0;
    delete document.body.dataset.drag;
    const entries = [...e.dataTransfer.items].map(i => i.webkitGetAsEntry?.()).filter(Boolean), files = [...e.dataTransfer.files];
    if (entries.some(x => x.isDirectory)) EPG.list((await Promise.all(entries.map(filesIn))).flat());
    else EPG.take(files);
  });
  let later;
  addEventListener('resize', () => { EPG.refresh(); clearTimeout(later); later = setTimeout(() => { if (EPG.save) EPG.draw().catch(console.error); }, 200); });
  EPG.refresh();
}
