//Top bar for Esoteric Ebb. All the images are in the images folder.

(function () {
  'use strict';

  var BUILD = '2026-08-09s';

  //If there's already a bar then remove it and make a new one
  function teardown() {
    ['.ee-tb', '.ee-sheet', '.ee-wipe', '#ee-topbar-css'].forEach(function (sel) {
      [].forEach.call(document.querySelectorAll(sel), function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
  }

  window.__eeTopbar = BUILD;

  var IMG = 'https://glitch951.github.io/CB_Site/images/';

  var CONFIG = {
    logo:     IMG + 'EE_Logo_Horizontal.png',
    logoAlt:  'Esoteric Ebb',
    homeHref: '#home',

    //Our own pages first, then the links to other sites. sep is the line between them.
    nav: [
      { label: 'Ask Chris',     href: '#askchris' },
      { label: 'FAQ',           href: '#faq' },
      { label: 'Soundtrack',    href: '#ost' },
      { label: 'Collaborators', href: '#collaborators' },
      { sep: true },
      { label: 'Devlogs',       href: 'https://christofferbodegard.com/', external: true },
      { label: 'Wiki',          href: 'https://esotericebb.wiki.gg/', external: true },
      { label: 'Press Kit',     href: 'https://drive.google.com/drive/folders/1p4B3Nj2qKUuBeUHakrodC_ZtwRw8Y6ni?usp=sharing', external: true }
    ],

    cta: {
      label: 'Buy Now',
      href:  'https://store.steampowered.com/app/2057760/Esoteric_Ebb/?utm_source=eewebsite&utm_medium=topbar&utm_campaign=buy'
    },

    //Snagn points at the Buy Now button, and moves a bit every second.
    //Snagns position and size, compared to the button.
    pointer: {
      src:         IMG + 'Snagn%20Pointing.png',
      show:        true,
      heightRatio: 282 / 85,
      topRatio:    21 / 85,
      leftPx:      -22,        //Move him so that the finger touches the button
      angleA:      -2,
      angleB:      2,
      holdMs:      1000,       //ms for each pose
      originX:     '50%',
      originY:     '50%',

      //Keep some space for him on the right
      reserveSpace: true,
      reserveGap:   10
    },

    //My other sites, only logos.
    sites: [
      //The logos have different sizes, so adjust them a bit to make them match.
      { name: 'Esoteric Era',         url: 'https://esoteric-era.com/',
        logo: IMG + 'ERA_Logo_Horizontal.png', height: 32 },
      { name: 'Christoffer Bodegård', url: 'https://christofferbodegard.com/',
        logo: IMG + 'CB_Logo.png',             height: 62 }
    ],

    font:     "'Averia Serif Libre'",
    fontHref: 'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,300;0,400;0,700;1,400&display=swap',

    bg:       '#020E16',
    height:   74,
    heightSm: 58,
    ctaH:     38,    //Button height

    logoH:    34,    //Logo height

    navGap:   34,    //Minimum space between the links and the button
    caretW:   20,
    brandGap: 6,
    logoPadX: 9,

    slotMinW: 230,
    panelPad: 10,
    slotPadY: 10,

    //If true, the bar pushes the page down.
    offsetBody:   false,

    //Wait for Carrd to load before showing the bar
    showAfterLoad: true,
    maxWaitMs:     8000,

    //Get these in the background, so that the pages open faster.
    prefetch: [
      { url: 'https://glitch951.github.io/CB_Site/faq.txt',          key: 'ee-faq-txt' },
      { url: 'https://glitch951.github.io/CB_Site/collaborators.txt', key: 'ee-collab-txt' },
      { url: 'https://ask-chris.christofferbodegard.workers.dev/',    key: 'ac-last', bucket: true }
    ],

    hideOnScroll: true,
    hideAfter:    'splash',  //splash is one screen height, or use px
    hideDelta:    6,
    keepOn:       ['#askchris']  //Always show the bar on these
  };

  function warm() {
    var list = CONFIG.prefetch || [];
    if (!list.length || !window.fetch) return;

    function go() {
      list.forEach(function (item) {
        var u = item.url;
        if (item.bucket) {
          u += (u.indexOf('?') === -1 ? '?' : '&') + 't=' + Math.floor(Date.now() / 600000);
        }
        fetch(u, { cache: 'no-cache' })
          .then(function (r) { return r.ok ? r.text() : null; })
          .then(function (txt) {
            if (!txt) return;
            (window.__eeWarm = window.__eeWarm || {})[item.key] = txt;
            try {
              if (localStorage.getItem(item.key) !== txt) localStorage.setItem(item.key, txt);
            } catch (e) {}
          })
          .catch(function () {});
      });
    }

    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 1200);
  }

  //The black wipe. Covers the screen while Carrd swaps the page.
  function pageWipe() {
    var COVER = 200, LEAVE = 380, LONGEST = 4000;
    var main = document.querySelector('.site-main'), html = document.documentElement;
    if (!main || !Element.prototype.animate) return;
    var calm = matchMedia('(prefers-reduced-motion: reduce)');
    var el = document.createElement('div'), busy = false, move = null;
    el.className = 'ee-wipe'; el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);

    function target() {
      var id = location.hash.slice(1), point = id && document.querySelector('[data-scroll-id="' + CSS.escape(id) + '"]');
      return (id && document.getElementById(id + '-section')) || (point && point.closest('section')) || document.getElementById('home-section');
    }
    function isOpen(page) { return page.classList.contains('active') && !page.classList.contains('inactive'); }
    function slide(moving, ms, ease) {
      if (move) move.cancel();
      el.style.visibility = 'visible';
      move = el.animate(calm.matches ? moving.map(function (x) { return { opacity: x === '0' ? 1 : 0 }; }) :
        moving.map(function (x) { return { transform: 'translateX(' + x + ')' }; }), { duration: ms, easing: ease, fill: 'forwards' });
      return move;
    }
    //Start the scripts right away, since Carrd waits half a second.
    function startScripts(page) {
      var some = false;
      [].forEach.call(page.querySelectorAll('unloaded-script'), function (u) {
        if ((u.getAttribute('src') || u.textContent).indexOf('/CB_Site/') < 0) return;
        var s = document.createElement('script');
        s.setAttribute('data-loaded', '');
        if (u.getAttribute('src')) s.src = u.getAttribute('src');
        if (u.textContent.trim()) s.textContent = u.textContent;
        u.replaceWith(s); some = true;
      });
      return some;
    }
    function begin() {
      var first = target();
      if (busy || !first || isOpen(first)) return;
      busy = true;
      html.classList.add('ee-wiping');
      slide(['calc(-100% - 42px)', '0'], COVER, 'cubic-bezier(.4,0,.8,.8)');
      var began = performance.now(), filling = null, same = 0, last = -1;
      requestAnimationFrame(function watch() {
        var now = performance.now(), page = target(), done = false;
        if (page && isOpen(page) && now - began > COVER + 60) {
          if (startScripts(page)) filling = page;
          var h = page.offsetHeight;
          same = h === last ? same + 1 : 0; last = h;
          //It's empty until the script has run
          done = same > 2 && (filling !== page || h > innerHeight * 0.7);
        }
        if (!done && now - began < LONGEST) return requestAnimationFrame(watch);
        slide(['0', 'calc(100% + 42px)'], LEAVE, 'cubic-bezier(.2,.2,.3,1)').onfinish = function () {
          el.style.visibility = 'hidden'; html.classList.remove('ee-wiping'); busy = false;
          begin(); //The page might have changed again
        };
      });
    }
    window.addEventListener('hashchange', begin);
  }

  function loadFont() {
    if (!CONFIG.fontHref || document.getElementById('ee-tb-font')) return;
    var l = document.createElement('link');
    l.id = 'ee-tb-font';
    l.rel = 'stylesheet';
    l.href = CONFIG.fontHref;
    document.head.appendChild(l);
  }

  function styles() {
    var css = `
.ee-tb,.ee-tb *,.ee-sheet,.ee-sheet *{box-sizing:border-box; font-family:${CONFIG.font},Georgia,serif}
.ee-tb{
  position:fixed; top:0; left:0; right:0; z-index:9000; height:${CONFIG.height}px;
  color:#DAE5CF; background:${CONFIG.bg}; overflow:visible;
  transition:transform .32s ease;
}
/*Starts above the screen and slides down*/
.ee-tb.is-entering{transform:translateY(-100%)}
.ee-tb.is-hidden{transform:translateY(-100%)}
.ee-tb.is-loading,.ee-sheet.is-loading{visibility:hidden}
.ee-tb-inner{
  max-width:1400px; height:100%; margin:0 auto; padding:0 clamp(14px,3vw,30px);
  display:flex; align-items:center; gap:clamp(10px,2vw,26px);
}

.ee-brand{position:relative; display:flex; flex-direction:row; align-items:center; gap:${CONFIG.brandGap}px; flex:0 0 auto}
.ee-caret{
  padding:0; width:${CONFIG.caretW}px; height:20px; border:0; background:none; cursor:pointer;
  color:#DAE5CF; opacity:.5; display:grid; place-items:center;
  transition:transform .25s ease;
}
.ee-caret:hover,.ee-caret[aria-expanded="true"]{opacity:1; color:#DB5B2C}
.ee-caret[aria-expanded="true"]{transform:rotate(180deg)}
.ee-caret svg{width:11px; height:7px; display:block}

.ee-brand-link{
  display:block; line-height:0; padding:5px ${CONFIG.logoPadX}px;
  border:1px solid transparent; border-radius:11px;
}
.ee-brand-link:hover,.ee-brand-link:focus-visible{border-color:#DB5B2C}
.ee-brand-link img{height:${CONFIG.logoH}px; width:auto; display:block}

/*The dropdown*/
.ee-sites{
  position:absolute; top:calc(100% + 12px); z-index:20;
  left:${CONFIG.caretW + CONFIG.brandGap - CONFIG.panelPad - 1}px;
  padding:${CONFIG.panelPad}px; display:grid; gap:8px;
  width:max-content; min-width:${CONFIG.slotMinW}px; max-width:460px;
  background:${CONFIG.bg}; border:1px solid rgba(218,229,207,.20); border-radius:18px;
  box-shadow:0 20px 44px rgba(0,0,0,.6);
  opacity:0; visibility:hidden; transform:translateY(-6px);
  transition:opacity .18s ease, transform .18s ease, visibility .18s;
}
.ee-sites.is-open{opacity:1; visibility:visible; transform:none}
.ee-site{
  display:grid; align-items:center; justify-items:center;
  width:100%;
  padding:${CONFIG.slotPadY}px ${CONFIG.logoPadX}px;
  text-decoration:none; line-height:0;
  border:1px solid transparent; border-radius:12px;
}
.ee-site img{width:auto; max-width:none; display:block}
.ee-site.is-start{justify-items:start}
.ee-site:hover,.ee-site:focus-visible{border-color:#DB5B2C}

.ee-nav{
  display:flex; align-items:center; gap:clamp(8px,1.6vw,24px);
  margin-left:clamp(14px,2.2vw,34px); margin-right:${CONFIG.navGap}px;
  flex:0 0 auto;
}
.ee-link{
  padding:6px 0; text-decoration:none; white-space:nowrap; color:#DAE5CF;
  font-size:clamp(13px,1.05vw,16px); letter-spacing:.1em; font-variant:small-caps;
  transition:none;
}
.ee-link:hover,.ee-link:focus-visible,.ee-link.is-active{color:#DB5B2C}
.ee-navsep{
  color:#DAE5CF; opacity:.30; user-select:none;
  font-size:clamp(13px,1.05vw,16px); line-height:1;
}

.ee-right{display:flex; align-items:center; gap:clamp(10px,1.4vw,18px);
  margin-left:auto; flex:0 0 auto}
.ee-cta-wrap{position:relative; display:inline-flex; align-items:center; flex:0 0 auto}
.ee-cta{
  display:inline-flex; align-items:center; height:${CONFIG.ctaH}px;
  padding:0 clamp(16px,1.6vw,24px);
  background:#E93C3C; color:#fff; text-decoration:none; border-radius:8px;
  font-size:clamp(13px,1.05vw,16px); letter-spacing:.12em;
  text-transform:uppercase; font-weight:700;
  white-space:nowrap; flex:0 0 auto;
  transition:none;
}

/*Snagn, only when hovering the button.*/
.ee-point{
  position:absolute; z-index:2; pointer-events:none;
  left:calc(100% + ${CONFIG.pointer.leftPx}px);
  top:${Math.round(CONFIG.pointer.topRatio * CONFIG.ctaH)}px;
  height:${Math.round(CONFIG.pointer.heightRatio * CONFIG.ctaH)}px;
  width:auto; display:block;
  transform-origin:${CONFIG.pointer.originX} ${CONFIG.pointer.originY};
  visibility:hidden; opacity:0; transition:none;
  animation:ee-point ${CONFIG.pointer.holdMs * 2}ms infinite;
}
.ee-cta-wrap:hover .ee-point,.ee-cta:focus-visible ~ .ee-point{visibility:visible; opacity:1}
/*Hide him if theres no room*/
.ee-cta-wrap.no-room .ee-point{visibility:hidden}
@keyframes ee-point{
  0%,48%  {transform:rotate(${CONFIG.pointer.angleA}deg)}
  50%,98% {transform:rotate(${CONFIG.pointer.angleB}deg)}
  100%    {transform:rotate(${CONFIG.pointer.angleA}deg)}
}

.ee-burger{
  display:none; width:32px; height:32px; place-items:center; padding:0;
  background:none; border:0; color:#DAE5CF; cursor:pointer;
}
.ee-burger:hover{color:#DB5B2C}
.ee-burger svg{width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.5;
  stroke-linecap:round; stroke-linejoin:round}

.ee-sheet{
  position:fixed; inset:0; z-index:8999; padding:calc(${CONFIG.heightSm}px + 24px) 24px 30px;
  background:${CONFIG.bg}; overflow-y:auto; color:#DAE5CF;
  opacity:0; visibility:hidden; transition:opacity .25s ease, visibility .25s;
}
.ee-sheet.is-open{opacity:1; visibility:visible}
.ee-sheet a.ee-sheet-link{
  display:block; padding:14px 0; text-decoration:none; color:inherit;
  font-size:24px; letter-spacing:.05em; font-variant:small-caps;
  border-bottom:1px solid rgba(218,229,207,.12); transition:none;
}
.ee-sheet a.ee-sheet-link:hover{color:#DB5B2C}
.ee-sheet .ee-cta{margin-top:22px; width:100%; justify-content:center; height:50px; font-size:18px}
.ee-sheet-sites{margin-top:26px; display:grid; gap:8px; justify-content:start}
.ee-sheet-sites .ee-site{border-color:rgba(218,229,207,.18)}

@media (max-width:1080px){
  .ee-tb{height:${CONFIG.heightSm}px}
  .ee-nav{display:none}
  .ee-burger{display:grid}
  .ee-brand-link img{height:26px}
}
@media (max-width:520px){ .ee-tb .ee-cta-wrap{display:none} .ee-sheet .ee-cta{display:inline-flex} }
@media (prefers-reduced-motion:reduce){
  .ee-tb,.ee-sheet,.ee-sites,.ee-caret{transition:none}
  .ee-point{animation:none}
}`;

    css += `
/*The black wipe*/
.ee-wipe{position:fixed; z-index:8990; top:0; bottom:0; left:-1px; right:-1px; background:#020D15; pointer-events:none; visibility:hidden}
.ee-wipe::before,.ee-wipe::after{content:""; position:absolute; top:0; bottom:0; width:40px; background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='1000' viewBox='0 0 40 1000' preserveAspectRatio='none'%3E%3Cpath fill='%23020D15' d='M0 0L13.3 0.0 3.0 40.1 3.0 84.5 3.0 143.5 11.9 184.1 12.4 226.4 16.0 271.9 16.0 301.3 20.3 343.8 19.2 390.9 13.4 444.7 26.3 470.4 37.0 504.6 37.0 530.2 37.0 584.6 32.2 634.3 25.2 658.0 19.7 719.3 8.5 779.9 15.4 828.0 12.8 874.7 21.9 903.0 18.9 925.6 30.8 968.7 37.0 993.1 24.0 1000.0L0 1000Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat}
.ee-wipe::after{left:calc(100% - 1px)}
.ee-wipe::before{right:calc(100% - 1px); background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='1000' viewBox='0 0 40 1000' preserveAspectRatio='none'%3E%3Cpath fill='%23020D15' d='M40 0L22.1 0.0 29.5 30.4 35.5 88.8 23.3 129.6 15.4 190.8 20.5 228.7 10.5 253.6 18.0 300.8 20.7 354.0 11.5 386.7 7.8 412.2 18.2 447.5 5.5 508.1 13.0 560.4 19.2 587.1 12.2 619.0 16.6 645.0 21.9 669.4 33.0 723.3 37.0 752.4 34.8 796.8 37.0 836.7 34.4 866.3 37.0 917.6 37.0 944.8 25.1 992.6 25.5 1000.0L40 1000Z'/%3E%3C/svg%3E")}
/*Keep the scrollbar, so that the bar doesnt jump.*/
html.ee-wiping{overflow-y:scroll}
/*Turn off the fade from Carrd*/
html.ee-wiping .site-main > .inner > section{opacity:1 !important; transition:none !important}
html{scroll-padding-top:${CONFIG.height + 12}px}
@media (max-width:1080px){ html{scroll-padding-top:${CONFIG.heightSm + 10}px} }`;

    if (CONFIG.offsetBody) {
      css += `
body{padding-top:${CONFIG.height}px}
@media (max-width:1080px){ body{padding-top:${CONFIG.heightSm}px} }`;
    }
    var s = document.createElement('style');
    s.id = 'ee-topbar-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  var ICON = {
    caret:  '<svg viewBox="0 0 11 7" aria-hidden="true"><path d="M1 1l4.5 5L10 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    burger: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function navHtml(cls, withSeps) {
    return CONFIG.nav.map(function (n) {
      if (n.sep) return withSeps ? '<span class="ee-navsep" aria-hidden="true">|</span>' : '';
      var t = n.external ? ' target="_blank" rel="noopener"' : '';
      return '<a class="' + cls + '" href="' + n.href + '"' + t + ' data-href="' + n.href + '">' + n.label + '</a>';
    }).join('');
  }

  function pointerHtml() {
    return '<img class="ee-point" src="' + CONFIG.pointer.src + '" alt="" aria-hidden="true">';
  }

  function sitesHtml() {
    return CONFIG.sites.map(function (s) {
      var h = s.height || CONFIG.logoH;
      var cls = 'ee-site' + (s.align === 'start' ? ' is-start' : '');
      var st = 'height:' + h + 'px';
      if (s.nudgeX) st += ';margin-left:' + s.nudgeX + 'px';
      return '<a class="' + cls + '" href="' + s.url + '" aria-label="' + s.name + '">' +
        '<img src="' + s.logo + '" alt="' + s.name + '" loading="lazy" ' +
        'style="' + st + '"></a>';
    }).join('');
  }

  function whenSiteReady(cb) {
    if (!CONFIG.showAfterLoad) { cb(); return; }

    var done = false, poll, bail;
    function preloading() {
      return document.body && document.body.className.indexOf('is-preload') !== -1;
    }
    function finish() {
      if (done) return;
      done = true;
      clearInterval(poll);
      clearTimeout(bail);
      window.removeEventListener('load', check);
      cb();
    }
    function check() {
      if (!done && document.readyState === 'complete' && !preloading()) finish();
    }

    window.addEventListener('load', check);
    poll = setInterval(check, 100);
    bail = setTimeout(finish, CONFIG.maxWaitMs);
    check();
  }

  function init() {
    teardown();
    pageWipe();
    loadFont();
    styles();
    if (window.console && console.info) {
      console.info('[ee-topbar] build ' + BUILD + ' | logo: ' +
        String(CONFIG.logo).replace(/^data:.*/, '(inline)').split('/').pop());
    }

    var bar = document.createElement('header');
    bar.className = 'ee-tb';
    bar.innerHTML =
      '<div class="ee-tb-inner">' +
        '<div class="ee-brand">' +
          '<button class="ee-caret" aria-expanded="false" aria-label="Other sites">' + ICON.caret + '</button>' +
          '<a class="ee-brand-link" href="' + CONFIG.homeHref + '">' +
            '<img src="' + CONFIG.logo + '" alt="' + CONFIG.logoAlt + '">' +
          '</a>' +
          '<div class="ee-sites">' + sitesHtml() + '</div>' +
        '</div>' +
        '<nav class="ee-nav">' + navHtml('ee-link', true) + '</nav>' +
        '<div class="ee-right">' +
          '<div class="ee-cta-wrap">' +
            '<a class="ee-cta" href="' + CONFIG.cta.href + '" target="_blank" rel="noopener">' + CONFIG.cta.label + '</a>' +
            (CONFIG.pointer.show ? pointerHtml() : '') +
          '</div>' +
          '<button class="ee-burger" aria-label="Open menu" aria-expanded="false">' + ICON.burger + '</button>' +
        '</div>' +
      '</div>';

    var sheet = document.createElement('div');
    sheet.className = 'ee-sheet';
    sheet.innerHTML = navHtml('ee-sheet-link', false) +
      '<a class="ee-cta" href="' + CONFIG.cta.href + '" target="_blank" rel="noopener">' + CONFIG.cta.label + '</a>' +
      '<div class="ee-sheet-sites">' + sitesHtml() + '</div>';

    if (CONFIG.showAfterLoad) {
      bar.classList.add('is-loading', 'is-entering');
      sheet.classList.add('is-loading');
    }
    document.body.appendChild(bar);
    document.body.appendChild(sheet);

    whenSiteReady(function () {
      sheet.classList.remove('is-loading');
      fitPointer();

      bar.classList.remove('is-loading');
      warm();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          bar.classList.remove('is-entering');
        });
      });
    });

    //If the links don't fit then use the burger menu
    function fitNav() {
      var nav = bar.querySelector('.ee-nav');
      var brand = bar.querySelector('.ee-brand');
      var right = bar.querySelector('.ee-right');
      var inner = bar.querySelector('.ee-tb-inner');
      if (!nav || !brand || !right || !inner) return;

      bar.classList.remove('is-cramped');
      if (getComputedStyle(nav).display === 'none') return;

      var cs = getComputedStyle(inner);
      var room = inner.clientWidth
               - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var need = brand.offsetWidth + nav.scrollWidth + right.offsetWidth
               + CONFIG.navGap;
      if (need > room) bar.classList.add('is-cramped');
    }

    function fitPointer() {
      var img = bar.querySelector('.ee-point');
      var wrap = bar.querySelector('.ee-cta-wrap');
      var inner = bar.querySelector('.ee-tb-inner');
      if (!img || !wrap || !inner) return;
      var w = img.offsetWidth;
      if (!w) return;

      var reach = CONFIG.pointer.leftPx + w + CONFIG.pointer.reserveGap;

      if (CONFIG.pointer.reserveSpace && reach > 0) {
        inner.style.paddingRight = reach + 'px';
      }

      var over = wrap.getBoundingClientRect().right + CONFIG.pointer.leftPx + w
                 - (window.innerWidth - 4);
      wrap.classList.toggle('no-room', over > 0);
      fitNav();
    }
    var ptr = bar.querySelector('.ee-point');
    if (ptr) {
      if (ptr.complete) fitPointer(); else ptr.addEventListener('load', fitPointer);
    }
    window.addEventListener('resize', fitPointer, { passive: true });
    fitNav();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitNav);   //The width changes when the font has loaded
    }

    var caret = bar.querySelector('.ee-caret'),
        sites = bar.querySelector('.ee-sites'),
        burger = bar.querySelector('.ee-burger');

    function setSites(open) {
      sites.classList.toggle('is-open', open);
      caret.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    caret.addEventListener('click', function (e) {
      e.stopPropagation();
      setSites(!sites.classList.contains('is-open'));
    });
    document.addEventListener('click', function (e) { if (!sites.contains(e.target)) setSites(false); });

    function setSheet(open) {
      sheet.classList.toggle('is-open', open);
      burger.innerHTML = open ? ICON.close : ICON.burger;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { setSheet(!sheet.classList.contains('is-open')); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setSheet(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setSites(false); setSheet(false); } });

    var ticking = false, lastY = window.pageYOffset || 0;

    function threshold() {
      return typeof CONFIG.hideAfter === 'number' ? CONFIG.hideAfter : window.innerHeight;
    }
    function onScroll() {
      if (!CONFIG.hideOnScroll || ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        var open = sites.classList.contains('is-open') || sheet.classList.contains('is-open');
        var delta = y - lastY;
        if (open || y <= threshold() || CONFIG.keepOn.indexOf(location.hash) >= 0) {
          bar.classList.remove('is-hidden');
        } else if (delta > CONFIG.hideDelta) {
          bar.classList.add('is-hidden');
          setSites(false);
        } else if (delta < -CONFIG.hideDelta) {
          bar.classList.remove('is-hidden');
        }
        if (Math.abs(delta) > CONFIG.hideDelta) lastY = y;
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    //Set the hash here, so that the last click is the one that counts.
    function onNavClick(e) {
      var a = e.currentTarget;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return;   //Links to other sites
      e.preventDefault();
      setSites(false);
      setSheet(false);
      if (location.hash !== href) location.hash = href;
      else window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    [].forEach.call(document.querySelectorAll('.ee-link, .ee-sheet-link'), function (a) {
      a.addEventListener('click', onNavClick);
    });

    function syncActive() {
      var h = location.hash || CONFIG.homeHref;
      [].forEach.call(document.querySelectorAll('.ee-link'), function (a) {
        a.classList.toggle('is-active', a.dataset.href === h);
      });
      if (CONFIG.keepOn.indexOf(h) >= 0) bar.classList.remove('is-hidden');
    }
    window.addEventListener('hashchange', syncActive);
    syncActive();

    //Carrd ignores clicks while it's swapping page, so try again after.
    var catchUp = 0;
    window.addEventListener('hashchange', function () {
      clearTimeout(catchUp);
      catchUp = setTimeout(function () {
        var page = document.getElementById((location.hash.slice(1) || 'home') + '-section');
        if (page && page.classList.contains('inactive')) window.dispatchEvent(new HashChangeEvent('hashchange'));
      }, 900);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  //Start the front page if it's not already started
  if (document.getElementById('home-section') && !document.getElementById('ee-front') && !window.__eeFront) {
    var front = document.createElement('script');
    front.src = 'https://glitch951.github.io/CB_Site/ee-front.js?v=' + Date.now();
    document.head.appendChild(front);
  }
})();
