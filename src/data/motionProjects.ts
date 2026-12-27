/**
 * MOTION DESIGN & VIDEO EDITING PORTFOLIO + FREELANCE COMMISSION STUDIO DATA
 * Sources of truth:
 * - https://rayquazamv.carrd.co/#video (all 9 verified YouTube embed IDs, prices, playlist links)
 * - https://rayquazamv.carrd.co/#tos (full Terms of Service & Payment System)
 * - https://vgen.co/rayquazamv (verified 5.0 rating, 100+ reviews, turnaround)
 * - Uploaded CV (50+ works, 10M+ total views)
 */

export interface MotionVideoWork {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  note: string;
  watchUrl: string;
  embedUrl: string;
}

export interface CommissionService {
  id: string;
  index: string;
  name: string;
  priceRange: string;
  turnaround: string;
  summary: string;
  /** Key differentiating points specific to this tier (no generic boilerplate) */
  highlights: string[];
  portfolioUrl?: string;
  accent: "cyan" | "ember" | "gold" | "violet" | "emerald";
  featured?: boolean;
}

export const MOTION_STUDIO = {
  brandName: "RayquazaMV",
  alias: "Ray",
  tagline: "Video Editor & Music Video Animator",
  bio: "In the video editing world I go by **Ray (RayquazaMV)**. I edit **music videos, lyric videos, debut teasers, and motion graphics** for **singers, independent creators, and VTuber agencies** worldwide using **Adobe After Effects, Sony Vegas Pro, and Adobe Photoshop**.",
  stats: [
    { value: "50+", label: "Music videos & motion works", accent: "ember" as const, icon: "film" as const },
    { value: "10M+", label: "Total views worldwide", accent: "gold" as const, icon: "eye" as const },
    { value: "5.0★", label: "100+ VGen reviews", accent: "emerald" as const, icon: "star" as const },
    { value: "Global", label: "Indie creators & agencies", accent: "cyan" as const, icon: "globe" as const },
  ],
  tools: ["Adobe After Effects", "Sony Vegas Pro", "Adobe Photoshop"],
  pricingNotes: [
    "Prices vary depending on video complexity and final duration.",
    "Rates are not fixed and may change at any time.",
    "Default export is 1080p 24/30 fps unless discussed otherwise.",
  ],
  orderChecklist: [
    "Length of the video",
    "Available assets (character art, backgrounds, audio, logo)",
    "Desired complexity & visual references (recommended)",
    "Your budget range and target deadline",
  ],
  tosRules: [
    {
      title: "Right to Decline",
      detail: "I reserve the **right to decline** a commission request and will always share a **clear reason**.",
    },
    {
      title: "Revision Policy",
      detail: "**Unlimited minor revisions** are included. **Major structural or directional overhauls** will be declined.",
    },
    {
      title: "Rush Deadline Fee",
      detail: "Projects needed in less than the standard days carry an **additional rush fee of 20% – 40%** of the project total.",
    },
    {
      title: "SFW Projects Only",
      detail: "I do not accept **NSFW commissions**.",
    },
    {
      title: "No Mid-Production Cancellation",
      detail: "Once **editing and production have started**, a commission **cannot be cancelled**.",
    },
    {
      title: "Proper Credit",
      detail: "All commissioned videos must credit me as **'RayquazaMV' or 'Ray'** along with my X account (**@rayquazamv**).",
    },
  ],
  paymentSystem: {
    milestone:
      "Payment is made after I deliver a **30%–50% progress preview**. You may pay either **half (50%) or in full** at that stage; if you pay half, the **remaining balance** is settled after the final preview.",
    methods: [
      { label: "International", value: "PayPal · VGen Checkout" },
      { label: "Indonesia", value: "BNI · GoPay · ShopeePay" },
      { label: "Flexible", value: "Other payment options open for discussion" },
    ],
  },
} as const;

