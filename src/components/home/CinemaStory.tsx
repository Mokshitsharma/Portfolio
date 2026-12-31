import { useEffect, useState } from 'react';
import { heroPhoto, profile } from '../../data/profile';
import { aboutRoles } from '../../data/home';
import { useReducedMotion } from '../../hooks/useScrollScene';
import CardArc from './CardArc';
import HeroGuide from './HeroGuide';
import Snow from './Snow';

// The opening screen: my name on the left, a card that flips through my roles on the right, and my photo standing at
// the bottom centre, where it pops up once on load. Project cards travel in an arc behind the photo.

const ROLES = aboutRoles.map((r) => r.title);

function FlipRoles({ still }: { still: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % ROLES.length), 2400);
    return () => window.clearInterval(t);
  }, [still]);
  const article = /^[AEIOU]/i.test(ROLES[i]) ? 'an' : 'a';
  return (
    <>
      {article}{' '}
      <span className="flip" aria-live="polite">
        <span className="flip-rings" aria-hidden />
        <span key={i} className="flip-card">{ROLES[i]}</span>
      </span>
    </>
  );
}

export default function CinemaStory() {
  const reduced = useReducedMotion();
  return (
    <section id="intro" data-section="about" aria-labelledby="hero-title" className="cine cine-stage relative h-[100svh] overflow-clip">
      <div className="cine-glow" aria-hidden />
      <Snow still={reduced} />
      <div className="cine-intro shell">
        <div className="cine-head">
          <div className="cine-title">
            <h1 id="hero-title" className="cine-name"><span className="cine-hi">Hi, I’m </span><span>Mokshit </span><span>Sharma.</span></h1>
            <HeroGuide still={reduced} />
          </div>
        </div>
        <div className="cine-right">
          <p className="cine-iam">I am <FlipRoles still={reduced} /></p>
          <p className="cine-line">{profile.line}</p>
          <p className="cine-line">{profile.proof}</p>
        </div>
      </div>
      <div className="cine-me">
        <CardArc />
        <div className="cine-pop">
          <img src={heroPhoto.src} alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
