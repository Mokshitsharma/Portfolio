import CinemaStory from '../components/home/CinemaStory';
import AboutMe from '../components/home/AboutMe';
import ResultsGate from '../components/home/ResultsGate';
import ProjectShow from '../components/home/ProjectShow';
import BackInTime from '../components/home/BackInTime';
import Reviews from '../components/home/Reviews';
import SkillFloor from '../components/home/SkillFloor';
import { Certifications, Finale, KnowMore } from '../components/home/Sections';

// The home page as a cinematic walk (docs/redesign/DESIGN.md): the introduction, about me, the gate that closes over it and brings out four top results, the projects under the spotlights, then experience and the rest. The assistant's orb sits on
// every page.

export default function Home() {
  return (
    <div className="home relative overflow-x-clip">
      <CinemaStory />
      <ResultsGate><AboutMe /></ResultsGate>
      <ProjectShow />
      <div className="stage-room">
        <BackInTime />
        <Certifications />
        <SkillFloor />
        <Reviews />
        <KnowMore />
        <Finale />
      </div>
    </div>
  );
}
