import type { OrbMode } from '../components/NamanOrb';

// What Naman says as it follows a visitor around the site. Days and saved changes are counted from each project's
// git history (26 Dec 2026); the other figures are the ones on the project's own page.

export interface Remark { mode: OrbMode; text: string }
const say = (mode: OrbMode, text: string): Remark => ({ mode, text });

// The home page, by section id.
export const SECTION_SAYS: Record<string, Remark[]> = {
  about: [say('happy', 'Made it down here! This is his story in one minute.'), say('listening', 'Want more detail? Tap me and ask.')],
  doors: [say('thinking', 'Seven doors. I would start with Projects.'), say('happy', 'Knock knock! Pick any door.')],
  projects: [say('working', 'He saved 326 changes on me alone, over 31 days.'), say('speaking', 'Pick an area, then a project. I will wait here.')],
  experience: [say('working', 'April to November 2026: a whole marketplace, from zero.'), say('speaking', 'His voice agent took over 1,200 calls. I am a little jealous.')],
  certifications: [say('happy', 'I dusted these frames myself.')],
  skills: [say('thinking', 'He uses these every day. I am made of a few of them.')],
  testimonials: [say('listening', 'Shh, let us read this one.')],
  more: [say('speaking', 'Now you are getting to know the person.')],
  contact: [say('happy', 'Go on, say hello. He would love to hear from you.')],
};

// Other pages, by path.
export const PAGE_SAYS: Record<string, Remark[]> = {
  '/projects': [say('happy', 'So many projects! The first few are his favourites.'), say('listening', 'Not sure which one? Tap me and ask.')],
  '/experience': [say('working', 'Internships first, then founding engineer. Quite a climb.')],
  '/skills': [say('thinking', 'Every skill here links to a project that uses it.')],
  '/about': [say('speaking', 'This is the longer version of his story.')],
  '/achievements': [say('happy', 'Proud pet moment!')],
  '/roles': [say('thinking', 'Hiring for one of these? Open it, it was written for you.')],
  '/contact': [say('happy', 'Write to him. I will carry the message.')],
};

export const PROJECT_SAYS: Record<string, Remark[]> = {
  naman: [say('happy', 'Hey, this page is about me!'), say('working', '326 saved changes over 31 days, and 1,650 tests keep me honest.')],
  settleai: [say('working', 'He worked on this on 11 different days and wrote 551 tests for it.'), say('thinking', 'The AI can suggest a payout. Only code can approve it.')],
  'sensei-ai': [say('working', '176 saved changes over 27 days went into this one.'), say('speaking', 'It scores its own calls every trading day.')],
  voicedesk: [say('working', '14 days of work and 99 saved changes, just to teach it to bargain.'), say('happy', 'A million practice bargains, and never below the floor price.')],
  dociq: [say('working', 'He came back to this one on 13 different days.'), say('speaking', 'It shows you the page every answer came from.')],
  cricxai: [say('working', '1.36 million real balls went into this. I counted. Slowly.'), say('thinking', 'Yorker or bouncer? It tells you why.')],
  toolforge: [say('working', '327 tests for this one. He likes to be sure.'), say('speaking', 'It read all 18 real API specs he gave it.')],
  movigo: [say('working', 'Backend, two apps and the AI on top, all built from zero.'), say('happy', 'Both apps are live. You can install them today.')],
};

const ANY_PROJECT = [say('speaking', 'Want the short version of this project? Tap me.')];
const ANY_PAGE = [say('listening', 'I am right here if you have a question.')];

export function remarksFor(pathname: string, section: string): Remark[] {
  const slug = pathname.match(/^\/projects\/([a-z0-9-]+)/)?.[1];
  if (slug) return PROJECT_SAYS[slug] ?? ANY_PROJECT;
  if (pathname === '/') return SECTION_SAYS[section] ?? ANY_PAGE;
  return PAGE_SAYS[pathname.replace(/\/$/, '')] ?? ANY_PAGE;
}
