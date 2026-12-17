import React, { useState, useMemo, useEffect } from 'react';
import './App.css';
import './Contact.css';
import { projects, groups } from './data/projects';
import ProjectCard from './components/ProjectCard';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';
import Reveal from './components/Reveal';
import Typewriter from './components/Typewriter';
import ScrollUI from './components/ScrollUI';
import './Animations.css';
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

  const [activeSection, setActiveSection] = useState('');
  useEffect(() => {
    const ids = ['projects', 'contact'];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }),
      { rootMargin: '-40% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onTop = () => window.scrollY < 200 && setActiveSection('');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  return (
    <div className="App">
      <ParticleBackground />
      <ScrollUI topLabel={t.topLabel} />
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="navbar-title">{t.navTitle}</h1>
          <div className="navbar-links">
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>{t.navProjects}</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>{t.navContact}</a>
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
          <p className="hero-greeting">{t.heroGreeting}</p>
          <h2 className="hero-title">{t.heroTitle}</h2>
          <p className="hero-typed">
            <Typewriter words={t.heroWords} />
          </p>
          <p className="hero-description">{t.heroDescription}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">{t.heroCtaProjects}</a>
            <a href="#contact" className="btn btn-ghost">{t.heroCtaContact}</a>
          </div>
        </div>
        <a href="#projects" className="scroll-hint" aria-label={t.navProjects}>
          <span />
        </a>
      </header>

      <main>
        <section id="projects" className="projects-section">
          <div className="projects-container">
            <Reveal><h2 className="section-title">{t.projectsTitle}</h2></Reveal>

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

            <div className="project-grid" key={activeGroup}>
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, i) => (
                  <Reveal key={project.id} delay={(i % 3) * 100}>
                    <ProjectCard project={project} />
                  </Reveal>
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
