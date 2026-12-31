import { Link } from 'react-router-dom';
import { education } from '../../data/profile';

// The About section of the first version of this site, with today's facts: one line that sums me up, then the story.

export default function AboutMe() {
  return (
    <section id="about" data-section="about" aria-labelledby="about-title" className="border-t border-seam bg-limestone py-24 md:py-28">
      <div className="shell">
        <h2 id="about-title" className="cine-h2 text-center">About me</h2>
        <div className="about-card">
          <p className="about-lead">“I build AI agents that do real work, safely.”</p>
          <div className="mt-8 space-y-6 text-[1.125rem] leading-[1.75] text-charcoal/80 md:text-[1.25rem]">
            <p>
              I’m <strong>Mokshit Sharma</strong>, an <strong>AI engineer</strong> from Indore, now at Astrapse Labs. Before that I was
              the founding engineer at Movigo, where I built a delivery marketplace from zero: the backend, the driver and
              retailer apps, and the AI that ran on top.
            </p>
            <p>
              The company reported <strong>about 3x order growth</strong>, and cancelled bookings
              falling from 40% to <strong>12%</strong>. My voice agent took more than 1,200 calls and resolved{' '}
              <strong>81% of them</strong> without a person. Earlier, at Kangaroo Software, I built machine learning models and
              chatbots for more than 12 clients, whose sales rose 18% on average.
            </p>
            <p>
              Today I work mostly on AI agents, language models and voice. My second strength is software engineering: Java, data structures,
              system design and backends. I’m also in the fourth year of an integrated B.Tech and
              M.Tech in AI and Data Science at Devi Ahilya Vishwavidyalaya, with a {education.grade}.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/experience" className="pill pill-solid">See my experience</Link>
            <Link to="/about" className="pill">More about me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
