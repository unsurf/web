import { gsap } from "gsap";
import { DECODE_PICTURE_CONFIG as C } from "./decode-picture.config";

const cache = new Map<string, Promise<HTMLImageElement>>();

export function loadPicture(src: string): Promise<HTMLImageElement> {
  const known = cache.get(src);
  if (known) return known;
  const image = new Image();
  image.src = src;
  const ready = image.decode().then(() => image);
  cache.set(src, ready);
  return ready;
}

type Box = { x: number; y: number; w: number; h: number };

/** object-fit: cover, anchored to the top left so interface chrome stays in frame */
function coverBox(image: HTMLImageElement, w: number, h: number): Box {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
  return { x: 0, y: 0, w: image.naturalWidth * scale, h: image.naturalHeight * scale };
}

/** Brightness of the picture under each character cell, stretched to use the whole ramp. */
function sampleLevels(image: HTMLImageElement, box: Box, cols: number, rows: number): Float32Array {
  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  const ctx = small.getContext("2d", { willReadFrequently: true });
  const levels = new Float32Array(cols * rows);
  if (!ctx) return levels;
  ctx.drawImage(image, 0, 0, box.w / C.cell.w, box.h / C.cell.h);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  let floor = 1;
  let peak = 0;
  for (let i = 0; i < levels.length; i++) {
    levels[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11) / 255;
    peak = Math.max(peak, levels[i]);
    floor = Math.min(floor, levels[i]);
  }
  return levels.map((level) => (level - floor) / Math.max(0.01, peak - floor));
}

/** Shows the picture as characters, then sweeps left to right into the real thing. Returns the cleanup. */
export function mountDecode(canvas: HTMLCanvasElement, src: string, still: boolean): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const sweep = { progress: still ? 1 : 0 };
  let image: HTMLImageElement | null = null;
  let levels: Float32Array = new Float32Array();
  let box: Box = { x: 0, y: 0, w: 0, h: 0 };
  let cols = 0;
  let rows = 0;
  let tween: gsap.core.Tween | null = null;
  let disposed = false;

  const paint = () => {
    if (!image) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const edge = Math.floor(sweep.progress * (cols + C.edgeColumns)) - C.edgeColumns;
    ctx.fillStyle = C.background;
    ctx.fillRect(0, 0, w, h);
    if (edge > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, edge * C.cell.w, h);
      ctx.clip();
      ctx.drawImage(image, box.x, box.y, box.w, box.h);
      ctx.restore();
    }
    for (let row = 0; row < rows; row++) {
      for (let col = Math.max(0, edge); col < cols; col++) {
        const level = levels[row * cols + col];
        const leading = sweep.progress > 0 && col < edge + C.edgeColumns;
        const glyph = leading
          ? C.noise[Math.floor(Math.random() * C.noise.length)]
          : C.ramp[Math.min(C.ramp.length - 1, Math.floor(level * C.ramp.length))];
        if (glyph === " ") continue;
        ctx.fillStyle = `rgba(${C.accent},${(leading ? 0.9 : 0.25 + level * 0.75).toFixed(2)})`;
        ctx.fillText(glyph, col * C.cell.w, row * C.cell.h);
      }
    }
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!image || w === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, C.dprCap);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${C.cell.h}px ${getComputedStyle(canvas).fontFamily}`;
    ctx.textBaseline = "top";
    cols = Math.ceil(w / C.cell.w);
    rows = Math.ceil(h / C.cell.h);
    box = coverBox(image, w, h);
    levels = sampleLevels(image, box, cols, rows);
    paint();
  };

  const sizes = new ResizeObserver(resize);
  const sight = new IntersectionObserver(
    (entries) => {
      if (!image || tween || !entries.some((entry) => entry.isIntersecting)) return;
      sight.disconnect();
      tween = gsap.to(sweep, { progress: 1, delay: C.holdSeconds, duration: C.sweepSeconds, ease: "power2.inOut", onUpdate: paint });
    },
    { threshold: 0.4 },
  );

  void loadPicture(src).then((loaded) => {
    if (disposed) return;
    image = loaded;
    resize();
    sizes.observe(canvas);
    if (!still) sight.observe(canvas);
  });

  return () => {
    disposed = true;
    sizes.disconnect();
    sight.disconnect();
    tween?.kill();
  };
}
