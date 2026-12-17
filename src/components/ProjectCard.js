import React from 'react';
import { useLanguage } from '../LanguageContext';
import { projectDescriptionsEn } from '../data/i18n';

function ProjectCard({ project }) {
  const { lang, t } = useLanguage();
  const description =
    lang === 'en'
      ? projectDescriptionsEn[project.id] || project.description
      : project.description;
  const role = project.role
    .split(', ')
    .map((r) => t.roles[r] || r)
    .join(', ');

  return (
    <article className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={project.title}
          width="960"
          height="540"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-content">
        <div className="project-header">
          <div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-role">{role}</p>
          </div>
          <span className="project-year">{project.year}</span>
        </div>

        <p className="project-description">{description}</p>

        <ul className="technologies">
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
        </ul>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          {t.projectLink}
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
