/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { ArtPiece } from '../types';

export interface OfficialLink {
  id: string;
  title: string;
  category: 'Hub' | 'Music & Audio' | 'Social' | 'Video & Visuals' | 'Merch & Art';
  url: string;
  handleOrNote: string;
  platform: string;
  highlight?: boolean;
}

export const OFFICIAL_LINKS: OfficialLink[] = [
  {
    id: 'linktree',
    title: 'Linktree Hub',
    category: 'Hub',
    platform: 'Linktree',
    url: 'https://linktr.ee/mrsletner',
    handleOrNote: '@mrsletner master link directory',
    highlight: true,
  },
  {
    id: 'soundon',
    title: 'SoundOn Global Bio',
    category: 'Music & Audio',
    platform: 'SoundOn',
    url: 'https://www.soundon.global/bio/rawb',
    handleOrNote: 'Universal smart link & streaming bio',
    highlight: true,
  },
  {
    id: 'bandcamp',
    title: 'Bandcamp (The Raw B)',
    category: 'Music & Audio',
    platform: 'Bandcamp',
    url: 'https://therawb.bandcamp.com/',
    handleOrNote: 'therawb.bandcamp.com official releases',
    highlight: true,
  },
  {
    id: 'sc-therawb',
    title: 'SoundCloud — The Raw B',
    category: 'Music & Audio',
    platform: 'SoundCloud',
    url: 'https://soundcloud.com/therawb',
    handleOrNote: 'soundcloud.com/therawb',
  },
  {
    id: 'sc-mrsletner',
    title: 'SoundCloud — Mr. Sletner',
    category: 'Music & Audio',
    platform: 'SoundCloud',
    url: 'https://soundcloud.com/mrsletner',
    handleOrNote: 'soundcloud.com/mrsletner',
  },
  {
    id: 'sc-midnightpilot',
    title: 'SoundCloud — The Midnight Pilot',
    category: 'Music & Audio',
    platform: 'SoundCloud',
    url: 'https://soundcloud.com/themidnightpilot',
    handleOrNote: 'soundcloud.com/themidnightpilot',
  },
  {
    id: 'sc-dookietrackshoes',
    title: 'SoundCloud — Dookie Track Shoes',
    category: 'Music & Audio',
    platform: 'SoundCloud',
    url: 'https://soundcloud.com/dookietrackshoes',
    handleOrNote: 'soundcloud.com/dookietrackshoes',
  },
  {
    id: 'merch-redbubble',
    title: 'Redbubble Store — Mister Sletner',
    category: 'Merch & Art',
    platform: 'Redbubble',
    url: 'https://www.mistersletner.redbubble.com',
    handleOrNote: 'Official art prints, apparel & stickers',
    highlight: true,
  },
  {
    id: 'merch-kaleidoskulls',
    title: 'KaleidoSkulls Apparel (Dashery)',
    category: 'Merch & Art',
    platform: 'Dashery',
    url: 'https://kaleidoskulls.dashery.com/',
    handleOrNote: 'Official KaleidoSkulls apparel & drops',
    highlight: true,
  },
  {
    id: 'yt-mrsletner',
    title: 'YouTube — Mister Sletner',
    category: 'Video & Visuals',
    platform: 'YouTube',
    url: 'http://www.youtube.com/@MisterSletner',
    handleOrNote: '@MisterSletner official channel',
  },
  {
    id: 'yt-kaleidoskull',
    title: 'YouTube — KaleidoSkull Visuals',
    category: 'Video & Visuals',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@KaleidoSkullVisuals',
    handleOrNote: '@KaleidoSkullVisuals motion & audio visuals',
    highlight: true,
  },
  {
    id: 'ig-mistersletner',
    title: 'Instagram — @mistersletner',
    category: 'Social',
    platform: 'Instagram',
    url: 'https://www.instagram.com/mistersletner/',
    handleOrNote: '@mistersletner official profile',
  },
  {
    id: 'ig-kaleidoskull',
    title: 'Instagram — @kaleidoskullsvisuals',
    category: 'Social',
    platform: 'Instagram',
    url: 'https://www.instagram.com/kaleidoskullsvisuals/',
    handleOrNote: '@kaleidoskullsvisuals art & design',
  },
  {
    id: 'fb-mistersletner',
    title: 'Facebook — Mister Sletner',
    category: 'Social',
    platform: 'Facebook',
    url: 'https://www.facebook.com/mistersletner/',
    handleOrNote: 'facebook.com/mistersletner official page',
  },
];

