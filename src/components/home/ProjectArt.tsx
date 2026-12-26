import type { ReactNode } from 'react';
import NamanOrb from '../NamanOrb';

// One poster per project, drawn for what the project does. They share the stage (dark, lit from above) and nothing
// else: each has its own colour and its own picture. Pure decoration, so hidden from screen readers.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const ART: Record<string, { bg: [string, string]; draw: ReactNode }> = {
  // The pet itself, with applications flying out to every side.
  naman: { bg: ['#0f4a47', '#041716'], draw: (
    <>
      {range(9).map((i) => { const a = (i / 9) * 6.283 - 1.57; const x = 320 + Math.cos(a) * 225; const y = 182 + Math.sin(a) * 118; return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.cos(a) * 14})`}>
          <path d={`M${-Math.cos(a) * 62} ${-Math.sin(a) * 40}L${-Math.cos(a) * 34} ${-Math.sin(a) * 26}`} stroke="#2dd4bf" strokeWidth="2.5" strokeDasharray="2 7" {...line} />
          <rect x="-29" y="-20" width="58" height="40" rx="5" fill="#eafffb" /><path d="M-29 -16L0 6L29 -16" stroke="#0f4a47" strokeWidth="2.5" {...line} />
          {i % 3 === 0 && <g transform="translate(26 -18)"><circle r="11" fill="#fbbf24" /><path d="M-5 0l4 4 6-8" stroke="#3a2600" strokeWidth="2.6" {...line} /></g>}
        </g>); })}
      <svg x="235" y="88" width="170" height="185"><NamanOrb mode="happy" /></svg>
    </>) },
  // A photo proof on the left, a lock in the middle, coins that wait for it.
  settleai: { bg: ['#2b2463', '#0c0920'], draw: (
    <>
      <g transform="translate(150 180) rotate(-7)"><rect x="-78" y="-92" width="156" height="180" rx="6" fill="#f5f2ff" /><rect x="-64" y="-78" width="128" height="116" fill="#8f83e0" /><path d="M-64 38V8l36-34 30 28 22-18 40 36V38Z" fill="#40368f" /><circle cx="36" cy="-48" r="13" fill="#ffe08a" /><path d="M-22 64l12 12 26-26" stroke="#2fa36b" strokeWidth="8" {...line} /></g>
      <path d="M248 180H282M358 180H392" stroke="#a99cf5" strokeWidth="4" strokeDasharray="1 10" {...line} />
      <path d="M291 168v-24a29 29 0 0 1 58 0v24" stroke="#d7d0ff" strokeWidth="13" {...line} /><rect x="276" y="164" width="88" height="74" rx="12" fill="#a99cf5" /><circle cx="320" cy="195" r="9" fill="#1b1545" /><rect x="316.5" y="196" width="7" height="23" rx="3" fill="#1b1545" />
      {range(3).map((k) => range(5 - k).map((i) => <ellipse key={`${k}-${i}`} cx={440 + k * 58} cy={236 - i * 17} rx="27" ry="10" fill="#f5c451" stroke="#8a5f12" strokeWidth="2.5" />))}
    </>) },
  // Three price tags on a string: the "final" prices, two crossed out.
  molbhav: { bg: ['#8a3413', '#2a0d04'], draw: (
    <>
      <path d="M0 62Q320 132 640 48" stroke="#ffd9a8" strokeWidth="3" {...line} />
      {[{ x: 142, y: 88, r: -7, p: '₹4,500', no: true }, { x: 322, y: 95, r: 4, p: '₹4,100', no: true }, { x: 502, y: 80, r: -3, p: '₹3,550', no: false }].map((t) => (
        <g key={t.p} transform={`translate(${t.x} ${t.y}) rotate(${t.r})`}>
          <path d="M0 0V34" stroke="#ffd9a8" strokeWidth="2.5" />
          <path d="M0 26L58 62V196H-58V62Z" fill={t.no ? '#f2c99a' : '#fff3dc'} /><circle cy="56" r="8" fill="#5a1f08" />
          <text y="124" textAnchor="middle" fontSize="33" fontWeight="700" fill="#5a1f08">{t.p}</text>
          {t.no ? <path d="M-48 132L48 98" stroke="#d3371b" strokeWidth="6" {...line} /> : <path d="M-15 158l11 12 22-26" stroke="#1f8a4c" strokeWidth="8" {...line} />}
        </g>))}
      {range(27).map((i) => { const h = 6 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.4)) * 34; return <rect key={i} x={122 + i * 15} y={322 - h / 2} width="6" height={h} rx="3" fill="#ff9d5c" />; })}
    </>) },
  // A price climbing a ladder of targets.
  'sensei-ai': { bg: ['#0b3b2c', '#03120d'], draw: (
    <>
      {range(4).map((i) => <g key={i}><path d={`M70 ${84 + i * 58}H570`} stroke="#34d399" strokeOpacity={0.7 - i * 0.15} strokeWidth="1.5" strokeDasharray="7 7" /><circle cx="570" cy={84 + i * 58} r={13 - i * 1.5} fill="none" stroke="#34d399" strokeOpacity={0.9 - i * 0.18} strokeWidth="3" /></g>)}
      {[[250, 282], [262, 238], [226, 262], [244, 196], [180, 224], [192, 146], [134, 168], [152, 106], [90, 122]].map(([a, b], i) => { const up = i % 2 === 0; const x = 100 + i * 50; return <g key={i} stroke={up ? '#6ee7b7' : '#f87171'} fill={up ? '#6ee7b7' : '#f87171'}><path d={`M${x} ${Math.min(a, b) - 18}V${Math.max(a, b) + 16}`} strokeWidth="3" /><rect x={x - 11} y={Math.min(a, b)} width="22" height={Math.abs(a - b)} rx="2" /></g>; })}
      <path d="M516 118l12 12 24-28" stroke="#fff" strokeWidth="7" {...line} />
    </>) },
  // Night map of a city with a delivery on its way.
  movigo: { bg: ['#17345f', '#060f20'], draw: (
    <>
      <g stroke="#3d6bb0" strokeOpacity="0.55" strokeWidth="9" {...line}><path d="M-10 92H650M-10 214H650M-10 318H650M96 -10V370M232 -10V370M388 -10V370M540 -10V370" /><path d="M-10 330L300 -10M330 370L650 60" strokeWidth="5" /></g>
      <path d="M96 318V214H232V92H388V214H540V92" stroke="#ffb648" strokeWidth="8" {...line} />
      <g transform="translate(96 318)"><circle r="17" fill="#ffb648" /><circle r="7" fill="#17345f" /></g>
      <path d="M540 92c-34-38-30-74 0-74s34 36 0 74Z" fill="#ff5d4d" /><circle cx="540" cy="46" r="10" fill="#fff" />
      <g transform="translate(330 60)"><rect x="-46" y="-30" width="66" height="44" rx="6" fill="#fff" /><path d="M20 -16h20l16 16v14H20Z" fill="#cfe0ff" /><circle cx="-26" cy="16" r="10" fill="#0b1730" stroke="#fff" strokeWidth="4" /><circle cx="36" cy="16" r="10" fill="#0b1730" stroke="#fff" strokeWidth="4" /></g>
    </>) },
  // A sheet of code goes into the press, tools come out.
  toolforge: { bg: ['#5a2a10', '#170903'], draw: (
    <>
      <g transform="translate(130 176)"><rect x="-70" y="-92" width="140" height="184" rx="8" fill="#ffe9d6" />{range(8).map((i) => <rect key={i} x={-52 + (i % 3) * 14} y={-70 + i * 20} width={[84, 58, 40, 70, 52, 34, 76, 48][i]} height="8" rx="4" fill={['#d9662b', '#b98a6b'][i % 2]} />)}</g>
      <path d="M222 176H262M250 162l14 14-14 14M398 176H430M418 162l14 14-14 14" stroke="#ffb27d" strokeWidth="6" {...line} />
      <path d="M272 214h116l-16-28h20a34 34 0 0 0 30-34H282a30 30 0 0 1-26-18v18a34 34 0 0 0 32 34Z" fill="#c8c2bd" /><path d="M296 214h68l18 48H278Z" fill="#8d8680" /><g transform="rotate(-24 340 110)"><rect x="332" y="52" width="13" height="92" rx="5" fill="#d9662b" /><rect x="300" y="34" width="78" height="34" rx="6" fill="#efe9e4" /></g>
      {range(6).map((i) => <path key={i} d={`M${330 + (i - 2.5) * 6} 144l${(i - 2.5) * 13} ${-20 - (i % 3) * 13}`} stroke="#ffd34d" strokeWidth="3.5" {...line} />)}
      {range(6).map((i) => <g key={i} transform={`translate(${470 + (i % 2) * 88} ${88 + Math.floor(i / 2) * 88})`}><rect x="-34" y="-34" width="68" height="68" rx="12" fill="#ffb27d" fillOpacity={0.95 - i * 0.07} />{<g stroke="#5a2a10" strokeWidth="6" {...line}>{[<path key="a" d="M-14 14L6-6M4-18a13 13 0 0 0 14 14" />, <path key="b" d="M0-18V18M-18 0H18" />, <path key="c" d="M-16-12H16M-16 0H16M-16 12H4" />, <path key="d" d="M-16 0l10 12L16-12" />, <circle key="e" r="15" />, <path key="f" d="M-8-14l-12 14 12 14M8-14l12 14-12 14" />][i]}</g>}</g>)}
    </>) },
  // A radar over the neighbourhood, with the good leads lit up.
  leadscout: { bg: ['#3d4a10', '#0f1303'], draw: (
    <>
      {[44, 88, 132, 176].map((r) => <circle key={r} cx="320" cy="180" r={r} fill="none" stroke="#c6e04a" strokeOpacity="0.4" strokeWidth="2" />)}
      <path d="M320 180L470 88A176 176 0 0 1 496 180Z" fill="#c6e04a" fillOpacity="0.28" /><path d="M320 180L470 88" stroke="#e6ff70" strokeWidth="4" {...line} />
      {[[404, 126, 1], [446, 168, 1], [262, 96, 0], [214, 216, 1], [352, 268, 0], [396, 236, 1], [180, 140, 0], [282, 300, 0], [500, 260, 0]].map(([x, y, on], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 14C-15-4-12-20 0-20S15-4 0 14Z" fill={on ? '#fff' : '#7d8c35'} transform={on ? 'scale(1.35)' : undefined} /><circle cy="-8" r="5" fill="#3d4a10" /></g>)}
    </>) },
  // A phone call where the price slides to a hard floor.
  voicedesk: { bg: ['#6b1839', '#1e040e'], draw: (
    <>
      {range(39).map((i) => { const h = 12 + Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 0.5)) * 130; return <rect key={i} x={36 + i * 14.8} y={132 - h / 2} width="7" height={h} rx="3.5" fill={i < 20 ? '#ff8fb4' : '#ffd9e5'} fillOpacity="0.9" />; })}
      <path d="M90 236C190 236 190 262 270 262S370 284 440 284H550" stroke="#ffd34d" strokeWidth="7" {...line} /><circle cx="550" cy="284" r="13" fill="#ffd34d" />
      <path d="M50 312H590" stroke="#fff" strokeWidth="6" {...line} />{range(17).map((i) => <path key={i} d={`M${66 + i * 32} 316l-14 18`} stroke="#fff" strokeOpacity="0.5" strokeWidth="3" {...line} />)}
    </>) },
  // A stack of pages, one line lit, tied to its answer.
  dociq: { bg: ['#123f5c', '#04121c'], draw: (
    <>
      {range(3).map((i) => <rect key={i} x={118 + i * 14} y={38 + i * 12} width="200" height="256" rx="6" fill={['#7fa9c4', '#b5d1e2', '#f7fbfe'][i]} />)}
      {range(9).map((i) => <rect key={i} x="168" y={92 + i * 22} width={[150, 132, 148, 118, 150, 140, 126, 148, 80][i]} height="8" rx="4" fill="#9db4c4" />)}
      <rect x="160" y="150" width="166" height="26" rx="4" fill="#ffd84d" /><rect x="168" y="159" width="146" height="8" rx="4" fill="#5c4700" />
      <path d="M326 163C380 163 372 118 420 118" stroke="#ffd84d" strokeWidth="4" strokeDasharray="1 9" {...line} />
      <path d="M424 72h136a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14H470l-26 26v-26h-20a14 14 0 0 1-14-14V86a14 14 0 0 1 14-14Z" fill="#fff" /><rect x="430" y="96" width="120" height="9" rx="4" fill="#123f5c" /><rect x="430" y="116" width="96" height="9" rx="4" fill="#123f5c" /><rect x="430" y="138" width="52" height="18" rx="9" fill="#ffd84d" /><text x="456" y="151.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5c4700">page 3</text>
    </>) },
  // A squared notebook with the teacher's red ring on one line.
  'ganitguru-exam': { bg: ['#f1ead6', '#cfc3a0'], draw: (
    <>
      <g stroke="#8fb0c9" strokeOpacity="0.55">{range(21).map((i) => <path key={i} d={`M${i * 32} 0V360`} />)}{range(12).map((i) => <path key={`h${i}`} d={`M0 ${i * 32 + 4}H640`} />)}</g><path d="M96 0V360" stroke="#d3371b" strokeOpacity="0.6" strokeWidth="2" />
      <g fontSize="36" fontStyle="italic" fill="#1c3566" fontFamily="'Source Serif 4 Variable', serif"><text x="150" y="84">3(x + 4) = 27</text><text x="150" y="152">3x + 12 = 27</text><text x="150" y="220">3x = 27 + 12</text><text x="150" y="288">x = 13</text></g>
      <path d="M136 210C150 164 380 160 386 208S140 256 134 214" stroke="#d3371b" strokeWidth="5" {...line} /><path d="M398 200C440 176 452 160 462 144" stroke="#d3371b" strokeWidth="4" {...line} /><text x="440" y="126" fontSize="30" fontStyle="italic" fill="#d3371b" fontFamily="'Source Serif 4 Variable', serif">subtract 12</text>
      <g stroke="#1f8a4c" strokeWidth="6" {...line}><path d="M112 70l8 10 16-22M112 138l8 10 16-22" transform="translate(-6 0)" /></g>
    </>) },
  // Brand marks from one set of shapes, one being drawn.
  'ai-brand-assistant': { bg: ['#f0b429', '#a65a00'], draw: (
    <>
      <g transform="translate(320 178)"><circle r="128" fill="none" stroke="#3b1f00" strokeWidth="2" strokeDasharray="4 7" /><path d="M-170-96H170M-170 0H170M-170 96H170M-62-140V140" stroke="#3b1f00" strokeOpacity="0.4" strokeWidth="1.5" /><path d="M-62-96H22a48 48 0 0 1 0 96H-62Z" fill="#fff4d8" /><path d="M-62 0H30a48 48 0 0 1 0 96H-62Z" fill="#3b1f00" /><circle cx="24" cy="-48" r="17" fill="#f0b429" /><circle cx="32" cy="48" r="17" fill="#f0b429" /></g>
      <g fill="#3b1f00"><circle cx="84" cy="92" r="30" /><rect x="56" y="152" width="56" height="56" /><path d="M84 238l32 54H52Z" /></g><g fill="none" stroke="#fff4d8" strokeWidth="9"><circle cx="556" cy="92" r="26" /><rect x="532" y="156" width="48" height="48" /><path d="M556 242l28 48h-56Z" strokeLinejoin="round" /></g>
    </>) },
  // A storm seen from above, and the safe way out.
  'disaster-response-agent': { bg: ['#4a1210', '#140302'], draw: (
    <>
      <g transform="translate(236 180)" stroke="#ff7a5c" {...line}>{range(5).map((i) => <path key={i} d={`M${28 + i * 24} 0A${28 + i * 24} ${28 + i * 24} 0 1 1 ${-(28 + i * 24) * 0.6} ${-(28 + i * 24) * 0.8}`} strokeWidth={11 - i * 1.6} strokeOpacity={1 - i * 0.16} transform={`rotate(${i * 47})`} />)}<circle r="13" fill="#ffd2c7" stroke="none" /></g>
      <path d="M262 292C360 330 430 290 470 214" stroke="#fff" strokeWidth="6" strokeDasharray="2 13" {...line} />
      <g transform="translate(500 150)"><path d="M0-62L52-42V6C52 40 26 58 0 68C-26 58-52 40-52 6V-42Z" fill="#fff" /><path d="M0-30V34M-32 2H32" stroke="#c7321d" strokeWidth="15" strokeLinecap="round" /></g>
    </>) },
  // The pitch from above: the lines the ball could take, one chosen.
  cricxai: { bg: ['#1d5a2b', '#071a0c'], draw: (
    <>
      <ellipse cx="320" cy="180" rx="292" ry="164" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" /><ellipse cx="320" cy="180" rx="190" ry="108" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="8 8" />
      <rect x="166" y="138" width="308" height="84" rx="3" fill="#d9b777" /><path d="M200 138V222M440 138V222" stroke="#fff" strokeWidth="3" />
      {[160, 180, 200].map((y) => <circle key={y} cx="456" cy={y} r="5" fill="#5a3510" />)}{[160, 180, 200].map((y) => <circle key={`l${y}`} cx="184" cy={y} r="5" fill="#5a3510" />)}
      <g stroke="#5a3510" strokeOpacity="0.5" strokeWidth="3" strokeDasharray="4 7" {...line}><path d="M198 152L340 160L452 152M198 152L300 196L452 214" /></g>
      <path d="M198 152L408 188L454 181" stroke="#c4241c" strokeWidth="6" {...line} /><circle cx="408" cy="188" r="19" fill="none" stroke="#c4241c" strokeWidth="3" /><circle cx="454" cy="181" r="11" fill="#c4241c" /><path d="M447 175q7 6 14 12" stroke="#fff" strokeWidth="2" {...line} />
    </>) },
  // A crowd, with the ones about to walk out picked out.
  'customer-churn-xai': { bg: ['#3a2a5e', '#0e0919'], draw: (
    <>
      {range(32).map((i) => { const x = 82 + (i % 8) * 58; const y = 72 + Math.floor(i / 8) * 72; const go = [6, 12, 21, 27].includes(i); return <g key={i} transform={`translate(${x + (go ? 14 : 0)} ${y})`} fill={go ? '#ffb020' : '#8d7bc4'}><circle cy="-15" r="11" /><path d="M-18 24c0-34 36-34 36 0Z" /></g>; })}
      <path d="M560 40h52v290h-52" stroke="#fff" strokeWidth="6" {...line} /><path d="M560 40l-26 22v244l26 24Z" fill="#fff" fillOpacity="0.18" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><circle cx="546" cy="188" r="5" fill="#fff" />
    </>) },
  // A grid of numbers folding into a finished chart.
  'ai-business-analytics': { bg: ['#0f4c4a', '#041615'], draw: (
    <>
      <g transform="translate(60 74)">{range(30).map((i) => <rect key={i} x={(i % 5) * 42} y={Math.floor(i / 5) * 36} width="36" height="30" rx="3" fill={i < 5 ? '#5eead4' : '#d9fffa'} fillOpacity={i < 5 ? 1 : 0.18 + ((i * 7) % 5) * 0.1} />)}</g>
      <path d="M288 180H346M332 164l16 16-16 16" stroke="#5eead4" strokeWidth="7" {...line} />
      <rect x="376" y="42" width="204" height="276" rx="8" fill="#f5fffd" /><rect x="398" y="64" width="110" height="12" rx="6" fill="#0f4c4a" />{[44, 78, 60, 104, 92].map((h, i) => <rect key={i} x={400 + i * 33} y={208 - h} width="22" height={h} rx="3" fill={i === 3 ? '#f59e0b' : '#14a89a'} />)}<path d="M398 210H560" stroke="#0f4c4a" strokeWidth="3" />{range(4).map((i) => <rect key={i} x="398" y={230 + i * 18} width={[160, 142, 154, 86][i]} height="7" rx="3.5" fill="#a9c9c6" />)}
    </>) },
  // Job posts as a wall of cards, sorted into columns of skills.
  'job-market-tracker': { bg: ['#1f3a8a', '#070d24'], draw: (
    <>
      {[['Python', 8], ['SQL', 5], ['LLMs', 5], ['Cloud', 3], ['dbt', 2]].map(([t, n], c) => <g key={t} transform={`translate(${72 + c * 104} 0)`}>{range(n as number).map((i) => <rect key={i} x="0" y={284 - i * 32} width="82" height="26" rx="4" fill={c === 0 ? '#ffd84d' : '#a9c1ff'} fillOpacity={c === 0 ? 1 : 0.95 - c * 0.13} />)}<text x="41" y="338" textAnchor="middle" fontSize="19" fontWeight="600" fill="#fff">{t}</text></g>)}
    </>) },
  // A field of points with the shortest path burning through it.
  routecore: { bg: ['#5b1a5e', '#180419'], draw: (() => {
    const pts = range(40).map((i) => [52 + (i % 8) * 76 + Math.sin(i * 5.1) * 17, 52 + Math.floor(i / 8) * 64 + Math.cos(i * 3.7) * 15]);
    const path = [32, 25, 17, 18, 11, 12, 20, 13, 6, 7];
    return (
      <>
        <g stroke="#d78be0" strokeOpacity="0.32" strokeWidth="2">{pts.map(([x, y], i) => <g key={i}>{i % 8 < 7 && <path d={`M${x} ${y}L${pts[i + 1][0]} ${pts[i + 1][1]}`} />}{i < 32 && <path d={`M${x} ${y}L${pts[i + 8][0]} ${pts[i + 8][1]}`} />}</g>)}</g>
        <path d={`M${path.map((i) => pts[i].join(' ')).join('L')}`} stroke="#ffe14d" strokeWidth="8" {...line} />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={path.includes(i) ? 10 : 6} fill={path.includes(i) ? '#ffe14d' : '#d78be0'} />)}
      </>); })() },
  // An atlas plate: services as islands joined by routes.
  'system-design-atlas': { bg: ['#e8eef5', '#a9bfd8'], draw: (
    <>
      <g stroke="#1d4ed8" strokeOpacity="0.18">{range(16).map((i) => <path key={i} d={`M${i * 43} 0V360`} />)}{range(9).map((i) => <path key={`h${i}`} d={`M0 ${i * 43}H640`} />)}</g>
      <g stroke="#1d4ed8" strokeWidth="4" {...line}><path d="M144 180H254M386 156L470 92M386 204L470 268M320 124V72" /><path d="M530 122V238" strokeDasharray="3 9" /></g>
      {[[92, 180, 52, 38], [320, 180, 68, 56], [522, 84, 56, 36], [522, 276, 56, 36], [320, 48, 56, 26]].map(([x, y, w, h], i) => <rect key={i} x={x - w} y={y - h} width={w * 2} height={h * 2} rx="14" fill={i === 1 ? '#1d4ed8' : '#fff'} stroke="#1d4ed8" strokeWidth="4" />)}
      <g fontSize="20" fontWeight="650" textAnchor="middle"><text x="92" y="187" fill="#12307a">Riders</text><text x="320" y="187" fill="#fff">Matching</text><text x="522" y="91" fill="#12307a">Drivers</text><text x="522" y="283" fill="#12307a">Trips</text><text x="320" y="55" fill="#12307a">Maps</text></g>
    </>) },
  // A referral tree that pays upwards.
  refera: { bg: ['#0c5a3f', '#021a11'], draw: (
    <>
      <g stroke="#6ee7b7" strokeWidth="4" strokeOpacity="0.7" {...line}><path d="M320 84V130M320 130H170V176M320 130H470V176M170 218V244H100V272M170 244H240V272M470 218V244H400V272M470 244H540V272" /></g>
      {[[320, 62, 34], [170, 196, 27], [470, 196, 27], [100, 292, 21], [240, 292, 21], [400, 292, 21], [540, 292, 21]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill={i ? '#d1fae5' : '#ffd34d'} /><text x={x} y={y + r * 0.36} textAnchor="middle" fontSize={r * 1.05} fontWeight="700" fill="#0c5a3f">₹</text></g>)}
      <g stroke="#ffd34d" strokeWidth="5" {...line}><path d="M250 158V112M238 124l12-13 12 13M390 158V112M378 124l12-13 12 13" /></g>
    </>) },
  // A row of neighbourhood shops at dusk.
  'hyperlocal-marketplace': { bg: ['#f27a4b', '#7c1f3a'], draw: (
    <>
      <circle cx="500" cy="118" r="58" fill="#ffe2a8" />
      {[['#2f1b3a', '#ffd34d', 40], ['#43224a', '#7dd3c8', 220], ['#2f1b3a', '#ff9db0', 400]].map(([wall, cloth, x], i) => <g key={i} transform={`translate(${x} ${i === 1 ? 84 : 108})`}><rect width="172" height="260" fill={wall as string} /><rect x="16" y="24" width="140" height="26" rx="4" fill="#fff" fillOpacity="0.85" />{range(6).map((k) => <path key={k} d={`M${k * 28.7} 64h28.7v30a14.35 14.35 0 0 1-28.7 0Z`} fill={k % 2 ? '#fff' : (cloth as string)} />)}<rect x="18" y="122" width="78" height="66" rx="3" fill="#ffe2a8" /><rect x="110" y="122" width="44" height="100" rx="3" fill="#ffe2a8" fillOpacity="0.65" /></g>)}
      <rect y="318" width="640" height="42" fill="#1b0d22" />
      <g transform="translate(330 300)" stroke="#fff" strokeWidth="6" {...line}><circle cx="-34" cy="18" r="15" fill="#1b0d22" /><circle cx="42" cy="18" r="15" fill="#1b0d22" /><path d="M-34 18H12L30-24H44M42 18L32-20" /><rect x="-58" y="-34" width="42" height="34" rx="4" fill="#ffd34d" stroke="none" /></g>
    </>) },
  // Milk cans and the measure being poured.
  'dairy-collection-manager': { bg: ['#2a5d8f', '#0a1c30'], draw: (
    <>
      {[[150, 1], [320, 1.2], [490, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 316) scale(${s})`}><path d="M-52 0V-112Q-52-138-26-148V-172H26V-148Q52-138 52-112V0Z" fill="#dbe6ef" /><path d="M-52 0V-112Q-52-138-26-148V-172H-10V0Z" fill="#fff" fillOpacity="0.6" /><rect x="-34" y="-188" width="68" height="18" rx="6" fill="#9fb4c6" /><path d="M-52-34H52M-52-96H52" stroke="#9fb4c6" strokeWidth="4" /><path d="M-52-120c-22 4-22 34 0 38M52-120c22 4 22 34 0 38" stroke="#9fb4c6" strokeWidth="7" {...line} /></g>)}
      <rect y="314" width="640" height="46" fill="#081523" /><path d="M0 40Q80 12 160 40T320 40T480 40T640 40V0H0Z" fill="#fff" /><path d="M214 34v30a9 9 0 0 1-18 0V38M436 34v46a9 9 0 0 1-18 0V40" fill="#fff" />
    </>) },
};

export default function ProjectArt({ slug }: { slug: string }) {
  const a = ART[slug];
  if (!a) return null;
  return (
    <svg viewBox="0 0 640 360" className="art" aria-hidden style={{ fontFamily: 'var(--font-sans)' }}>
      <defs><radialGradient id={`art-${slug}`} cx="50%" cy="20%" r="95%"><stop offset="0%" stopColor={a.bg[0]} /><stop offset="100%" stopColor={a.bg[1]} /></radialGradient></defs>
      <rect width="640" height="360" fill={`url(#art-${slug})`} />
      {a.draw}
    </svg>
  );
}
