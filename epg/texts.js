//All the text on the page is in texts.txt. Load this first.
let texts = {};

function readTexts(file) {
  const lines = file.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.includes('=') && !l.startsWith('#'));
  texts = Object.fromEntries(lines.map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]));
}

const say = (key, fill = {}) => (texts[key] ?? key).replace(/\{(\w+)\}/g, (all, k) => fill[k] ?? all);
//Errors that the player can fix
const told = key => Object.assign(new Error(say(key)), { told: true });

const textsReady = typeof document === 'undefined' ? null : fetch(new URL('texts.txt', document.currentScript.src), { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error('Could not load texts.txt.'); return r.text(); }).then(readTexts);

//Put the text in index.html
function sayPage() {
  document.title = say('page.title');
  for (const el of document.querySelectorAll('[data-say]')) {
    const [before, link, after] = say(el.dataset.say).split(/\[(.*?)\]/);
    el.textContent = before;
    if (link) el.append(Object.assign(document.createElement('a'), { textContent: link, href: el.dataset.link, target: '_blank', rel: 'noopener' }), after);
  }
  for (const el of document.querySelectorAll('[data-aloud]')) el.setAttribute('aria-label', say(el.dataset.aloud));
}
