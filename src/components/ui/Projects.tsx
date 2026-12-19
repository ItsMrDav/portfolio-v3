'use client';

import { projects } from '@/lib/projects';
import ProjectCard from './ProjectCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Projects() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="projects" className="projects">
      <div className="projects__container">
        <div 
          ref={headerRef}
          className={`projects__header scroll-reveal scroll-reveal--fade-up ${headerVisible ? 'visible' : ''}`}
        >
          <span className="projects__label">Featured Work</span>
        </div>
        
        <div 
          ref={gridRef}
          className={`projects__grid scroll-reveal-stagger ${gridVisible ? 'visible' : ''}`}
        >
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
