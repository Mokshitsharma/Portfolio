import type { OrbMode } from '../components/NamanOrb';

// What Naman says as it follows a visitor around the site: short jokes that keep the page lively. They are written
// to be read as jokes. Any real figure in one is the figure on that project's own page.

export interface Remark { mode: OrbMode; text: string }
const say = (mode: OrbMode, text: string): Remark => ({ mode, text });

// The home page, by section id.
export const SECTION_SAYS: Record<string, Remark[]> = {
  about: [say('happy', 'Phew, long jump! Okay, story time.'), say('listening', 'He wrote this himself. I only fixed the commas.')],
  results: [say('happy', 'I guard this gate. Results only, no excuses.'), say('working', 'I counted these twice. On my zero fingers.')],
  doors: [say('thinking', 'Seven doors, no keys. Very secure.'), say('happy', 'Knock knock! Who’s there? Projects.')],
  'top-projects': [say('happy', 'Lights! Camera! Me first, obviously.'), say('speaking', 'I asked for a red carpet. He gave me a scroll bar.')],
  projects: [say('working', 'He says each one is “almost done”. Classic.')],
  'show-agents': [say('happy', 'My family! We never sleep.')],
  'show-voice': [say('speaking', 'I asked for 90% off. They hung up on me.')],
  'show-llm': [say('thinking', 'They read the terms and conditions. For fun.')],
  'show-ml': [say('thinking', 'I asked for tomorrow’s lottery number. No luck.')],
  'show-systems': [say('working', 'No AI here. Just a lot of chai.')],
  experience: [say('working', 'He built a whole marketplace. I was the emotional support.'), say('thinking', 'So much work, so little chai.')],
  certifications: [say('happy', 'I dust these frames every morning.')],
  skills: [say('thinking', 'My best skill? Bouncing.')],
  testimonials: [say('listening', 'Shh, someone is being nice about him.')],
  more: [say('speaking', 'You’re still scrolling? I like you.')],
  contact: [say('happy', 'Say hello! I’ll run and get him.'), say('listening', 'Don’t leave me alone with him. Hire him!')],
};

// Other pages, by path.
export const PAGE_SAYS: Record<string, Remark[]> = {
  '/projects': [say('happy', 'Welcome to the place where his sleep went.'), say('listening', 'Can’t choose? Close your eyes and click.')],
  '/experience': [say('working', 'Look at him, being all professional.')],
  '/skills': [say('thinking', 'He forgot to list “feeding Naman”.')],
  '/about': [say('speaking', 'The long version. Get some chai.')],
  '/achievements': [say('happy', 'Proud pet moment! Clap, please.')],
  '/roles': [say('thinking', 'Pick a role. He comes with a free pet.')],
  '/contact': [say('happy', 'Write to him! I’ll wag my imaginary tail.')],
};

export const PROJECT_SAYS: Record<string, Remark[]> = {
  naman: [say('happy', 'Hey, that’s me! Do I look good here?'), say('working', 'I apply for his jobs. He just drinks chai.')],
  settleai: [say('working', 'I tried to steal the money. The code said no.'), say('thinking', 'Fake receipt? Don’t even try it.')],
  'sensei-ai': [say('thinking', 'I asked it for tomorrow’s lottery number. No luck.'), say('speaking', 'Stocks go up, stocks go down. I just go up and down.')],
  voicedesk: [say('happy', 'I asked for 90% off. It hung up on me.'), say('speaking', 'It bargains better than your aunty. Almost.')],
  dociq: [say('thinking', 'It reads contracts so you don’t have to. Hero.'), say('happy', 'Finally, someone who reads the terms and conditions.')],
  cricxai: [say('happy', 'Howzat! Sorry, I get excited.'), say('thinking', 'Yorker or bouncer? I always duck.')],
  toolforge: [say('working', 'It builds tools for robots. My cousins love it.')],
  movigo: [say('working', 'Beep beep! Delivery coming through.'), say('happy', 'I asked for a ride. They said I’m not a parcel.')],
};

const ANY_PROJECT = [say('speaking', 'Too much to read? Tap me, I’ll tell you the short version.')];
const ANY_PAGE = [say('listening', 'I’m not lost. I’m exploring.')];

export function remarksFor(pathname: string, section: string): Remark[] {
  const slug = pathname.match(/^\/projects\/([a-z0-9-]+)/)?.[1];
  if (slug) return PROJECT_SAYS[slug] ?? ANY_PROJECT;
  if (pathname === '/') return SECTION_SAYS[section] ?? ANY_PAGE;
  return PAGE_SAYS[pathname.replace(/\/$/, '')] ?? ANY_PAGE;
}
