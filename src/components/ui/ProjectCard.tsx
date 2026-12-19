'use client';

import { Project } from '@/lib/projects';
import ProjectCard3D from '@/components/three/ProjectCard3D';
import { GitHubIcon, ExternalLinkIcon } from '@/components/ui/Icons';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <ProjectCard3D className="project-card">
      <div className="project-card__image">
        {/* Placeholder gradient for project image */}
        <div className={`project-card__image-placeholder project-card__image-placeholder--${index % 4}`}>
          {['🚀', '🛒', '☁️', '💬'][index % 4]}
        </div>
        <div className="project-card__overlay"></div>
        {project.featured && (
          <span className="project-card__featured">Featured</span>
        )}
      </div>
      
      <div className="project-card__content">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        
        <div className="project-card__tech">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="project-card__tech-tag">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="project-card__tech-tag">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
        
        <div className="project-card__actions">
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="project-card__link"
          >
            <GitHubIcon size={18} />
            GitHub
          </a>
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <ExternalLinkIcon size={18} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </ProjectCard3D>
  );
}
