/**
 * Spec-compliant Lottie v5.7 JSON animations tuned to DESIGN.md tokens:
 * - Ember (#E85D3F): [0.91, 0.365, 0.247, 1]
 * - Cyan (#62C5D8): [0.384, 0.773, 0.847, 1]
 * - Warm Ivory (#F4F1EA): [0.957, 0.945, 0.918, 1]
 *
 * Every animated keyframe includes exact dimensional Bezier tangents (`i`/`o`)
 * required by lottie-web so transforms interpolate cleanly without overflow.
 */

const EASE_1D = {
  o: { x: [0.42], y: [0] },
  i: { x: [0.58], y: [1] },
};

const LINEAR_1D = {
  o: { x: [0], y: [0] },
  i: { x: [1], y: [1] },
};

const EASE_3D = {
  o: { x: [0.42, 0.42, 0.42], y: [0, 0, 0] },
  i: { x: [0.58, 0.58, 0.58], y: [1, 1, 1] },
};

const baseTransform = (
  x = 32,
  y = 32,
  overrides: Record<string, unknown> = {}
) => ({
  o: { a: 0, k: 100 },
  r: { a: 0, k: 0 },
  p: { a: 0, k: [x, y, 0] },
  a: { a: 0, k: [0, 0, 0] },
  s: { a: 0, k: [100, 100, 100] },
  ...overrides,
});

const shapeTransform = () => ({
  ty: "tr",
  p: { a: 0, k: [0, 0] },
  a: { a: 0, k: [0, 0] },
  s: { a: 0, k: [100, 100] },
  r: { a: 0, k: 0 },
  o: { a: 0, k: 100 },
  sk: { a: 0, k: 0 },
  sa: { a: 0, k: 0 },
});

/**
 * 1. Systems Radar Lottie (Cyan sweep + expanding ring + Ember target dot)
 */
export const RADAR_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 64,
  h: 64,
  nm: "SystemsRadar",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "PulseRing",
      sr: 1,
      ks: baseTransform(32, 32, {
        o: {
          a: 1,
          k: [
            { t: 0, s: [85], ...EASE_1D },
            { t: 54, s: [0], ...EASE_1D },
            { t: 60, s: [0] },
          ],
        },
        s: {
          a: 1,
          k: [
            { t: 0, s: [32, 32, 100], ...EASE_3D },
            { t: 54, s: [96, 96, 100], ...EASE_3D },
            { t: 60, s: [96, 96, 100] },
          ],
        },
      }),
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [48, 48] }, nm: "Ring" },
            {
              ty: "st",
              c: { a: 0, k: [0.384, 0.773, 0.847, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.2 },
              lc: 2,
              lj: 2,
              ml: 4,
            },
            shapeTransform(),
          ],
          nm: "RingGroup",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "SweepArm",
      sr: 1,
      ks: baseTransform(32, 32, {
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], ...LINEAR_1D },
            { t: 60, s: [360] },
          ],
        },
      }),
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  i: [[0, 0], [0, 0]],
                  o: [[0, 0], [0, 0]],
                  v: [[0, 0], [0, -21]],
                  c: false,
                },
              },
            },
            {
              ty: "st",
              c: { a: 0, k: [0.384, 0.773, 0.847, 1] },
              o: { a: 0, k: 95 },
              w: { a: 0, k: 2.4 },
              lc: 2,
              lj: 2,
              ml: 4,
            },
            shapeTransform(),
          ],
          nm: "SweepGroup",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "OuterRing",
      sr: 1,
      ks: baseTransform(32, 32),
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [48, 48] }, nm: "Outer" },
            {
              ty: "st",
              c: { a: 0, k: [0.384, 0.773, 0.847, 1] },
              o: { a: 0, k: 42 },
              w: { a: 0, k: 1.8 },
              lc: 2,
              lj: 2,
              ml: 4,
            },
            shapeTransform(),
          ],
          nm: "OuterGroup",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: "CenterDot",
      sr: 1,
      ks: baseTransform(32, 32),
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [8, 8] }, nm: "Dot" },
            {
              ty: "fl",
              c: { a: 0, k: [0.91, 0.365, 0.247, 1] },
              o: { a: 0, k: 100 },
              r: 1,
            },
            shapeTransform(),
          ],
          nm: "DotGroup",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
  ],
};