export const FEATURED_REEL: MotionVideoWork = {
  id: "rayquaza-motion-design-portfolio",
  youtubeId: "q8v4RcL8crs",
  title: "Rayquaza's Motion Design Portfolio",
  artist: "RayquazaMV · Official Showreel",
  note: "**Compilation showreel** featuring selected **music videos, lyric animations, visual effects**, and motion design works.",
  watchUrl: "https://www.youtube.com/watch?v=q8v4RcL8crs",
  embedUrl: "https://www.youtube.com/embed/q8v4RcL8crs",
};

export const MOTION_VIDEOS: MotionVideoWork[] = [
  {
    id: "turing-love-moona-pekora",
    youtubeId: "ZRCzLtCsIQs",
    title: "【COVER】Turing Love | チューリングラブ",
    artist: "Moona Hoshinova ft. Usada Pekora",
    note: "Full music video motion graphics and lively lyric staging for a duet cover.",
    watchUrl: "https://www.youtube.com/watch?v=ZRCzLtCsIQs",
    embedUrl: "https://www.youtube.com/embed/ZRCzLtCsIQs",
  },
  {
    id: "soraz-kimi-no-shiranai",
    youtubeId: "46CUBRHdZA4",
    title: "【SorAZ】君の知らない物語 (Kimi no Shiranai Monogatari)",
    artist: "AZKi & Tokino Sora",
    note: "Atmospheric lyric motion and smooth camera compositing.",
    watchUrl: "https://www.youtube.com/watch?v=46CUBRHdZA4",
    embedUrl: "https://www.youtube.com/embed/46CUBRHdZA4",
  },
  {
    id: "styx-helix-amalee",
    youtubeId: "1rTEBpz5Rj0",
    title: 'Re:Zero - "Styx Helix" | FULL English Ver',
    artist: "LeeandLie (AmaLee)",
    note: "Mood-driven typography, layered backgrounds, and rhythm-synced cuts.",
    watchUrl: "https://www.youtube.com/watch?v=1rTEBpz5Rj0",
    embedUrl: "https://www.youtube.com/embed/1rTEBpz5Rj0",
  },
  {
    id: "dramaturgy-tokino-sora",
    youtubeId: "5d3cox5ZCZQ",
    title: "【cover】ドラマツルギー (Dramaturgy)",
    artist: "Tokino Sora",
    note: "Fast-paced kinetic typography and sharp scene transitions.",
    watchUrl: "https://www.youtube.com/watch?v=5d3cox5ZCZQ",
    embedUrl: "https://www.youtube.com/embed/5d3cox5ZCZQ",
  },
  {
    id: "memento-mori-usami",
    youtubeId: "IefvyAh6ZMg",
    title: "memento:Mori 【OFFICIAL ORIGINAL MV】",
    artist: "Usami Ch. うさみ",
    note: "Original song MV combining stylized framing, VFX transitions, and kinetic lyrics.",
    watchUrl: "https://www.youtube.com/watch?v=IefvyAh6ZMg",
    embedUrl: "https://www.youtube.com/embed/IefvyAh6ZMg",
  },
  {
    id: "arigatou-azki",
    youtubeId: "MoLH7tZZvAw",
    title: "ありがとう… (Cover)",
    artist: "AZKi",
    note: "Calm, emotional pacing with clean lyric timing and gentle visual flow.",
    watchUrl: "https://www.youtube.com/watch?v=MoLH7tZZvAw",
    embedUrl: "https://www.youtube.com/embed/MoLH7tZZvAw",
  },
  {
    id: "golden-bariloaf",
    youtubeId: "0YtxTwhg-S4",
    title: "Golden - HUNTR/X (KPop Demon Hunters) Cover",
    artist: "bariloaf",
    note: "Punchy color accents, bold transitions, and beat-matched visual effects.",
    watchUrl: "https://www.youtube.com/watch?v=0YtxTwhg-S4",
    embedUrl: "https://www.youtube.com/embed/0YtxTwhg-S4",
  },
  {
    id: "curiosity-kairee-tatari",
    youtubeId: "gYGTTc4wlmc",
    title: "C.U.R.I.O.S.I.T.Y. - ONE OK ROCK (Cover)",
    artist: "Kairee x Tatari",
    note: "High-energy rock MV with aggressive camera impacts and kinetic text.",
    watchUrl: "https://www.youtube.com/watch?v=gYGTTc4wlmc",
    embedUrl: "https://www.youtube.com/embed/gYGTTc4wlmc",
  },
  {
    id: "panda-hero-ppk-chorus",
    youtubeId: "dzt84rD6PiA",
    title: "【#VCB23-R1】Panda Hero",
    artist: "【 P★P★K 】Chorus",
    note: "Multi-singer chorus battle MV balancing ensemble timing and character spotlights.",
    watchUrl: "https://www.youtube.com/watch?v=dzt84rD6PiA",
    embedUrl: "https://www.youtube.com/embed/dzt84rD6PiA",
  },
];

