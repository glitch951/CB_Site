//Reads an Esoteric Ebb save
const saveScript = typeof document === 'undefined' ? '' : document.currentScript.src;
let gameDataPromise;

//Used by cleric.js too, so only get it once.
function gameData() {
  gameDataPromise ??= fetch(new URL('gamedata.json', saveScript)).then(r => {
    if (!r.ok) throw new Error('Could not load gamedata.json.');
    return r.json();
  });
  return gameDataPromise;
}

//Easy Save can also use gzip, so support that too.
async function saveText(source) {
  if (typeof source === 'string') return source;
  let blob = new Blob([source]);
  const start = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  if (start[0] === 0x1f && start[1] === 0x8b) blob = new Response(blob.stream().pipeThrough(new DecompressionStream('gzip')));
  return blob.text();
}

//Some old saves have extra commas and NaN, so fix those.
function parseSave(text) {
  text = text.replace(/^\uFEFF/, '');
  try { return JSON.parse(text); } catch {}
  const fixed = text.replace(/"(?:\\.|[^"\\])*"|,(?=\s*[}\]])|-?Infinity|NaN/g, m => m[0] === '"' ? m : m === ',' ? '' : 'null');
  try { return JSON.parse(fixed); } catch {
    throw told(/^\s*\{/.test(text) && text.includes('"__type"') ? 'error.damaged' : 'error.wrong');
  }
}

//Same as PC.UpdateEquipmentVisuals. The last item is the one that shows.
function wornLayers(items) {
  let worn = [];
  for (const { layer, group } of items) {
    if (!layer) continue;
    worn = worn.filter(w => w.layer !== layer && !(group && w.group === group));
    worn.push({ layer, group });
  }
  return worn.map(w => w.layer);
}

//Same number as on the character sheet (base, equipment, potions and boons)
function sheetAbilities(base, equipped, feats, storyIndex) {
  const has = key => storyIndex(key) === 1 && feats.some(f => f.key === key);
  const booster = { Head: 'FEAT_DEFEND', Spellbook: 'FEAT_PRINT', Weapon: 'FEAT_FORCE', Misc: 'FEAT_LEYLINE', KeyItem: 'FEAT_LEYLINE' };
  const total = { ...base };
  for (const { type, mods = [] } of equipped) for (const [ability, amount] of mods) {
    total[ability] += amount + (has(booster[type]) ? (amount > 0 ? 1 : -1) : 0);
  }
  for (const ability in total) {
    const potion = storyIndex('AS_INCREASE_' + ability.toLowerCase());
    total[ability] += potion + (potion && has('FEAT_MILL') ? 1 : 0) + storyIndex('BOON_AS_BONUS_' + ability.toLowerCase());
  }
  return total;
}

//How many slots he has. First number is what everyone has, then one more for each score.
const SLOTS = {
  Head: [1, { STR: 20 }, { STR: 40 }, { STR: 45 }, { STR: 50 }, { STR: 55 }, { STR: 60 }],
  Weapon: [1, { STR: 15, DEX: 20 }],
  Misc: [3, { STR: 20, CHA: 20 }, { STR: 30, WIS: 20 }, { STR: 35, CON: 20 }],
};
function slotLimits(scores) {
  return Object.fromEntries(Object.entries(SLOTS).map(([kind, [free, ...more]]) => [kind, free + more.filter(m => Object.keys(m).some(a => scores[a] >= m[a])).length]));
}

//Same as SheetUI.SetupClassName
function sheetTitle(story) {
  const praised = ['QP3', 'QP4', 'QP6'].some(q => story(q + '_Philogynistic') === 1);
  return [
    { small: story('CLERIC') >= 15 ? 'The' : '', name: 'Cleric' }, { small: story('TRIFLE') >= 15 ? 'Dick-Ass' : '', name: 'Rogue' },
    { small: story('ARCANIST') >= 15 ? 'Arcanist' : '', name: 'Wizard' }, { small: story('NatureLove') >= 8 ? 'Nature Loving' : '', name: 'Druid' },
    { small: story('DEATHSAVINGTHROWS') >= 20 ? 'Death-Defying' : '', name: 'Barbarian' }, { small: praised ? 'Philogynistic' : story('APOLITICAL') === 15 ? 'Apolitical' : '', name: 'Bard' },
  ][story('ClassIndex')] ?? { small: '', name: 'Cleric' };
}

//The rows on the character sheet, plus a few more. Old saves don't have all of them.
function sheetStats(get, story) {
  const max = get('PCMAXHP'), tired = story('EXHAUSTION'), of = (a, b) => get(b) === null ? null : `${get(a)}/${get(b)}`;
  const crowns = get('PCItems', []).find(i => i?.itemName === 'Crowns')?.Amount;
  const rows = {
    hp: tired > 0 && max !== null ? `${get('PCHP')}/${Math.ceil(max * (10 - tired) / 10)}(${max})` : of('PCHP', 'PCMAXHP'),
    dice: of('PCHD', 'PCMAXHD'), proficiency: get('PRO') === null ? null : '+' + get('PRO'), xp: get('EXP'),
    day: get('Day'), crowns: crowns ?? null, channel: of('PCCD', 'PCMAXCD'), exhaustion: tired || null,
  };
  return Object.entries(rows).filter(([, v]) => v !== null).map(([id, value]) => ({ name: say('stat.' + id), value: String(value) }));
}

async function readSave(source, { after12 = false, data } = {}) {
  data ??= await gameData();
  const save = parseSave(await saveText(source));
  const get = (key, missing = null) => save?.[key]?.value ?? missing;
  if (get('FontSize') !== null || get('GodhoodAchieved') !== null) throw told('error.settings');
  if (get('EquippedItems') === null && get('STR') === null) throw told('error.wrong');

  const unknown = [];
  const find = (key, table) => get(key, []).flatMap(raw => {
    const name = String(raw).normalize('NFC');
    if (Object.hasOwn(table, name)) return [{ key: name, ...table[name] }];
    unknown.push(name);
    return [];
  });
  const allItems = find('EquippedItems', data.items), allFeats = find('EquippedFeats', data.feats);
  const allowed = thing => after12 || !thing.after12;
  const equipped = allItems.filter(allowed), items = [...new Map(equipped.map(i => [i.key, i])).values()];
  const names = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
  const abilities = Object.fromEntries(names.map(a => [a, get(a)]));
  const list = get('StoryVariables', []), story = id => list.find(v => v?.ID?.toLowerCase() === id.toLowerCase())?.Index ?? 0;

  return {
    level: get('LVL'),
    day: get('Day'),
    version: get('Version'),
    name: null,
    abilities,
    slotScores: Object.fromEntries(names.map(a => [a, abilities[a] + story('AS_INCREASE_' + a)])),
    sheetAbilities: sheetAbilities(abilities, allItems, allFeats, story),
    story,
    title: sheetTitle(story),
    stats: sheetStats(get, story),
    proficiency: get('PRO', 2),
    proficiencies: names.filter(a => get(a + 'PROF') === true),
    feats: allFeats.filter(allowed).map(({ name, ability }) => ({ name, ability })),
    items: items.map(({ name, type, layer = null, key }) => ({ name, type, layer, key })),
    layers: wornLayers(equipped),
    weapons: items.filter(i => i.type === 'Weapon' && data.poses.some(p => p.weapons.includes(i.layer))).map(({ name, layer }) => ({ name, layer })),
    //Everything he has picked up
    looted: [...new Set([...items.map(i => i.key), ...get('PCItems', []).map(i => String(i?.itemName).normalize('NFC'))])],
    unknown,
  };
}
