//Ask Chris page. Needs the askchris folder, and the font from ost.
(function () {
  'use strict';
  var root = document.getElementById('askchris');
  if (!root || root.dataset.built) return;
  root.dataset.built = 'yes';

  var WORKER = 'https://ask-chris.christofferbodegard.workers.dev';
  var SITE = document.currentScript.src.replace(/[^\/]*([?#].*)?$/, ''), BASE = SITE + 'askchris/';
  var section = root.closest('section');

  function patch(w, h, path, fill) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><path fill="' + fill + '" d="' + path + '"/></svg>') + '") 0 0 / 100% 100% no-repeat';
  }
  var ROW = 'M1.4 1.2C50 .2 92 1.9 150 1.1S262 .3 310 1.5S372 .9 387 .5C386.2 12 387.8 25 386.7 39.2C340 38.2 296 39.8 236 39S124 38.1 78 39.4S22 39.2 .6 38.8C1.6 27 .2 14 1.4 1.2Z';
  var SPOILER = 'M.9 1.3C14 .3 25 1.8 40 1.1S66 .5 79.4 1.5C78.8 9 79.8 17 79.1 24.8C64 25.7 53 24.3 38 25.1S13 25.7 .5 24.7C1.2 17 .2 9 .9 1.3Z';

  //The emotes, width and height
  var EMOTES = {"braxo": [112, 112], "clericsweat": [112, 109], "sweat": [112, 90], "drummerdespair": [112, 72], "drummerdread": [95, 112], "visken": [109, 112], "snell": [112, 112], "nessan": [112, 112], "cleric": [112, 112], "helm": [84, 112], "orb": [88, 112], "rat": [85, 112], "elf": [112, 112], "goblon": [96, 87], "triban": [112, 106], "str": [112, 112], "dex": [112, 112], "cons": [112, 112], "int": [112, 112], "wis": [112, 112], "cha": [112, 112]};

  var CSS = `
@font-face { font-family: 'EE Ebberia'; src: url(${SITE}ost/Ebberia-Regular.woff); font-display: swap }
@font-face { font-family: 'EE Ebberia'; src: url(${SITE}ost/Ebberia-Bold.woff); font-weight: 700; font-display: swap }
#askchris, #askchris-gloss {
  --black: #020E16; --ebb: #DAE5CF; --quiet: #AAB6A3; --line: #55635B; --orange: #DB5B2C; --red: #E93C3C; --unread: #87938A;
  --bar: 74px; --list: 360px; --gap: 72px; --talk: 700px; --size: 20px; --in: 72px;
}
#askchris, #askchris-gloss, #askchris *, #askchris-gloss *, #askchris *::before, #askchris-gloss *::before, #askchris *::after, #askchris-gloss *::after { box-sizing: border-box }
#askchris, #askchris-gloss { color: var(--ebb); font: 400 var(--size)/1.65 'Averia Serif Libre', Georgia, serif; letter-spacing: normal; text-align: left; -webkit-text-size-adjust: 100% }
#askchris h1, #askchris h2, #askchris h3, #askchris p { margin: 0 } #askchris a { color: inherit } #askchris button, #askchris-gloss button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer }
#askchris h1, #askchris h2, #askchris h3, #askchris .back, #askchris .glossary { font-family: 'EE Ebberia', 'Averia Serif Libre', serif; font-variant: small-caps; font-weight: 400; line-height: 1.1 }
#askchris :focus-visible, #askchris-gloss :focus-visible { outline: 2px solid var(--ebb); outline-offset: 3px } #askchris h1:focus { outline: 0 }

#askchris { display: grid; grid-template-columns: var(--list) var(--talk); column-gap: calc(2 * var(--gap)); justify-content: center; min-height: 100vh; padding-top: var(--bar); background: var(--black) }
/*So that the list can stay in place when you scroll*/
body:has(#askchris-section.active) .site-wrapper { overflow: clip }

#askchris .posts::after, #askchris .search::after, #askchris .back::after, #askchris .text pre::before, #askchris .text pre::after { content: ''; position: absolute; left: 0; right: 0; height: 8px; background: var(--ink, var(--line)); --draw: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2IiBoZWlnaHQ9IjgiIHZpZXdCb3g9IjAgMCA2IDgiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik02IDIuMUgxLjlBMS45IDEuOSAwIDAgMCAxLjkgNS45SDZaIi8+PC9zdmc+DQo=) 0 0 / 6px 8px no-repeat, url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2IiBoZWlnaHQ9IjgiIHZpZXdCb3g9IjAgMCA2IDgiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0wIDIuMUg0LjFBMS45IDEuOSAwIDAgMSA0LjEgNS45SDBaIi8+PC9zdmc+DQo=) 100% 0 / 6px 8px no-repeat, url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjgiIHZpZXdCb3g9IjAgMCAxMDAwIDgiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0wIDIuMUwyNzMgMy4yNEwzNTQgMi42MUwzNjcgMi4wOUw0NzEgMi4wMkw1OTcgMC41Nkw2OTkgMC41NUw3OTUgMS40MkwxMDAwIDIuMUwxMDAwIDUuOUw5NDIgNS4xTDc5MyA1LjFMNjkzIDMuNzRMNjA3IDMuNzFMNTM3IDQuMzJMNDUzIDYuMTVMMzMzIDYuNDZMMzIyIDcuMDJMMjgzIDcuNDVMMTM0IDcuMDFMMTI0IDYuNDlMMCA1LjlaIi8+PC9zdmc+DQo=) 50% 0 / calc(100% - 11px) 8px no-repeat; -webkit-mask: var(--draw); mask: var(--draw); pointer-events: none }
#askchris .search::after, #askchris .back::after, #askchris .text pre::after { bottom: -4px } #askchris .text pre::before { top: -4px }
#askchris .text pre::after { transform: rotate(180deg) }

#askchris .posts { position: sticky; top: var(--bar); height: calc(100vh - var(--bar)); display: flex; flex-direction: column; padding-top: 44px }
#askchris .posts::after { --draw: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjYiIHZpZXdCb3g9IjAgMCA4IDYiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDAgMSAxIDAgMCAwKSIgZD0iTTYgMi4xSDEuOUExLjkgMS45IDAgMCAwIDEuOSA1LjlINloiLz48L3N2Zz4NCg==) 0 0 / 8px 6px no-repeat, url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjYiIHZpZXdCb3g9IjAgMCA4IDYiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDAgMSAxIDAgMCAwKSIgZD0iTTAgMi4xSDQuMUExLjkgMS45IDAgMCAxIDQuMSA1LjlIMFoiLz48L3N2Zz4NCg==) 0 100% / 8px 6px no-repeat, url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCA4IDEwMDAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDAgMSAxIDAgMCAwKSIgZD0iTTAgMi4xTDI3MyAzLjI0TDM1NCAyLjYxTDM2NyAyLjA5TDQ3MSAyLjAyTDU5NyAwLjU2TDY5OSAwLjU1TDc5NSAxLjQyTDEwMDAgMi4xTDEwMDAgNS45TDk0MiA1LjFMNzkzIDUuMUw2OTMgMy43NEw2MDcgMy43MUw1MzcgNC4zMkw0NTMgNi4xNUwzMzMgNi40NkwzMjIgNy4wMkwyODMgNy40NUwxMzQgNy4wMUwxMjQgNi40OUwwIDUuOVoiLz48L3N2Zz4NCg==) 0 50% / 8px calc(100% - 11px) no-repeat; left: auto; right: calc(-1 * var(--gap) - 4px); top: 24px; bottom: 24px; width: 8px; height: auto }
#askchris .posts h2 { font-size: 44px }
#askchris .posts header p { margin-top: 4px; font-size: 17px; line-height: 1.4; color: var(--quiet) } #askchris .posts header a { text-underline-offset: 3px; text-decoration-thickness: 1px } #askchris .posts header a:hover { color: var(--orange) }
#askchris .search { position: relative; margin-top: 20px; --ink: var(--quiet) }
#askchris .search:focus-within { --ink: var(--orange) }
#askchris .search svg { display: block; width: 18px; fill: none; stroke: currentColor; stroke-width: 2 }
#askchris .search > svg { position: absolute; left: 0; top: 13px; color: var(--quiet); pointer-events: none }
#askchris .search input { width: 100%; height: 44px; padding: 0 0 0 28px; font: inherit; font-size: 17px; color: var(--ebb); background: none; border: 0; border-radius: 0; outline: 0; appearance: none }
#askchris .search:has(button:not([hidden])) input { padding-right: 30px }
#askchris .search input::placeholder { color: var(--quiet); opacity: 1 } #askchris .search input::-webkit-search-cancel-button { display: none }
#askchris .search button { position: absolute; right: -9px; top: 4px; padding: 9px } #askchris .search button:hover { color: var(--orange) }
#askchris .posts header .count { margin-top: 12px } #askchris .posts header .count:empty { margin-top: 0 }
#askchris .glossary { display: flex; justify-content: space-between; align-items: baseline; margin: 14px -14px 0; padding: 8px 14px 10px; font-size: 26px; text-decoration: none } #askchris .glossary:hover { color: var(--orange) }
#askchris .glossary .tally { font: 300 17px/1 'Averia Serif Libre', serif; font-variant: normal; color: var(--quiet) }
#askchris .glossary[aria-current] { color: var(--black); background: ${patch(388, 40, ROW, '#DAE5CF')} } #askchris .glossary[aria-current] .tally { color: inherit; font-weight: 400 }
#askchris .scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; margin: 12px -26px 0 -14px; padding: 0 12px 40px 0; scrollbar-width: thin; scrollbar-color: #5f6e64 var(--black) }
#askchris .month { position: sticky; top: 0; z-index: 1; padding: 16px 14px 6px; font-size: 20px; color: var(--orange); background: var(--black) }
#askchris .row { display: block; padding: 7px 14px 8px; font-size: 18px; font-weight: 300; line-height: 1.35; text-decoration: none; overflow-wrap: anywhere; outline-offset: -2px }
#askchris .row b { font-weight: inherit } #askchris .row:hover { color: var(--orange) }
#askchris .row small { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; margin-top: 3px; font-size: 16px; line-height: 1.4; color: var(--quiet) }
#askchris .row mark { color: var(--orange); background: none }
#askchris .row[aria-current] { color: var(--black); background: ${patch(388, 40, ROW, '#DAE5CF')}; font-weight: 400 }
#askchris .row[aria-current] small, #askchris .row[aria-current] mark { color: var(--black) } #askchris .row[aria-current] mark { font-weight: 700 }

#askchris .post { min-width: 0; padding: 44px 0 260px }
#askchris h1 { font-size: 48px; line-height: 1.04; overflow-wrap: anywhere; text-wrap: balance }
#askchris .title p { margin-top: 6px; font-size: 17px; line-height: 1.4; color: var(--quiet) }
#askchris .say { margin-top: 44px }
#askchris .who { font-size: 27px } #askchris .who small { margin-left: 8px; font: 400 16px/1 'Averia Serif Libre', serif; font-variant: normal; color: var(--quiet) }
#askchris .text { margin-top: 8px; overflow-wrap: break-word }
/*Questions are smaller than the answers*/
#askchris .say { color: #FBF8E5 } #askchris .pc { padding-left: var(--in); font-size: .84em } #askchris .pc .who { font-size: 23px }
#askchris .chris { font-size: 1.1em } #askchris .chris .who { font-size: 38px; color: var(--orange) }
#askchris .pc + .chris, #askchris .chris + .pc { margin-top: 64px }
#askchris .text > div + div { margin-top: 1em } #askchris .text p + p, #askchris .text p + pre, #askchris .text pre + p { margin-top: 1em } #askchris .text p:empty { display: none }
#askchris .text a { color: var(--orange); text-decoration-thickness: 1px; text-underline-offset: 4px; overflow-wrap: anywhere } #askchris .text a:hover { color: var(--red) }
#askchris .text img, #askchris .text video { display: block; max-width: 100%; height: auto; margin: 1em 0 }
#askchris .text blockquote { margin: .8em 0; padding-left: 1.6em; font-style: italic } #askchris .text blockquote + br { display: none }
#askchris .text pre { margin: 1em 0 0; white-space: pre-wrap; font: inherit; padding: .8em 0; position: relative }
#askchris .text code { font: .88em ui-monospace, Consolas, monospace }
#askchris .text .emote { display: inline-block; width: auto; height: 1.12em; margin: 0 .12em; vertical-align: -.2em }
#askchris .spoiler { -webkit-box-decoration-break: clone; box-decoration-break: clone; background: ${patch(80, 26, SPOILER, '#AAB6A3')}; color: transparent; cursor: pointer } #askchris .spoiler * { color: transparent } #askchris .spoiler .emote { opacity: 0 } #askchris .spoiler:hover { background: ${patch(80, 26, SPOILER, '#DAE5CF')} }
#askchris .spoiler.is-shown { background: none; color: inherit; cursor: auto; border-bottom: 1px dashed var(--quiet) } #askchris .spoiler.is-shown * { color: revert-layer } #askchris .spoiler.is-shown .emote { opacity: 1 }
#askchris ::highlight(found) { background: var(--ebb); color: var(--black) }
#askchris .note { color: var(--quiet) }

#askchris .term { cursor: pointer; text-decoration: underline 1px var(--orange); text-underline-offset: 4px }
#askchris .term:hover { color: var(--orange) }
#askchris-gloss { position: fixed; z-index: 8001; bottom: max(16px, env(safe-area-inset-bottom)); padding: 24px 66px 28px 34px; font-size: 19px; line-height: 1.55; color: var(--black); animation: ac-up .16s ease-out }
/*Move it above the music player if that's playing*/
body:has(#ee-ost-player.has-player) #askchris-gloss { bottom: 132px }
#askchris-gloss .shape { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; overflow: visible; fill: var(--ebb) }
@keyframes ac-up { from { transform: translateY(16px) } }
#askchris-gloss .head { display: block; font: 400 23px/1.15 'EE Ebberia', serif; font-variant: small-caps } #askchris-gloss .head b { font-weight: 400; color: var(--ab) }
#askchris-gloss .def { display: block; margin-top: 6px }
#askchris-gloss .close { position: absolute; right: 18px; top: 14px; padding: 11px } #askchris-gloss .close:hover { color: #A8381A } #askchris-gloss :focus-visible { outline-color: var(--black) } #askchris-gloss .close svg { display: block; width: 20px; fill: none; stroke: currentColor; stroke-width: 2.2 }
/*Ability colors, a bit darker*/
#askchris-gloss.strength { --ab: #A3203A } #askchris-gloss.dexterity { --ab: #5A5E08 } #askchris-gloss.constitution { --ab: #75480F } #askchris-gloss.intelligence { --ab: #2C4A9E } #askchris-gloss.wisdom { --ab: #1D641B } #askchris-gloss.charisma { --ab: #832B7F }

#askchris .letter { margin: 52px 0 10px; font-size: 34px; color: var(--orange) }
#askchris .entry { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 0 28px; padding: 14px 0; color: var(--unread) }
#askchris .entry h3 { font: 400 1em/1.45 'Averia Serif Libre', serif; font-variant: normal; overflow-wrap: anywhere } #askchris .entry.got h3 { color: #FBF8E5 }
#askchris .takes { font-size: 18px; line-height: 1.5 } #askchris .takes p + p { margin-top: 12px }
#askchris .takes .head { display: block; font: 400 20px/1.4 'EE Ebberia', serif; font-variant: small-caps } #askchris .takes .head b { font-weight: 400 }
#askchris .takes .def { display: block } #askchris .takes .got { color: var(--ebb) } #askchris .takes .got .head { color: var(--quiet) } #askchris .takes .got .head b { color: var(--ab) }
#askchris .takes p:not(.got) { cursor: pointer } #askchris .takes p:not(.got):hover { color: var(--quiet) }
/*Ability colors, a bit lighter*/
#askchris .book .strength { --ab: #D8495F } #askchris .book .dexterity { --ab: #B9C03B } #askchris .book .constitution { --ab: #B17A3C } #askchris .book .intelligence { --ab: #6E88D6 } #askchris .book .wisdom { --ab: #55A952 } #askchris .book .charisma { --ab: #BC63B8 }

#askchris .wait { display: flex; gap: 12px; padding: 30px 14px } #askchris .post .wait { padding: 20px 4px } #askchris .wait i { width: 12px; height: 12px; background: var(--ebb); transform: rotate(45deg); animation: ac-wait 1.2s steps(1) infinite } #askchris .wait i:nth-child(2) { animation-delay: .2s } #askchris .wait i:nth-child(3) { animation-delay: .4s }
@keyframes ac-wait { 50% { background: var(--black); box-shadow: inset 0 0 0 2px var(--ebb) } }

#askchris .back { display: none }
@media (min-width: 1700px) { #askchris, #askchris-gloss { --list: 400px; --talk: 740px; --size: 21px } }
@media (max-width: 1300px) { #askchris, #askchris-gloss { --in: 48px; --list: 320px; --gap: 44px; --talk: minmax(0, 700px) } #askchris { padding-inline: 32px } }
@media (max-width: 1080px) { #askchris, #askchris-gloss { --bar: 58px; --list: 290px; --gap: 32px } }

@media (max-width: 900px) {
  #askchris, #askchris-gloss { --size: 19px; --in: 28px }
  #askchris { display: block; padding-inline: max(22px, calc(50% - 320px)) }
  #askchris:not(.reading) .post, #askchris:not(.reading) .back, #askchris.reading .posts { display: none }
  #askchris .posts { position: static; height: auto; padding-top: 28px } #askchris .posts::after { content: none }
  #askchris .scroll { overflow: visible; margin-right: -14px; padding-right: 0 }
  #askchris .month { top: var(--bar) }
  #askchris .row { padding-block: 10px; font-size: 19px }
  #askchris-gloss { bottom: max(14px, env(safe-area-inset-bottom)); padding: 20px 52px 24px 24px; font-size: 18px; }
  #askchris .post { padding: 26px 0 260px } #askchris h1 { font-size: 38px } #askchris .say { margin-top: 36px } #askchris .pc + .chris, #askchris .chris + .pc { margin-top: 52px }
  /*Stay at the top*/
  #askchris .back { position: sticky; z-index: 4; top: var(--bar); display: flex; align-items: center; gap: 12px; height: 52px; margin: 0 -22px; padding: 0 22px; font-size: 24px; text-decoration: none; background: var(--black) }
  #askchris .back img { width: 20px; transform: scaleX(-1) }
}
@media (prefers-reduced-motion: reduce) { #askchris, #askchris-gloss, #askchris *, #askchris-gloss *, #askchris *::before, #askchris-gloss *::before { animation: none !important; transition: none !important } }
`;

  //Remove the Carrd stuff around it, so that it can use the whole width.
  if (section) for (var e = root; e !== section; e = e.parentNode) {
    [].forEach.call(e.parentNode.children, function (s) { if (s !== e && s.tagName !== 'SCRIPT') s.style.setProperty('display', 'none', 'important'); });
    if (e !== root) ['display:block', 'left:0', 'width:100%', 'max-width:none', 'min-height:0', 'margin:0', 'padding:0', 'border:0', 'background:none'].forEach(function (d) {
      d = d.split(':'); e.style.setProperty(d[0], d[1], 'important');
    });
  }
  var face = document.createElement('link');
  face.rel = 'stylesheet';
  face.href = 'https://fonts.googleapis.com/css2?display=swap&family=Averia+Serif+Libre:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700';
  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(face, style);

  root.setAttribute('aria-busy', 'true');
  root.innerHTML = `
  <nav class="posts" aria-label="Ask Chris">
    <header>
      <h2>Ask Chris</h2>
      <p>From the <a href="https://discord.gg/HsJnXfRXnC" target="_blank" rel="noopener">official Discord</a></p>
      <div class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
        <input type="search" placeholder="Search questions &amp; answers…" aria-label="Search the archive" autocomplete="off" spellcheck="false">
        <button type="button" aria-label="Clear search" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <a class="glossary" href="?glossary#askchris">Glossary <span class="tally"></span></a>
      <p class="count" role="status"></p>
    </header>
    <div class="scroll"></div>
  </nav>
  <a class="back" href="?#askchris"><img src="${BASE}arrow.png" alt="">Ask Chris</a>
  <div class="post"></div>`;

  //The shape of the box
  var ebbBox = (function () {
    var SKETCH = 'M4.5 395.9C4.0 385.1 3.8 374.2 4.0 363.5C4.2 352.8 5.2 342.3 5.8 331.7C6.4 321.1 7.1 310.5 7.5 299.8C8.0 289.1 8.1 278.3 8.7 267.6C9.4 256.8 10.5 246.2 11.6 235.6C12.6 225.0 13.6 214.4 14.8 203.9C16.0 193.4 17.5 183.1 18.8 172.5C20.0 162.0 22.0 151.3 22.2 140.6C22.4 129.9 21.2 119.1 20.0 108.5C18.9 97.8 15.7 87.1 15.4 76.6C15.0 66.0 14.9 54.6 17.9 45.0C21.0 35.5 26.5 25.9 33.5 19.2C40.5 12.6 50.4 6.6 60.1 5.2C69.8 3.7 81.1 9.2 91.8 10.5C102.4 11.9 113.3 12.9 124.0 13.1C134.7 13.2 145.4 12.7 156.0 11.5C166.5 10.3 176.8 6.9 187.4 5.7C198.0 4.4 208.9 3.9 219.6 4.0C230.3 4.1 241.0 5.3 251.6 6.4C262.2 7.5 272.6 9.6 283.2 10.5C293.8 11.5 304.6 11.7 315.4 12.0C326.2 12.3 337.2 11.8 347.9 12.1C358.7 12.4 369.3 13.6 380.1 13.9C390.8 14.3 401.7 14.0 412.6 14.0C423.4 14.0 434.3 14.0 445.1 14.0C456.0 14.0 466.9 14.0 477.7 14.0C488.5 13.9 499.5 14.4 510.2 13.7C520.9 13.0 531.4 11.0 542.0 9.7C552.5 8.4 562.8 6.7 573.5 6.1C584.1 5.5 595.2 5.7 605.9 6.2C616.6 6.7 627.0 8.4 637.6 9.2C648.2 10.0 658.9 10.4 669.6 10.9C680.3 11.3 691.1 11.7 701.9 12.0C712.7 12.3 723.5 12.3 734.3 12.5C745.2 12.6 756.0 13.1 766.8 12.9C777.6 12.7 788.5 11.8 799.3 11.5C810.2 11.2 821.1 10.6 831.8 11.2C842.6 11.7 855.0 10.7 863.8 14.7C872.7 18.8 880.7 26.8 884.9 35.6C889.0 44.4 888.1 56.8 889.0 67.5C889.8 78.3 889.7 89.2 889.9 100.1C890.1 110.9 889.5 121.9 890.1 132.6C890.7 143.3 892.8 153.6 893.4 164.2C894.0 174.9 893.8 185.8 893.5 196.5C893.2 207.3 892.5 218.0 891.6 228.6C890.7 239.3 889.3 249.8 888.2 260.4C887.0 271.1 885.8 281.8 884.6 292.4C883.4 303.0 881.8 313.3 881.1 324.0C880.3 334.6 880.1 345.5 880.0 356.3C879.8 367.1 879.6 378.0 880.0 388.8C880.4 399.6 881.7 410.2 882.4 421.0C883.1 431.7 883.6 442.5 884.2 453.2C884.8 464.0 885.6 474.7 885.9 485.5C886.3 496.3 885.8 507.3 886.1 518.1C886.4 528.9 887.6 539.6 887.9 550.4C888.2 561.2 888.0 572.1 888.0 582.9C888.0 593.8 888.0 604.6 888.0 615.5C888.0 626.3 887.7 637.3 888.0 648.0C888.3 658.8 889.4 669.5 889.7 680.3C890.0 691.0 890.5 702.0 889.9 712.8C889.3 723.5 889.7 734.8 886.4 744.5C883.2 754.2 878.0 765.3 870.3 771.2C862.7 777.0 850.7 778.1 840.3 779.5C829.9 781.0 818.7 779.9 807.8 780.0C797.0 780.1 786.1 780.3 775.3 779.9C764.5 779.6 753.8 778.5 743.0 778.1C732.2 777.8 721.3 778.1 710.5 777.7C699.7 777.4 688.9 776.3 678.1 776.0C667.3 775.7 656.3 775.7 645.5 776.0C634.8 776.3 624.1 777.2 613.4 777.8C602.7 778.3 591.8 778.5 581.1 779.2C570.4 780.0 559.8 781.4 549.2 782.4C538.6 783.4 528.1 784.8 517.4 785.2C506.8 785.6 496.1 785.1 485.3 784.8C474.6 784.5 463.7 784.1 453.1 783.4C442.4 782.6 431.9 780.7 421.2 780.1C410.5 779.6 399.6 780.0 388.7 780.0C377.9 780.0 367.0 780.0 356.2 780.0C345.3 780.0 334.5 780.0 323.6 780.0C312.8 780.0 301.9 780.0 291.1 780.0C280.2 780.0 269.4 780.0 258.5 780.0C247.7 780.0 236.8 779.8 226.0 780.1C215.1 780.5 204.4 781.6 193.6 781.9C182.7 782.2 171.8 782.2 161.0 781.9C150.2 781.6 139.6 780.4 128.8 780.1C118.0 779.8 107.1 780.1 96.2 780.0C85.4 779.9 74.4 780.5 63.8 779.4C53.2 778.2 40.9 778.0 32.7 773.0C24.4 768.0 17.7 758.6 14.1 749.3C10.4 740.0 11.2 728.1 10.7 717.4C10.1 706.7 10.3 695.8 10.6 685.0C10.8 674.2 11.6 663.4 12.2 652.6C12.7 641.8 13.6 631.2 13.9 620.4C14.2 609.6 13.9 598.7 14.0 587.8C14.0 577.0 14.6 566.1 14.2 555.5C13.9 544.9 12.6 534.8 12.0 524.3C11.4 513.8 10.8 503.1 10.4 492.4C10.0 481.7 10.1 470.8 9.6 460.1C9.1 449.3 8.2 438.6 7.3 427.9C6.5 417.2 5.1 406.6 4.5 395.9Z';
    //Don't stretch the corners, only the parts between them.
    var PEN = SKETCH.match(/[MCZ]|-?[\d.]+/g), W = 897, H = 789, CORNER = 80, SCALE = .5;
    function bend(v, from, to) {
      if (v < CORNER) return v * SCALE;
      if (v > from - CORNER) return to - (from - v) * SCALE;
      return CORNER * SCALE + (v - CORNER) / (from - 2 * CORNER) * (to - 2 * CORNER * SCALE);
    }
    //How scraggly it is. 0 is straight.
    var WOBBLE = .45, ROUND = 44;
    function calm(x, y, keep) {
      var cx = Math.min(Math.max(x, 12 + ROUND), W - 11 - ROUND), cy = Math.min(Math.max(y, 12 + ROUND), H - 9 - ROUND);
      var far = Math.hypot(x - cx, y - cy) || 1, px = cx + (x - cx) / far * ROUND, py = cy + (y - cy) / far * ROUND;
      return [px + (x - px) * keep, py + (y - py) * keep];
    }
    function outline(w, h) {
      var across = (w - 2 * CORNER * SCALE) / ((W - 2 * CORNER) * SCALE), down = (h - 2 * CORNER * SCALE) / ((H - 2 * CORNER) * SCALE), x = null;
      return PEN.map(function (p) {
        if (/[MCZ]/.test(p)) return p;
        if (x === null) { x = +p; return ''; }
        var side = +p > CORNER && +p < H - CORNER, run = side ? down : x > CORNER && x < W - CORNER ? across : Math.min(across, down);
        var at = calm(x, +p, WOBBLE * Math.min(1, run)); x = null;
        return bend(at[0], W, w).toFixed(1) + ' ' + bend(at[1], H, h).toFixed(1);
      }).join(' ');
    }
    return outline;
  })();

  //Find the glossary words in the text and make one per paragraph clickable.
  var Terms = (function () {
    //Same matching as in the game (Glossary.cs)
    var L = '[\\p{L}\\p{M}\\p{N}_]', EDGE = '(?:(?<=' + L + ')(?!' + L + ')|(?<!' + L + ')(?=' + L + '))';
    function pattern(term, exact) {
      var word = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(EDGE + word + (exact ? '' : "(?:'s|" + L + '{0,2})?') + EDGE, exact === '#' ? 'gu' : 'giu');
    }
    //Phones use another apostrofe
    function plain(s) { return s.replace(/\u2019/g, "'"); }
    function key(name) { return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
    var ENTRIES = [];
    function learn(glossary) { ENTRIES = glossary.map(function (g) {
      var rule = g[4], alone = rule === '@' || rule === '#';
      var looks = (alone || !rule ? [rule + g[0]] : rule.split(',')).map(function (w) {
        var exact = /^[@#]/.test(w) ? w[0] : '', term = plain(exact ? w.slice(1) : w);
        return { quick: term.toLowerCase(), find: pattern(term, exact) };
      });
      return { id: key(g[0]) + '|' + g[1] + '|' + g[2], name: g[0], ability: g[1], dc: g[2], text: g[3], looks: looks };
    }); }

    //Save which ones have been read
    var STORE = 'ac-glossary', got = {};
    try { JSON.parse(localStorage.getItem(STORE) || '[]').forEach(function (id) { got[id] = true; }); } catch (e) {  }
    function mark(id) {
      got[id] = true;
      try { localStorage.setItem(STORE, JSON.stringify(Object.keys(got))); } catch (e) {  }
    }
    function offer(block) {
      if (!block || block.querySelector('.term')) return null;
      //Skip links, code and spoilers
      var walk = document.createTreeWalker(block, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n, text = '', parts = [];
      while ((n = walk.nextNode())) {
        if (n.nodeType !== 3) { if (/^(BR|IMG|A|CODE|PRE)$/.test(n.nodeName)) text += '\n'; continue; }
        if (n.parentElement.closest('a, code, pre, .spoiler:not(.is-shown)')) { text += '\n'; continue; }
        parts.push({ node: n, from: text.length });
        text += plain(n.data).replace(/:\w{2,}:/g, function (name) { return ' '.repeat(name.length); }); //Skip emotes
      }
      var low = text.toLowerCase();
      for (var i = 0; i < ENTRIES.length; i++) {
        var x = ENTRIES[i];
        if (got[x.id]) continue;
        for (var k = 0; k < x.looks.length; k++) {
          var look = x.looks[k], m;
          if (low.indexOf(look.quick) < 0) continue;
          look.find.lastIndex = 0;
          while ((m = look.find.exec(text))) {
            var part = parts.find(function (p) { return m.index >= p.from && m.index + m[0].length <= p.from + p.node.data.length; });
            if (!part) continue;
            var word = part.node.splitText(m.index - part.from), el = document.createElement('span');
            word.splitText(m[0].length);
            el.className = 'term'; el.tabIndex = 0; el.setAttribute('role', 'button'); el.dataset.id = x.id;
            word.replaceWith(el); el.append(word);
            return el;
          }
        }
      }
      return null;
    }
    var BLOCKS = 'p, blockquote, li, .text > div';
    function link(root) {
      [].slice.call(root.querySelectorAll(BLOCKS)).forEach(function (b) { if (!b.querySelector(BLOCKS)) offer(b); });
    }

    var box = null, after = null;
    function el(tag, cls, text) { var e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; }
    function title(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

    function fill(x) {
      var head = el('span', 'head'), def = el('span', 'def'), close = el('button', 'close');
      box.className = x.ability;
      head.append(el('b', '', title(x.ability)), ' dc ' + x.dc + ': Success');
      def.innerHTML = x.text; def.prepend(x.name + ' - ');
      close.type = 'button'; close.setAttribute('aria-label', 'Close');
      close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      close.addEventListener('click', leave);
      box.append(head, def, close);
    }

    //Close it after a while, but not if the mouse is on it.
    var timer = 0, held = false;
    function stop() { clearTimeout(timer); }
    function wait(ms) { stop(); if (!held) timer = setTimeout(shut, ms || 4000 + box.textContent.length * 45); }
    function hold() { held = true; stop(); }
    function release() { if (box && !box.matches(':hover') && !box.contains(document.activeElement)) { held = false; wait(4000); } }

    function shape() {
      box.insertAdjacentHTML('afterbegin', '<svg class="shape" aria-hidden="true"><path d="' + ebbBox(box.offsetWidth, box.offsetHeight) + '"/></svg>');
    }

    //Move the page up if the word ends up behind the box
    function place(bottom) {
      var m = root.querySelector('.post').getBoundingClientRect();
      var out = Math.min(30, m.left - 6);
      box.style.left = m.left - out + 'px'; box.style.width = m.width + 2 * out + 'px'; shape();
      var over = bottom + 36 - box.getBoundingClientRect().top;
      if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }

    function shut() {
      if (!box) return;
      stop(); held = false;
      box.remove(); box = null;
    }
    function leave() { var to = after; shut(); if (to && to.isConnected) to.focus({ preventScroll: true }); }

    function show(word, byKey) {
      shut();
      var id = word.dataset.id, block = word.closest(BLOCKS);
      var bottom = [].slice.call(word.getClientRects()).pop().bottom;
      var all = [].slice.call(root.querySelectorAll('.term')), later = all[all.indexOf(word) + 1] || null;
      mark(id);
      //Same word can be in more places, so update them all.
      after = all.filter(function (w) { return w.dataset.id === id; }).map(function (w) {
        var b = w.closest(BLOCKS);
        w.replaceWith.apply(w, [].slice.call(w.childNodes)); b.normalize();
        return b === block ? offer(b) : (offer(b), null);
      }).find(Boolean) || later;
      if (after && !after.isConnected) after = null;
      box = el('span', ''); box.id = 'askchris-gloss'; box.setAttribute('role', 'status');
      //Only a real mouse can hold it open
      box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold(); });
      box.addEventListener('pointerleave', release);
      box.addEventListener('focusin', hold);
      box.addEventListener('focusout', function () { setTimeout(release); });
      fill(ENTRIES.find(function (x) { return x.id === id; }));
      document.body.append(box);
      place(bottom); wait();
      if (byKey) box.querySelector('.close').focus({ preventScroll: true });
      changed();
    }

    document.addEventListener('click', function (e) {
      var word = e.target.closest('#askchris .term');
      if (word) show(word);
      else if (box && !box.contains(e.target)) shut();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box) { if (box.contains(document.activeElement)) leave(); else shut(); }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('#askchris .term')) { e.preventDefault(); show(e.target, true); }
    });
    var wide = innerWidth;
    addEventListener('resize', function () { if (innerWidth !== wide) { wide = innerWidth; shut(); } });

    function tally() { return { got: ENTRIES.filter(function (x) { return got[x.id]; }).length, all: ENTRIES.length }; }
    //The full glossary. Unread ones are gray.
    function list() {
      var all = {}, f = document.createDocumentFragment(), letter = '';
      ENTRIES.forEach(function (x) {
        var k = key(x.name), t = all[k] = all[k] || { name: title(x.name), key: k, takes: [] };
        t.takes.push(x);
      });
      function by(t) { return t.key.replace(/^the /, ''); }
      Object.keys(all).map(function (k) { return all[k]; }).sort(function (a, b) { return by(a).localeCompare(by(b), 'en'); }).forEach(function (t) {
        var first = by(t).charAt(0).toUpperCase(), row = el('div', 'entry'), takes = el('div', 'takes');
        if (first !== letter) f.append(el('h2', 'letter', letter = first));
        row.append(el('h3', '', t.name), takes);
        t.takes.forEach(function (x) {
          var p = el('p', x.ability), head = el('span', 'head'), def = el('span', 'def');
          head.append(el('b', '', title(x.ability)), ' dc ' + x.dc);
          def.innerHTML = x.text;
          p.append(head, def);
          if (got[x.id]) { p.classList.add('got'); row.classList.add('got'); }
          else { p.dataset.id = x.id; p.tabIndex = 0; p.setAttribute('role', 'button'); }
          takes.append(p);
        });
        f.append(row);
      });
      return f;
    }

    function read(p) {
      mark(p.dataset.id);
      p.classList.add('got'); p.closest('.entry').classList.add('got');
      p.removeAttribute('role'); delete p.dataset.id;
      changed();
    }
    document.addEventListener('click', function (e) {
      var p = e.target.closest('#askchris .takes p[data-id]');
      //Don't count it as a click if you are selecting text
      if (p && getSelection().isCollapsed) read(p);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('#askchris .takes p[data-id]')) { e.preventDefault(); read(e.target); }
    });

    return { learn: learn, link: link, shut: shut, tally: tally, list: list };
  })();

  var list = root.querySelector('.scroll'), input = root.querySelector('input'), clear = root.querySelector('.search button');
  var count = root.querySelector('.count'), main = root.querySelector('.post'), back = root.querySelector('.back');
  var HOME = document.title, narrow = matchMedia('(max-width: 900px)');
  var posts = [], shown = [], words = [], current = null, bookLink = root.querySelector('.glossary');

  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function date(ts, how) { return new Date(ts).toLocaleDateString('en-GB', how || { day: 'numeric', month: 'long', year: 'numeric' }); }
  function plain(html, spoilers) {
    var d = new DOMParser().parseFromString(html.replace(/<br>|<\/p>/g, ' $&'), 'text/html');
    if (!spoilers) d.querySelectorAll('.ac-spoiler').forEach(function (s) { s.replaceWith('…'); });
    return d.body.textContent.replace(NAME, function (all, name) { return EMOTES[name.toLowerCase()] ? '' : all; }).replace(/\s+/g, ' ').trim();
  }
  var NAME = /:(\w{2,}):/g;
  //Swap :names: for the emote pictures
  function emotes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = w.nextNode())) if (!n.parentElement.closest('a, code, pre')) nodes.push(n);
    nodes.forEach(function (node) {
      var parts = node.data.split(NAME);
      if (parts.length < 2) return;
      node.replaceWith.apply(node, parts.map(function (part, i) {
        if (!(i % 2)) return part;
        var size = EMOTES[part.toLowerCase()];
        if (!size) return ':' + part + ':';
        var img = new Image(size[0], size[1]);
        img.className = 'emote'; img.alt = ':' + part + ':'; img.title = part; img.src = BASE + 'emotes/' + part.toLowerCase() + '.webp';
        return img;
      }));
    });
    root.normalize();
  }
  function isDev(m) { return m.dev || m.chris; } //Old name was chris

  //Only the number in the adress matters
  var ADDRESS = '#askchris', settled = true;
  function here() { return location.hash.toLowerCase() === ADDRESS; }
  function open() { return here() && (!section || section.classList.contains('active') && !section.classList.contains('inactive')); }
  function address(t) {
    var s = t.title.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-|-$/g, '');
    return '?post=' + (s ? s + '-' : '') + t.id + ADDRESS;
  }
  function param(name) { return here() ? new URLSearchParams(location.search).get(name) : null; }
  function asked() { var p = param('post'); return p === null ? null : (/\d+$/.exec(p) || [''])[0]; }
  function wantsBook() { return param('glossary') !== null; }
  function byId(id) { return posts.find(function (t) { return t.id === id; }); }

  function prepare(threads) {
    threads.forEach(function (t) {
      t.id = String(t.id);
      t.open = t.messages.map(function (m) { return plain(m.html); }).join(' ');
      t.hay = (t.title + ' ' + t.messages.map(function (m) { return m.author + ' ' + plain(m.html, true); }).join(' ')).toLowerCase();
    });
    return threads;
  }
  //Spoilers in titles
  function titled(el, title) {
    title.split(/\|\|/).forEach(function (part, i) { if (part) el.append(i % 2 ? spoiler(make('span', 'spoiler', part), el.tagName === 'B') : marked(part)); });
    return el;
  }
  function spoiler(el, still) { if (!still) { el.tabIndex = 0; el.setAttribute('role', 'button'); } return el; }
  function escaped() { return words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'); }
  function marked(text) {
    var f = document.createDocumentFragment();
    if (!words.length) { f.append(text); return f; }
    text.split(new RegExp('(' + escaped() + ')', 'gi')).forEach(function (part, i) { f.append(i % 2 ? make('mark', '', part) : part); });
    return f;
  }
  //Show where the search word is if it's not in the title
  function under(t) {
    if (!words.length) return '';
    var title = t.title.toLowerCase(), w = words.find(function (x) { return title.indexOf(x) < 0; });
    if (!w) return '';
    var at = t.open.toLowerCase().indexOf(w);
    if (at < 0) return '';
    var from = at < 40 ? 0 : t.open.indexOf(' ', at - 40) + 1;
    return (from ? '…' : '') + t.open.slice(from, from + 320);
  }
  function row(t) {
    var a = make('a', 'row'); a.href = address(t); a.dataset.id = t.id; a.tabIndex = -1;
    a.append(titled(make('b'), t.title));
    var u = under(t); if (u) { var s = make('small'); s.append(marked(u)); a.append(s); }
    return a;
  }
  function drawList() {
    var f = document.createDocumentFragment(), month = '';
    shown.forEach(function (t) {
      var m = date(t.createdAt, { month: 'long', year: 'numeric' });
      if (m !== month) f.append(make('h3', 'month', month = m));
      f.append(row(t));
    });
    list.replaceChildren(f);
    markRow();
  }
  function rows() { return [].slice.call(list.querySelectorAll('.row')); }
  function markRow() {
    var all = rows(), hit = null;
    all.forEach(function (a) {
      var on = current && a.dataset.id === current.id && (!narrow.matches || asked());
      a.tabIndex = -1;
      if (on) { hit = a; a.setAttribute('aria-current', 'page'); } else a.removeAttribute('aria-current');
    });
    if (hit || all[0]) (hit || all[0]).tabIndex = 0; //Arrow keys to move in the list
    return hit;
  }
  function reveal(a, center) {
    if (!a || narrow.matches) return;
    var top = a.offsetTop - list.offsetTop, room = 40;
    if (top - room < list.scrollTop || top + a.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = center ? top - list.clientHeight / 3 : top < list.scrollTop + room ? top - room : top + a.offsetHeight - list.clientHeight + 10;
  }
  function search() {
    var q = input.value.trim().toLowerCase();
    clear.hidden = !input.value;
    words = q.split(/\s+/).filter(Boolean);
    shown = words.length ? posts.filter(function (t) { return words.every(function (w) { return t.hay.indexOf(w) >= 0; }); }) : posts;
    count.textContent = !words.length ? '' : !shown.length ? 'Nothing matches, try fewer or different words.' : shown.length + (shown.length === 1 ? ' matching thread' : ' matching threads');
    drawList();
    if (words.length) list.scrollTop = 0; else reveal(list.querySelector('[aria-current]'), true);
    light();
  }
  //Highlight the search words
  function light() {
    if (!window.CSS || !CSS.highlights) return;
    CSS.highlights.delete('found');
    if (!words.length) return;
    var hl = new Highlight(), re = new RegExp(escaped(), 'gi');
    main.querySelectorAll('.text').forEach(function (x) {
      var w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), n, m;
      while ((n = w.nextNode())) {
        if (n.parentElement.closest('.spoiler:not(.is-shown)')) continue;
        re.lastIndex = 0;
        while ((m = re.exec(n.data))) { var r = new Range(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); hl.add(r); }
      }
    });
    CSS.highlights.set('found', hl);
  }

  function body(html) {
    var d = make('div'); d.innerHTML = html.replace(/(^|<p>|<br>)-#\s*/g, '$1'); //Small text from Discord
    d.querySelectorAll('.ac-spoiler').forEach(function (s) { s.className = 'spoiler'; spoiler(s); });
    emotes(d);
    d.querySelectorAll('a').forEach(function (a) {
      a.target = '_blank'; a.rel = 'noopener';
      //If it's a link to a picture, then show the picture.
      if (/\.(png|jpe?g|gif|webp|avif)$/i.test(a.pathname) && a.textContent.trim() === a.getAttribute('href')) {
        var img = new Image(); img.alt = '';
        img.onload = function () { a.replaceChildren(img); }; img.src = a.href;
      }
    });
    return d;
  }
  function draw(t) {
    Terms.shut();
    current = t;
    var f = document.createDocumentFragment(), head = make('header', 'title'), h1 = titled(make('h1'), t.title);
    h1.tabIndex = -1; head.append(h1, make('p', '', date(t.createdAt))); f.append(head);
    var last = null, text = null, day = date(t.createdAt);
    t.messages.forEach(function (m) {
      var part = body(m.html);
      if (!part.textContent.trim() && !part.querySelector('img, a')) return; //Picture that only exists on Discord
      var same = last && last.author === m.author && !(m.replyTo && m.replyTo !== m.author);
      if (!same) {
        //Don't use section here, Carrd will hide the wrong page.
        var say = make('div', 'say ' + (isDev(m) ? 'chris' : 'pc')), who = make('h2', 'who', m.author), today = date(m.ts);
        if (m.replyTo && (!last || last.author !== m.replyTo)) who.append(make('small', '', 'replying to ' + m.replyTo));
        if (today !== day) { who.append(make('small', '', today)); day = today; }
        text = make('div', 'text'); say.append(who, text); f.append(say);
      }
      text.append(part); last = m;
    });
    f.querySelectorAll('.text').forEach(function (x) { Terms.link(x); });
    main.replaceChildren(f);
    light();
  }
  function drawBook() {
    Terms.shut(); current = null;
    var head = make('header', 'title'), h1 = make('h1', '', 'Glossary'), all = make('div', 'book');
    h1.tabIndex = -1; head.append(h1, make('p', 'tally')); all.append(Terms.list());
    main.replaceChildren(head, all); tally();
  }
  function tally() { var n = Terms.tally(); if (!n.all) return; root.querySelectorAll('.tally').forEach(function (e) { e.textContent = n.got + ' / ' + n.all; }); }
  function changed() { tally(); light(); }
  function note(text) { current = null; var p = make('p', 'note', text); p.setAttribute('role', 'status'); main.replaceChildren(p); }
  function waiting() { var w = make('div'), i = make('div', 'wait'); i.append(make('i'), make('i'), make('i')); w.append(i); main.replaceChildren(w); list.replaceChildren(i.cloneNode(true)); }

  //Show the post from the adress. If theres none, show the newest one.
  function place(y) { if (open() && settled) scrollTo(0, y || 0); }
  function title(text) { if (here()) document.title = text; }
  function go(y) {
    var id = asked(), t = id === null ? posts[0] : byId(id);
    root.classList.toggle('reading', id !== null || wantsBook());
    if (wantsBook()) bookLink.setAttribute('aria-current', 'page'); else bookLink.removeAttribute('aria-current');
    if (wantsBook()) { drawBook(); title('Glossary - Esoteric Ebb'); markRow(); place(y); return null; }
    if (!t) { note('Nothing matches, try fewer or different words.'); title(HOME); }
    else { if (t !== current) draw(t); title(id === null ? HOME : t.title.replace(/\|\|/g, '') + ' - Esoteric Ebb'); }
    var hit = markRow();
    place(y);
    return hit;
  }
  function keep() { history.replaceState(Object.assign({}, history.state, { y: Math.round(scrollY) }), ''); }
  function visit(url, focus) {
    var from = root.classList.contains('reading') ? 'post' : 'list';
    keep();
    history.pushState({ y: 0, from: from }, '', url);
    Terms.shut();
    var hit = go(0);
    reveal(hit);
    if (focus) { var h = main.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
  }
  root.addEventListener('click', function (e) {
    var s = e.target.closest('.spoiler:not(.is-shown)');
    if (s && !s.closest('.row')) { e.preventDefault(); uncover(s); return; }
    var a = e.target.closest('.row, .back, .glossary');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (a !== back) return visit(a.getAttribute('href'), true);
    //Go back to the same place in the list
    if (history.state && history.state.from === 'list') return history.back();
    var was = current;
    visit(location.pathname + ADDRESS);
    var r = was && list.querySelector('[data-id="' + was.id + '"]');
    if (r) { r.scrollIntoView({ block: 'center' }); r.focus({ preventScroll: true }); }
  });
  function uncover(s) { s.classList.add('is-shown'); s.removeAttribute('tabindex'); s.removeAttribute('role'); if (s.closest('.text')) Terms.link(s.closest('.text')); light(); }
  addEventListener('popstate', function (e) { if (!posts.length || !open()) return; Terms.shut(); reveal(go(e.state && e.state.y), true); });
  var tick = 0;
  addEventListener('scroll', function () { clearTimeout(tick); tick = setTimeout(function () { if (posts.length && open() && settled) keep(); }, 160); }, { passive: true });
  narrow.addEventListener('change', function () { reveal(markRow(), true); });

  addEventListener('hashchange', function (e) {
    var inside = param('post') !== null || wantsBook();
    if (!here()) {
      //Remove the post from the adress when leaving
      settled = false; Terms.shut();
      var q = new URLSearchParams(location.search);
      if (q.has('post') || q.has('glossary')) {
        q.delete('post'); q.delete('glossary'); q = q.toString();
        history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);
      }
    } else if (open() && settled) {
      //If you click Ask Chris when already here, go back to the start.
      if (!inside) return;
      e.stopImmediatePropagation();
      keep(); history.pushState({ y: 0, from: 'post' }, '', location.pathname + ADDRESS); go(0);
    } else { settled = false; if (posts.length) go(); }
  }, true);
  //Tell Carrd when you go back or forward
  addEventListener('popstate', function () {
    setTimeout(function () {
      if (section && here() !== (section.classList.contains('active') && !section.classList.contains('inactive'))) dispatchEvent(new HashChangeEvent('hashchange'));
    }, 50);
  });
  //Carrd scrolls to the top, so wait for that first.
  if (section) new MutationObserver(function () {
    if (settled || !open()) return;
    settled = true;
    if (posts.length) reveal(go(history.state && history.state.y), true);
  }).observe(section, { attributes: true, attributeFilter: ['class'] });

  root.addEventListener('keydown', function (e) {
    var at = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && at.classList.contains('spoiler')) { e.preventDefault(); uncover(at); return; }
    if (at === input) {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; search(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); var f = rows()[0]; if (f) step(f); }
      if (e.key === 'Enter' && words.length && shown.length) visit(address(shown[0]), true);
      return;
    }
    if (!at.classList.contains('row')) return;
    var all = rows(), i = all.indexOf(at), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1, PageDown: Math.min(i + 10, all.length - 1), PageUp: Math.max(i - 10, 0) }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (to < 0) input.focus(); else if (all[to]) step(all[to]);
  });
  function step(a) { rows().forEach(function (x) { x.tabIndex = -1; }); a.tabIndex = 0; a.focus({ preventScroll: true }); if (narrow.matches) a.scrollIntoView({ block: 'nearest' }); else reveal(a); }

  var typing = 0;
  input.addEventListener('input', function () { clearTimeout(typing); typing = setTimeout(search, 120); });
  clear.addEventListener('click', function () { input.value = ''; search(); input.focus(); });

  //Use the saved copy first, then get the new one.
  var painted = '';
  function take(data) {
    var raw = JSON.stringify(data.threads);
    if (raw === painted) return;
    var first = !painted, before = current && JSON.stringify(current.messages), y = first ? history.state && history.state.y : scrollY;
    painted = raw; posts = prepare(JSON.parse(raw)); root.removeAttribute('aria-busy');
    if (!posts.length) { list.replaceChildren(); return note('No threads yet.'); }
    var top = list.scrollTop, same = current && byId(current.id);
    //Dont redraw a post while someone is reading it
    if (same && JSON.stringify(same.messages) === before && (asked() !== null || same === posts[0])) current = same; else current = null;
    search();
    if (current || (!first && wantsBook())) list.scrollTop = top; else { reveal(go(y), true); if (!first) list.scrollTop = top; }
  }
  function get(query) { return fetch(WORKER + query).then(function (r) { if (!r.ok) throw new Error('worker answered ' + r.status); return r.json(); }); }
  function save(data) { try { localStorage.setItem('ac-last', JSON.stringify(data)); } catch (e) {  } }

  waiting();
  fetch(BASE + 'glossary.json').then(function (r) { if (!r.ok) throw new Error('glossary answered ' + r.status); return r.json(); }).then(function (all) {
    Terms.learn(all); tally();
    if (wantsBook() && posts.length) { var y = scrollY; drawBook(); place(y || history.state && history.state.y); }
    else main.querySelectorAll('.text').forEach(function (x) { Terms.link(x); });
  }).catch(function (e) { console.warn('[ask-chris]', e.message); });
  root.classList.toggle('reading', asked() !== null || wantsBook());
  tally();
  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('ac-last')); } catch (e) {  }
  if (cached && cached.threads) take(cached);

  get('/?t=' + Math.floor(Date.now() / 600000)).then(function (data) {
    if (!data || !data.threads) throw new Error('bad payload');
    save(data); take(data);
    //Ask again until the worker has gotten all the posts
    var tries = 0;
    (function pump(left) {
      if (!(left > 0) || tries++ >= 8) return;
      setTimeout(function () {
        get('/?warm=1&r=' + Date.now()).then(function (j) {
          if (j.backlog > 0) return pump(j.backlog);
          return get('/?t=' + Date.now()).then(function (all) { if (all.threads) { save(all); take(all); } });
        }).catch(function (e) { console.warn('[ask-chris]', e.message); });
      }, tries === 1 ? 1500 : 4000);
    })(data.backlog);
  }).catch(function (e) {
    console.warn('[ask-chris]', e.message);
    if (posts.length) return; //Keep the old copy if it fails
    root.removeAttribute('aria-busy'); list.replaceChildren();
    root.classList.add('reading'); note('Could not load the archive right now.');
  });
})();
