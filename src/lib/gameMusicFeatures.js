const megaManOpening = {
  title: 'Mega Man 5 — Opening',
  action: 'Play the opening',
  videoId: 'TwDBwb4pzdI',
  end: 37,
  cue: 'Follow the lead on the first pass, then listen for the lowest part.',
  credit: 'Original NES soundtrack, chaptered by MEGA ROCK.',
}

export const megaManListeningRoute = [
  {
    title: 'Omens of Love',
    artist: 'The Square · 1985',
    videoId: 'QhtNh6o2np0',
    cue: 'Follow the hook, then listen again for the changing harmony beneath it.',
    credit: 'From the band’s official live archive.',
  },
  {
    title: 'Looking Up',
    artist: 'Casiopea · 1983',
    videoId: 's5z_QmegP1U',
    cue: 'Listen for what the bass does in the gaps between the lead’s attacks.',
    credit: 'Album recording distributed by Sony Music Direct.',
  },
  { ...megaManOpening, artist: 'Mari Yamaguchi · 1992' },
  {
    title: 'Mega Man 5 — Ending',
    artist: 'Mari Yamaguchi · 1992',
    videoId: 'TwDBwb4pzdI',
    start: 1575,
    end: 1736,
    cue: 'At 26:15, compare the ending’s longer phrases with the opening’s compact statement.',
    credit: 'Original NES soundtrack, chaptered by MEGA ROCK.',
  },
]

export const gameMusicFeatures = {
  'mega-man-5': {
    image: {
      src: '/images/articles/mega-man-5/rockman-5-title.webp',
      alt: 'The Japanese Rockman 5 Famicom title screen with its blue logo and a large number five',
      width: 676,
      height: 603,
      credit: 'Rockman 5 title screen © Capcom',
      source: 'Otakaraou',
      href: 'https://www.otakaraou.com/product/103',
    },
    track: megaManOpening,
  },
  'ripple-star': {
    image: {
      src: '/images/articles/ripple-star/stage-select.webp',
      alt: 'Ripple Star stage selection, with crayon-drawn thumbnails and a crayon cursor',
      width: 300,
      height: 220,
      credit: 'Ripple Star stage-select screen © HAL Laboratory / Nintendo',
      source: 'WiKirby',
      href: 'https://wikirby.com/wiki/File:Ripple_Star_K64_stage_selection.png',
    },
    track: {
      title: 'Ripple Star: Stage Select',
      action: 'Play the original cue',
      src: 'https://cdn.wikirby.com/3/37/K64_Ripple_Star_Stage_Select.oga',
      href: 'https://wikirby.com/wiki/File:K64_Ripple_Star_Stage_Select.oga',
      cue: 'Follow the flute-like line, then listen for the bass and percussion underneath.',
      credit: 'Original Nintendo 64 cue, excerpt hosted by WiKirby.',
    },
  },
}
