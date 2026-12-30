//Collaborators page for Esoteric Ebb. All the text is in collaborators.txt.

(function () {
  'use strict';
  if (window.__eeCollab) return;
  window.__eeCollab = true;

  var OPTS = {
    source:    'https://glitch951.github.io/CB_Site/collaborators.txt',
    imageBase: 'https://glitch951.github.io/CB_Site/images/',
    heading:   'Collaborators',
    sub:       "my so-called 'escargatoire'",

    avatar:    162,
    grow:      1.5,    //How much bigger the picture gets when you click it
    maxWidth:  1120,
    cacheBust: 5,      //Minutes until changes show up

    font:     "'Averia Serif Libre'",
    fontHref: 'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,300;0,400;0,700;1,400&display=swap'
  };

  var GREEN  = '#DAE5CF';
  var ORANGE = '#DB5B2C';
  var BRIGHT = '#FBF8E5';
  var BLACK  = '#020E16';
  var LINE   = '#55635B';

  function font() {
    if (!OPTS.fontHref || document.getElementById('ee-cb-font')) return;
    var l = document.createElement('link');
    l.id = 'ee-cb-font';
    l.rel = 'stylesheet';
    l.href = OPTS.fontHref;
    document.head.appendChild(l);
  }

  //Same scraggly lines as on suddensnail.com. A couple of versions so that they dont look the same.
  function filters() {
    if (document.getElementById('ee-cb-lines')) return;
    var defs = '';
    for (var i = 0; i < 5; i++) {
      defs += '<filter id="ee-cb-line-' + i + '" x="-5%" y="-15%" width="110%" height="130%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="' + (0.022 + (i * 0.0071) % 0.02).toFixed(4) + '" numOctaves="' + (1 + i % 2) + '" seed="' + (i * 7 + 3) + '" result="n"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + (5 + (i * 1.3) % 3).toFixed(1) + '" xChannelSelector="R" yChannelSelector="G"/></filter>';
    }
    document.body.insertAdjacentHTML('beforeend', '<svg id="ee-cb-lines" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + defs + '</defs></svg>');
  }

  function styles() {
    var s = document.createElement('style');
    s.id = 'ee-collab-css';
    s.textContent = `
@font-face{font-family:'EE Ebberia'; src:url(https://glitch951.github.io/CB_Site/ost/Ebberia-Bold.woff); font-weight:700; font-display:swap}
#ee-collab,#ee-collab *{box-sizing:border-box; font-family:${OPTS.font},Georgia,serif; letter-spacing:normal}
#ee-collab{
  max-width:${OPTS.maxWidth}px; margin:0 auto; text-align:left; color:${BRIGHT}; font-size:18px; line-height:1.62;
  padding:0 clamp(14px,4vw,24px) clamp(30px,6vw,70px);
}
#ee-collab .ee-cb-title,#ee-collab .ee-cb-role,#ee-collab .ee-cb-name{font-family:'EE Ebberia',${OPTS.font},serif; font-variant:small-caps; font-weight:400}

.ee-cb-head{margin-bottom:clamp(26px,4vw,44px)}
.ee-cb-sub{font-size:17px; line-height:1.4; color:#AAB6A3; margin-bottom:.3em}
#ee-collab .ee-cb-title{margin:0 0 .35em; color:${GREEN}; font-size:clamp(38px,4.5vw,54px); line-height:1.04}
.ee-cb-intro{max-width:70ch}
.ee-cb-intro > *{margin:0 0 .9em}
.ee-cb-intro > *:last-child{margin-bottom:0}

.ee-cb-rule{border:0; border-top:1px solid ${LINE}; margin:clamp(22px,3vw,34px) 0}

/*The picture is outside the box, with enough space to grow.*/
.ee-cb-row{
  --ink:${GREEN};
  position:relative; cursor:pointer;
  display:grid;
  grid-template-columns:${Math.round(OPTS.avatar * OPTS.grow)}px minmax(0,1fr);
  gap:clamp(14px,1.8vw,22px); align-items:center;
  margin-bottom:16px;
  opacity:0; transform:translateY(14px);
  transition:opacity .8s ease, transform .8s ease;
}
.ee-cb-row.is-in{opacity:1; transform:none}

.ee-cb-ava{
  position:relative; justify-self:center;
  width:${OPTS.avatar}px; height:${OPTS.avatar}px;
  display:grid; place-items:center;
  transition:transform .45s cubic-bezier(.22,.61,.36,1);
  will-change:transform;
}
.ee-cb-ava::after{
  content:""; position:absolute; inset:0; border:3px solid var(--ink); border-radius:50%;
  filter:url(#ee-cb-line-0); pointer-events:none;
}
.ee-cb-ava img{width:90%; height:90%; object-fit:cover; display:block; border-radius:50%}
.ee-cb-row:nth-of-type(4n+1) .ee-cb-ava::after,.ee-cb-row:nth-of-type(4n+1) .ee-cb-box::before{filter:url(#ee-cb-line-1)}
.ee-cb-row:nth-of-type(4n+2) .ee-cb-ava::after,.ee-cb-row:nth-of-type(4n+2) .ee-cb-box::before{filter:url(#ee-cb-line-2)}
.ee-cb-row:nth-of-type(4n+3) .ee-cb-ava::after,.ee-cb-row:nth-of-type(4n+3) .ee-cb-box::before{filter:url(#ee-cb-line-3)}
.ee-cb-ava.is-empty{color:${GREEN}; font-size:1.5em}

#ee-collab .ee-cb-row:hover,#ee-collab .ee-cb-row.is-active{--ink:${ORANGE}}
.ee-cb-row.is-active{z-index:2}
.ee-cb-row.is-active .ee-cb-ava{transform:scale(${OPTS.grow})}

/*Seperate layer, so that the text doesnt get scraggly.*/
.ee-cb-box{position:relative; isolation:isolate; padding:1.15em 1.35em 1.25em}
.ee-cb-box::before{
  content:""; position:absolute; z-index:-1; inset:2px; border:3px solid var(--ink); border-radius:14px;
  filter:url(#ee-cb-line-0); pointer-events:none;
}

#ee-collab .ee-cb-role{font-size:20px; line-height:1.2; color:${ORANGE}; margin-bottom:.15em}
#ee-collab .ee-cb-name{margin:0 0 .4em; color:${GREEN}; font-size:clamp(27px,2.6vw,34px); line-height:1.1}
.ee-cb-body > *{margin:0 0 .85em}
.ee-cb-body > *:last-child{margin-bottom:0}
.ee-cb-body em{font-style:italic}
#ee-collab strong{color:inherit}
.ee-cb-body ul{list-style:none; padding-left:0; margin-left:0}
.ee-cb-body li{position:relative; padding-left:1.3em}
.ee-cb-body li::before{
  content:"\\2022"; position:absolute; left:.25em; top:0; color:${ORANGE};
}
#ee-collab a{color:${ORANGE}; text-decoration:underline 1px; text-underline-offset:4px}
#ee-collab a:hover{color:#E93C3C}

.ee-cb-links{margin-top:.7em; display:flex; flex-wrap:wrap; gap:0 1.4em}

/*The back button*/
#collaborators-section .buttons-component a{position:relative; isolation:isolate; --ink:${GREEN}; border:0 !important; border-radius:0 !important; background:none !important; color:${GREEN} !important}
#collaborators-section .buttons-component a::before{content:""; position:absolute; z-index:-1; inset:2px; border:3px solid var(--ink); border-radius:14px; filter:url(#ee-cb-line-3); pointer-events:none}
#collaborators-section .buttons-component a:hover{--ink:${ORANGE}; color:${ORANGE} !important}
#collaborators-section .buttons-component .label{font:400 24px/1 'EE Ebberia',${OPTS.font},serif; font-variant:small-caps; text-transform:none; letter-spacing:normal}

/*Empty boxes while its loading*/
.ee-sk{animation:ee-sk-pulse 1.5s ease-in-out infinite}
@keyframes ee-sk-pulse{0%,100%{opacity:.30}50%{opacity:.60}}
.ee-sk-bar{display:block; background:rgba(218,229,207,.16)}
.ee-sk-row{
  display:grid; grid-template-columns:${Math.round(OPTS.avatar * OPTS.grow)}px minmax(0,1fr);
  gap:clamp(14px,1.8vw,22px); align-items:center; margin-bottom:16px;
}
.ee-sk-ava{
  justify-self:center; width:${OPTS.avatar}px; height:${OPTS.avatar}px;
  border:3px solid ${GREEN}; border-radius:50%; filter:url(#ee-cb-line-1);
}
.ee-sk-box{height:210px; border:3px solid ${GREEN}; border-radius:14px; filter:url(#ee-cb-line-2)}
@media (max-width:640px){
  .ee-sk-row{grid-template-columns:1fr}
  .ee-sk-ava{justify-self:start; width:120px; height:120px}
}
@media (prefers-reduced-motion:reduce){ .ee-sk{animation:none; opacity:.4} }

.ee-cb-msg{color:${GREEN}; padding:2em 0}
#ee-collab.is-arriving{opacity:0}
#ee-collab.is-arriving.is-here{opacity:1; transition:opacity .22s ease}

@media (max-width:640px){
  #ee-collab{font-size:17px}
  .ee-cb-row{grid-template-columns:1fr; gap:14px; justify-items:start}
  .ee-cb-ava{justify-self:start; width:120px; height:120px}
  .ee-cb-row.is-active .ee-cb-ava{transform:scale(1.25)}
}
@media (prefers-reduced-motion:reduce){
  .ee-cb-ava{transition:none}
}
@media (prefers-reduced-motion:reduce){
  .ee-cb-row{opacity:1; transform:none; transition:none}
}`;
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
    var intro = [], rows = [], cur = null, buf = [], mode = null, meta = false;

    function flush() {
      if (mode === 'intro') { intro = buf; }
      else if (mode === 'entry' && cur) { cur.body = blocks(buf); rows.push(cur); cur = null; }
      buf = [];
    }

    txt.replace(/\r/g, '').split('\n').forEach(function (line) {
      var t = line.trim();
      var m2 = /^##\s+(.*)$/.exec(t);

      if (/^@intro\s*$/i.test(t)) { flush(); mode = 'intro'; return; }
      if (m2) {
        flush(); mode = 'entry'; meta = true;
        cur = { name: inline(m2[1].trim()), role: '', image: '', links: [], body: '' };
        return;
      }
      if (/^-{3,}\s*$/.test(t)) { flush(); mode = null; rows.push({ rule: true }); return; }

      if (mode === 'entry' && cur) {
        if (meta && t) {
          var kv = /^(role|image|avatar|link):\s*(.*)$/i.exec(t);
          if (kv) {
            var k = kv[1].toLowerCase(), v = kv[2].trim();
            if (k === 'role') cur.role = v;
            else if (k === 'image' || k === 'avatar') cur.image = v;
            else {
              var bits = v.split('|');
              if (bits.length >= 2) {
                cur.links.push({ label: bits[0].trim(), href: bits.slice(1).join('|').trim() });
              }
            }
            return;
          }
        }
        if (!t) meta = false;
      }
      if (mode) buf.push(line);
    });
    flush();

    return { intro: blocks(intro), rows: rows };
  }

  function url(src) {
    if (!src) return '';
    return /^https?:|^data:/i.test(src) ? src : OPTS.imageBase + src.replace(/^\//, '');
  }
  function initials(name) {
    return name.replace(/<[^>]*>/g, '').split(/\s+/).slice(0, 2)
      .map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }

  function rowHtml(p) {
    var img = url(p.image);
    var ava = img
      ? '<div class="ee-cb-ava"><img src="' + img + '" alt="" loading="lazy" decoding="async"></div>'
      : '<div class="ee-cb-ava is-empty">' + initials(p.name) + '</div>';

    return '<div class="ee-cb-row">' + ava +
      '<div class="ee-cb-box">' +
        (p.role ? '<div class="ee-cb-role">' + esc(p.role) + '</div>' : '') +
        '<h3 class="ee-cb-name">' + p.name + '</h3>' +
        '<div class="ee-cb-body">' + p.body + '</div>' +
        (p.links.length ? '<div class="ee-cb-links">' + p.links.map(function (l) {
          return '<a href="' + l.href + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
        }).join('') + '</div>' : '') +
      '</div></div>';
  }

  function render(root, data) {
    var html = '<div class="ee-cb-head">' +
      (OPTS.sub ? '<div class="ee-cb-sub">' + esc(OPTS.sub) + '</div>' : '') +
      '<h2 class="ee-cb-title">' + esc(OPTS.heading) + '</h2>' +
      (data.intro ? '<div class="ee-cb-intro">' + data.intro + '</div>' : '') +
      '</div>';

    data.rows.forEach(function (r) {
      html += r.rule ? '<hr class="ee-cb-rule">' : rowHtml(r);
    });
    root.innerHTML = html;

    //Click either the picture or the box to pick it
    root.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      var row = e.target.closest('.ee-cb-row');
      if (!row) return;
      var already = row.classList.contains('is-active');
      [].forEach.call(root.querySelectorAll('.ee-cb-row.is-active'), function (o) {
        o.classList.remove('is-active');
      });
      if (!already) row.classList.add('is-active');
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      [].forEach.call(root.querySelectorAll('.ee-cb-row'), function (c) { io.observe(c); });
    } else {
      [].forEach.call(root.querySelectorAll('.ee-cb-row'), function (c) { c.classList.add('is-in'); });
    }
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
    var rows = Math.max(2, Math.ceil(window.innerHeight / 320));
    var html = '<div class="ee-sk">' +
      '<span class="ee-sk-bar" style="width:190px;height:12px;margin-bottom:12px"></span>' +
      '<span class="ee-sk-bar" style="width:290px;height:46px;margin-bottom:18px"></span>' +
      '<span class="ee-sk-bar" style="width:min(640px,90%);height:13px;margin-bottom:6px"></span>' +
      '<span class="ee-sk-bar" style="width:min(560px,80%);height:13px;margin-bottom:34px"></span>';
    for (var i = 0; i < rows; i++) {
      html += '<div class="ee-sk-row"><div class="ee-sk-ava"></div><div class="ee-sk-box"></div></div>';
    }
    root.innerHTML = html + '</div>';
  }

  function paint(root, txt, animate) {
    var data = parse(txt);
    if (!data.rows.length) return false;
    render(root, data);
    if (animate) {
      root.classList.add('is-arriving');
      requestAnimationFrame(function () { root.classList.add('is-here'); });
    }
    requestAnimationFrame(function () {
      root.style.minHeight = '';
      writeStore('ee-collab-h', String(root.offsetHeight));
    });
    return true;
  }

  function init() {
    var root = document.getElementById('ee-collab');
    if (!root) return;
    font(); filters(); styles();

    //Use the same height as last time, so that the footer doesnt jump.
    var lastH = parseInt(readStore('ee-collab-h') || '0', 10) || 0;
    root.style.minHeight =
      (lastH > 200 ? lastH : Math.round(window.innerHeight * 0.75)) + 'px';

    var token = ++RUN;
    var cached = readStore('ee-collab-txt');
    var painted = false;

    if (cached) painted = paint(root, cached, false);
    if (!painted) skeleton(root);

    fetch(bust(OPTS.source), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (txt) {
        if (token !== RUN) return;
        if (painted && txt === cached) return;
        if (paint(root, txt, !painted)) writeStore('ee-collab-txt', txt);
      })
      .catch(function () {
        if (token !== RUN || painted) return;
        root.style.minHeight = '';
        root.innerHTML = '<p class="ee-cb-msg">The collaborator list could not be loaded. ' +
          'Try again in a moment.</p>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
