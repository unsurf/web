"use client";

import { useCallback } from "react";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { mountWave } from "./ascii-wave.canvas";

/** One breaking wave drawn in characters, with a surfer watching from the shore. */
export function AsciiWave() {
  const still = useReducedMotion();
  const mount = useCallback((canvas: HTMLCanvasElement | null) => (canvas ? mountWave(canvas, still) : undefined), [still]);
  return <canvas ref={mount} aria-hidden className="ascii-wave pointer-events-none block aspect-[104/75] w-full font-mono md:aspect-[212/75]" />;
}
