import { useEffect, useRef } from 'react';

// Fine snow behind the opening scene: points in a slowly turning cube that lean towards the pointer, as in the
// first version of this site, drawn on a plain canvas. It stops while off screen, and holds still for reduced motion.

const COUNT = 2000;
const CAMERA = 3;

export default function Snow({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const pts = Float32Array.from({ length: COUNT * 3 }, () => (Math.random() - 0.5) * 10);
    let w = 0, h = 0, raf = 0, last = 0, rx = 0, ry = 0, px = 0, py = 0, mx = 0, my = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color;
      const f = h / 2 / Math.tan((75 * Math.PI) / 360);
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      for (let i = 0; i < pts.length; i += 3) {
        const x1 = pts[i] * cy + pts[i + 2] * sy;
        const z1 = pts[i + 2] * cy - pts[i] * sy;
        const y1 = pts[i + 1] * cx - z1 * sx;
        const depth = CAMERA - (pts[i + 1] * sx + z1 * cx);
        if (depth < 0.15) continue;
        const X = w / 2 + ((x1 + px) * f) / depth;
        const Y = h / 2 - ((y1 + py) * f) / depth;
        if (X < -4 || X > w + 4 || Y < -4 || Y > h + 4) continue;
        const r = Math.min(2.6, 1.9 / depth + 0.35);
        ctx.globalAlpha = Math.min(0.85, 0.2 + 1.1 / depth);
        ctx.beginPath();
        ctx.arc(X, Y, r, 0, 6.283);
        ctx.fill();
      }
    };
    const frame = (t: number) => {
      const k = Math.min(3, last ? (t - last) / 16.7 : 1);
      last = t;
      ry += 0.001 * k;
      rx += 0.0005 * k;
      px += (mx * 0.5 - px) * 0.05 * k;
      py += (-my * 0.5 - py) * 0.05 * k;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting && !still) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    if (!still) window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); };
  }, [still]);
  return <canvas ref={ref} className="cine-snow" aria-hidden />;
}
