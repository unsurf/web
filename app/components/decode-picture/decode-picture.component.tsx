"use client";

import { useCallback } from "react";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { mountDecode } from "./decode-picture.canvas";

type DecodePictureProps = { readonly src: string; readonly className?: string };

export function DecodePicture({ src, className = "" }: DecodePictureProps) {
  const still = useReducedMotion();
  const mount = useCallback((canvas: HTMLCanvasElement | null) => (canvas ? mountDecode(canvas, src, still) : undefined), [src, still]);
  return <canvas ref={mount} aria-hidden className={`block font-mono ${className}`} />;
}
