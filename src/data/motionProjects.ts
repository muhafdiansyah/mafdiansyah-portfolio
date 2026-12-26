/**
 * MOTION DESIGN & VIDEO EDITING PORTFOLIO + FREELANCE STUDIO DATA
 * Sources of truth:
 * - https://rayquazamv.carrd.co/ (all 9 verified YouTube embed IDs, bio, services, terms)
 * - https://vgen.co/rayquazamv (verified 5.0 rating / 92 reviews, service tiers)
 * - Uploaded CV (50+ works, 10M+ views, Hololive JP/EN/ID collaborations)
 */

export interface MotionVideoWork {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  category: "Hololive Collaboration" | "Music Video" | "Chorus / Group MV";
  featured?: boolean;
  note: string;
  watchUrl: string;
  embedUrl: string;
}

export interface CommissionService {
  id: string;
  index: string;
  name: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
}

export const MOTION_STUDIO = {
  brandName: "RayquazaMV",
  alias: "Ray",
  tagline: "Music Video Animator & Motion Graphic Designer",
  bio: "Known in the creative world as Ray (RayquazaMV), I craft kinetic music videos, lyric animations, VTuber debut teasers, and broadcast stingers for vocalists, independent creators, and global VTuber agencies using Adobe After Effects, Sony Vegas Pro, and Adobe Photoshop.",
  stats: [
    { value: "50+", label: "Produced MVs & Motion Works" },
    { value: "10M+", label: "Cumulative YouTube Views" },
    { value: "5.0★", label: "Rating Across 92 VGen Reviews" },
    { value: "JP · EN · ID", label: "Hololive Branch Collaborations" },
  ],
  tools: ["Adobe After Effects", "Sony Vegas Pro", "Adobe Photoshop"],
  workflowNotes: [
    "Default output delivered in crisp 1080p at 24/30 fps.",
    "Structured progress preview at 30%–50% completion before milestone settlement.",
    "Unlimited minor revisions on music video tiers (major directional changes excluded).",
    "Flexible rush turnaround options available when deadlines fall under standard lead times.",
    "SFW creative projects only; proper credit as 'RayquazaMV' or 'Ray' (@rayquazamv).",
  ],
  orderChecklist: [
    "Video duration & concept brief",
    "Available assets (character art, backgrounds, audio)",
    "Visual references & complexity direction",
    "Target deadline & budget range",
  ],
} as const;

