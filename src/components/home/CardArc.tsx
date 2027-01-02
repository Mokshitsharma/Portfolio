import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { projectHref } from '../ui';

// Project cards, laid out like video cards (a wide thumbnail with the title under it), that travel along an arc
// behind the photo without stopping. Hovering holds them still. Screen readers and the keyboard use the projects
// page instead, because these links keep moving.

// Light and dark thumbnails alternate, so neighbours never read as one card.
const CARDS = [
  { slug: 'settleai', title: 'SettleAI: escrow for work AI agents hire people to do' },
  { slug: 'hotel-procurement', title: 'OSVYN: hotel buying with AI that reads the brochure and ranks suppliers' },
  { slug: 'voicedesk', title: 'VoiceDesk: a voice agent that bargains like a shopkeeper' },
  { slug: 'naman', title: 'Naman: my AI agent team that finds jobs and applies' },
  { slug: 'dociq', title: 'docIQ: ask your documents and see the page it came from' },
  { slug: 'live-music-platform', title: 'YaSalam: AI that helps artists find their people' },
  { slug: 'logistics-marketplace', title: 'Movigo: a delivery marketplace, built from zero' },
  { slug: 'toolforge', title: 'ToolForge: turns an API spec into tools AI agents can use' },
  { slug: 'system-design-atlas', title: 'System Design Atlas: how Uber, Netflix and IRCTC work' },
  { slug: 'customer-churn-xai', title: 'Churn XAI: who will leave, why, and what to do about it' },
];

export default function CardArc() {
  return (
    <ul className="arc" aria-hidden style={{ '--n': CARDS.length } as CSSProperties}>
      {CARDS.map((c, i) => (
        <li key={i} style={{ '--i': i } as CSSProperties}>
          <Link to={projectHref(c.slug)} tabIndex={-1} className="arc-card">
            <img src={`/images/thumbs/${c.slug}.webp`} alt="" width={640} height={360} />
            <span className="arc-title">{c.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
