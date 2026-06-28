import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Projects } from './components/Projects';
import { PersonalProjects } from './components/PersonalProjects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

export function App() {
  return (
    <div className="atelier">
      <Nav />
      <Hero />
      <About />
      <Work />
      <Projects />
      <PersonalProjects />
      <Skills />
      <Contact />
    </div>
  );
}
