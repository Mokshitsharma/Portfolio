import { Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="page-head min-h-screen">
      <div className="spot-lights" aria-hidden><i className="beam beam-l" /></div>
      <div className="shell relative grid gap-14 pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h1 id="contact-title" className="stage-title">Write to me</h1>
          <p className="lede mt-6 font-sans text-slate">Email is the fastest way to reach me. The form sends the same email.</p>
          <a href={`mailto:${profile.email}`} className="headline mt-10 inline-block break-words text-[clamp(1.35rem,2.4vw,1.9rem)] text-brass no-underline hover:underline">
            {profile.email}
          </a>
          <ul className="ui mt-8 space-y-3">
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-charcoal"><Linkedin size={18} aria-hidden /><span className="link">LinkedIn</span><span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-charcoal"><Github size={18} aria-hidden /><span className="link">GitHub</span><span className="sr-only"> (opens in a new tab)</span></a></li>
            <li className="label pt-2 text-slate">{profile.location}</li>
          </ul>
        </div>
        <div className="self-start sheet p-6 text-charcoal md:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
