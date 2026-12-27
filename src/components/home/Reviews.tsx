import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { testimonials, type Testimonial } from '../../data/home';
import { useReducedMotion } from '../../hooks/useScrollScene';

// What people say: each review is a comment on its own small screen. The screens ride the same kind of arc as the
// projects on the opening page, one step at a time, with the middle one in the light. The ride waits while a mouse or
// the keyboard is on it, or when paused. The published site shows real, approved reviews only, and leaves the section
// out while there are none; the development server shows marked samples in their place, so the design can be seen.

const samples: Testimonial[] = import.meta.env.DEV
  ? ['A short review looks like this.', 'Most reviews are two or three sentences: what we worked on together, what he built, and what changed because of it.', 'The best ones name one real thing that happened.', 'A longer review also fits. It can say how the work started, what was hard about it, how he handled the difficult part, and whether this person would work with him again.', 'Every card is replaced by a real person’s words.']
      .map((quote, i) => ({ name: `Sample review ${i + 1}`, role: 'Their role', org: 'Their company', quote, approved: true }))
  : [];

const EVERY = 4500;

export default function Reviews() {
  const real = testimonials.length ? testimonials : samples;
  const reduced = useReducedMotion();
  const box = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false);
  const [seen, setSeen] = useState(false);
  const many = real.length > 1;
  const running = many && !reduced && !paused && !busy && seen;

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => { if (!document.hidden) setAt((n) => n + 1); }, EVERY);
    return () => window.clearInterval(t);
  }, [running, at]);

  if (!real.length) return null;
  // A short list goes round more than once, so there is always a screen on either side.
  const ring = many ? Array.from({ length: Math.ceil(5 / real.length) }, () => real).flat() : real;
  const n = ring.length;
  const place = (i: number) => { const d = (((i - at) % n) + n) % n; return d > n / 2 ? d - n : d; };

  return (
    <section ref={box} id="testimonials" data-section="testimonials" aria-labelledby="testimonials-title" className="says">
      <div className="shell stage-head">
        <h2 id="testimonials-title" className="stage-title">What people say</h2>
        {many && (
          <div className="says-keys">
            <button type="button" onClick={() => setAt((x) => x - 1)}><ArrowLeft size={20} aria-hidden /><span className="sr-only">Previous review</span></button>
            {!reduced && <button type="button" onClick={() => setPaused((x) => !x)}>{paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}<span className="sr-only">{paused ? 'Play reviews' : 'Pause reviews'}</span></button>}
            <button type="button" onClick={() => setAt((x) => x + 1)}><ArrowRight size={20} aria-hidden /><span className="sr-only">Next review</span></button>
          </div>
        )}
      </div>
      <ul className="says-arc" aria-live={running ? 'off' : 'polite'} onPointerEnter={(e) => e.pointerType === 'mouse' && setBusy(true)} onPointerLeave={() => setBusy(false)} onFocus={() => setBusy(true)} onBlur={() => setBusy(false)}>
        {ring.map((t, i) => {
          const d = place(i);
          return (
            <li key={i} style={{ ['--d' as string]: d }} data-on={d === 0 || undefined} data-far={Math.abs(d) > 1 || undefined} inert={d !== 0}>
              <figure className="says-card">
                <figcaption>
                  <span className="says-face" aria-hidden>{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <span><b>{t.name}</b><span>{t.role}, {t.org}</span></span>
                </figcaption>
                <blockquote>{t.quote}</blockquote>
                {t.href && <a href={t.href} target="_blank" rel="noopener noreferrer">Read the original<ArrowUpRight size={15} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>}
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
