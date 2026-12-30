//Get the word from the adress
function pageWord() {
  const path = location.pathname.split('/')[1];
  const host = location.hostname.split('.');
  return (path || (host.length > 2 ? host[0] : 'err')).toLowerCase();
}

//Split at the first : and the last |
function readLines(text) {
  const lines = {};
  for (const row of text.split(/\r?\n/)) {
    const [, word, line, picture] = row.match(/^([^:]+):(.*?)(?:\|([^|]*))?$/) || [];
    if (word) lines[word.trim().toLowerCase()] = { line: line.trim(), picture: (picture || '').trim() };
  }
  return lines;
}

//Use anything else if it's empty
function show(lines) {
  const other = lines['anything else'];
  const mine = Object.hasOwn(lines, pageWord()) ? lines[pageWord()] : other;
  const img = document.querySelector('img');
  const src = name => '/images/' + encodeURIComponent(name);
  img.onerror = () => { img.onerror = null; img.src = src(other.picture); };
  img.src = src(mine.picture || other.picture);
  document.querySelector('p').textContent = mine.line || other.line;
}

fetch('/lines.txt', { cache: 'no-cache' }).then(r => r.text()).then(text => show(readLines(text)));