export const MOTION_VIDEOS: MotionVideoWork[] = [
  {
    id: "turing-love-moona-pekora",
    youtubeId: "ZRCzLtCsIQs",
    title: "【COVER】Turing Love | チューリングラブ",
    artist: "Moona Hoshinova ft. Usada Pekora · hololive",
    category: "Hololive Collaboration",
    featured: true,
    note: "Full music video motion graphics and kinetic visual direction for hololive ID & JP duet cover.",
    watchUrl: "https://www.youtube.com/watch?v=ZRCzLtCsIQs",
    embedUrl: "https://www.youtube.com/embed/ZRCzLtCsIQs",
  },
  {
    id: "soraz-kimi-no-shiranai",
    youtubeId: "46CUBRHdZA4",
    title: "【SorAZ】君の知らない物語 (Kimi no Shiranai Monogatari)",
    artist: "AZKi & Tokino Sora · hololive JP",
    category: "Hololive Collaboration",
    note: "Atmospheric lyric motion and cinematic camera compositing for SorAZ duet cover.",
    watchUrl: "https://www.youtube.com/watch?v=46CUBRHdZA4",
    embedUrl: "https://www.youtube.com/embed/46CUBRHdZA4",
  },
  {
    id: "styx-helix-amalee",
    youtubeId: "1rTEBpz5Rj0",
    title: 'Re:Zero - "Styx Helix" | FULL English Ver',
    artist: "LeeandLie (AmaLee)",
    category: "Music Video",
    note: "Mood-driven typography animation, atmospheric layering, and rhythm-synced editing.",
    watchUrl: "https://www.youtube.com/watch?v=1rTEBpz5Rj0",
    embedUrl: "https://www.youtube.com/embed/1rTEBpz5Rj0",
  },
  {
    id: "dramaturgy-tokino-sora",
    youtubeId: "5d3cox5ZCZQ",
    title: "【cover】ドラマツルギー (Dramaturgy)",
    artist: "Tokino Sora · hololive JP",
    category: "Hololive Collaboration",
    note: "High-energy typographic choreography and dynamic motion sequences for hololive JP cover.",
    watchUrl: "https://www.youtube.com/watch?v=5d3cox5ZCZQ",
    embedUrl: "https://www.youtube.com/embed/5d3cox5ZCZQ",
  },
  {
    id: "memento-mori-usami",
    youtubeId: "IefvyAh6ZMg",
    title: "memento:Mori 【OFFICIAL ORIGINAL MV】",
    artist: "Usami Ch. うさみ",
    category: "Music Video",
    note: "Official original song music video with stylized framing, VFX transitions, and kinetic lyrics.",
    watchUrl: "https://www.youtube.com/watch?v=IefvyAh6ZMg",
    embedUrl: "https://www.youtube.com/embed/IefvyAh6ZMg",
  },
  {
    id: "arigatou-azki",
    youtubeId: "MoLH7tZZvAw",
    title: "ありがとう… (Cover)",
    artist: "AZKi · hololive JP",
    category: "Hololive Collaboration",
    note: "Restrained, emotionally paced lyric animation and subtle motion staging for AZKi.",
    watchUrl: "https://www.youtube.com/watch?v=MoLH7tZZvAw",
    embedUrl: "https://www.youtube.com/embed/MoLH7tZZvAw",
  },
  {
    id: "golden-bariloaf",
    youtubeId: "0YtxTwhg-S4",
    title: "Golden - HUNTR/X (KPop Demon Hunters) Cover",
    artist: "bariloaf",
    category: "Music Video",
    note: "Vibrant, high-impact visual effects and stylized graphic transitions synced to vocal peaks.",
    watchUrl: "https://www.youtube.com/watch?v=0YtxTwhg-S4",
    embedUrl: "https://www.youtube.com/embed/0YtxTwhg-S4",
  },
  {
    id: "curiosity-kairee-tatari",
    youtubeId: "gYGTTc4wlmc",
    title: "C.U.R.I.O.S.I.T.Y. - ONE OK ROCK (Cover)",
    artist: "Kairee x Tatari",
    category: "Music Video",
    note: "Aggressive rock-driven motion design, camera impact shakes, and kinetic typography.",
    watchUrl: "https://www.youtube.com/watch?v=gYGTTc4wlmc",
    embedUrl: "https://www.youtube.com/embed/gYGTTc4wlmc",
  },
  {
    id: "panda-hero-ppk-chorus",
    youtubeId: "dzt84rD6PiA",
    title: "【#VCB23-R1】Panda Hero",
    artist: "【 P★P★K 】Chorus",
    category: "Chorus / Group MV",
    note: "Multi-vocalist chorus battle MV balancing ensemble timing, character cues, and lively typography.",
    watchUrl: "https://www.youtube.com/watch?v=dzt84rD6PiA",
    embedUrl: "https://www.youtube.com/embed/dzt84rD6PiA",
  },
];

export const COMMISSION_SERVICES: CommissionService[] = [
  {
    id: "simple-mv",
    index: "01",
    name: "Simple / Lyric Music Video",
    summary:
      "Clean, expressive lyric presentation with static or lightly animated backgrounds, refined overlays, and smooth panning movements.",
    deliverables: [
      "1080p 24/30 fps final video",
      "Lyric typography & clean visual pacing",
      "Unlimited minor revisions",
    ],
    turnaround: "7 – 14 days standard",
  },
  {
    id: "semi-complex-mv",
    index: "02",
    name: "Semi-Complex Music Video",
    summary:
      "Intermediate animated scenes featuring moving backgrounds, layered visual effects, and expressive camera movements.",
    deliverables: [
      "1080p 24/30 fps final video",
      "Layered motion graphics & camera choreography",
      "Unlimited minor revisions",
    ],
    turnaround: "14 – 30 days standard",
  },
  {
    id: "complex-mv",
    index: "03",
    name: "Complex Music Video",
    summary:
      "Full-scale cinematic MV direction with dynamic environments, advanced visual effects, intricate transitions, and bold camera work.",
    deliverables: [
      "1080p 24/30 fps flagship production",
      "Dynamic scenes, advanced VFX & full motion direction",
      "Optional character animation add-ons",
    ],
    turnaround: "21 – 35 days standard",
  },
  {
    id: "debut-teaser",
    index: "04",
    name: "VTuber Debut / Teaser Video",
    summary:
      "High-impact intro, lore teaser, or model reveal up to 60 seconds engineered to build anticipation with sharp pacing and VFX.",
    deliverables: [
      "Up to 60s 1080p 24/30 fps video",
      "Advanced transitions, typography & sound-synced beats",
      "Up to 3 minor revisions",
    ],
    turnaround: "14 – 30 days standard",
  },
  {
    id: "stingers-other",
    index: "05",
    name: "Stingers, Overlays & Promos",
    summary:
      "Custom broadcast stinger transitions (up to 10s), stream overlays, promotional clips, and showreels tailored to your creator brand.",
    deliverables: [
      "Broadcast-ready transparent / 1080p assets",
      "Tailored to logo, chibi & stream identity",
      "Up to 3 minor revisions",
    ],
    turnaround: "7 – 14 days standard",
  },
];
