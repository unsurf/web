export type WaveMaterial = "foam" | "face" | "sea" | "figure" | "board";

export type WaveCell = {
  readonly col: number;
  readonly row: number;
  readonly glyph: string;
  /** 0 to 1 */
  readonly level: number;
  readonly material: WaveMaterial;
  /** offset into the shimmer cycle, so light travels along the water */
  readonly phase: number;
};

export type WaveCrop = { readonly startCol: number; readonly cols: number };

export type WaveSprite = {
  readonly material: WaveMaterial;
  /** top left corner, in cells of the full grid */
  readonly col: number;
  readonly row: number;
  readonly lines: readonly string[];
};
