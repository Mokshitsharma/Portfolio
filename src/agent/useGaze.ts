import { useEffect } from 'react';

// Every Naman on the page looks at the pointer, each frame it moves, and keeps looking at it while Naman itself is
// moving. The eyes travel further than the face, which turns with them. Nothing runs while both are still.

export function useGaze(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let mouse: { x: number; y: number } | null = null;
    let until = 0;
    const tick = (now: number) => {
      raf = 0;
      if (!mouse) return;
      const m = mouse;
      // All reads first, then the writes.
      const seen = [...document.querySelectorAll<SVGElement>('.guide .naman-orb, .orb-dock .naman-orb')].map((el) => [el, el.getBoundingClientRect()] as const);
      for (const [el, r] of seen) {
        const dx = m.x - (r.left + r.width / 2);
        const dy = m.y - (r.top + r.height * 0.42);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 160) / d;
        el.style.setProperty('--gx', `${(dx * k).toFixed(3)}`);
        el.style.setProperty('--gy', `${(dy * k).toFixed(3)}`);
      }
      if (now < until) raf = requestAnimationFrame(tick);
    };
    // Naman bounces and flies, so the gaze is kept up for a while after the last movement.
    const wake = () => { until = performance.now() + 1500; if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { mouse = { x: e.clientX, y: e.clientY }; wake(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', move); window.removeEventListener('scroll', wake); };
  }, [enabled]);
}
