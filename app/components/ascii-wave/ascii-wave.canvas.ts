import { gsap } from "gsap";
import { ASCII_WAVE_CONFIG as C } from "./ascii-wave.config";
import type { WaveCell } from "./ascii-wave.types";
import { cropFor, glyphAt, WAVE_ROWS, waveCells } from "./ascii-wave.utils";

/** Paints the wave into the canvas and keeps it moving while it is on screen. Returns the cleanup. */
export function mountWave(canvas: HTMLCanvasElement, still: boolean): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let cells: WaveCell[] = [];
  let cellW = 0;
  let cellH = 0;
  let visible = false;
  let lastPaint = 0;
  let pointer: { col: number; row: number } | null = null;

  const paint = (time: number) => {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    let fill = "";
    for (const cell of cells) {
      const { speed, depth } = C.shimmer[cell.material];
      const swing = Math.sin(cell.phase + time * speed);
      let alpha = cell.level * C.strength[cell.material] * (1 - depth * (0.5 - 0.5 * swing));
      if (pointer) {
        const distance = Math.hypot(cell.col - pointer.col, (cell.row - pointer.row) / C.cellAspect);
        alpha += Math.max(0, 1 - distance / C.pointer.radius) * C.pointer.boost * cell.level;
      }
      const step = Math.ceil(Math.min(1, Math.max(0, alpha)) * C.alphaSteps) / C.alphaSteps;
      if (step === 0) continue;
      const next = `rgba(${C.colour[cell.material].join()},${step.toFixed(2)})`;
      if (next !== fill) {
        fill = next;
        ctx.fillStyle = next;
      }
      ctx.fillText(glyphAt(cell, swing), cell.col * cellW, cell.row * cellH);
    }
  };

  const resize = () => {
    const width = canvas.clientWidth;
    if (width === 0) return;
    const crop = cropFor(window.innerWidth);
    const dpr = Math.min(window.devicePixelRatio || 1, C.dprCap);
    cellW = width / crop.cols;
    cellH = cellW / C.cellAspect;
    canvas.style.height = `${cellH * WAVE_ROWS}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(cellH * WAVE_ROWS * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${cellH}px ${getComputedStyle(canvas).fontFamily}`;
    ctx.textBaseline = "top";
    cells = waveCells(crop);
    paint(still ? C.staticTime : gsap.ticker.time);
  };

  const tick = (time: number) => {
    if (!visible || time - lastPaint < 1 / C.framesPerSecond) return;
    lastPaint = time;
    paint(time);
  };
  const onMove = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer = { col: (event.clientX - box.left) / cellW, row: (event.clientY - box.top) / cellH };
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  document.fonts.ready.then(resize);
  if (still) return () => sizes.disconnect();

  const sight = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
  });
  sight.observe(canvas);
  window.addEventListener("pointermove", onMove);
  gsap.ticker.add(tick);
  return () => {
    sizes.disconnect();
    sight.disconnect();
    window.removeEventListener("pointermove", onMove);
    gsap.ticker.remove(tick);
  };
}