/**
 * 2. Studio Audio / Reel Equalizer Wave Lottie (5 clean rounded bars)
 */
const makeWaveBar = (
  ind: number,
  x: number,
  color: [number, number, number, number],
  peaks: [number, number, number]
) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: `Bar_${ind}`,
  sr: 1,
  ks: baseTransform(x, 32, {
    s: {
      a: 1,
      k: [
        { t: 0, s: [100, peaks[0], 100], ...EASE_3D },
        { t: 16, s: [100, peaks[1], 100], ...EASE_3D },
        { t: 32, s: [100, peaks[2], 100], ...EASE_3D },
        { t: 48, s: [100, peaks[0], 100] },
      ],
    },
  }),
  ao: 0,
  shapes: [
    {
      ty: "gr",
      it: [
        {
          ty: "rc",
          d: 1,
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [5.5, 40] },
          r: { a: 0, k: 2.75 },
          nm: "Rect",
        },
        {
          ty: "fl",
          c: { a: 0, k: color },
          o: { a: 0, k: 100 },
          r: 1,
        },
        shapeTransform(),
      ],
      nm: "BarGroup",
    },
  ],
  ip: 0,
  op: 48,
  st: 0,
  bm: 0,
});

export const REEL_WAVE_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 48,
  w: 64,
  h: 64,
  nm: "MotionAudioWave",
  ddd: 0,
  assets: [],
  layers: [
    makeWaveBar(1, 14, [0.91, 0.365, 0.247, 1], [38, 86, 48]),
    makeWaveBar(2, 23, [0.91, 0.365, 0.247, 1], [78, 34, 94]),
    makeWaveBar(3, 32, [0.957, 0.945, 0.918, 1], [54, 98, 40]),
    makeWaveBar(4, 41, [0.91, 0.365, 0.247, 1], [88, 44, 72]),
    makeWaveBar(5, 50, [0.384, 0.773, 0.847, 1], [44, 78, 34]),
  ],
};

/**
 * 3. Scroll Cue Dual Chevron Lottie (Warm Ivory + Ember)
 */
const makeChevron = (
  ind: number,
  startY: number,
  endY: number,
  color: [number, number, number, number],
  delayFrame: number
) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: `Chevron_${ind}`,
  sr: 1,
  ks: baseTransform(20, startY, {
    p: {
      a: 1,
      k: [
        { t: delayFrame, s: [20, startY, 0], ...EASE_3D },
        { t: delayFrame + 20, s: [20, endY, 0], ...EASE_3D },
        { t: 45, s: [20, startY, 0] },
      ],
    },
    o: {
      a: 1,
      k: [
        { t: delayFrame, s: [40], ...EASE_1D },
        { t: delayFrame + 16, s: [100], ...EASE_1D },
        { t: 45, s: [40] },
      ],
    },
  }),
  ao: 0,
  shapes: [
    {
      ty: "gr",
      it: [
        {
          ty: "sh",
          ks: {
            a: 0,
            k: {
              i: [[0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0]],
              v: [[-7, -3], [0, 4], [7, -3]],
              c: false,
            },
          },
        },
        {
          ty: "st",
          c: { a: 0, k: color },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2.2 },
          lc: 2,
          lj: 2,
          ml: 4,
        },
        shapeTransform(),
      ],
      nm: "ChevronGroup",
    },
  ],
  ip: 0,
  op: 45,
  st: 0,
  bm: 0,
});

export const SCROLL_CUE_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 45,
  w: 40,
  h: 40,
  nm: "ScrollCue",
  ddd: 0,
  assets: [],
  layers: [
    makeChevron(1, 13, 20, [0.957, 0.945, 0.918, 1], 0),
    makeChevron(2, 20, 27, [0.91, 0.365, 0.247, 1], 6),
  ],
};
