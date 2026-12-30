//FAQ page for Esoteric Ebb. All the text is in faq.txt.

(function () {
  'use strict';
  if (window.__eeFaq) return;
  window.__eeFaq = true;

  var OPTS = {
    source:  'https://glitch951.github.io/CB_Site/faq.txt',
    heading: 'FAQ',

    font:     "'Averia Serif Libre'",
    fontHref: 'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,300;0,400;0,700;1,400&display=swap',

    cacheBust: 5,      //Minutes until changes show up
    single:    false   //If true, only one can be open.
  };

  var GREEN  = '#DAE5CF';
  var ORANGE = '#DB5B2C';
  var BRIGHT = '#FBF8E5';
  var BLACK  = '#020E16';

  function font() {
    if (!OPTS.fontHref || document.getElementById('ee-faq-font')) return;
    var l = document.createElement('link');
    l.id = 'ee-faq-font';
    l.rel = 'stylesheet';
    l.href = OPTS.fontHref;
    document.head.appendChild(l);
  }

  //Same scraggly lines as on suddensnail.com. A couple of versions so that they don't look the same.
  function filters() {
    if (document.getElementById('ee-faq-lines')) return;
    var defs = '';
    for (var i = 0; i < 5; i++) {
      defs += '<filter id="ee-faq-line-' + i + '" x="-5%" y="-15%" width="110%" height="130%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="' + (0.022 + (i * 0.0071) % 0.02).toFixed(4) + '" numOctaves="' + (1 + i % 2) + '" seed="' + (i * 7 + 3) + '" result="n"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + (5 + (i * 1.3) % 3).toFixed(1) + '" xChannelSelector="R" yChannelSelector="G"/></filter>';
    }
    document.body.insertAdjacentHTML('beforeend', '<svg id="ee-faq-lines" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + defs + '</defs></svg>');
  }

  function styles() {
    var s = document.createElement('style');
    s.id = 'ee-faq-css';
    s.textContent = `
@font-face{font-family:'EE Ebberia'; src:url(https://glitch951.github.io/CB_Site/ost/Ebberia-Bold.woff); font-weight:700; font-display:swap}
#ee-faq,#ee-faq *{box-sizing:border-box; font-family:${OPTS.font},Georgia,serif; letter-spacing:normal}
#ee-faq{
  max-width:820px; margin:0 auto; text-align:left; color:${BRIGHT}; font-size:18px; line-height:1.62;
  padding:0 clamp(14px,4vw,24px) clamp(30px,6vw,70px);
}
#ee-faq .ee-faq-title,#ee-faq .ee-faq-panel-title,#ee-faq .ee-faq-cat{font-family:'EE Ebberia',${OPTS.font},serif; font-variant:small-caps; font-weight:400}
#ee-faq .ee-faq-title{margin:0 0 .3em; color:${GREEN}; font-size:clamp(38px,4.5vw,54px); line-height:1.04}
.ee-faq-intro{margin:0 0 clamp(26px,4vw,44px); color:${GREEN}}
.ee-faq-intro p{margin:0}
/*Seperate layer, so that the text doesn't get scraggly.*/
.ee-faq-panel,.ee-q-btn,.ee-a-inner{position:relative; isolation:isolate; --ink:${GREEN}}
.ee-faq-panel::before,.ee-q-btn::before,.ee-a-inner::before{
  content:""; position:absolute; z-index:-1; inset:2px; border:3px solid var(--ink); border-radius:14px;
  filter:url(#ee-faq-line-0); pointer-events:none;
}

.ee-faq-panel{
  --ink:${ORANGE};
  padding:1.1em 1.3em 1.2em; margin:0 0 clamp(26px,4vw,42px);
}
#ee-faq .ee-faq-panel-title{margin:0 0 .4em; color:${ORANGE}; font-size:27px; line-height:1.15; text-transform:lowercase}
.ee-faq-panel-title::first-letter{text-transform:uppercase}
.ee-faq-panel-body > *{margin:0 0 .85em}
.ee-faq-panel-body > *:last-child{margin-bottom:0}
.ee-faq-panel-body li{margin-bottom:.5em}
.ee-faq-panel-body li:last-child{margin-bottom:0}

#ee-faq .ee-faq-cat{margin:clamp(34px,4vw,52px) 0 .5em; color:${ORANGE}; font-size:34px; line-height:1.1}
#ee-faq .ee-faq-cat:first-of-type{margin-top:0}

.ee-q{margin-bottom:10px}

#ee-faq .ee-q-btn{
  width:100%; display:flex; align-items:center; gap:16px; text-align:left; cursor:pointer;
  padding:.8em 1.1em; background:none; color:${GREEN};
  border:0;
  font-size:18px; line-height:1.45; transition:none;
}
#ee-faq .ee-q:nth-of-type(4n+1) .ee-q-btn::before{filter:url(#ee-faq-line-1)}
#ee-faq .ee-q:nth-of-type(4n+2) .ee-q-btn::before{filter:url(#ee-faq-line-2)}
#ee-faq .ee-q:nth-of-type(4n+3) .ee-q-btn::before{filter:url(#ee-faq-line-3)}
#ee-faq .ee-q .ee-q-btn:hover{color:${ORANGE}; --ink:${ORANGE}}
#ee-faq .ee-q-btn:focus-visible{outline:2px solid ${GREEN}; outline-offset:3px}
/*Green when it's open*/
#ee-faq .ee-q.is-open .ee-q-btn{color:${BLACK}; --ink:${GREEN}}
#ee-faq .ee-q.is-open .ee-q-btn::before{background:${GREEN}}
.ee-q-text{flex:1}

/*Plus and minus*/
.ee-q-mark{position:relative; flex:0 0 auto; width:14px; height:14px}
.ee-q-mark::before,.ee-q-mark::after{
  content:""; position:absolute; left:0; top:6px; width:14px; height:2px; border-radius:1px;
  background:currentColor;
}
.ee-q-mark::after{transform:rotate(90deg); transition:transform .25s ease}
.ee-q.is-open .ee-q-mark::after{transform:rotate(0deg)}

.ee-a{height:0; overflow:hidden; transition:height .35s ease}
.ee-a-pad{padding:8px 0 0 clamp(0px,2.4vw,34px)}
.ee-a-inner{padding:1em 1.2em}
#ee-faq .ee-a-inner::before{filter:url(#ee-faq-line-4)}
.ee-a-inner > *{margin:0 0 .85em}
.ee-a-inner > *:last-child{margin-bottom:0}
/*Carrd removes the bullets, so draw them here.*/
.ee-a-inner ul,.ee-faq-panel-body ul{list-style:none; padding-left:0; margin-left:0}
.ee-a-inner li,.ee-faq-panel-body li{position:relative; padding-left:1.3em}
.ee-a-inner li::before,.ee-faq-panel-body li::before{
  content:"\\2022"; position:absolute; left:.25em; top:0;
  color:${ORANGE}; font-size:1.05em; line-height:inherit;
}
#ee-faq a{color:${ORANGE}; text-decoration:underline 1px; text-underline-offset:4px}
#ee-faq a:hover{color:#E93C3C}
.ee-a-inner strong,.ee-faq-panel-body strong{color:inherit}

/*The back button*/
#faq-section .buttons-component a{position:relative; isolation:isolate; --ink:${GREEN}; border:0 !important; border-radius:0 !important; background:none !important; color:${GREEN} !important}
#faq-section .buttons-component a::before{content:""; position:absolute; z-index:-1; inset:2px; border:3px solid var(--ink); border-radius:14px; filter:url(#ee-faq-line-3); pointer-events:none}
#faq-section .buttons-component a:hover{--ink:${ORANGE}; color:${ORANGE} !important}
#faq-section .buttons-component .label{font:400 24px/1 'EE Ebberia',${OPTS.font},serif; font-variant:small-caps; text-transform:none; letter-spacing:normal}

/*Empty boxes while it's loading*/
.ee-sk{animation:ee-sk-pulse 1.5s ease-in-out infinite}
@keyframes ee-sk-pulse{0%,100%{opacity:.30}50%{opacity:.60}}
.ee-sk-bar{display:block; background:rgba(218,229,207,.16)}
.ee-sk-cat{width:210px; height:16px; margin:2.4em 0 1.2em}
.ee-sk-q{height:3.4em; border:3px solid ${GREEN}; border-radius:14px; filter:url(#ee-faq-line-1); margin-bottom:10px}
@media (prefers-reduced-motion:reduce){ .ee-sk{animation:none; opacity:.4} }

.ee-faq-msg{color:${GREEN}; padding:2em 0}
#ee-faq.is-arriving{opacity:0}
#ee-faq.is-arriving.is-here{opacity:1; transition:opacity .22s ease}
@media (max-width:640px){ #ee-faq,#ee-faq .ee-q-btn{font-size:17px} }
@media (prefers-reduced-motion:reduce){ .ee-a,.ee-q-mark::after{transition:none} }`;
    document.head.appendChild(s);
  }

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function inline(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, txt, href) {
        var ext = /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : '';
        return '<a href="' + href + '"' + ext + '>' + txt + '</a>';
      })
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  }
  function blocks(lines) {
    var out = [], para = [], list = [];
    function flushP() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    function flushL() {
      if (list.length) {
        out.push('<ul>' + list.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</ul>');
        list = [];
      }
    }
    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) { flushP(); flushL(); return; }
      if (/^-\s+/.test(line)) { flushP(); list.push(line.replace(/^-\s+/, '')); return; }
      flushL(); para.push(line);
    });
    flushP(); flushL();
    return out.join('');
  }
  function parse(txt) {
    var intro = [], panels = [], groups = [];
    var cat = null, item = null, panel = null, buf = [], mode = null;

    function flush() {
      if (mode === 'intro') { intro = buf; }
      else if (mode === 'panel' && panel) { panel.body = blocks(buf); panels.push(panel); panel = null; }
      else if (mode === 'item' && item) {
        item.a = blocks(buf);
        if (item.a) cat.items.push(item);
        item = null;
      }
      buf = [];
    }

    txt.replace(/\r/g, '').split('\n').forEach(function (line) {
      var t = line.trim();
      var pm = /^@panel\s+(.*)$/i.exec(t);
      var m2 = /^##\s+(.*)$/.exec(t);
      var m1 = /^#\s+(.*)$/.exec(t);

      if (/^@intro\s*$/i.test(t)) { flush(); mode = 'intro'; return; }
      if (pm) { flush(); mode = 'panel'; panel = { title: pm[1].trim(), body: '' }; return; }
      if (m2) {
        flush();
        if (!cat) { cat = { category: '', items: [] }; groups.push(cat); }
        mode = 'item'; item = { q: inline(m2[1].trim()), a: '' };
        return;
      }
      if (m1) { flush(); cat = { category: m1[1].trim(), items: [] }; groups.push(cat); mode = null; return; }
      if (mode) buf.push(line);
    });
    flush();

    return {
      intro: blocks(intro),
      panels: panels,
      groups: groups.filter(function (g) { return g.items.length; })
    };
  }

  function render(root, data) {
    var html = '<h2 class="ee-faq-title">' + OPTS.heading + '</h2>' +
      (data.intro ? '<div class="ee-faq-intro">' + data.intro + '</div>' : '');

    //Dont use section here, Carrd will hide the wrong page.
    (data.panels || []).forEach(function (p) {
      html += '<div class="ee-faq-panel">' +
        '<h3 class="ee-faq-panel-title">' + esc(p.title) + '</h3>' +
        '<div class="ee-faq-panel-body">' + p.body + '</div>' +
      '</div>';
    });

    data.groups.forEach(function (g, gi) {
      if (g.category) html += '<h3 class="ee-faq-cat">' + esc(g.category) + '</h3>';
      g.items.forEach(function (it, i) {
        var id = 'eeq-' + gi + '-' + i;
        html += '<div class="ee-q">' +
          '<button class="ee-q-btn" aria-expanded="false" aria-controls="' + id + '">' +
            '<span class="ee-q-text">' + it.q + '</span>' +
            '<span class="ee-q-mark" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="ee-a" id="' + id + '"><div class="ee-a-pad">' +
            '<div class="ee-a-inner">' + it.a + '</div>' +
          '</div></div>' +
        '</div>';
      });
    });
    root.innerHTML = html;
  }

  function wire(root) {
    var items = [].slice.call(root.querySelectorAll('.ee-q'));
    function close(q) {
      q.classList.remove('is-open');
      q.querySelector('.ee-q-btn').setAttribute('aria-expanded', 'false');
      q.querySelector('.ee-a').style.height = '0px';
    }
    function open(q) {
      if (OPTS.single) items.forEach(function (o) { if (o !== q && o.classList.contains('is-open')) close(o); });
      q.classList.add('is-open');
      q.querySelector('.ee-q-btn').setAttribute('aria-expanded', 'true');
      q.querySelector('.ee-a').style.height = q.querySelector('.ee-a-pad').offsetHeight + 'px';
    }
    items.forEach(function (q) {
      q.querySelector('.ee-q-btn').addEventListener('click', function () {
        q.classList.contains('is-open') ? close(q) : open(q);
      });
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        items.forEach(function (q) {
          if (q.classList.contains('is-open')) {
            q.querySelector('.ee-a').style.height = q.querySelector('.ee-a-pad').offsetHeight + 'px';
          }
        });
      }, 140);
    }, { passive: true });
  }

  var RUN = 0;

  //The top bar has probably already loaded the text
  function readStore(k) {
    if (window.__eeWarm && window.__eeWarm[k]) return window.__eeWarm[k];
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function writeStore(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function bust(u) {
    if (!OPTS.cacheBust) return u;
    return u + (u.indexOf('?') === -1 ? '?' : '&') + 'v=' + Math.floor(Date.now() / (OPTS.cacheBust * 60000));
  }

  function skeleton(root) {
    var rows = Math.max(6, Math.ceil(window.innerHeight / 90));
    var html = '<div class="ee-sk">' +
      '<span class="ee-sk-bar" style="width:150px;height:46px;margin-bottom:14px"></span>' +
      '<span class="ee-sk-bar" style="width:min(460px,80%);height:13px;margin-bottom:6px"></span>' +
      '<span class="ee-sk-bar ee-sk-cat"></span>';
    for (var i = 0; i < rows; i++) html += '<div class="ee-sk-q"></div>';
    root.innerHTML = html + '</div>';
  }

  function paint(root, txt, animate) {
    var data = parse(txt);
    if (!data.groups.length) return false;
    render(root, data);
    wire(root);
    if (animate) {
      root.classList.add('is-arriving');
      requestAnimationFrame(function () { root.classList.add('is-here'); });
    }
    requestAnimationFrame(function () {
      root.style.minHeight = '';
      writeStore('ee-faq-h', String(root.offsetHeight));
    });
    return true;
  }

  function init() {
    var root = document.getElementById('ee-faq');
    if (!root) return;
    font(); filters(); styles();

    //Use the same height as last time, so that the page doesnt jump.
    var lastH = parseInt(readStore('ee-faq-h') || '0', 10) || 0;
    root.style.minHeight =
      (lastH > 200 ? lastH : Math.round(window.innerHeight * 0.75)) + 'px';

    var token = ++RUN;
    var cached = readStore('ee-faq-txt');
    var painted = false;

    //Show the saved copy first, then check for changes.
    if (cached) painted = paint(root, cached, false);
    if (!painted) skeleton(root);

    fetch(bust(OPTS.source), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (txt) {
        if (token !== RUN) return;
        if (painted && txt === cached) return;  //Nothing has changed
        if (paint(root, txt, !painted)) writeStore('ee-faq-txt', txt);
      })
      .catch(function () {
        if (token !== RUN || painted) return;
        root.style.minHeight = '';
        root.innerHTML = '<p class="ee-faq-msg">The questions could not be loaded. Try again in a moment.</p>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
