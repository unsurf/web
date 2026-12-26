import { WAVE_GLYPHS, WAVE_LEVELS } from "./ascii-wave.art";
import { ASCII_WAVE_CONFIG as C } from "./ascii-wave.config";
import { WAVE_SPRITES } from "./ascii-wave.sprites";
import type { WaveCell, WaveCrop, WaveMaterial } from "./ascii-wave.types";

export const WAVE_ROWS = WAVE_GLYPHS.length;

export const cropFor = (width: number): WaveCrop => (width < C.compactBreakpoint ? C.crop.compact : C.crop.wide);

function materialOf(glyph: string, row: number): WaveMaterial {
  if (row >= C.seaStartRow) return "sea";
  return C.lineGlyphs.includes(glyph) ? "face" : "foam";
}

function phaseOf(material: WaveMaterial, col: number, row: number): number {
  if (material === "face") return -Math.hypot(col - C.eye.col, (row - C.eye.row) / C.cellAspect) * C.phase.face;
  if (material === "sea") return col * C.phase.seaCol + row * C.phase.seaRow;
  return col * C.phase.foamCol + row * C.phase.foamRow;
}

const SPRITE_CELLS: readonly WaveCell[] = WAVE_SPRITES.flatMap(({ material, col, row, lines }) =>
  lines.flatMap((line, y) =>
    Array.from(line).flatMap((glyph, x) => (glyph === " " ? [] : [{ col: col + x, row: row + y, glyph, level: 1, material, phase: 0 }])),
  ),
);

/** Sprites keep a one-cell dark outline so they stand clear of the water. */
const COVERED = new Set(SPRITE_CELLS.flatMap(({ col, row }) => [-1, 0, 1].map((dx) => `${col + dx}:${row}`)));

const WATER_CELLS: readonly WaveCell[] = WAVE_GLYPHS.flatMap((line, row) =>
  Array.from(line).flatMap((glyph, col) => {
    if (glyph === " " || COVERED.has(`${col}:${row}`)) return [];
    const material = materialOf(glyph, row);
    const level = (Number(WAVE_LEVELS[row]?.[col] ?? 0) / C.maxLevel) ** C.gamma[material];
    return [{ col, row, glyph, level, material, phase: phaseOf(material, col, row) }];
  }),
);

/** Every lit cell inside the crop, with columns counted from the crop's left edge. */
export function waveCells({ startCol, cols }: WaveCrop): WaveCell[] {
  return [...WATER_CELLS, ...SPRITE_CELLS]
    .filter(({ col }) => col >= startCol && col < startCol + cols)
    .map((cell) => ({ ...cell, col: cell.col - startCol }));
}

/** Foam steps one glyph up or down its ramp as it churns. Lines keep their direction. */
export function glyphAt(cell: WaveCell, wobble: number): string {
  if (cell.material !== "foam") return cell.glyph;
  const index = C.foamRamp.indexOf(cell.glyph);
  if (index < 0) return cell.glyph;
  const next = Math.min(C.foamRamp.length - 1, Math.max(0, index + Math.round(wobble)));
  return C.foamRamp[next] ?? cell.glyph;
}