export const INITIAL_ARTWORKS: ArtPiece[] = [
  {
    id: 'art-spokane-grind',
    title: 'Spokane Grind (Lyrical Beanie Portrait)',
    medium: 'Lyrical Typography Portrait & Adidas Beanie Collage',
    category: 'Visual Concept',
    description: "Hand-crafted black & white typography portrait where every contour of Raw B's face, focused eyes, full beard, and Adidas knit beanie is composed of authentic lyrical verse from Spokane and Fly By Night.",
    abstractTheme: {
      primaryColor: '#ffffff',
      secondaryColor: '#111827',
      patternType: 'grid',
      glow: 'rgba(255, 255, 255, 0.45)'
    }
  },
  {
    id: 'art-kaleidoskulls-sonic',
    title: 'KaleidoSkull: Cyber Sonic Resonance',
    medium: 'Neon Cranial Vector & Audio Wave Spectrum',
    category: 'Merch Design',
    description: 'Signature cyan and electric blue cranial vector wearing over-ear studio DJ headphones. The cranial dome features a cosmos starfield infused with pulsating sine waveforms, treble clefs, and equalizer bars.',
    abstractTheme: {
      primaryColor: '#00f0ff',
      secondaryColor: '#0c1a30',
      patternType: 'cyber',
      glow: 'rgba(0, 240, 255, 0.5)'
    }
  },
  {
    id: 'art-kaleidoskulls-thirdeye',
    title: 'KaleidoSkull: Cosmic Third Eye',
    medium: 'Visionary Cyberpunk Cranial Vector & Clockwork',
    category: 'Merch Design',
    description: 'Detailed cranial artwork featuring celestial cosmos forehead, pyramid star third-eye emblem, mechanical clockwork gears, dual crescent-moon and hypnotic vortex eyes, and a lightning bolt chin marker.',
    abstractTheme: {
      primaryColor: '#60a5fa',
      secondaryColor: '#1e1b4b',
      patternType: 'cyber',
      glow: 'rgba(96, 165, 250, 0.5)'
    }
  },
  {
    id: 'art-sletner-moon',
    title: 'Hello My Friend the Moon (Mr. Sletner)',
    medium: 'Classic Ink Pen & Pencil Illustration',
    category: 'Cover Art',
    description: 'Whimsical black-and-white ink drawing of Mr. Sletner in a sharp tailored 1930s 3-piece suit and tie, standing on a giant crescent moon in space, smoking a cigarette as floating musical notes and stars drift by.',
    abstractTheme: {
      primaryColor: '#e0e7ff',
      secondaryColor: '#1e1e2e',
      patternType: 'lunar',
      glow: 'rgba(224, 231, 255, 0.4)'
    }
  },
  {
    id: 'art-sletner-chromatic',
    title: 'Spectrum of Self (Piano Key Suspenders)',
    medium: 'Multi-Exposure Pop-Art & Paint Splash Collage',
    category: 'Stage Visual',
    description: 'Surreal horizontal multi-exposure composition of Mr. Sletner wearing a vintage fedora, bow tie, and piano keyboard suspenders, exploding with vivid splashes of liquid flame-orange, electric turquoise, and deep cobalt blue.',
    abstractTheme: {
      primaryColor: '#f97316',
      secondaryColor: '#0284c7',
      patternType: 'waves',
      glow: 'rgba(249, 115, 22, 0.5)'
    }
  },
  {
    id: 'art-blue-seraph',
    title: 'The Blue Seraph (Spread Wings)',
    medium: 'Digital Graphic Illustration & Textured Blueprint',
    category: 'Visual Concept',
    description: 'Monochromatic cyan-blue graphic rendering of a suited figure in fedora with monumental feathered angel wings spanning wide against a stark minimalist void.',
    abstractTheme: {
      primaryColor: '#38bdf8',
      secondaryColor: '#0f172a',
      patternType: 'orbit',
      glow: 'rgba(56, 189, 248, 0.45)'
    }
  },
  {
    id: 'art-fly-by-night-ascension',
    title: 'Fly By Night: Celestial Ascension',
    medium: 'Cinematic Sepia Photography & Particle FX',
    category: 'Stage Visual',
    description: 'Cinematic photograph of a winged artist levitating in mid-air with outstretched arms and spread white feathered wings, surrounded by floating particle light in an open atmospheric expanse.',
    abstractTheme: {
      primaryColor: '#d6c7b2',
      secondaryColor: '#27241d',
      patternType: 'orbit',
      glow: 'rgba(214, 199, 178, 0.45)'
    }
  },
  {
    id: 'art-underground-angel-live',
    title: 'Underground Angel (Live High-Altitude Stage)',
    medium: 'Live Performance Photography & Mural Stagecraft',
    category: 'Stage Visual',
    description: 'Raw B performing live on an elevated stage holding a microphone, bucket hat, framed against a giant hand-drawn angel wing backdrop with the panoramic city skyline stretching below.',
    abstractTheme: {
      primaryColor: '#2dd4bf',
      secondaryColor: '#134e4a',
      patternType: 'grid',
      glow: 'rgba(45, 212, 191, 0.45)'
    }
  },
  {
    id: 'art-nocturnal-grid',
    title: 'Nocturnal Perspective: Under the Lights',
    medium: 'Monochrome Candid Street Photography',
    category: 'Photography',
    description: 'Dramatic black-and-white street photography from behind, leaning against the balcony railing beneath an illuminated geometric canopy of nocturnal lights.',
    abstractTheme: {
      primaryColor: '#94a3b8',
      secondaryColor: '#0f172a',
      patternType: 'grid',
      glow: 'rgba(148, 163, 184, 0.4)'
    }
  }
];

