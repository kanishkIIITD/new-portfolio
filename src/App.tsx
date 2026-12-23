import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolio';
import type { Project } from './types/portfolio';
import { scrollToSection } from './utils/scroll';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <button
        type="button"
        onClick={() => scrollToSection('projects')}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-solid focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to projects
      </button>

      <Header profile={portfolioData.profile} />

      <main>
        <Hero profile={portfolioData.profile} />

        <ProjectsSection
          featuredProjects={portfolioData.featuredProjects}
          sideExperiments={portfolioData.sideExperiments}
          onSelectProject={setSelectedProject}
        />

        <ExperienceSection
          experience={portfolioData.experience}
          education={portfolioData.education}
        />

        <SkillsSection
          skillGroups={portfolioData.skillGroups}
          foundations={portfolioData.foundations}
        />

        <ContactFooter profile={portfolioData.profile} />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
