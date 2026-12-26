import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

// Project cards, drawn like playing cards, that travel along an arc behind the photo without stopping. The suit
// is the kind of work. Hovering holds them still. Screen readers and the keyboard use the projects page instead,
// because these links keep moving.

const SUIT = { agents: '♠', data: '♦', ml: '♣', voice: '♥' } as const;

const CARDS: { slug: string; name: string; suit: keyof typeof SUIT; big: string; text: string }[] = [
  { slug: 'settleai', name: 'SettleAI', suit: 'agents', big: '50 of 50', text: 'altered receipts caught' },
  { slug: 'sensei-ai', name: 'Sensei AI', suit: 'ml', big: '83.3%', text: 'next-day target accuracy, 63.8% baseline' },
  { slug: 'voicedesk', name: 'VoiceDesk', suit: 'voice', big: '0', text: 'prices below the floor in 1M simulations' },
  { slug: 'dociq', name: 'docIQ', suit: 'data', big: '98.3%', text: 'right passage in the top 5' },
  { slug: 'naman', name: 'Naman', suit: 'agents', big: '12', text: 'job boards it applies on by itself' },
  { slug: 'cricxai', name: 'CricXAI', suit: 'ml', big: '1.36M', text: 'real deliveries learned from' },
  { slug: 'movigo', name: 'Movigo', suit: 'voice', big: '1K+', text: 'installs for each of two live apps' },
  { slug: 'toolforge', name: 'ToolForge', suit: 'agents', big: '18 of 18', text: 'real API specs parsed' },
  { slug: 'customer-churn-xai', name: 'Churn XAI', suit: 'ml', big: 'SHAP', text: 'plain-English reasons customers leave' },
  { slug: 'job-market-tracker', name: 'Job Tracker', suit: 'data', big: 'Daily', text: 'job market data, collected and charted' },
];

export default function CardArc() {
  return (
    <ul className="arc" aria-hidden style={{ '--n': CARDS.length } as CSSProperties}>
      {CARDS.map((c, i) => (
        <li key={c.slug} style={{ '--i': i } as CSSProperties}>
          <Link to={`/projects/${c.slug}`} tabIndex={-1} className="arc-card" data-red={c.suit === 'voice' || c.suit === 'data' || undefined}>
            <span className="arc-pip">{SUIT[c.suit]}</span>
            <span className="arc-name">{c.name}</span>
            <span className="arc-big">{c.big}</span>
            <span className="arc-text">{c.text}</span>
            <span className="arc-pip arc-pip-end">{SUIT[c.suit]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
