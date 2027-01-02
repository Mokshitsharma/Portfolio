import type { ReactNode } from 'react';
import { miniFlows } from '../data/visuals';
import { BenchmarkChart, CalibrationChart, MiniFlow } from './viz';

// One visual per case-study project, chosen in this order: a real screenshot, real evaluation or benchmark
// data, a diagram drawn from the code, or a typographic treatment. Each says which of these it is.

type Kind = 'Screenshot' | 'Evaluation data' | 'Benchmark data' | 'Diagram from the code' | 'Formula from the code';

function Frame({ kind, children, tone = 'dark', className = '' }: { kind: Kind; children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <figure className={`relative flex h-full flex-col ${tone === 'dark' ? 'bg-night-2 text-paper' : 'bg-surface text-ink'} ${className}`}>
      <div className="flex-1 p-5 md:p-6">{children}</div>
      <figcaption className={`label px-5 pb-4 md:px-6 ${tone === 'dark' ? 'text-slate' : 'text-slate'}`}>{kind}</figcaption>
    </figure>
  );
}

function Shot({ src, alt, width, height, phone }: { src: string; alt: string; width: number; height: number; phone?: boolean }) {
  return (
    <figure className="relative flex h-full flex-col bg-night-2">
      <div className={`flex flex-1 items-end justify-center overflow-hidden ${phone ? 'px-8 pt-6' : 'p-4 pb-0 md:p-6 md:pb-0'}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`lift block h-auto ${phone ? 'max-h-80 w-auto rounded-t-[1.25rem] border-[6px] border-b-0 border-night' : 'w-full border border-night'}`}
        />
      </div>
      <figcaption className="label px-5 py-4 text-slate md:px-6">Screenshot</figcaption>
    </figure>
  );
}

// Sensei AI: the scoring rule in the decision engine.
function VoteRule() {
  const voters = ['Random forest', 'LSTM', 'Temporal CNN', 'PPO agent', 'Market regime (HMM)', 'News sentiment'];
  return (
    <div className="font-sans">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        {voters.map((v) => (
          <li key={v} className="fine flex items-center justify-between gap-2 border-b border-seam pb-1 text-ink">
            {v}<span className="font-semibold text-slate">+1 / -1</span>
          </li>
        ))}
      </ul>
      <div className="mt-5" aria-hidden>
        <div className="grid grid-cols-[1fr_1.4fr_1fr] text-center">
          <span className="fine bg-held/15 py-1 font-semibold text-held">Sell, -2 or less</span>
          <span className="fine bg-seam py-1 text-slate">Hold</span>
          <span className="fine bg-field/15 py-1 font-semibold text-clear">Buy, +2 or more</span>
        </div>
      </div>
      <p className="fine mt-2 text-slate">Confidence is the size of the score out of 5.</p>
    </div>
  );
}

export default function ProjectVisual({ slug, variant = 'card' }: { slug: string; variant?: 'card' | 'hero' }) {
  switch (slug) {
    case 'logistics-marketplace':
      return variant === 'hero' ? (
        <Shot src="/images/movigo-retailer-coins.jpg" alt="Movigo retailer app coins wallet screen showing available coins, a weekly milestone and how coins are redeemed." width={540} height={1005} phone />
      ) : (
        <Shot src="/images/movigo-retailer-vehicles.jpg" alt="Movigo retailer app home screen with a search bar, the coins wallet banner and six vehicle types to book." width={540} height={705} phone />
      );
    case 'settleai':
      return <Shot src="/images/settleai-held-duplicate.jpg" alt="SettleAI job page with a milestone held because the proof photo was reused." width={1280} height={1080} />;
    case 'ai-business-analytics':
      return <Shot src="/images/ai-business-analytics-upload.jpg" alt="AI Business Analytics upload screen listing what the report includes." width={1920} height={640} />;
    case 'cricxai':
      return <Frame kind="Evaluation data" tone="light"><CalibrationChart /></Frame>;
    case 'routecore':
      return <Frame kind="Benchmark data" tone="light"><BenchmarkChart /></Frame>;
    case 'sensei-ai':
      return <Frame kind="Formula from the code" tone="light"><VoteRule /></Frame>;
    case 'toolforge':
    case 'naman':
    case 'voicedesk':
    case 'dociq':
      return <Frame kind="Diagram from the code"><MiniFlow stages={miniFlows[slug]} /></Frame>;
    default:
      return null;
  }
}
