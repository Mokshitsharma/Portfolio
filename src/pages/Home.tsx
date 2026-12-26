import CinemaStory from '../components/home/CinemaStory';
import AboutMe from '../components/home/AboutMe';
import ResultsGate from '../components/home/ResultsGate';
import Doors from '../components/home/Doors';
import ProjectShow from '../components/home/ProjectShow';
import BackInTime from '../components/home/BackInTime';
import ProjectCall from '../components/home/ProjectCall';
import { Certifications, KnowMore, Skills, Social, Testimonials } from '../components/home/Sections';

// The home page as a cinematic walk (docs/redesign/DESIGN.md): the introduction, about me, the gate that closes over it and brings out four top results, the projects under the spotlights, the doors to each room of the portfolio, then experience and the rest. The assistant's orb sits on
// every page.

export default function Home() {
  return (
    <div className="home relative overflow-x-clip">
      <CinemaStory />
      <ResultsGate><AboutMe /></ResultsGate>
      <ProjectShow />
      <Doors />
      <BackInTime />
      <Certifications />
      <Skills />
      <Testimonials />
      <KnowMore />
      <ProjectCall />
      <Social />
    </div>
  );
}
