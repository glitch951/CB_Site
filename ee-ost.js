//Soundtrack page for Esoteric Ebb. Needs the ost folder.
(function () {
  'use strict';
  if (window.__eeOst) return;
  window.__eeOst = true;

  var HERE = document.currentScript;
  var BASE = HERE.src.replace(/[^\/]*([?#].*)?$/, '') + 'ost/';

  var COMPOSERS = 'Anders Bach, Brian Batz and Kristian Paulsen';

  var VOLS = [
    {
      title:    'Esoteric Ebb, Vol. 1',
      credits: [
        '24 tracks composed, produced and mixed by Anders Bach, Brian Batz and Kristian Paulsen.',
        'Mastered by Angel Marcloid at Angel Hair Audio. Released by The Big Oil Recording Company.'
      ],
      album: '592533375',

      listen: [
        { label: 'Spotify',  note: 'Stream',            url: 'https://open.spotify.com/album/5dqcutGdziX0pR0sMOQyuR' },
        { label: 'Bandcamp', note: 'Stream & download', url: 'https://andersbachbrianbatzkristianpaulsen.bandcamp.com/album/oil072-esoteric-ebb-vol-1-original-soundtrack' }
      ],

      buy: [
        { label: 'Bandcamp',          note: 'From the label', url: 'https://andersbachbrianbatzkristianpaulsen.bandcamp.com/album/oil072-esoteric-ebb-vol-1-original-soundtrack' },
        { label: 'Cartridge Thunder', note: 'US',             url: 'https://cartridgethunder.com/products/esoteric-ebb-vol-1-original-soundtrack' },
        { label: 'Amazon',            note: 'UK',             url: 'https://www.amazon.co.uk/Esoteric-Ebb-Vol-1-VINYL/dp/B0H4RRW73V/' },
        { label: 'Juno',              note: 'UK',             url: 'https://www.juno.co.uk/products/anders-bach-brian-batz-esoteric-ebb-vol-1-vinyl/1164313-01/' },
        { label: 'Proper Music',      note: 'UK',             url: 'https://propermusic.com/products/andersbachbrianbatzkristianpaulsen-esotericebbvol1' }
      ],

      //Title | length | spotify id. If there's no id it opens Bandcamp instead.
      tracks: [
        'Endless Ebb | 1:48 | 0GSpY1V3CRCBabsruB8ZIj',
        'Waking Morgue | 3:25 | 7KJNc8wwxhDwKNqiupEMeG',
        'Norvik | 5:40 | 6Uh7Tom49GG8fISk5IPI6k',
        'Peril | 3:21 | 4glPTPjNqRJZfY95kWuGLU',
        'Comrades | 2:54 | 0u5mT6GhvUasJEpX4TQqLI',
        'Dear Snell | 2:53 | 5eNseA0UExyaAZNu7nCY27',
        'At The Throne | 4:04 | 4Lfe9GbEwVIHQX0CYPz7se',
        'This Halo Glows | 4:36 | 5NmX0wBxQiJmRoy5vQBwMq',
        'Merchants | 4:40 | 1UwwnCymAtY4mDKTM6Wkin',
        'Night on Tolstad | 1:55 | 7Ma45ftBamzWcE7BndwD1n',
        'Questions Need Answering | 2:56 | 0kFsM1j1IqQi4vVztGxtVo',
        'Waterlane | 4:51 | 1Jnt5PXtvC1MSsILsehgZJ',
        'Dank Bodies, Mooring Visage | 2:30 | 1TtbrQGIjRJo3VHy8zaZmJ',
        'Light of Brr | 3:04 | 3YsidP9SI1yYjpIkv7yuT0',
        'The Cabin | 5:17 | 0fby2SHlNtCL5dqaF6UD5n',
        'Shwmae, Dyn Metel Rhyfedd! | 4:07 | 4RvIdzsRVlGa2ZoDEyx1bu',
        'Roots | 2:32 | 0kLvWNOkfsjow1Uuy84eTm',
        'A Specter, A Trifler | 5:03 | 0Vmu9HeRwOgvHE7zHgwCeM',
        'Entering the Pillar | 3:06 | 27ZKUs5vxIMq5rPg804ftz',
        'The Missing Paladin (feat. Sleep Party People) | 4:49 | 2NHjPIXQJz7787mJDm6oPD',
        'Chosen of Urth (feat. Seiðr) | 6:36 | 3Cf6eOacqslQmKOdYwSIJf',
        'Voids of Resolution | 5:16 | 39AssLJ59edghzVL7oG7xs',
        'Days of Jor (feat. MØ & GNOM) | 5:53 | 7CBMFsslIW9rzmpGco8HHC',
        'An Esoteric Ebb | 3:39 | 62XP1MuEC3BFpuhuiruUmE'
      ]
    },

    {
      title:    'Esoteric Ebb, Vol. 2',
      credits: [
        '22 tracks composed, produced and mixed by Anders Bach, Brian Batz and Kristian Paulsen.',
        'Out 24 July 2026 by The Big Oil Recording Company.'
      ],
      album: '3281776048',

      //Vol 2 is part of the combined album on Spotify
      listen: [
        { label: 'Spotify',  note: 'Stream',      url: 'https://open.spotify.com/album/6iOh5l6FuVPh0DQRGEgnzD' },
        { label: 'Bandcamp', note: 'Stream & download',  url: 'https://andersbachbrianbatzkristianpaulsen.bandcamp.com/album/esoteric-ebb-vol-2-original-soundtrack-2' }
      ],

      //No vinyl yet. Add it here later.
      buy:  [],
      note: '',

      tracks: [
        "Nearly's Song | 3:57 | 7bRaVBPpILlvashVogt2mS",
        'Norvikian Decay | 3:36 | 1VOOUUFwM3vi80TBS0bKKx',
        'Outside | 3:59 | 6d7P5fo3Ct8JlWVANLiqi1',
        "The Prison of Toulin'catl | 6:58 | 7yg9StfJkUUxtpFT6Mwty5",
        'Calmness Is a Still | 2:48 | 3WX31XqDUMX4DvaNITtKjl',
        'The Tower | 3:33 | 5A56IzaOAaTM7tWIy3wVWH',
        'Burnt | 4:12 | 1MMSRW4W7cuWKa0VO5nK5o',
        'Meriadoc Sleeps | 1:20 | 4li9utAqQxS57hxYSPF1De',
        'The Presence of Sageleaf | 5:23 | 4qelqfTYf1j4sKc89MlD0U',
        'Patriots | 4:32 | 75B8bjMALZ3c5HYJAJ52Ez',
        'Distill Portside | 4:00 | 1PJNXImC2dSCfNi4mJuqq9',
        "At Snurre's | 3:41 | 5E3r40Ek92kGdRceUXnxIA",
        'Long Rest | 0:23 | 2AWsCOrw9Fz9tsPUbnJIvZ',
        'Highland Fling | 2:52 | 0ZsPvdkTw8fK9AnGuoO4mr',
        'Undercoast | 6:04 | 0wB9QFKESHaXtN2qgAiulP',
        'Crypts | 2:23 | 6xDHQZ1inOQxwZbNwMYbRo',
        "Kraiid's Teeth | 3:16 | 7IVz345DqZ3xvDH8oCxyry",
        'Caverns | 5:25 | 1G37GLIfODmhZ9p1uaa61L',
        'Revel in Urth | 2:26 | 3WVLaYGmwYCVwHWV7f7Aax',
        'Ruins | 1:12 | 0ghm9l51ktiLX1Su0WJrpO',
        'Leaving | 3:53 | 6vCPIfSaVNfh2rYCrv6qMZ',
        'In the Void | 3:26 | 0BfVu6frA91pOnugBvs6x5'
      ]
    }
  ];

  //The shape of the black box
  var SHAPE = 'M4.5 395.9C4.0 385.1 3.8 374.2 4.0 363.5C4.2 352.8 5.2 342.3 5.8 331.7C6.4 321.1 7.1 310.5 7.5 299.8C8.0 289.1 8.1 278.3 8.7 267.6C9.4 256.8 10.5 246.2 11.6 235.6C12.6 225.0 13.6 214.4 14.8 203.9C16.0 193.4 17.5 183.1 18.8 172.5C20.0 162.0 22.0 151.3 22.2 140.6C22.4 129.9 21.2 119.1 20.0 108.5C18.9 97.8 15.7 87.1 15.4 76.6C15.0 66.0 14.9 54.6 17.9 45.0C21.0 35.5 26.5 25.9 33.5 19.2C40.5 12.6 50.4 6.6 60.1 5.2C69.8 3.7 81.1 9.2 91.8 10.5C102.4 11.9 113.3 12.9 124.0 13.1C134.7 13.2 145.4 12.7 156.0 11.5C166.5 10.3 176.8 6.9 187.4 5.7C198.0 4.4 208.9 3.9 219.6 4.0C230.3 4.1 241.0 5.3 251.6 6.4C262.2 7.5 272.6 9.6 283.2 10.5C293.8 11.5 304.6 11.7 315.4 12.0C326.2 12.3 337.2 11.8 347.9 12.1C358.7 12.4 369.3 13.6 380.1 13.9C390.8 14.3 401.7 14.0 412.6 14.0C423.4 14.0 434.3 14.0 445.1 14.0C456.0 14.0 466.9 14.0 477.7 14.0C488.5 13.9 499.5 14.4 510.2 13.7C520.9 13.0 531.4 11.0 542.0 9.7C552.5 8.4 562.8 6.7 573.5 6.1C584.1 5.5 595.2 5.7 605.9 6.2C616.6 6.7 627.0 8.4 637.6 9.2C648.2 10.0 658.9 10.4 669.6 10.9C680.3 11.3 691.1 11.7 701.9 12.0C712.7 12.3 723.5 12.3 734.3 12.5C745.2 12.6 756.0 13.1 766.8 12.9C777.6 12.7 788.5 11.8 799.3 11.5C810.2 11.2 821.1 10.6 831.8 11.2C842.6 11.7 855.0 10.7 863.8 14.7C872.7 18.8 880.7 26.8 884.9 35.6C889.0 44.4 888.1 56.8 889.0 67.5C889.8 78.3 889.7 89.2 889.9 100.1C890.1 110.9 889.5 121.9 890.1 132.6C890.7 143.3 892.8 153.6 893.4 164.2C894.0 174.9 893.8 185.8 893.5 196.5C893.2 207.3 892.5 218.0 891.6 228.6C890.7 239.3 889.3 249.8 888.2 260.4C887.0 271.1 885.8 281.8 884.6 292.4C883.4 303.0 881.8 313.3 881.1 324.0C880.3 334.6 880.1 345.5 880.0 356.3C879.8 367.1 879.6 378.0 880.0 388.8C880.4 399.6 881.7 410.2 882.4 421.0C883.1 431.7 883.6 442.5 884.2 453.2C884.8 464.0 885.6 474.7 885.9 485.5C886.3 496.3 885.8 507.3 886.1 518.1C886.4 528.9 887.6 539.6 887.9 550.4C888.2 561.2 888.0 572.1 888.0 582.9C888.0 593.8 888.0 604.6 888.0 615.5C888.0 626.3 887.7 637.3 888.0 648.0C888.3 658.8 889.4 669.5 889.7 680.3C890.0 691.0 890.5 702.0 889.9 712.8C889.3 723.5 889.7 734.8 886.4 744.5C883.2 754.2 878.0 765.3 870.3 771.2C862.7 777.0 850.7 778.1 840.3 779.5C829.9 781.0 818.7 779.9 807.8 780.0C797.0 780.1 786.1 780.3 775.3 779.9C764.5 779.6 753.8 778.5 743.0 778.1C732.2 777.8 721.3 778.1 710.5 777.7C699.7 777.4 688.9 776.3 678.1 776.0C667.3 775.7 656.3 775.7 645.5 776.0C634.8 776.3 624.1 777.2 613.4 777.8C602.7 778.3 591.8 778.5 581.1 779.2C570.4 780.0 559.8 781.4 549.2 782.4C538.6 783.4 528.1 784.8 517.4 785.2C506.8 785.6 496.1 785.1 485.3 784.8C474.6 784.5 463.7 784.1 453.1 783.4C442.4 782.6 431.9 780.7 421.2 780.1C410.5 779.6 399.6 780.0 388.7 780.0C377.9 780.0 367.0 780.0 356.2 780.0C345.3 780.0 334.5 780.0 323.6 780.0C312.8 780.0 301.9 780.0 291.1 780.0C280.2 780.0 269.4 780.0 258.5 780.0C247.7 780.0 236.8 779.8 226.0 780.1C215.1 780.5 204.4 781.6 193.6 781.9C182.7 782.2 171.8 782.2 161.0 781.9C150.2 781.6 139.6 780.4 128.8 780.1C118.0 779.8 107.1 780.1 96.2 780.0C85.4 779.9 74.4 780.5 63.8 779.4C53.2 778.2 40.9 778.0 32.7 773.0C24.4 768.0 17.7 758.6 14.1 749.3C10.4 740.0 11.2 728.1 10.7 717.4C10.1 706.7 10.3 695.8 10.6 685.0C10.8 674.2 11.6 663.4 12.2 652.6C12.7 641.8 13.6 631.2 13.9 620.4C14.2 609.6 13.9 598.7 14.0 587.8C14.0 577.0 14.6 566.1 14.2 555.5C13.9 544.9 12.6 534.8 12.0 524.3C11.4 513.8 10.8 503.1 10.4 492.4C10.0 481.7 10.1 470.8 9.6 460.1C9.1 449.3 8.2 438.6 7.3 427.9C6.5 417.2 5.1 406.6 4.5 395.9Z';

  var CSS = `
#ee-ost, #ee-ost *, #ee-ost-player, #ee-ost-player * { box-sizing: border-box }
@font-face { font-family: 'EE Ebberia'; src: url(${BASE}Ebberia-Regular.woff); font-display: swap }
@font-face { font-family: 'EE Ebberia'; src: url(${BASE}Ebberia-Bold.woff); font-weight: 700; font-display: swap }
#ee-ost, #ee-ost-player { --black: #020E16; --green: #DAE5CF; --sage: #C1D3AE; --orange: #DB5B2C; --paper: #fbf8e5; --bar: 74px;
  --edge: 6.1vw }
@media (max-width: 1080px) { #ee-ost, #ee-ost-player { --bar: 58px } }
#ee-ost, #ee-ost-player { color: var(--green); font: 400 18px/1.4 'Averia Serif Libre', Georgia, serif; letter-spacing: normal; text-align: left }
#ee-ost { background: var(--paper) }
#ee-ost a { color: inherit }
#ee-ost h1, #ee-ost h2, #ee-ost h3 { margin: 0; font-family: 'EE Ebberia', 'Averia Serif Libre', serif; font-weight: 400; font-variant: small-caps; line-height: 1 }
#ee-ost .away { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%) }
#ee-ost :focus-visible, #ee-ost-player :focus-visible { outline: 2px solid currentColor; outline-offset: 4px }

/*The two covers are one drawing, so they need to sit next to eachother.*/
#ee-ost .sleeve { padding-top: var(--bar); padding-bottom: 150px; background: var(--black); display: grid; grid-template-columns: 1fr 1fr }
#ee-ost .vol { min-width: 0; display: flex; flex-direction: column }
#ee-ost .cover { display: block; width: 100%; height: auto; aspect-ratio: 2964 / 3000; max-height: calc(100svh - var(--bar) - 104px); min-height: 300px; object-fit: cover; object-position: 50% 100%; cursor: pointer }

#ee-ost .box, #ee-ost-player .box { position: relative; isolation: isolate }
#ee-ost .box > svg.shape, #ee-ost-player .box > svg.shape { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; overflow: visible; fill: var(--black) }
#ee-ost .vol .box { flex: 1; width: 100%; max-width: 940px; box-sizing: border-box; margin-top: -122px; padding: 28px 26px 34px }
#ee-ost .vol:first-child { padding-left: var(--edge); padding-right: 12px; align-items: flex-end }
#ee-ost .vol:last-child { padding-right: var(--edge); padding-left: 12px; align-items: flex-start }
#ee-ost .vol:first-child .cover { width: calc(100% + var(--edge) + 12px); margin: 0 -12px 0 calc(-1 * var(--edge)) }
#ee-ost .vol:last-child .cover { width: calc(100% + var(--edge) + 12px); margin: 0 calc(-1 * var(--edge)) 0 -12px }

#ee-ost .names { margin: 0 14px 12px; color: var(--sage); font-size: clamp(16px, 1.05vw, 20px); line-height: 1.2; white-space: nowrap }
#ee-ost .head { display: flex; align-items: center; gap: 18px; margin-left: 10px }
#ee-ost .head h2 { font-size: clamp(30px, 3vw, 58px); white-space: nowrap }
#ee-ost .play { flex: none; width: clamp(48px, 4vw, 72px); aspect-ratio: 1; padding: 0; border: 0; background: none; color: var(--green); cursor: pointer }
#ee-ost .play svg, #ee-ost .row svg { display: block; width: 100%; height: 100%; fill: currentColor }
#ee-ost .play .pause, #ee-ost .play.is-playing .go { display: none }
#ee-ost .play.is-playing .pause { display: block }

#ee-ost .links { display: flex; flex-wrap: wrap; gap: 6px 30px; margin: 24px 14px 0; font-size: 20px }
#ee-ost .links a { text-underline-offset: .28em; text-decoration-thickness: 1px }
#ee-ost .links a:hover { color: var(--orange) }
#ee-ost .links .buy { font-weight: 700 }

#ee-ost .tracks { list-style: none; margin: 20px 0 0; padding: 0; columns: 2; column-gap: clamp(4px, 1.4vw, 28px) }
#ee-ost .tracks li { break-inside: avoid }
#ee-ost .row { position: relative; display: grid; grid-template-columns: 26px 1fr auto; gap: 10px; align-items: baseline; width: 100%; padding: 8px 12px; border: 0; background: none; color: inherit; font: inherit; line-height: 1.3; text-align: left; cursor: pointer }
#ee-ost .row .n, #ee-ost .row .t { color: var(--sage); opacity: .75; font-size: 16px; font-variant-numeric: tabular-nums }
#ee-ost .row .n { text-align: right }
#ee-ost .row svg { display: none; width: 15px; height: 15px; margin-left: auto; align-self: center }
#ee-ost .row:hover, #ee-ost .row.is-on { color: var(--orange) }
#ee-ost .row:hover .n, #ee-ost .row.is-on .n { display: none }
#ee-ost .row:hover .go, #ee-ost .row.is-on .go, #ee-ost .row.is-playing .pause { display: block }
#ee-ost .row.is-playing .go { display: none }
#ee-ost .row.is-on .t { color: inherit; opacity: 1 }
#ee-ost .row i { position: absolute; left: 48px; right: 12px; bottom: 3px; height: 2px; background: var(--orange); transform: scaleX(0); transform-origin: 0 50% }
#ee-ost .row:focus-visible { outline-offset: -2px }
#ee-ost .credits { margin: 24px 14px 0; max-width: 34em; color: var(--sage); font-size: 16px; line-height: 1.5 }
#ee-ost .credits p { margin: 0 0 .4em }

#ee-ost .shop { background: var(--paper); color: var(--black); padding: 0 var(--edge) }
#ee-ost .shop > div { max-width: 1904px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 24px; padding: 0 0 72px }
#ee-ost .shop img { display: block; width: calc(100% - 40px); height: auto; margin-top: -100px; align-self: start }
#ee-ost .shop .offer { padding: 56px 0 0 40px }
#ee-ost .shop h2 { font-size: clamp(38px, 3.6vw, 68px) }
#ee-ost .shop p { margin: 12px 0 0; font-size: 20px }
#ee-ost .shop ul { list-style: none; margin: 34px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, auto); justify-content: start; gap: 20px 56px }
#ee-ost .shop li a { font-size: clamp(21px, 1.45vw, 27px); font-weight: 700; line-height: 1.2; text-decoration-thickness: 2px; text-underline-offset: .22em }
#ee-ost .shop li a:hover { text-decoration-thickness: 4px }
#ee-ost .shop li span { display: block; margin-top: 4px; font-size: 17px }

/*Fixed so that the page doesn't move when you start a song*/
#ee-ost-player { position: fixed; z-index: 8000; left: 0; right: 0; bottom: 12px; margin: 0 auto; width: min(1000px, 100vw - 24px); visibility: hidden; transform: translateY(130%); transition: transform .25s ease-out, visibility 0s .25s }
#ee-ost-player.has-player { visibility: visible; transform: none; transition: transform .25s ease-out }
#ee-ost.has-player { padding-bottom: 124px }
#ee-ost-player > div { padding: 16px 12px 16px 20px; display: flex; align-items: center; gap: 10px }
#ee-ost-player .box > svg.shape { stroke: var(--sage); stroke-width: 2 }
#ee-ost-player .frame { flex: 1; min-width: 0; height: 80px }
#ee-ost-player iframe { display: block; width: 100%; height: 80px; border: 0 }
#ee-ost-player button { flex: none; width: 44px; height: 44px; padding: 12px; border: 0; background: none; color: var(--green); cursor: pointer }
#ee-ost-player button:hover { color: var(--orange) }
#ee-ost-player button svg { display: block; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 3 }

@media (max-width: 1240px) { #ee-ost .tracks { columns: 1 } }
@media (max-width: 1000px) {
  #ee-ost, #ee-ost-player { --edge: 20px }
  #ee-ost .vol .box { padding: 22px 12px 26px; margin-top: -96px } #ee-ost .names { font-size: min(1.8vw, 16px) }
  #ee-ost .vol:first-child { padding-right: 7px } #ee-ost .vol:last-child { padding-left: 7px }
  #ee-ost .vol:first-child .cover { width: calc(100% + var(--edge) + 7px); margin-right: -7px } #ee-ost .vol:last-child .cover { width: calc(100% + var(--edge) + 7px); margin-left: -7px }
  #ee-ost .head { gap: 10px } #ee-ost .head h2 { font-size: 3.6vw } #ee-ost .play { width: 42px } #ee-ost .links { gap: 6px 20px; font-size: 18px }
  #ee-ost .shop .offer { padding: 44px 0 0 20px } #ee-ost .sleeve { padding-bottom: 110px } #ee-ost .shop ul { gap: 18px 26px } #ee-ost .shop img { width: 100%; margin-top: -60px }
}
@media (max-width: 700px) {
  #ee-ost, #ee-ost-player { --edge: 12px }
  #ee-ost .sleeve { grid-template-columns: 1fr; padding-bottom: 84px }
  #ee-ost .vol:first-child, #ee-ost .vol:last-child { padding: 0 var(--edge); align-items: stretch } #ee-ost .vol + .vol { margin-top: 44px }
  #ee-ost .vol:first-child .cover, #ee-ost .vol:last-child .cover { width: calc(100% + 24px); margin: 0 -12px; max-height: none }
  #ee-ost .vol .box { margin-top: -86px; padding: 22px 8px 26px } #ee-ost .names { font-size: min(3.7vw, 20px) }
  #ee-ost .head h2 { font-size: min(8.2vw, 44px) }   #ee-ost .links { gap: 6px 18px; margin-right: 0; font-size: min(4.6vw, 20px) } #ee-ost .row { padding: 11px 12px }
  #ee-ost .shop > div { grid-template-columns: 1fr; padding: 0 10px 60px } #ee-ost .shop .offer { padding: 0 } #ee-ost .shop h2 { font-size: 46px }
  #ee-ost-player > div { padding: 12px 4px 12px 12px; gap: 0 }
}
@media (prefers-reduced-motion: reduce) { #ee-ost-player, #ee-ost-player.has-player { transition: none } }
`;

  //Remove the Carrd stuff around it, so that it can use the whole width.
  function mount() {
    var page = document.getElementById('ee-ost');
    if (!page) { page = document.createElement('div'); page.id = 'ee-ost'; HERE.parentNode.insertBefore(page, HERE); }
    var section = page.closest('section');
    if (section) for (var e = page; e !== section; e = e.parentNode) {
      [].forEach.call(e.parentNode.children, function (s) { if (s !== e && s.tagName !== 'SCRIPT') s.style.setProperty('display', 'none', 'important'); });
      if (e !== page) ['display:block', 'left:0', 'width:100%', 'max-width:none', 'min-height:0', 'margin:0', 'padding:0', 'border:0', 'background:none'].forEach(function (d) {
        d = d.split(':'); e.style.setProperty(d[0], d[1], 'important');
      });
    }
    return page;
  }

  if (!document.getElementById('ee-ost-font')) {
    var face = document.createElement('link');
    face.id = 'ee-ost-font'; face.rel = 'stylesheet';
    face.href = 'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,300;0,400;0,700;1,400&display=swap';
    document.head.appendChild(face);
  }
  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  var page = mount();

  var GO = '<svg class="go" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 1.2 18 9.6 3.9 18.9Z"/></svg>';
  var PAUSE = '<svg class="pause" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 1.6 8 1.2 7.7 18.8 3.3 18.5ZM12.2 1.4 17 1.7 16.8 18.6 12 18.9Z"/></svg>';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function link(l, more) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener"' + (more || '') + '>' + esc(l.label) + '</a>'; }

  VOLS.forEach(function (v) {
    v.list = v.tracks.map(function (raw) { var b = raw.split('|'); return { name: b[0].trim(), time: b[1].trim(), id: (b[2] || '').trim() }; });
  });

  function volume(v, i) {
    var art = BASE + 'vol' + (i + 1);
    //Don't use section here, Carrd will hide the wrong page.
    return '<div class="vol" role="region" data-v="' + i + '" aria-labelledby="ee-ost-vol' + i + '">' +
      '<img class="cover" src="' + art + '-900.webp" srcset="' + art + '-900.webp 900w, ' + art + '-1800.webp 1800w" sizes="(max-width: 700px) 100vw, 46vw" width="2964" height="3000" alt="">' +
      '<div class="box"><p class="names">' + esc(COMPOSERS) + '</p><div class="head"><button class="play" type="button" aria-label="Play ' + esc(v.title) + '">' + GO + PAUSE + '</button>' +
      '<h2 id="ee-ost-vol' + i + '">' + esc(v.title) + '</h2></div>' +
      '<div class="links">' + v.listen.map(function (l) { return link(l); }).join('') +
      (v.buy.length ? '<a class="buy" href="#ee-ost-buy' + i + '">Buy the vinyl</a>' : v.note ? '<span>' + esc(v.note) + '</span>' : '') + '</div>' +
      '<ol class="tracks">' + v.list.map(function (t, n) {
        return '<li><button class="row" type="button" data-n="' + n + '" aria-label="Play ' + esc(t.name) + '"><span class="n">' + (n + 1) + '</span>' + GO + PAUSE + '<span>' + esc(t.name) + '</span><span class="t">' + esc(t.time) + '</span><i></i></button></li>';
      }).join('') + '</ol>' +
      '<div class="credits">' + v.credits.map(function (c) { return '<p>' + esc(c) + '</p>'; }).join('') + '</div></div></div>';
  }
  function shop(v, i) {
    if (!v.buy.length) return '';
    return '<div class="shop" id="ee-ost-buy' + i + '"><div><img src="' + BASE + 'vinyl.webp" width="1638" height="1104" alt="' + esc(v.title) + '" loading="lazy"><div class="offer"><h2>Buy the vinyl</h2><p>' + esc(v.title) + '</p><ul>' +
      v.buy.map(function (b) { return '<li>' + link(b) + '<span>' + esc(b.note) + '</span></li>'; }).join('') + '</ul></div></div></div>';
  }
  page.innerHTML = '<h1 class="away">Soundtrack</h1><div class="sleeve">' + VOLS.map(volume).join('') + '</div>' + VOLS.map(shop).join('');
  document.body.insertAdjacentHTML('beforeend', '<div id="ee-ost-player" role="region" aria-label="Now playing"><div class="box"><div class="frame"></div><button type="button" aria-label="Stop playback"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2 18 18M18 2 2 18"/></svg></button></div></div>');

  var player = document.getElementById('ee-ost-player');

  //Dont stretch the corners, only the parts between them.
  var PEN = SHAPE.match(/[MCZ]|-?[\d.]+/g), W = 897, H = 789, CORNER = 80, SCALE = .5;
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
  function outline(w, h, flip) {
    var across = (w - 2 * CORNER * SCALE) / ((W - 2 * CORNER) * SCALE), down = (h - 2 * CORNER * SCALE) / ((H - 2 * CORNER) * SCALE), x = null;
    return PEN.map(function (p) {
      if (/[MCZ]/.test(p)) return p;
      if (x === null) { x = flip ? W - p : +p; return ''; }
      var side = +p > CORNER && +p < H - CORNER, run = side ? down : x > CORNER && x < W - CORNER ? across : Math.min(across, down);
      var at = calm(x, +p, WOBBLE * Math.min(1, run)); x = null;
      return bend(at[0], W, w).toFixed(1) + ' ' + bend(at[1], H, h).toFixed(1);
    }).join(' ');
  }
  var sizes = new ResizeObserver(function (list) { list.forEach(function (e) {
    var b = e.target; b.querySelector('.shape path').setAttribute('d', outline(b.offsetWidth, b.offsetHeight, b.closest('[data-v="1"]')));
  }); });
  [].slice.call(page.querySelectorAll('.box')).concat(player.querySelector('.box')).forEach(function (b) {
    b.insertAdjacentHTML('afterbegin', '<svg class="shape" aria-hidden="true"><path/></svg>'); sizes.observe(b);
  });

  //Vol 2 is on the left, but on phones Vol 1 should be first.
  var sleeve = page.querySelector('.sleeve'), sections = [].slice.call(sleeve.children), narrow = matchMedia('(max-width: 700px)');
  function arrange() { (narrow.matches ? sections : sections.slice().reverse()).forEach(function (s) { sleeve.appendChild(s); }); }
  narrow.addEventListener('change', arrange); arrange();

  var frame = player.querySelector('.frame'), now = null, api = null, ctrl = null, loading = false, failed = false, creating = false, playing = false, last = 0, tries = 0;
  function uri() { return 'spotify:track:' + VOLS[now.v].list[now.n].id; }
  function rowOf(p) { return page.querySelector('.vol[data-v="' + p.v + '"] .row[data-n="' + p.n + '"]'); }

  function paint() {
    page.querySelectorAll('.is-on, .is-playing').forEach(function (e) { e.classList.remove('is-on', 'is-playing'); e.removeAttribute('aria-current'); });
    page.querySelectorAll('.row').forEach(function (r) { r.setAttribute('aria-label', 'Play ' + VOLS[r.closest('.vol').dataset.v].list[r.dataset.n].name); });
    VOLS.forEach(function (v, i) { page.querySelector('.vol[data-v="' + i + '"] .play').setAttribute('aria-label', 'Play ' + v.title); });
    page.classList.toggle('has-player', !!now); player.classList.toggle('has-player', !!now);
    if (!now) return;
    var row = rowOf(now), v = VOLS[now.v], big = row.closest('.vol').querySelector('.play');
    row.classList.add('is-on'); row.setAttribute('aria-current', 'true');
    if (!playing) return;
    row.classList.add('is-playing'); big.classList.add('is-playing');
    row.setAttribute('aria-label', 'Pause ' + v.list[now.n].name); big.setAttribute('aria-label', 'Pause ' + v.title);
  }
  function progress(x) { if (now) rowOf(now).querySelector('i').style.transform = 'scaleX(' + x + ')'; }

  //Try a couple of times, since Spotify isnt ready right away.
  function start() {
    clearTimeout(tries);
    var left = 6;
    (function go() { if (!ctrl || !now || playing) return; ctrl.play(); if (--left) tries = setTimeout(go, 500); })();
  }
  function update(e) {
    if (!now || !e.data) return;
    var d = e.data;
    if (d.playingURI && d.playingURI !== uri()) return;
    if (!d.duration) return;
    //Check if the preview has ended
    var was = playing, ended = d.position >= d.duration || (d.isPaused && d.position === 0 && last > d.duration - 1500);
    playing = !d.isPaused && !ended;
    progress(Math.min(1, d.position / d.duration));
    last = d.position;
    if (ended && now.n + 1 < VOLS[now.v].list.length) return play(now.v, now.n + 1);
    if (was !== playing) paint();
  }
  function spotify() {
    if (ctrl) { ctrl.loadEntity(uri()); return start(); }
    if (api) {
      if (creating) return;
      creating = true;
      var spot = document.createElement('div'), first = uri(); frame.replaceChildren(spot);
      return api.createController(spot, { uri: first, width: '100%', height: 80 }, function (c) {
        ctrl = c;
        c.addListener('ready', start);
        c.addListener('playback_update', update);
        //If you picked another song while it was loading
        if (now && uri() !== first) c.loadEntity(uri());
      });
    }
    if (loading) return;
    loading = true;
    window.onSpotifyIframeApiReady = function (a) { api = a; if (now) spotify(); };
    var s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
    s.onerror = function () { failed = true; if (now) bandcamp(); };
    document.head.appendChild(s);
  }
  //Can't start Bandcamp from here, so just open the right song.
  function bandcamp() {
    if (ctrl) ctrl.pause();
    var f = document.createElement('iframe');
    f.title = VOLS[now.v].title + ' on Bandcamp';
    f.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + VOLS[now.v].album + '/size=small/bgcol=020E16/linkcol=DB5B2C/transparent=true/t=' + (now.n + 1) + '/';
    frame.replaceChildren(f);
  }
  function play(v, n) {
    if (now) progress(0);
    now = { v: v, n: n }; playing = false; last = 0; paint();
    if (failed || !VOLS[v].list[n].id) bandcamp(); else spotify();
  }
  function toggle() { if (failed || !ctrl) return; clearTimeout(tries); if (playing) ctrl.pause(); else ctrl.resume(); }
  function stop() {
    var row = now && rowOf(now), held = player.contains(document.activeElement);
    clearTimeout(tries); progress(0);
    if (ctrl) ctrl.pause(); else frame.replaceChildren();
    now = null; playing = false; paint();
    if (held && row) row.focus({ preventScroll: true });
  }

  sleeve.addEventListener('click', function (e) {
    var row = e.target.closest('.row'), whole = e.target.closest('.play, .cover'), hit = row || whole;
    if (!hit) return;
    var v = +hit.closest('.vol').dataset.v, same = now && now.v === v;
    if (row ? same && now.n === +row.dataset.n : same) return toggle();
    play(v, row ? +row.dataset.n : 0);
  });
  player.querySelector('button').addEventListener('click', stop);

  //Stop the music when you go to another page
  window.addEventListener('hashchange', function () { if (now && location.hash !== '#ost') stop(); });
  page.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#ee-ost-buy"]');
    if (!a) return;
    e.preventDefault(); var to = document.querySelector(a.getAttribute('href')); to.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); to.querySelector('section a').focus({ preventScroll: true });
  });
})();