export const COMMISSION_SERVICES: CommissionService[] = [
  {
    id: "simple-mv",
    index: "01",
    name: "Simple / Lyric Music Video",
    priceRange: "70 – 120 USD",
    turnaround: "7 – 14 Days Standard",
    summary:
      "Clean, readable **lyric MV** built around **static backgrounds**, subtle overlays, and **smooth panning**.",
    highlights: [
      "**Static artwork** & clean background staging",
      "Simple **visual overlays** and smooth panning motion",
      "Expressive, **beat-synced lyric typography**",
    ],
    portfolioUrl: "https://www.youtube.com/playlist?list=PLBmkAgCJrfiI",
    accent: "cyan",
  },
  {
    id: "semi-complex-mv",
    index: "02",
    name: "Semi-Complex Music Video",
    priceRange: "120 – 180 USD",
    turnaround: "14 – 30 Days Standard",
    summary:
      "A step up with **moving backgrounds**, **layered visual effects**, and **guided camera movement**.",
    highlights: [
      "**Animated / moving** layered backgrounds",
      "Selective **visual effects** & atmospheric particles",
      "**Guided camera pans, zooms** & scene transitions",
    ],
    portfolioUrl: "https://www.youtube.com/playlist?list=PLPMUo58S01nI",
    accent: "gold",
  },
  {
    id: "complex-mv",
    index: "03",
    name: "Complex Music Video",
    priceRange: "Starting from 180 USD",
    turnaround: "21 – 35 Days Standard",
    summary:
      "**Full-scale visual production** with **dynamic environments**, **advanced VFX**, and ambitious camera work.",
    highlights: [
      "**Dynamic 2.5D/3D scenes** & multi-layered environments",
      "**Advanced visual effects** & bespoke scene transitions",
      "**Full camera choreography** & optional character animation add-ons",
    ],
    portfolioUrl: "https://www.youtube.com/playlist?list=PLdztQ76N5fKM",
    accent: "ember",
    featured: true,
  },
  {
    id: "debut-teaser",
    index: "04",
    name: "Debut / Teaser Video",
    priceRange: "50 – 150 USD",
    turnaround: "14 – 30 Days Standard",
    summary:
      "Short, punchy **hype trailer** or **VTuber debut intro** built to hook viewers from the first second.",
    highlights: [
      "**Up to 60 seconds** of fast-paced visual storytelling",
      "**Advanced VFX, reveal sequences** & bold typography",
      "**Dynamic camera moves** synced tightly to audio cues",
    ],
    portfolioUrl: "https://www.youtube.com/playlist?list=PLe6QHLIqS22k",
    accent: "violet",
  },
  {
    id: "other-services",
    index: "05",
    name: "Other Services",
    priceRange: "Various (Custom Quote)",
    turnaround: "7 – 14 Days Standard",
    summary:
      "**Custom motion pieces** tailored to your **channel, brand, or upcoming release**.",
    highlights: [
      "**Stream stinger transitions** (up to 10 seconds)",
      "**Animated stream overlays** & alert graphics",
      "**Promotional clips, AMV edits** & custom showreels",
    ],
    accent: "emerald",
  },
];
