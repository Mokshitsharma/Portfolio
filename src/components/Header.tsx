import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Clock, House, Mail, Trophy, User } from 'lucide-react';
import { profile } from '../data/profile';
import { openAssistant } from '../agent/bus';
import { ASSISTANT } from '../agent/config';

export const nav = [
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/about', label: 'About' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

// Three balls, for the skills floor.
const Balls = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="7" cy="17" r="4" /><circle cx="17" cy="17" r="4" /><circle cx="12" cy="8" r="4" /></svg>
);
const icons = [Briefcase, Clock, Balls, User, Trophy, Mail];
const items = [{ to: '/', label: 'Home', Icon: House }, ...nav.map((n, i) => ({ ...n, Icon: icons[i] }))];

// On the home page the navigation follows the scroll: the section being read lights the page it belongs to.
const SECTIONS: [string, string][] = [
  ['about', '/about'], ['top-projects', '/projects'], ['projects', '/projects'], ['experience', '/experience'],
  ['certifications', '/achievements'], ['skills', '/skills'], ['testimonials', '/about'], ['more', '/about'], ['contact', '/contact'],
];

function useWhere(pathname: string) {
  const [section, setSection] = useState('/');
  useEffect(() => {
    if (pathname !== '/') return;
    let raf = 0;
    const read = () => {
      raf = 0;
      let at = '/';
      for (const [id, to] of SECTIONS) {
        // The project stage waits behind the gate, so it counts only once the gate has risen.
        const line = window.innerHeight * (id === 'top-projects' ? 0 : 0.5);
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < line) at = to;
      }
      setSection(at);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
  }, [pathname]);
  return pathname === '/' ? section : items.slice(1).find((n) => pathname.startsWith(n.to))?.to;
}

const slugOf = (to: string) => (to === '/' ? 'home' : to.slice(1));

// The name sits at the top of the page and scrolls away with it. On a computer one Menu button stays in the corner and
// opens a black screen with the pages set huge, each with a picture of itself. A phone has tabs along the bottom instead.
export default function Header() {
  const { pathname } = useLocation();
  const where = useWhere(pathname);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState('/');

  const show = () => { setSeen(where ?? '/'); setOpen(true); menu.current?.showModal(); };
  // The dark screen shrinks back into the button before the dialog really closes.
  const hide = () => {
    const el = menu.current;
    if (!el?.open || el.dataset.closing !== undefined) return;
    const done = () => { delete el.dataset.closing; el.close(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    el.dataset.closing = '';
    window.setTimeout(done, 380);
  };
  useEffect(() => { if (menu.current?.open) { delete menu.current.dataset.closing; menu.current.close(); } }, [pathname]);

  const go = (to: string) => (e: MouseEvent) => {
    if (to !== pathname || e.ctrlKey || e.metaKey || e.shiftKey) return;
    hide();
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <header className="top-name"><Link to="/">{profile.name}</Link></header>
      <button type="button" className="menu-open" aria-haspopup="dialog" onClick={show}>Menu<i aria-hidden /></button>

      <dialog ref={menu} className="site-menu" aria-label="Menu" onCancel={(e) => { e.preventDefault(); hide(); }} onClose={() => setOpen(false)}>
        <button type="button" className="menu-open is-close" onClick={hide}>Close<i aria-hidden /></button>
        <nav aria-label="All pages">
          <ul>
            {items.map(({ to, label }) => (
              <li key={to}><Link to={to} data-lit={to === seen || undefined} aria-current={pathname === to ? 'page' : undefined} onClick={go(to)} onPointerEnter={() => setSeen(to)} onFocus={() => setSeen(to)}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="menu-side">
          <div className="spot-frame menu-pic" aria-hidden>
            {open && items.map(({ to }) => <img key={to} src={`/images/pages/${slugOf(to)}.webp`} alt="" width={960} height={540} data-on={to === seen || undefined} />)}
          </div>
          <div className="menu-foot">
            <button type="button" onClick={() => { hide(); window.setTimeout(() => openAssistant(), 400); }}>{ASSISTANT.open}</button>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
      </dialog>

      <nav aria-label="Main" className="tabs">
        <ul>
          {/* Six tabs are what fits; Achievements is in the footer and on the home page. */}
          {items.filter((n) => n.to !== '/achievements').map(({ to, label, Icon }) => (
            <li key={to}><Link to={to} data-lit={to === where || undefined} aria-current={pathname === to ? 'page' : undefined} onClick={go(to)}><Icon aria-hidden /><span>{label}</span></Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
