//Front page for Esoteric Ebb. Builds everything, and starts the topbar and the splash videos.

(function () {
  'use strict';

  //Carrd can run this twice, so stop here if it's already running.
  if (window.__eeFront) return;

  var BASE = 'https://glitch951.github.io/CB_Site/';
  var ART = BASE + 'front/';

  var CONTENT = {
    splash: {
      logo: 'logo.webp',
      alt: 'ESOTERIC EBB. Look forward to the spinoff, ESOTERIC EGG.',
      label: 'Out on Steam now!',
      url: 'https://store.steampowered.com/app/2057760',
      icons: [
        { label: 'Steam', url: 'https://store.steampowered.com/app/2057760/Esoteric_Ebb/?utm_source=eewebsite&utm_medium=cta&utm_campaign=wishlists',
          path: 'M32.3,14.4c0,1.2-0.4,2.2-1.3,3.1s-1.9,1.3-3.1,1.3s-2.2-0.4-3.1-1.3c-0.9-0.9-1.3-1.9-1.3-3.1s0.4-2.2,1.3-3.1 c0.9-0.9,1.9-1.3,3.1-1.3s2.2,0.4,3.1,1.3S32.3,13.2,32.3,14.4z M18.5,27.6c0-1.2-0.4-2.3-1.3-3.2c-0.9-0.9-1.9-1.3-3.2-1.3 c-0.3,0-0.6,0-1,0.1l1.9,0.8c0.9,0.4,1.6,1,2,1.9c0.4,0.9,0.4,1.8,0,2.7c-0.4,0.9-1,1.6-1.9,1.9c-0.9,0.4-1.8,0.4-2.7,0 c-0.3-0.1-0.6-0.2-1.1-0.4c-0.5-0.2-0.9-0.3-1.1-0.4c0.4,0.7,0.9,1.3,1.6,1.7c0.7,0.4,1.5,0.7,2.3,0.7c1.2,0,2.3-0.4,3.2-1.3 C18.1,29.9,18.5,28.9,18.5,27.6L18.5,27.6z M33.3,14.4c0-1.5-0.5-2.8-1.6-3.8C30.7,9.5,29.4,9,27.9,9c-1.5,0-2.8,0.5-3.9,1.6 c-1.1,1.1-1.6,2.3-1.6,3.8c0,1.5,0.5,2.8,1.6,3.9c1.1,1.1,2.4,1.6,3.9,1.6c1.5,0,2.8-0.5,3.8-1.6C32.8,17.2,33.3,15.9,33.3,14.4z M36,14.4c0,2.2-0.8,4.2-2.4,5.7c-1.6,1.6-3.5,2.4-5.7,2.4l-7.8,5.7c-0.1,1.5-0.8,2.8-1.9,3.9s-2.5,1.6-4.1,1.6 c-1.4,0-2.7-0.5-3.8-1.4s-1.8-2-2.1-3.4L4,27.3v-7.7l6.9,2.8c0.9-0.6,2-0.9,3.1-0.9c0.2,0,0.4,0,0.6,0l5.1-7.3 c0-2.2,0.8-4.1,2.4-5.7s3.5-2.4,5.7-2.4c2.2,0,4.2,0.8,5.7,2.4C35.2,10.3,36,12.2,36,14.4z' },
        { label: 'Discord', url: 'https://discord.gg/HsJnXfRXnC',
          path: 'M33.2,8.3c-2.5-1.1-5.1-1.9-7.9-2.4c-0.3,0.6-0.7,1.4-1,2c-2.9-0.4-5.8-0.4-8.7,0c-0.3-0.6-0.7-1.4-1-2 c-2.8,0.5-5.4,1.3-7.9,2.4c-5,7.2-6.3,14.2-5.6,21.1c3.3,2.3,6.5,3.8,9.6,4.7c0.8-1,1.5-2.1,2.1-3.3c-1.1-0.4-2.2-0.9-3.2-1.5 c0.3-0.2,0.5-0.4,0.8-0.6c6.3,2.8,13,2.8,19.2,0c0.3,0.2,0.5,0.4,0.8,0.6c-1,0.6-2.1,1.1-3.2,1.5c0.6,1.1,1.3,2.2,2.1,3.3 c3.1-0.9,6.3-2.4,9.6-4.7C39.7,21.4,37.5,14.4,33.2,8.3z M13.7,25.1c-1.9,0-3.4-1.7-3.4-3.7s1.5-3.7,3.4-3.7c1.9,0,3.5,1.7,3.4,3.7 C17.1,23.4,15.6,25.1,13.7,25.1z M26.3,25.1c-1.9,0-3.4-1.7-3.4-3.7s1.5-3.7,3.4-3.7c1.9,0,3.5,1.7,3.4,3.7 C29.7,23.4,28.2,25.1,26.3,25.1z' },
        { label: 'X', url: 'https://twitter.com/chrisbodegard',
          path: 'M36,36l-12.4-18.3,11.6-13.7h-4l-9.4,11-7.5-11H4.2l12,17.7-12.2,14.3h4l9.9-11.7,7.9,11.7h10.2,0ZM13,6.6l18.2,26.9h-4L9,6.6h4Z' },
        { label: 'Bluesky', url: 'https://bsky.app/profile/esotericebb.bsky.social',
          path: 'M20,19.7c-1.6-3.1-5.9-8.8-9.9-11.6C6.2,5.4,4.8,5.9,3.8,6.3C2.7,6.8,2.5,8.5,2.5,9.5s0.6,8.2,0.9,9.4 c1.2,4,5.4,5.3,9.3,4.9c0.2,0,0.4-0.1,0.6-0.1c-0.2,0-0.4,0.1-0.6,0.1C7,24.7,1.9,26.8,8.6,34.2c7.3,7.6,10-1.6,11.4-6.3 c1.4,4.7,3,13.5,11.3,6.3c6.2-6.3,1.7-9.5-4-10.3c-0.2,0-0.4,0-0.6-0.1c0.2,0,0.4,0.1,0.6,0.1c3.9,0.4,8.1-0.9,9.3-4.9 c0.4-1.2,0.9-8.4,0.9-9.4s-0.2-2.7-1.3-3.2c-1-0.4-2.4-0.9-6.3,1.8C25.9,10.9,21.6,16.7,20,19.7z' },
        { label: 'Instagram', url: 'https://www.instagram.com/esotericebbofficial/',
          path: 'M20,7c4.2,0,4.7,0,6.3,0.1c1.5,0.1,2.3,0.3,3,0.5C30,8,30.5,8.3,31.1,8.9c0.5,0.5,0.9,1.1,1.2,1.8c0.2,0.5,0.5,1.4,0.5,3 C33,15.3,33,15.8,33,20s0,4.7-0.1,6.3c-0.1,1.5-0.3,2.3-0.5,3c-0.3,0.7-0.6,1.2-1.2,1.8c-0.5,0.5-1.1,0.9-1.8,1.2 c-0.5,0.2-1.4,0.5-3,0.5C24.7,33,24.2,33,20,33s-4.7,0-6.3-0.1c-1.5-0.1-2.3-0.3-3-0.5C10,32,9.5,31.7,8.9,31.1 C8.4,30.6,8,30,7.7,29.3c-0.2-0.5-0.5-1.4-0.5-3C7,24.7,7,24.2,7,20s0-4.7,0.1-6.3c0.1-1.5,0.3-2.3,0.5-3C8,10,8.3,9.5,8.9,8.9 C9.4,8.4,10,8,10.7,7.7c0.5-0.2,1.4-0.5,3-0.5C15.3,7.1,15.8,7,20,7z M20,4.3c-4.3,0-4.8,0-6.5,0.1c-1.6,0-2.8,0.3-3.8,0.7 C8.7,5.5,7.8,6,6.9,6.9C6,7.8,5.5,8.7,5.1,9.7c-0.4,1-0.6,2.1-0.7,3.8c-0.1,1.7-0.1,2.2-0.1,6.5s0,4.8,0.1,6.5 c0,1.6,0.3,2.8,0.7,3.8c0.4,1,0.9,1.9,1.8,2.8c0.9,0.9,1.7,1.4,2.8,1.8c1,0.4,2.1,0.6,3.8,0.7c1.6,0.1,2.2,0.1,6.5,0.1 s4.8,0,6.5-0.1c1.6-0.1,2.9-0.3,3.8-0.7c1-0.4,1.9-0.9,2.8-1.8c0.9-0.9,1.4-1.7,1.8-2.8c0.4-1,0.6-2.1,0.7-3.8 c0.1-1.6,0.1-2.2,0.1-6.5s0-4.8-0.1-6.5c-0.1-1.6-0.3-2.9-0.7-3.8c-0.4-1-0.9-1.9-1.8-2.8c-0.9-0.9-1.7-1.4-2.8-1.8 c-1-0.4-2.1-0.6-3.8-0.7C24.8,4.3,24.3,4.3,20,4.3L20,4.3L20,4.3z M20,11.9c-4.5,0-8.1,3.7-8.1,8.1s3.7,8.1,8.1,8.1s8.1-3.7,8.1-8.1S24.5,11.9,20,11.9z M20,25.2c-2.9,0-5.2-2.3-5.2-5.2 s2.3-5.2,5.2-5.2s5.2,2.3,5.2,5.2S22.9,25.2,20,25.2z M30.6,11.6c0,1-0.8,1.9-1.9,1.9c-1,0-1.9-0.8-1.9-1.9s0.8-1.9,1.9-1.9C29.8,9.7,30.6,10.5,30.6,11.6z' }
      ]
    },

    //Random order every visit
    cards: [
      { label: 'Album Release', url: '#ost', art: 'card-album.webp' },
      { label: 'Devlogs', url: '#devlogs', art: 'card-devlogs.webp' },
      { label: 'Collaborators', url: '#collaborators', art: 'card-collaborators.webp' },
      { label: 'Join the Discord', url: 'https://discord.gg/HsJnXfRXnC', art: 'card-discord.webp' },
      { label: 'Newsletter', url: 'https://esoteric-era.com/', art: 'card-newsletter.webp' },
      { label: 'Steam Page', url: 'https://store.steampowered.com/app/2057760', art: 'card-steam.webp' }
    ],

    ebb: {
      film: 'theatre',
      title: 'What\'s Ebb?',
      text: [
        '<b>ESOTERIC EBB</b> is an isometric, Disco-like, TTRPG-turned-CRPG, featuring deep and branching dialogs with a staggering amount of choices.',
        'You are <b>THE CLERIC</b>, an expert in esoteric events, and a glorified government goon. Five days until the first-ever election, a tea shop explodes in the heart of the city. They send <em>you</em> to deal with the mess.'
      ],
      trailer: 'https://www.youtube-nocookie.com/embed/_ifHwNbTBeA?rel=0&loop=0&controls=1&cc_load_policy=0&autoplay=0'
    },
    vote: {
      text: 'As you take on the city with tense dice rolls, wield reality-shaping magic, and explore the streets and tunnels of a fantasy metropolis - the biggest question will of course be...',
      ask: ['WHAT ARE YOU VOTING IN', 'THE ELECTION?']
    },

    //Quests light up in this order. "from" is which quest it comes from (starts at 0). x and y is the position.
    parties: [
    {
      id: 'nationalists', art: 'ettir.webp',
      label: 'Political Party', title: 'The Nationalists',
      text: [
        'You\'re a hero. Defender of the innocent. No one knows this more than you. So you\'ll be voting for the old regime: <b>The Party of Norvik</b>. Those who held the reins since URTH\'s fading, through this tumultuous and straining Post-War Era.',
        'They are theocratic nationalists. An electorate of high priests and noble families rule along with seven city magistrates and palace cardinals. They carry on the will of their founding god. Nothing else.'
      ],
      quests: [
        { icon: 'dem', x: 60, y: 90 },
        { icon: 'election', x: 185, y: 40, from: 0 },
        { icon: 'paladin', x: 200, y: 145, from: 0 },
        { icon: 'youth', x: 335, y: 75, from: 0 },
        { icon: 'resistance', x: 475, y: 115, from: 3 }
      ]
    },
    {
      id: 'freestriders', art: 'viira.webp',
      label: 'Political Party', title: 'The Freestriders',
      text: [
        'They\'ve liberated a dozen city states already. Each through rigorous diplomatic relations. Norvik is next. Their fleet already floats in the harbor. Their coin already pocketed by every guildmaster.',
        'They\'ve already won. <b>The Revolutionary Freestrider Party</b> will always win - no matter the outcome, for their only goal is to bring democracy to every bay along the Coast. Their republican dream cannot die.'
      ],
      quests: [
        { icon: 'dem', x: 60, y: 90 },
        { icon: 'milkurious', x: 185, y: 40, from: 0 },
        { icon: 'conflict', x: 215, y: 140, from: 0 },
        { icon: 'sea', x: 350, y: 75, from: 2 },
        { icon: 'line', x: 490, y: 120, from: 3 }
      ]
    },
    {
      id: 'azgals', art: 'alfoz.webp',
      label: 'Political Party', title: 'The Azgals',
      text: [
        'They built this city. Now they want to rule it. Fair enough.',
        'These godless dwarves were exiled from their vast undersea realm. After URTH\'s reconquest of the troll-infested ruins, it was dwarven labor that raised it to the metropolis of today. <b>The Azgal Worker\'s Party</b> makes that point very clear.',
        'But would the dwarven social-democratic model work on the coast? Many workers believe this to be the case. However, some don\'t consider them quite radical enough...'
      ],
      quests: [
        { icon: 'dem', x: 60, y: 65 },
        { icon: 'conflict', x: 200, y: 125, from: 0 },
        { icon: 'press', x: 345, y: 55, from: 1 },
        { icon: 'deal', x: 490, y: 115, from: 2 }
      ]
    },
    {
      id: 'below', art: 'brr.webp', film: 'village',
      label: 'Everyone Else', title: 'The City Below',
      text: [
        'Political intrigue, cut-throat businesses, and below it all? A vast, sprawling dungeon. The City Below is esoterically warped, still a hot target for adventurers, delvers, and wanna-be archaeologists- despite the High Patriarch\'s best attempt to board up and bureaucratize it all.',
        'While the election looms above, you will have to descend into trap-filled hallways, wrestle with mimics, and enjoy the stinging sensation of gel-cubes. All while looking for clues, witnesses, and some <em>highly esoteric suspects</em> involved in the tea shop explosion.'
      ],
      quests: [
        { icon: 'ebb', x: 60, y: 90 },
        { icon: 'lichhouse', x: 200, y: 90, from: 0 },
        { icon: 'cult', x: 340, y: 40, from: 1 },
        { icon: 'crypt', x: 340, y: 142, from: 1 },
        { icon: 'river', x: 485, y: 90, from: 1 }
      ]
    }
    ],

    //First three go above the screenshots, the rest go below.
    features: [
      { art: 'feature-sword.webp', label: 'What\'s <em>in</em> Ebb?', text: '<b>SET-PIECE COMBAT SEQUENCES.</b> Clerics in Norvik are taught to use violence as a last resort only, although not everyone follows the mantra so strictly. When need does arise, a roll of the dice determines life or death.' },
      { art: 'feature-shield.webp', text: '<b>DEEP CLERIC CUSTOMIZATION.</b> As a government employee, a helm and uniform is required of course. But no one said anything about accessories! Customize the look and abilities of your cleric as you choose how to engage the many tense encounters in Norvik.' },
      { art: 'feature-instructions.webp', text: '<b>WARP REALITY TO YOUR WHIM.</b> As an expert in all things <em>Esoteric</em>, your cleric can learn any number of spells, and use them to unlock narrative choices. Control minds for fun and profit. Detect secrets in the tunnels below or in the thoughts of your enemies. Speak with anyone, living or dead, just to see how they insult you.' },
      { art: 'feature-newspapers.webp', label: 'What\'s the Lore in Ebb?', text: '<b>POST-ARCANEPUNK WEIRD FANTASY.</b> Based on Christoffer Bodegård\'s homebrew setting, <em>The Esoteric Coast</em>, Ebb takes place in a world where mythological creatures sell newspapers at corner shops and ideologies overtake the ramblings of dead gods. Set during the aftermath of a great magical war, it is a time of radical revolution - and you get to be the igniting spark.' },
      { art: 'feature-gauntlets.webp', text: '<b>THE CITY OF NORVIK</b> is holding its first ever election. The tension on the streets is sizzling, and somebody just blew up a tea shop. <em>Great</em>. Since no one else wants to touch it with a ten-foot pole, it\'s up to you and your goblin companion Snell to unravel the political web of intrigue and shine a light on the secrets hidden within this ancient city.' },
      { art: 'feature-potion.webp', text: '<b>AN OPEN-ENDED QUEST.</b> Juggle factions and make tense choices as you complete your QUESTING TREE: a quest log, skill tree, and mind map all at once. Each Quest Branch can take root in your mind and alter The Cleric’s playstyle through game-changing feats. But beware, your choices will have lasting consequences on the city and its populace...' }
    ],

    //How many screenshots there are
    screenshots: { film: 'harbour', count: 10 },

    footer: {
      icons: [
        { label: 'Steam', url: 'https://store.steampowered.com/app/2057760/Esoteric_Ebb/?utm_source=eewebsite&utm_medium=cta&utm_campaign=wishlists',
          path: 'M32.3,14.4c0,1.2-0.4,2.2-1.3,3.1s-1.9,1.3-3.1,1.3s-2.2-0.4-3.1-1.3c-0.9-0.9-1.3-1.9-1.3-3.1s0.4-2.2,1.3-3.1 c0.9-0.9,1.9-1.3,3.1-1.3s2.2,0.4,3.1,1.3S32.3,13.2,32.3,14.4z M18.5,27.6c0-1.2-0.4-2.3-1.3-3.2c-0.9-0.9-1.9-1.3-3.2-1.3 c-0.3,0-0.6,0-1,0.1l1.9,0.8c0.9,0.4,1.6,1,2,1.9c0.4,0.9,0.4,1.8,0,2.7c-0.4,0.9-1,1.6-1.9,1.9c-0.9,0.4-1.8,0.4-2.7,0 c-0.3-0.1-0.6-0.2-1.1-0.4c-0.5-0.2-0.9-0.3-1.1-0.4c0.4,0.7,0.9,1.3,1.6,1.7c0.7,0.4,1.5,0.7,2.3,0.7c1.2,0,2.3-0.4,3.2-1.3 C18.1,29.9,18.5,28.9,18.5,27.6L18.5,27.6z M33.3,14.4c0-1.5-0.5-2.8-1.6-3.8C30.7,9.5,29.4,9,27.9,9c-1.5,0-2.8,0.5-3.9,1.6 c-1.1,1.1-1.6,2.3-1.6,3.8c0,1.5,0.5,2.8,1.6,3.9c1.1,1.1,2.4,1.6,3.9,1.6c1.5,0,2.8-0.5,3.8-1.6C32.8,17.2,33.3,15.9,33.3,14.4z M36,14.4c0,2.2-0.8,4.2-2.4,5.7c-1.6,1.6-3.5,2.4-5.7,2.4l-7.8,5.7c-0.1,1.5-0.8,2.8-1.9,3.9s-2.5,1.6-4.1,1.6 c-1.4,0-2.7-0.5-3.8-1.4s-1.8-2-2.1-3.4L4,27.3v-7.7l6.9,2.8c0.9-0.6,2-0.9,3.1-0.9c0.2,0,0.4,0,0.6,0l5.1-7.3 c0-2.2,0.8-4.1,2.4-5.7s3.5-2.4,5.7-2.4c2.2,0,4.2,0.8,5.7,2.4C35.2,10.3,36,12.2,36,14.4z' },
        { label: 'Twitter', url: 'https://twitter.com/chrisbodegard',
          path: 'M36.3,10.2c-1,1.3-2.1,2.5-3.4,3.5c0,0.2,0,0.4,0,1c0,1.7-0.2,3.6-0.9,5.3c-0.6,1.7-1.2,3.5-2.4,5.1 c-1.1,1.5-2.3,3.1-3.7,4.3c-1.4,1.2-3.3,2.3-5.3,3c-2.1,0.8-4.2,1.2-6.6,1.2c-3.6,0-7-1-10.2-3c0.4,0,1.1,0.1,1.5,0.1 c3.1,0,5.9-1,8.2-2.9c-1.4,0-2.7-0.4-3.8-1.3c-1.2-1-1.9-2-2.2-3.3c0.4,0.1,1,0.1,1.2,0.1c0.6,0,1.2-0.1,1.7-0.2 c-1.4-0.3-2.7-1.1-3.7-2.3s-1.4-2.6-1.4-4.2v-0.1c1,0.6,2,0.9,3,0.9c-1-0.6-1.5-1.3-2.2-2.4c-0.6-1-0.9-2.1-0.9-3.3s0.3-2.3,1-3.4 c1.5,2.1,3.6,3.6,6,4.9s4.9,2,7.6,2.1c-0.1-0.6-0.1-1.1-0.1-1.4c0-1.8,0.8-3.5,2-4.7c1.2-1.2,2.9-2,4.7-2c2,0,3.6,0.8,4.8,2.1 c1.4-0.3,2.9-0.9,4.2-1.5c-0.4,1.5-1.4,2.7-2.9,3.6C33.8,11.2,35.1,10.9,36.3,10.2L36.3,10.2z' },
        { label: 'Threads', url: 'https://www.threads.net/@christofferbodegard',
          path: 'M28.8,18.6c0-5.5-3-8.8-8-8.8s-6.2,1.5-7.6,3.9l3.2,2.3c.8-1.3,2-2.4,4.1-2.4s3.6,1.3,4,3.8c-1.2-.2-2.3-.3-3.5-.3-6.5,0-9.5,2.9-9.5,6.8s3,6.3,7.5,6.3,7.9-3.3,9.1-7.4c1.3.6,2.1,1.9,2.1,3.9,0,5.3-6.1,8.2-11.3,8.2-7.7,0-12.7-5-12.7-13.2S12.8,5.2,21.8,5.2s8.9,2.6,10.9,6.1l3.3-2.3c-2.2-4.6-7.1-7.8-14.4-7.8C9.9,1.2,2,9.5,2,21.5s7.8,17.4,17,17.4,15.4-4.5,15.4-12.1-2.3-6.6-5.6-8.1h0ZM18.9,26.2c-1.7,0-3.2-.8-3.2-2.3,0-2.3,2.9-3,5.7-3s2.1,0,3,.3c-.7,3-2.6,5-5.5,5h0Z' },
        { label: 'Mastodon', url: 'https://mastodon.gamedev.place/@christoffer',
          path: 'M20.4,2.7c-4.7,0-9.1,0.5-11.8,1.7c0,0-5.2,2.3-5.2,10.2c0,1.8,0,4,0,6.3c0.2,7.7,1.4,15.4,8.6,17.3 c3.3,0.9,6.1,1.1,8.4,0.9c4.1-0.2,6.5-1.5,6.5-1.5l-0.1-3c0,0-3,0.9-6.3,0.8c-3.3-0.1-6.8-0.4-7.3-4.4c0-0.4-0.1-0.7-0.1-1.1 c0,0,3.2,0.8,7.3,1c2.5,0.1,4.8-0.1,7.2-0.4c4.6-0.5,8.5-3.4,9-5.9c0.8-4.1,0.7-9.9,0.7-9.9c0-7.9-5.2-10.2-5.2-10.2 c-2.6-1.2-7.1-1.7-11.8-1.7H20.4z M15.2,8.9c1.9,0,3.4,0.7,4.4,2.2l0.9,1.6l0.9-1.6c1-1.5,2.4-2.2,4.4-2.2c1.7,0,3,0.6,4.1,1.7 c1,1.2,1.5,2.7,1.5,4.7v9.6h-3.8v-9.3c0-2-0.8-3-2.5-3c-1.8,0-2.7,1.2-2.7,3.5v5.1h-3.8v-5.1c0-2.3-0.9-3.5-2.7-3.5 c-1.6,0-2.5,1-2.5,3v9.3H9.6v-9.6c0-2,0.5-3.5,1.5-4.7C12.1,9.5,13.5,8.9,15.2,8.9z' },
        { label: 'Bluesky', url: 'https://bsky.app/profile/chrisbodegard.bsky.social',
          path: 'M20,19.7c-1.6-3.1-5.9-8.8-9.9-11.6C6.2,5.4,4.8,5.9,3.8,6.3C2.7,6.8,2.5,8.5,2.5,9.5s0.6,8.2,0.9,9.4 c1.2,4,5.4,5.3,9.3,4.9c0.2,0,0.4-0.1,0.6-0.1c-0.2,0-0.4,0.1-0.6,0.1C7,24.7,1.9,26.8,8.6,34.2c7.3,7.6,10-1.6,11.4-6.3 c1.4,4.7,3,13.5,11.3,6.3c6.2-6.3,1.7-9.5-4-10.3c-0.2,0-0.4,0-0.6-0.1c0.2,0,0.4,0.1,0.6,0.1c3.9,0.4,8.1-0.9,9.3-4.9 c0.4-1.2,0.9-8.4,0.9-9.4s-0.2-2.7-1.3-3.2c-1-0.4-2.4-0.9-6.3,1.8C25.9,10.9,21.6,16.7,20,19.7z' },
        { label: 'TikTok', url: 'https://www.tiktok.com/@esotericebb/',
          path: 'M36.1,11.7v5c-3.3,0-6.3-1-8.8-2.8v12.9c0,6.5-5.2,11.7-11.7,11.7c-2.4,0-4.6-0.7-6.5-2c0,0,0,0,0,0 c-3.1-2.1-5.2-5.7-5.2-9.7c0-6.5,5.2-11.7,11.7-11.7c0.5,0,1.1,0,1.6,0.1v1.4c0,0,0,0,0,0v5c-0.5-0.2-1.1-0.3-1.6-0.3 c-2.9,0-5.3,2.4-5.3,5.4c0,2.1,1.2,3.9,2.9,4.8c0.7,0.4,1.5,0.6,2.4,0.6c2.9,0,5.3-2.4,5.3-5.3V1.5h6.3v0.8c0,0.2,0.1,0.5,0.1,0.7 c0.4,2.5,1.9,4.7,4,6c0,0,0.1,0.1,0.1,0.1c0,0-0.1-0.1-0.1-0.1c1.4,0.9,3,1.3,4.7,1.3V11.7' },
        { label: 'Discord', url: 'https://discord.gg/HsJnXfRXnC',
          path: 'M33.2,8.3c-2.5-1.1-5.1-1.9-7.9-2.4c-0.3,0.6-0.7,1.4-1,2c-2.9-0.4-5.8-0.4-8.7,0c-0.3-0.6-0.7-1.4-1-2 c-2.8,0.5-5.4,1.3-7.9,2.4c-5,7.2-6.3,14.2-5.6,21.1c3.3,2.3,6.5,3.8,9.6,4.7c0.8-1,1.5-2.1,2.1-3.3c-1.1-0.4-2.2-0.9-3.2-1.5 c0.3-0.2,0.5-0.4,0.8-0.6c6.3,2.8,13,2.8,19.2,0c0.3,0.2,0.5,0.4,0.8,0.6c-1,0.6-2.1,1.1-3.2,1.5c0.6,1.1,1.3,2.2,2.1,3.3 c3.1-0.9,6.3-2.4,9.6-4.7C39.7,21.4,37.5,14.4,33.2,8.3z M13.7,25.1c-1.9,0-3.4-1.7-3.4-3.7s1.5-3.7,3.4-3.7c1.9,0,3.5,1.7,3.4,3.7 C17.1,23.4,15.6,25.1,13.7,25.1z M26.3,25.1c-1.9,0-3.4-1.7-3.4-3.7s1.5-3.7,3.4-3.7c1.9,0,3.5,1.7,3.4,3.7 C29.7,23.4,28.2,25.1,26.3,25.1z' },
        { label: 'Instagram', url: 'https://www.instagram.com/christofferbodegard/',
          path: 'M20,7c4.2,0,4.7,0,6.3,0.1c1.5,0.1,2.3,0.3,3,0.5C30,8,30.5,8.3,31.1,8.9c0.5,0.5,0.9,1.1,1.2,1.8c0.2,0.5,0.5,1.4,0.5,3 C33,15.3,33,15.8,33,20s0,4.7-0.1,6.3c-0.1,1.5-0.3,2.3-0.5,3c-0.3,0.7-0.6,1.2-1.2,1.8c-0.5,0.5-1.1,0.9-1.8,1.2 c-0.5,0.2-1.4,0.5-3,0.5C24.7,33,24.2,33,20,33s-4.7,0-6.3-0.1c-1.5-0.1-2.3-0.3-3-0.5C10,32,9.5,31.7,8.9,31.1 C8.4,30.6,8,30,7.7,29.3c-0.2-0.5-0.5-1.4-0.5-3C7,24.7,7,24.2,7,20s0-4.7,0.1-6.3c0.1-1.5,0.3-2.3,0.5-3C8,10,8.3,9.5,8.9,8.9 C9.4,8.4,10,8,10.7,7.7c0.5-0.2,1.4-0.5,3-0.5C15.3,7.1,15.8,7,20,7z M20,4.3c-4.3,0-4.8,0-6.5,0.1c-1.6,0-2.8,0.3-3.8,0.7 C8.7,5.5,7.8,6,6.9,6.9C6,7.8,5.5,8.7,5.1,9.7c-0.4,1-0.6,2.1-0.7,3.8c-0.1,1.7-0.1,2.2-0.1,6.5s0,4.8,0.1,6.5 c0,1.6,0.3,2.8,0.7,3.8c0.4,1,0.9,1.9,1.8,2.8c0.9,0.9,1.7,1.4,2.8,1.8c1,0.4,2.1,0.6,3.8,0.7c1.6,0.1,2.2,0.1,6.5,0.1 s4.8,0,6.5-0.1c1.6-0.1,2.9-0.3,3.8-0.7c1-0.4,1.9-0.9,2.8-1.8c0.9-0.9,1.4-1.7,1.8-2.8c0.4-1,0.6-2.1,0.7-3.8 c0.1-1.6,0.1-2.2,0.1-6.5s0-4.8-0.1-6.5c-0.1-1.6-0.3-2.9-0.7-3.8c-0.4-1-0.9-1.9-1.8-2.8c-0.9-0.9-1.7-1.4-2.8-1.8 c-1-0.4-2.1-0.6-3.8-0.7C24.8,4.3,24.3,4.3,20,4.3L20,4.3L20,4.3z M20,11.9c-4.5,0-8.1,3.7-8.1,8.1s3.7,8.1,8.1,8.1s8.1-3.7,8.1-8.1S24.5,11.9,20,11.9z M20,25.2c-2.9,0-5.2-2.3-5.2-5.2 s2.3-5.2,5.2-5.2s5.2,2.3,5.2,5.2S22.9,25.2,20,25.2z M30.6,11.6c0,1-0.8,1.9-1.9,1.9c-1,0-1.9-0.8-1.9-1.9s0.8-1.9,1.9-1.9C29.8,9.7,30.6,10.5,30.6,11.6z' },
        { label: 'Email', url: 'mailto:christofferbodegard@suddensnail.com',
          path: 'M37.5,12.6l-17.5,11.9L2.5,12.6c-.2-.1-.3-.2-.5-.2v-2.7c0-.8.6-1.4,1.4-1.4h33.1c.8,0,1.4.6,1.4,1.4v2.7c-.2,0-.4,0-.5.2ZM19.5,26.3c.2.1.3.2.5.2s.4,0,.5-.2l17.5-11.9v16.9c0,.8-.6,1.4-1.4,1.4H3.4c-.8,0-1.4-.6-1.4-1.4V14.4l17.5,11.9Z' }
      ],
      logos: [
        { label: 'Sudden Snail', url: 'https://christofferbodegard.com/', art: 'sudden-snail.webp' },
        { label: 'Raw Fury', url: 'https://rawfury.com/', art: 'raw-fury.webp' }
      ],
      links: [
        '<a href="https://drive.google.com/drive/folders/1p4B3Nj2qKUuBeUHakrodC_ZtwRw8Y6ni?usp=sharing">PRESS KIT</a> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://discord.gg/HsJnXfRXnC">JOIN THE DISCORD</a>',
        '<a href="https://store.steampowered.com/app/2057760">WISHLIST NOW</a> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="#devlogs">CHECK THE DEVLOGS</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="#collaborators">COLLABORATORS</a>'
      ],
      legal: '©2026 Sudden Snail AB. Esoteric Ebb and its respective logo are trademarks of Sudden Snail AB.<br>All rights reserved. All other marks and trademarks are property of their respective owners. <a href="#privacypolicy">Privacy policy</a>'
    },

    more: {
      film: 'night',
      title: 'More Esoteric',
      links: [
        { name: 'Ask Chris', url: '#askchris', art: 'more-ask-chris.webp' },
        { name: 'FAQ', url: '#faq', art: 'more-faq.webp' },
        { name: 'Soundtrack', url: '#ost', art: 'more-soundtrack.webp' },
        { name: 'Collaborators', url: '#collaborators', art: 'more-collaborators.webp' },
        { name: 'Devlogs', url: 'https://christofferbodegard.com/', art: 'more-devlogs.webp' },
        { name: 'Wiki', url: 'https://esotericebb.wiki.gg/', art: 'more-wiki.webp' },
        { name: 'Press Kit', url: 'https://drive.google.com/drive/folders/1p4B3Nj2qKUuBeUHakrodC_ZtwRw8Y6ni?usp=sharing', art: 'more-press-kit.webp' },
        { name: 'Newsletter', url: 'https://esoteric-era.com/', art: 'more-newsletter.webp' }
      ]
    }
  };

  var CSS = `
.eef, .eef p { font-family: 'Averia Serif Libre', serif; font-weight: 300; font-size: 1.25rem; line-height: 1.5; color: #DAE5CF; letter-spacing: normal; text-align: left }
.eef b { font-weight: 400; color: #DB5B2C } .eef em { font-style: italic }
.eef .eef-kicker { font-size: 1.125rem; line-height: 1.625; font-variant-caps: small-caps; color: rgba(218,229,207,.65) }
.eef .eef-title { font-size: 2.375rem; line-height: 1.5; font-weight: 700; font-variant-caps: small-caps; color: #DB5B2C }

@font-face { font-family: 'EE Front'; src: url(BASEost/Ebberia-Bold.woff); font-weight: 700; font-display: swap }
/*The panning videos behind the blocks*/
.eef-film { position: relative; overflow: hidden; isolation: isolate }
.eef-film > video, .eef-tint { z-index: -2; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block }
/*Hand drawn edges on top and bottom*/
.eef-film::before, .eef-film::after, .eef-splash::after { content: ''; position: absolute; z-index: -1; left: 0; right: 0; top: -1px; height: 1.25rem; background: url(BASEfront/edge.svg) 0 0 / 100rem 1.4rem repeat-x; pointer-events: none }
.eef-film::after, .eef-splash::after { top: auto; bottom: -1px; transform: scaleY(-1); background-position-x: 37rem } .eef-splash::after { z-index: 3; background-position-x: 61rem }
.eef-shots::before { background-position-x: 23rem } .eef-below::before { background-position-x: 71rem } .eef-more::before { background-position-x: 48rem }
.eef-tint { background: linear-gradient(0deg, rgba(0,235,212,.35) 0%, rgba(2,1,18,.369) 100%) }
.eef-shots > ul { position: relative; list-style: none; display: flex; flex-wrap: wrap; justify-content: center; margin: 0 -1.5rem; padding: 1.25rem 0 }
.eef-shots button { display: block; margin: 1rem; padding: 0; border: 0; background: none; border-radius: 1.5rem; overflow: hidden; box-shadow: 0 1.75rem 2rem rgba(0,0,0,.71); cursor: pointer }
.eef-shots button img { display: block; width: 21.333rem; height: 12rem; object-fit: cover } .eef-shots button:focus-visible { outline: 3px solid #DAE5CF; outline-offset: 4px }
.eef-view { width: 100vw; height: 100vh; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: rgba(2,14,22,.93); overflow: hidden }
.eef-view:not([open]) { display: none } .eef-view::backdrop { background: none }
.eef-view img { position: absolute; inset: 4rem 6rem; width: calc(100% - 12rem); height: calc(100% - 8rem); object-fit: contain }
.eef-view button { position: absolute; padding: 0; border: 0; background: none; color: #DAE5CF; cursor: pointer; width: 5rem; height: 5rem; z-index: 1 } .eef-view button:hover { color: #DB5B2C } .eef-view button:focus-visible { outline: 2px solid #DAE5CF; outline-offset: -8px }
.eef-view svg { display: block; width: 2.4rem; height: 2.4rem; margin: auto; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round }
.eef-view .eef-prev { left: .5rem; top: calc(50% - 2.5rem) } .eef-view .eef-next { right: .5rem; top: calc(50% - 2.5rem) } .eef-view .eef-close { right: .5rem; top: 0 }

.eef-feature { width: calc(50% - 1rem); margin: 0 auto; padding: 4rem 0; box-sizing: border-box; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center }
.eef-feature img { display: block; width: 15rem; height: 15rem; object-fit: contain; margin: 0 auto }
/*The black box*/
.eef-box { position: relative; isolation: isolate; box-sizing: border-box }
.eef-box::before { content: ''; position: absolute; z-index: -1; inset: -5px; border: 45px solid transparent; border-image: url(BASEfront/box.svg) 90 fill / 45px stretch }

.eef-city { width: 100%; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 4.6rem 5vw 3.4rem; background: #020E16; margin: 2.5rem 0 1rem !important }
.eef-pair { position: relative; display: grid; grid-template-columns: minmax(0, 30rem) minmax(0, 46rem); gap: 3rem; align-items: stretch; justify-content: center; width: 100% }
.eef-ebb { padding: 2rem 2.4rem; text-align: left; display: flex; flex-direction: column; justify-content: center }
.eef-ebb .eef-whats { font-size: 3rem; line-height: 1; font-variant-caps: small-caps; color: #DAE5CF; opacity: 1; margin: 0 0 1.1rem !important }
.eef-ebb p + p + p { margin-top: 1rem !important }
.eef-ebb img { position: absolute; right: -2.6rem; top: -3.6rem; width: 8.4rem; height: auto }
.eef-pair iframe { display: block; width: 100%; aspect-ratio: 16 / 9; height: auto; align-self: center; border: 0; border-radius: 2rem; background: #000 }

.eef-vote { width: 100%; max-width: 72rem; margin: 0 auto !important; box-sizing: border-box; padding: 5rem 5vw 3rem; display: flex; align-items: center; justify-content: center; gap: 4.5rem; text-align: left }
.eef-vote img { width: min(22rem, 34vw); height: auto; flex: none } .eef-vote > div { max-width: 36rem } .eef-vote p { margin: 0 }
.eef-vote p.eef-ask1, .eef-vote p.eef-ask2 { font-weight: 900; color: #DB5B2C; white-space: nowrap } .eef-vote p.eef-ask1 { font-size: 2rem; line-height: 1.15; margin-top: 1.4rem } .eef-vote p.eef-ask2 { font-size: 3.5rem; line-height: 1.1 }

.eef-party { width: 100%; overflow: hidden }
.eef-party .eef-row { position: relative; width: 100%; max-width: 82rem; height: 40rem; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; box-sizing: border-box; padding: 0 5vw; text-align: left }
.eef-party .eef-cast { position: relative; height: 100% } .eef-party .eef-cast img { position: absolute; left: 50%; top: 2.5rem; height: 56rem; width: auto; max-width: none; transform: translateX(-50%) }
.eef-nationalists .eef-cast img { left: 41%; height: 56rem }
.eef-below .eef-row { height: auto; padding-top: 3.2rem; padding-bottom: 3.2rem } /*Hide the flat wall on the left side of the video*/
.eef-below > .eef-film > video { transform: scale(1.14); transform-origin: right }
.eef-below .eef-cast img { top: 50%; height: 36rem; transform: translate(-50%, -50%) }
.eef-freestriders .eef-cast, .eef-below .eef-cast { order: 2 }
.eef-party .eef-words { min-width: 0; max-width: 37rem } .eef-party .eef-words p { margin: 0 } .eef-party .eef-words p.eef-title + p { margin-top: .5rem } .eef-party .eef-words p.eef-title ~ p + p { margin-top: 1rem }
.eef-party .eef-words.eef-box { padding: 2rem 2.4rem }
.eef-tree { position: relative; width: 100%; aspect-ratio: 540 / 180; margin-top: 1.4rem }
.eef-tree svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible } .eef-tree path { fill: none; stroke: #3b4a48; stroke-width: 2.4 }
.eef-tree path.eef-lit { stroke: #DAE5CF; stroke-dasharray: 0 2 }
/*So that the line doesn't go over the icon*/
.eef-tree span { position: absolute; width: 5.6rem; height: 5.6rem; margin: -2.8rem 0 0 -2.8rem; border-radius: 50%; background: #020E16 }
.eef-tree i { position: absolute; inset: .35rem; background: #3b4a48; -webkit-mask: var(--i) center / contain no-repeat; mask: var(--i) center / contain no-repeat }
.eef-tree i.eef-lit { background: #DAE5CF; clip-path: inset(100% 0 0 0) }

.eef-more { width: 100%; box-sizing: border-box; padding: 4rem 5vw; text-align: center } .eef-more .eef-box { max-width: 72rem; margin: 0 auto; padding: 3rem 2.5rem 3.2rem }
.eef-more h2 { margin: 0 0 2.4rem; font: 700 3.4rem/1 'EE Front', 'Averia Serif Libre', serif; font-variant-caps: small-caps; color: #DAE5CF }
.eef-more nav { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.6rem 2rem; max-width: 66rem; margin: 0 auto }
.eef-more a { display: block; color: #DAE5CF; text-decoration: none; font: 700 1.6rem/1.2 'EE Front', 'Averia Serif Libre', serif; font-variant-caps: small-caps }
.eef-more img { display: block; height: 9rem; width: 100%; object-fit: contain; margin-bottom: .9rem } .eef-more a:hover { color: #DB5B2C } .eef-more a:focus-visible { outline: 2px solid #DAE5CF; outline-offset: 8px }

@media (max-width: 1000px) {
  .eef-city { padding: 4.6rem 1.5rem 2.5rem } .eef-pair { grid-template-columns: minmax(0, 40rem); gap: 2rem } .eef-ebb { padding: 1.8rem 1.6rem } .eef-ebb img { right: -.4rem; top: -3.4rem; width: 7rem } .eef-ebb .eef-whats { font-size: 2.5rem }
  .eef-vote { flex-direction: column; gap: 1.5rem; padding: 3.5rem 1.5rem 2rem } .eef-vote img { width: 13rem } .eef-vote p.eef-ask1 { font-size: 1.6rem } .eef-vote p.eef-ask2 { font-size: 2.6rem }
  .eef-party .eef-row { grid-template-columns: minmax(0, 36rem); justify-content: center; height: auto; gap: 0; padding: 0 1.5rem 3rem }
  .eef-party .eef-cast { order: 0 !important; height: min(26rem, 88vw); overflow: hidden; margin: 0 -1.5rem 1.6rem } .eef-party .eef-cast img, .eef-nationalists .eef-cast img { top: 1rem; height: min(40rem, 136vw) } .eef-below .eef-cast { margin-top: 1.5rem } .eef-below .eef-cast img { top: 0; height: 100%; transform: translateX(-50%) } .eef-nationalists .eef-cast img { left: 50% }
  .eef-party .eef-words.eef-box { padding: 1.8rem 1.6rem }
  .eef-more { padding: 3rem 1.5rem } .eef-more .eef-box { padding: 2.4rem 1rem 2.6rem } .eef-more nav { grid-template-columns: repeat(2, 1fr) } .eef-more img { height: 7rem }
}
.eef-splash { position: relative; display: flex; align-items: center; justify-content: center; min-height: 100vh; box-sizing: border-box; padding: 1px; opacity: 0; text-align: center; background: url("BASEfront/splash.webp") 50% 50% / cover no-repeat }
.eef-splash.eef-in { opacity: 1; animation: eef-in 3s .5s ease both } @keyframes eef-in { from { opacity: 0 } to { opacity: 1 } }
.eef-splash > div { width: 100%; padding: 18rem 0 1rem } .eef-splash img { display: block; width: 50rem; max-width: 100%; height: auto; margin: 0 auto; user-select: none }
.eef-splash h2 { margin: 0; font: 700 2rem/1.5 'Averia Serif Libre', serif; font-variant: small-caps; letter-spacing: .075rem; color: #DAE5CF; text-shadow: .088rem .088rem .5625rem #020214 }
.eef-splash h2 a { color: inherit; text-decoration: none } .eef-splash h2 a:hover { text-decoration: underline }
.eef-splash ul { list-style: none; display: flex; justify-content: center; gap: 1.5rem; margin: 4rem 0; padding: 0; font-size: 2.5rem; line-height: 1 }
.eef-splash li a, .eef-splash .eef-down { display: block; width: 1em; height: 1em } .eef-splash .eef-down { font-size: 3rem; line-height: 1; margin: 0 auto }
.eef-splash svg { display: block; width: 100%; height: 100%; fill: #DAE5CF } .eef-splash a:hover svg { fill: #E93C3C }
#xCarousel77 { position: relative; width: 100%; max-width: 1120px; margin: 24px auto; padding: 16px 0 12px; font-family: inherit; -webkit-user-select: none; user-select: none; }
#xC77stage { display: flex; align-items: center; }
#xC77prev, #xC77next { flex-shrink: 0; width: 48px; display: flex; align-items: center; justify-content: center; background: none; border: none; cursor: pointer; color: rgba(255,255,255,.55); padding: 0; transition: color .2s; }
#xC77prev:hover, #xC77next:hover { color: rgba(255,255,255,.95); }
#xC77window { flex: 1; overflow: hidden; min-width: 0; }
#xC77track { display: flex; transition: transform .5s cubic-bezier(.77,0,.18,1); }
#xC77track .xC77card { flex-shrink: 0; border-radius: 12px; border: 1.5px solid rgba(255,255,255,.1); overflow: hidden; background: #1a1e2a; position: relative; transition: border-color .25s, box-shadow .3s; }
#xC77track .xC77card:hover { border-color: rgba(255,255,255,.28); box-shadow: 0 4px 20px rgba(0,0,0,.5); }
#xC77track .xC77card a { display: block; width: 100%; text-decoration: none; position: relative; }
#xC77track .xC77card a > img { display: block; width: 100%; height: auto; }
#xC77track .xC77card .xC77linkIcon { position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; opacity: 0; transform: scale(.8); transition: opacity .2s, transform .2s; pointer-events: none; z-index: 2; }
#xC77track .xC77card:hover .xC77linkIcon { opacity: 1; transform: scale(1); }
#xC77track .xC77card .xC77linkIcon img { width: 100%; height: 100%; display: block; }
#xC77tabs { display: flex; gap: 5px; padding: 12px 48px 0; }
#xC77tabs .xC77tab { flex: 1; height: 3px; background: rgba(255,255,255,.12); border-radius: 2px; overflow: hidden; cursor: pointer; transition: height .15s; }
#xC77tabs .xC77tab:hover { height: 5px; }
#xC77tabs .xC77tabFill { display: block; height: 100%; width: 0%; background: #C1D3AE; border-radius: 2px; }
@media (max-width: 700px) { #xC77prev, #xC77next { width: 36px; }
#xC77prev svg, #xC77next svg { width: 24px; height: 24px; }
#xC77tabs { padding: 10px 36px 0; } }
@media (max-width: 460px) { #xC77prev, #xC77next { width: 28px; }
#xC77prev svg, #xC77next svg { width: 20px; height: 20px; }
#xC77tabs { padding: 8px 28px 0; } }

.eef-footer { position: relative; padding-top: 2.5rem; text-align: center; font: 300 1.125rem/1.625 'Averia Serif Libre', serif; color: #DAE5CF }
.eef-footer::before { content: ''; position: absolute; left: 0; right: 0; top: -.6rem; height: 1.25rem; background: url(BASEfront/edge-red.svg) 0 100% / 100rem 1.4rem repeat-x; pointer-events: none }
.eef-more::after { content: none }
/*No footer on these pages*/
#ost-section:not(.inactive) ~ .eef-footer, #askchris-section:not(.inactive) ~ .eef-footer, #collaborators-section:not(.inactive) ~ .eef-footer, #faq-section:not(.inactive) ~ .eef-footer { display: none }
.eef-footer > div { padding: .5rem 0; background: linear-gradient(rgba(2,13,21,.73), rgba(2,13,21,.73)), url("BASEfront/footer.webp") 50% 50% / contain no-repeat }
.eef-footer ul { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; margin: 0 auto; padding: 0; width: calc(60vw - 10.2rem); line-height: 1; font-size: 2.75rem } .eef-footer li a { display: block; width: 1em; height: 1em }
.eef-footer svg { display: block; width: 100%; height: 100%; fill: #DAE5CF } .eef-footer a:hover svg { fill: #E93C3C }
.eef-footer nav { display: flex; justify-content: center; gap: 2rem; margin: 1rem 0 } .eef-footer nav img { display: block; width: 12rem; height: 6rem }
.eef-footer p { width: calc(60vw - 10.2rem); margin: 0 auto; text-align: center; font: inherit; color: inherit } .eef-footer p a { color: inherit; text-decoration: none } .eef-footer p a:hover, .eef-footer .eef-legal a { text-decoration: underline }
.eef-footer p.eef-legal { font: 200 1.125rem/1.125 'Source Sans Pro', sans-serif; letter-spacing: .025rem; color: rgba(255,255,255,.38) }

@media (max-width: 736px) {
  .eef-splash { min-height: 50rem } .eef-splash > div { padding: 9rem 1.5rem 4rem } .eef-splash h2 { font-size: 1.25rem; line-height: 1.125; letter-spacing: .0656rem }
  .eef-splash ul { margin: 2.625rem 0; gap: .75rem; font-size: 1.375rem }
  .eef-footer { padding-top: 2.125rem } .eef-footer > div { padding: 3rem 1.5rem } .eef-footer ul, .eef-footer p { width: auto } .eef-footer ul { font-size: 1.375rem; gap: .75rem } .eef-footer nav { margin: .75rem 0 } .eef-footer nav img { width: 9rem; height: 4.5rem }
  .eef-feature { width: auto; margin: 0 6rem; padding: 3.5rem 0; grid-template-columns: minmax(0, 1fr) } .eef-shots button img { width: 16rem; height: 9rem }
  .eef-view img { inset: 5rem .5rem; width: calc(100% - 1rem); height: calc(100% - 10rem) } .eef-view .eef-prev, .eef-view .eef-next { top: auto; bottom: 0 }
}
@media (max-width: 360px) { .eef-splash { min-height: 37.5rem } .eef-splash > div { padding: 5.25rem 1.125rem 3.25rem } .eef-splash ul { gap: .5625rem } }
@media (max-width: 480px) { .eef-tree { aspect-ratio: 540 / 230 } .eef-tree span { width: 4.2rem; height: 4.2rem; margin: -2.1rem 0 0 -2.1rem } .eef-tree i { inset: .25rem } .eef-more a { font-size: 1.35rem } }
#divider01 { align-items: flex-start }
`;

  function film(name) {
    return '<video data-film="' + name + '" muted loop playsinline preload="none"></video><div class="eef-tint"></div>';
  }
  function paragraphs(list) { return list.map(function (t) { return '<p>' + t + '</p>'; }).join(''); }

  //Carrd needs these to be able to scroll to #about and #media
  function ebbBlock(b) {
    return '<div class="eef eef-city eef-film" data-scroll-id="about" data-scroll-behavior="center" data-scroll-offset="0" data-scroll-speed="3">' + film(b.film) +
      '<div class="eef-pair"><div class="eef-ebb eef-box"><img src="' + ART + 'watch.webp" alt="" loading="lazy"><p class="eef-whats">' + b.title + '</p>' + paragraphs(b.text) + '</div>' +
      '<iframe src="' + b.trailer.replace(/&/g, '&amp;') + '" title="Esoteric Ebb" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></div>';
  }

  function voteBlock(b) {
    return '<div class="eef eef-vote"><img src="' + ART + 'votingcard.webp" alt="" loading="lazy"><div>' + paragraphs([b.text]) +
      '<p class="eef-ask1">' + b.ask[0] + '</p><p class="eef-ask2">' + b.ask[1] + '</p></div></div>';
  }

  function partyBlock(b) {
    function strands(cls) {
      return b.quests.map(function (q, i) {
        if (q.from === undefined) return '';
        var f = b.quests[q.from];
        return '<path' + cls + ' data-to="' + i + '" data-a="' + f.x + ',' + f.y + '" data-b="' + q.x + ',' + q.y + '"/>';
      }).join('');
    }
    var icons = b.quests.map(function (q) {
      return '<span style="left:' + q.x / 5.4 + '%;top:' + q.y / 1.8 + '%;--i:url(' + ART + 'quest-' + q.icon + '.webp)"><i></i><i class="eef-lit"></i></span>';
    }).join('');
    return '<div class="eef eef-party eef-' + b.id + (b.film ? ' eef-film' : '') + '">' + (b.film ? film(b.film) : '') +
      '<div class="eef-row"><div class="eef-cast"><img src="' + ART + b.art + '" alt="" loading="lazy"></div>' +
      '<div class="eef-words' + (b.film ? ' eef-box' : '') + '"><p class="eef-kicker">' + b.label + '</p><p class="eef-title">' + b.title + '</p>' + paragraphs(b.text) +
      '<div class="eef-tree" aria-hidden="true"><svg viewBox="0 0 540 180">' + strands('') + strands(' class="eef-lit" pathLength="1"') + '</svg>' + icons + '</div></div></div></div>';
  }

  function icon(path) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + path + '"/></svg>'; }

  function iconList(list) {
    return '<ul>' + list.map(function (l) { return '<li><a href="' + l.url + '" aria-label="' + l.label + '">' + icon(l.path) + '</a></li>'; }).join('') + '</ul>';
  }

  function footerBlock(b) {
    return '<footer class="eef eef-footer" data-scroll-id="contact" data-scroll-behavior="default" data-scroll-offset="0" data-scroll-speed="3"><div>' + iconList(b.icons) + '<nav>' + b.logos.map(function (l) {
      return '<a href="' + l.url + '"><img src="' + ART + l.art + '" alt="' + l.label + '"></a>';
    }).join('') + '</nav>' + b.links.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="eef-legal">' + b.legal + '</p></div></footer>';
  }

  function splashBlock(b) {
    return '<div class="eef eef-splash"><div><img src="' + ART + b.logo + '" width="1648" height="1079" alt="' + b.alt + '" title="' + b.alt + '" draggable="false">' +
      '<h2><a href="' + b.url + '">' + b.label + '</a></h2>' + iconList(b.icons) + '<a class="eef-down" href="#trailer" aria-label="Down">' + icon('M5.2,14.6l1.5-1.5c0.2-0.2,0.5-0.2,0.7,0l12.4,12.4l12.4-12.4c0.2-0.2,0.5-0.2,0.7,0l1.6,1.6c0.2,0.2,0.2,0.5,0,0.7L19.8,30 L5.2,15.4C5,15.2,5,14.8,5.2,14.6z') + '</a>' +
      '<div id="ee-bgv-marker" style="display:none" aria-hidden="true"></div></div></div>';
  }

  function carouselBlock(cards) {
    var arrow = function (id, label, points) { return '<button type="button" id="' + id + '" aria-label="' + label + '"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="' + points + '"/></svg></button>'; };
    return '<div class="eef eef-carousel" data-scroll-id="trailer" data-scroll-behavior="default" data-scroll-offset="0" data-scroll-speed="3"><div id="xCarousel77"><div id="xC77stage">' + arrow('xC77prev', 'Previous', '15 4 7 12 15 20') +
      '<div id="xC77window"><div id="xC77track">' + cards.map(function (c) {
        return '<div class="xC77card"><a href="' + c.url + '" target="_blank" rel="noopener noreferrer"><img src="' + ART + c.art + '" width="800" height="500" alt="' + c.label + '"><span class="xC77linkIcon"><img src="' + ART + 'card-link.webp" alt=""></span></a></div>';
      }).join('') + '</div></div>' + arrow('xC77next', 'Next', '9 4 17 12 9 20') + '</div><div id="xC77tabs"></div></div></div>';
  }

  function runCarousel() {
    var HOLD = 12000;
    var root = document.getElementById('xCarousel77'), track = document.getElementById('xC77track');
    var win = document.getElementById('xC77window'), tabs = document.getElementById('xC77tabs');
    var cards = track.children, count = cards.length, page = 0, pages = 1, vis = 3, timer, tx = 0, dx = 0;

    for (var i = count - 1; i > 0; i--) track.insertBefore(cards[i], cards[Math.floor(Math.random() * (i + 1))]);

    function gap() { return Math.max(16, Math.min(Math.round(win.offsetWidth * 0.025), 32)); }
    function cardWidth() { return (win.offsetWidth - gap() * (vis - 1)) / vis; }

    function layout() {
      vis = root.offsetWidth <= 460 ? 1 : root.offsetWidth <= 700 ? 2 : 3;
      pages = Math.ceil(count / vis);
      page = Math.min(page, pages - 1);
      track.style.gap = gap() + 'px';
      [].forEach.call(cards, function (c) { c.style.width = c.style.minWidth = cardWidth() + 'px'; });
      tabs.innerHTML = '';
      for (var t = 0; t < pages; t++) tabs.insertAdjacentHTML('beforeend', '<div class="xC77tab"><span class="xC77tabFill"></span></div>');
      slide(false);
    }

    function slide(moving) {
      var step = cardWidth() + gap(), offset = Math.min(page * vis * step, Math.max(0, (count - vis) * step));
      track.style.transition = moving ? 'transform .5s cubic-bezier(.77,0,.18,1)' : 'none';
      track.style.transform = 'translateX(-' + offset + 'px)';
      [].forEach.call(tabs.children, function (tab, i) {
        var fill = tab.firstChild;
        fill.style.transition = 'none';
        fill.style.width = i < page ? '100%' : '0%';
        if (i !== page) return;
        void fill.offsetWidth;
        fill.style.transition = 'width ' + HOLD + 'ms linear';
        fill.style.width = '100%';
      });
      clearTimeout(timer);
      timer = setTimeout(function () { go(1); }, HOLD);
    }

    function go(by) { page = (page + by + pages) % pages; slide(true); }

    document.getElementById('xC77prev').addEventListener('click', function () { go(-1); });
    document.getElementById('xC77next').addEventListener('click', function () { go(1); });
    tabs.addEventListener('click', function (e) {
      var tab = e.target.closest('.xC77tab');
      if (tab) { page = [].indexOf.call(tabs.children, tab); slide(true); }
    });
    win.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; dx = 0; }, { passive: true });
    win.addEventListener('touchmove', function (e) { dx = e.touches[0].clientX - tx; }, { passive: true });
    win.addEventListener('touchend', function () { if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); dx = 0; });

    //Also runs when you come back to the front page
    var width = 0;
    new ResizeObserver(function () {
      if (root.offsetWidth === width) return;
      width = root.offsetWidth;
      //No width when it's hidden, so wait until it's back
      if (width) layout(); else clearTimeout(timer);
    }).observe(root);
  }

  function featureBlock(b, i) {
    var img = '<img src="' + ART + b.art + '" alt="" loading="lazy">';
    var words = '<div>' + (b.label ? '<p class="eef-kicker">' + b.label + '</p>' : '') + '<p>' + b.text + '</p></div>';
    return '<div class="eef eef-feature">' + (i % 2 ? img + words : words + img) + '</div>';
  }

  function shotUrl(i, small) { return ART + 'shot-' + (i < 9 ? '0' : '') + (i + 1) + (small ? '-small' : '') + '.webp'; }

  function shotsBlock(b) {
    var list = '';
    for (var i = 0; i < b.count; i++) list += '<li><button type="button" data-shot="' + i + '" aria-label="Screenshot ' + (i + 1) + '"><img src="' + shotUrl(i, true) + '" alt="" loading="lazy"></button></li>';
    return '<div class="eef eef-shots eef-film" data-scroll-id="media" data-scroll-behavior="center" data-scroll-offset="0" data-scroll-speed="3">' + film(b.film) + '<ul>' + list + '</ul></div>';
  }

  function viewer(home, count) {
    var view = document.createElement('dialog'), at = 0;
    view.className = 'eef-view';
    view.setAttribute('aria-label', 'Screenshots');
    view.innerHTML = '<img alt=""><button type="button" class="eef-prev" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8"/></svg></button><button type="button" class="eef-next" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button><button type="button" class="eef-close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
    document.body.appendChild(view);
    var img = view.querySelector('img');
    //Show the small one until the big one is loaded
    function show(i) {
      at = (i + count) % count;
      var wanted = at, big = new Image();
      img.src = shotUrl(at, true);
      big.onload = function () { if (at === wanted) img.src = big.src; };
      big.src = shotUrl(at);
    }
    home.querySelector('.eef-shots').addEventListener('click', function (e) {
      var b = e.target.closest('[data-shot]');
      if (b) { show(+b.dataset.shot); view.showModal(); }
    });
    view.addEventListener('click', function (e) {
      if (e.target.closest('.eef-prev')) show(at - 1);
      else if (e.target.closest('.eef-next') || e.target === img) show(at + 1);
      else view.close();
    });
    view.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    //Close the picture if you go to another page
    window.addEventListener('hashchange', function () { if (view.open) view.close(); });
  }

  function moreBlock(b) {
    return '<div class="eef eef-more eef-film">' + film(b.film) + '<div class="eef-box"><h2>' + b.title + '</h2><nav>' + b.links.map(function (l) {
      return '<a href="' + l.url + '"' + (l.url.charAt(0) === '#' ? '' : ' target="_blank" rel="noopener noreferrer"') + '><img src="' + ART + l.art + '" alt="" loading="lazy"><span>' + l.name + '</span></a>';
    }).join('') + '</nav></div></div>';
  }

  function build() {
    if (window.__eeFront) return;
    var home = document.getElementById('home-section');
    if (!home) return;
    window.__eeFront = true;

    var style = document.createElement('style');
    style.id = 'ee-front-css';
    style.textContent = CSS.replace(/BASE/g, BASE);
    document.head.appendChild(style);

    //If the splash or carousel is still in Carrd, then keep that one
    function own(q) {
      var e = home.querySelector(q);
      while (e && e.parentNode !== home) e = e.parentNode;
      return e;
    }
    var splash = own('#ee-bgv-marker'), carousel = own('#xCarousel77');
    if (!splash) {
      home.insertAdjacentHTML('afterbegin', splashBlock(CONTENT.splash));
      splash = home.firstElementChild;
      var video = document.createElement('script');
      video.src = BASE + 'ee-bgv.js?v=' + Date.now();
      document.head.appendChild(video);
    }
    if (!carousel) {
      splash.insertAdjacentHTML('afterend', carouselBlock(CONTENT.cards));
      carousel = splash.nextElementSibling;
      runCarousel();
    }

    carousel.insertAdjacentHTML('afterend', ebbBlock(CONTENT.ebb) + voteBlock(CONTENT.vote) + CONTENT.parties.map(partyBlock).join('') +
      CONTENT.features.slice(0, 3).map(featureBlock).join('') + shotsBlock(CONTENT.screenshots) + CONTENT.features.slice(3).map(featureBlock).join(''));
    home.insertAdjacentHTML('beforeend', moreBlock(CONTENT.more));

    var carrdFooter = document.getElementById('footer');
    if (!carrdFooter || !carrdFooter.children.length) {
      var font = document.createElement('link');
      font.rel = 'stylesheet';
      font.href = 'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,300;0,700;1,300;1,700&family=Source+Sans+Pro:wght@200&display=swap';
      document.head.appendChild(font);
      home.parentNode.insertAdjacentHTML('beforeend', footerBlock(CONTENT.footer));
    }

    viewer(home, CONTENT.screenshots.count);

    //Wait for Carrd to finnish loading before getting the videos
    if (document.readyState === 'complete') settle(); else window.addEventListener('load', settle);

    function settle() {
      var came = performance.getEntriesByType('navigation')[0], id = location.hash.slice(1) || (came ? came.name.split('#')[1] : '');
      var spot = /^[\w-]+$/.test(id || '') && home.querySelector('.eef[data-scroll-id="' + id + '"]');
      if (spot) requestAnimationFrame(function () { spot.scrollIntoView({ block: spot.dataset.scrollBehavior === 'center' ? 'center' : 'start' }); });
      splash.classList.add('eef-in');
      animate(home);
    }
  }

  function animate(home) {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    //Only play the videos when you can see them
    [].forEach.call(home.querySelectorAll('.eef-film > video'), function (v) {
      var near = false;
      v.poster = ART + v.dataset.film + '.jpg';
      function roll() {
        if (calm || !near || document.hidden) return v.pause();
        v.play().catch(function (e) { if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') throw e; });
      }
      if (!calm) new IntersectionObserver(function (e, o) { if (e[e.length - 1].isIntersecting) { o.disconnect(); v.preload = 'auto'; v.src = ART + v.dataset.film + (innerWidth <= 1000 ? '-small' : '') + '.mp4'; roll(); } }, { rootMargin: '100%' }).observe(v);
      new IntersectionObserver(function (e) { near = e[e.length - 1].isIntersecting && !!v.src; roll(); }).observe(v);
      //Browsers sometimes pause the video in a hidden tab, so start it again
      document.addEventListener('visibilitychange', roll);
    });

    //Same kind of noise as in Unity
    function hash(i, s) { var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function noise(x, s) { var i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i, s) * (1 - u) + hash(i + 1, s) * u; }
    function part(t, from, long) { return Math.max(0, Math.min(1, (t - from) / long)); }

    //Same lines as the questing tree in the game (UILineRenderer.cs)
    var REST = 500, FILL = 1700, STRAND = 1100;
    [].forEach.call(home.querySelectorAll('.eef-tree'), function (root, k) {
      var svg = root.querySelector('svg'), lit = root.querySelectorAll('i.eef-lit'), on = false, spent = 0, last = 0;
      var lines = [].map.call(root.querySelectorAll('path'), function (p) { return { p: p, lit: p.classList.contains('eef-lit'), to: +p.dataset.to, a: p.dataset.a.split(',').map(Number), b: p.dataset.b.split(',').map(Number), seed: k * 7 + p.dataset.to * 2.3 }; });
      function draw(now) {
        if (!svg.clientWidth) return;
        //Only count the time when the tree is on screen
        spent += Math.min(100, now - last); last = now;
        var t = now / 1000, sy = svg.clientHeight / svg.clientWidth * 540 / 180;
        lit.forEach(function (e, i) { e.style.clipPath = 'inset(' + (calm ? 0 : 100 - 100 * part(spent, REST + i * (FILL + STRAND), FILL)).toFixed(1) + '% 0 0 0)'; });
        lines.forEach(function (l) {
          var d = '';
          for (var i = 0; i <= 24; i++) {
            var u = i / 24, m = Math.sin(u * Math.PI), s = Math.sin(t * .1 + u + l.seed) * 15;
            var x = l.a[0] + (l.b[0] - l.a[0]) * u + (s + (noise(u * 2 + t * .5, l.seed) - .5) * 4) * m;
            var y = l.a[1] + (l.b[1] - l.a[1]) * u - (s * .5 + (noise(u * 2 - t * .5, l.seed + 50) - .5) * 4) * m;
            //Phones have a taller tree
            d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (90 + (y - 90) * sy).toFixed(1);
          }
          l.p.setAttribute('d', d);
          if (l.lit) l.p.style.strokeDasharray = (calm ? 1 : part(spent, REST + l.to * (FILL + STRAND) - STRAND, STRAND)).toFixed(3) + ' 2';
        });
        if (on && !calm) requestAnimationFrame(draw);
      }
      last = performance.now(); draw(last);
      new IntersectionObserver(function (e) {
        var was = on; on = e[e.length - 1].isIntersecting;
        if (on && !was) { last = performance.now(); requestAnimationFrame(draw); }
      }, { threshold: .6 }).observe(root);
    });
  }

  function start() {
    build();
    if (window.__eeTopbar) return;
    var bar = document.createElement('script');
    bar.src = BASE + 'ee-topbar.js?v=' + Date.now();
    document.head.appendChild(bar);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
