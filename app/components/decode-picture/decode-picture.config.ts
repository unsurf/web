export const DECODE_PICTURE_CONFIG = {
  cell: { w: 9, h: 15 },
  ramp: " .:-~=+*#%@",
  noise: "01~^-.:=+*#",
  accent: "159,245,212",
  background: "#02060a",
  holdSeconds: 0.35,
  sweepSeconds: 1.1,
  /** columns of noise that lead the sweep */
  edgeColumns: 9,
  dprCap: 2,
} as const;