export const ARTIST_BIO = {
  name: "Raw B",
  stageName: "Mr. Sletner (Raw B)",
  tagline: "Seamlessly fusing hip-hop with electronic soundscapes — originality, intellect, humor, and witty lyricism.",
  artistEmail: "TheRealRawB@gmail.com",
  location: "Pacific Northwest, Washington",
  productionBanner: "Fly By Night Productions",
  hardware: "Akai MPC (Tactile Pad Sampling & Beat Sequencing)",
  stats: {
    releasedAlbums: "30+",
    vaultTracks: "30,000+",
    activeSince: "1998",
    genresCount: "8+ Fusion Styles"
  },
  genres: [
    "Avant-Garde Hip-Hop",
    "Cosmic Boom-Bap",
    "Dub-Funk",
    "Lo-Fi Soul",
    "Electro-Swing",
    "Glitch-Hop",
    "Neo-Disco",
    "Industrial-Phonk"
  ],
  bio: `Mr. Sletner—often known to the stage as Raw B—is a true musical anomaly hailing from the Pacific Northwest. Active since the release of his debut album in 1998, this Washington-based hip-hop and electronic musician, artist, and producer has spent decades defying categorization. Seamlessly fusing hip-hop with electronic soundscapes, his work is defined by a distinct blend of originality, intellect, humor, unapologetic honesty, and witty lyricism.

An artist’s artist and a lifetime musician, his sheer output is staggering. He has released over 30 albums while cultivating a massive vault of more than 30,000 unreleased tracks under his Fly By Night Productions banner. Armed with an Akai MPC for tactile pad sampling and beat sequencing, he navigates a wildly diverse sonic landscape. His primary genres read like a roadmap to the underground's future: avant-garde hip-hop, cosmic boom-bap, dub-funk, lo-fi soul, electro-swing, glitch-hop, neo-disco, and industrial-phonk.

Beyond the studio, his impact on the underground scene has resonated through countless high-energy live performances, festival showcases, and collaborative projects.`,
  highlights: [
    "Over 30 Released Albums & Massive 30,000+ Unreleased Track Vault",
    "Signature Akai MPC Tactile Sampling & Dynamic Live Beat Sequencing",
    "Genre-Bending Range: Avant-Garde Hip-Hop to Industrial-Phonk",
    "Underground Pioneer with 25+ Years of Relentless Mic & Stage Craft",
    "Available for Festival Sets, Club Tours, Features & Sync Deals"
  ],
  riderHighlights: [
    "Main Vocal: Shure SM58 / Sennheiser wireless microphone with high-gain clarity",
    "Audio Monitor: 2x stage wedges or wireless stereo IEM feed",
    "Visuals: 1080p / 4K sync backdrop support for custom LUNATIC visuals",
    "Lighting: Dynamic strobe, neon teal/magenta wash, and blackout drops",
    "Hospitality: Clean bottled spring water, fresh fruit, hot green tea & honey"
  ]
};
