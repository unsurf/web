import type { WaveCrop, WaveMaterial } from "./ascii-wave.types";

export const ASCII_WAVE_CONFIG = {
  /** cell width over cell height, matches a monospace advance */
  cellAspect: 0.6,
  compactBreakpoint: 768,
  /** phones see the surfer and the barrel, not a shrunken whole */
  crop: { wide: { startCol: 16, cols: 212 }, compact: { startCol: 23, cols: 104 } } satisfies Record<string, WaveCrop>,
  dprCap: 2,
  framesPerSecond: 20,
  lineGlyphs: "/\\|",
  foamRamp: ".:-~=+*#%@",
  seaStartRow: 36,
  maxLevel: 9,
  /** centre of the barrel; light runs outward from here, up the face */
  eye: { col: 112, row: 34 },
  shimmer: {
    foam: { speed: 2.2, depth: 0.3 },
    face: { speed: 1.7, depth: 0.6 },
    sea: { speed: 1.2, depth: 0.5 },
    figure: { speed: 0, depth: 0 },
    board: { speed: 0, depth: 0 },
  } satisfies Record<WaveMaterial, { speed: number; depth: number }>,
  phase: { face: 0.34, seaCol: 0.11, seaRow: 1.9, foamCol: 1.31, foamRow: 2.17 },
  colour: {
    foam: [233, 243, 239],
    face: [159, 245, 212],
    sea: [159, 245, 212],
    figure: [255, 255, 255],
    board: [159, 245, 212],
  } satisfies Record<WaveMaterial, readonly [number, number, number]>,
  /** below 1 lifts faint cells, so the thin lines on the wave face stay readable */
  gamma: { foam: 0.85, face: 0.5, sea: 0.8, figure: 1, board: 1 } satisfies Record<WaveMaterial, number>,
  strength: { foam: 1, face: 0.9, sea: 0.7, figure: 1, board: 1 } satisfies Record<WaveMaterial, number>,
  alphaSteps: 12,
  pointer: { radius: 16, boost: 0.6 },
  staticTime: 3,
} as const;
