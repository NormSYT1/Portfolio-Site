import React, { useState, useMemo } from 'react';
import './App.css';
import './Contact.css';
import { projects, groups } from './data/projects';
import ProjectCard from './components/ProjectCard';
import Contact from './components/Contact';
import { LanguageProvider, useLanguage } from './LanguageContext';

function AppContent() {
  const { lang, setLang, t } = useLanguage();
  const [activeGroup, setActiveGroup] = useState('steam');

  const filteredProjects = useMemo(
    () =>
      projects
        .filter((p) => p.group === activeGroup)
        .sort((a, b) => b.year - a.year),
    [activeGroup]
  );

  return (
    <div className="App">
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="navbar-title">{t.navTitle}</h1>
          <div className="navbar-links">
            <a href="#projects">{t.navProjects}</a>
            <a href="#contact">{t.navContact}</a>
            <div className="lang-switch" role="group" aria-label={t.langAria}>
              {['tr', 'en'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`lang-btn ${lang === l ? 'active' : ''}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <div className="hero-emoji" aria-hidden="true">🚀</div>
          <h2 className="hero-title">{t.heroTitle}</h2>
          <p className="hero-description">{t.heroDescription}</p>
        </div>
      </header>

      <main>
        <section id="projects" className="projects-section">
          <div className="projects-container">
            <h2 className="section-title">{t.projectsTitle}</h2>

            <div className="section-buttons" role="group" aria-label={t.groupsAria}>
              {groups.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActiveGroup(g.id)}
                  aria-pressed={activeGroup === g.id}
                  className={`section-btn ${activeGroup === g.id ? 'active' : ''}`}
                >
                  {t.groups[g.id].label}
                </button>
              ))}
            </div>

            <p className="group-intro">{t.groups[activeGroup].intro}</p>

            <div className="project-grid">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))
              ) : (
                <div className="empty-state">
                  <p>{t.emptyGroup}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
