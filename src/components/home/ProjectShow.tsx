import { Link } from 'react-router-dom';
import { Bot, BrainCircuit, Layers, MessagesSquare, Mic } from 'lucide-react';
import { projects } from '../../data/projects';
import { showcase, topActs } from '../../data/showcase';
import Spotlight from './Spotlight';

// The projects part of the home page: five top projects under the spotlights, a title screen with the five
// categories, then one show per category.

const ICONS = { agents: Bot, voice: Mic, llm: MessagesSquare, ml: BrainCircuit, systems: Layers } as const;

export default function ProjectShow() {
  return (
    <div className="show">
      <Spotlight id="top-projects" section="top-projects" title="My top projects" acts={topActs} opening />
      <section id="projects" data-section="projects" aria-labelledby="projects-title" className="show-title">
        <div className="shell">
          <h2 id="projects-title">Projects</h2>
          <div className="show-intro">
            <p>Things I built because I wanted them to exist. Pick a group, or keep scrolling.</p>
            <a href="https://github.com/Mokshitsharma" target="_blank" rel="noopener noreferrer" className="show-git">View all on GitHub</a>
          </div>
          <ul className="show-tiles">
            {showcase.map((c) => {
              const Icon = ICONS[c.id as keyof typeof ICONS];
              return (
                <li key={c.id}>
                  <a href={`#show-${c.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`show-${c.id}`)?.scrollIntoView(); }}>
                    <Icon aria-hidden size={26} strokeWidth={1.6} />
                    <strong>{c.title}</strong>
                    <span>{c.note}</span>
                    <small>{c.acts.length} projects</small>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      {showcase.map((c) => <Spotlight key={c.id} id={`show-${c.id}`} section={`show-${c.id}`} title={c.title} acts={c.acts} list />)}
      <div className="show-end"><Link to="/projects" className="pill pill-solid">See all {projects.length} projects</Link></div>
    </div>
  );
}
