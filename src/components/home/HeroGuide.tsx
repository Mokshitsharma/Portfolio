import { useEffect, useRef, useState } from 'react';
import { openAssistant } from '../../agent/bus';
import NamanOrb, { type OrbMode } from '../NamanOrb';

// Naman as the guide of the opening screen: it bounces beside my name, changes colour with each remark, watches the
// pointer, and opens the chat when pressed. The remarks are decoration, so screen readers get only the button.

const SAYS: { mode: OrbMode; text: string }[] = [
  { mode: 'speaking', text: 'Hi! I’m Naman. I live here, rent free.' },
  { mode: 'happy', text: 'Those cards behind him? Real projects. Catch one!' },
  { mode: 'thinking', text: 'He built me, so be nice about the design.' },
  { mode: 'working', text: 'He writes the code. I do the bouncing.' },
  { mode: 'listening', text: 'Got a question? Tap me. I know his secrets.' },
  { mode: 'speaking', text: 'Scroll down! I’ll race you.' },
];

export default function HeroGuide({ still }: { still: boolean }) {
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // A new remark every few seconds, only while the guide is on screen.
  useEffect(() => {
    if (still || touched || !box.current) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setI((x) => (x + 1) % SAYS.length), 4500);
    });
    io.observe(box.current);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [still, touched]);

  // The eyes follow the pointer.
  useEffect(() => {
    if (still) return;
    const look = (e: PointerEvent) => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + 34);
      const dy = e.clientY - (r.top + 34);
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, d / 200) * 14;
      el.style.setProperty('--look', `${(dx / d) * reach}px ${(dy / d) * reach}px`);
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => window.removeEventListener('pointermove', look);
  }, [still]);

  const now = touched ? { mode: 'happy' as OrbMode, text: 'Hehe, that tickles! Click to chat with me.' } : SAYS[i];
  return (
    <div ref={box} id="hero-guide" className="guide">
      <button type="button" className="guide-orb" aria-label="Chat with the site guide" onClick={() => openAssistant()} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setTouched(true); }} onPointerLeave={() => setTouched(false)}>
        <NamanOrb mode={now.mode} className="h-full w-full" />
      </button>
      <p key={now.text} className="guide-says" aria-hidden><b>Naman says</b>{now.text}</p>
    </div>
  );
}
