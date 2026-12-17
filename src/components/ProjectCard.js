import React, { useRef } from 'react';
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

  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      className="project-card"
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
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
