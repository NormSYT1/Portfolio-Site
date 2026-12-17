import React, { useState, useMemo } from 'react';
import './App.css';
import './Contact.css';
import { projects, groups } from './data/projects';
import ProjectCard from './components/ProjectCard';
import Contact from './components/Contact';

function App() {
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
          <h1 className="navbar-title">Personal Portfolio</h1>
          <div className="navbar-links">
            <a href="#projects">Projeler</a>
            <a href="#contact">İletişim</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <div className="hero-emoji" aria-hidden="true">🚀</div>
          <h2 className="hero-title">Oyun &amp; Yazılım Geliştirici</h2>
          <p className="hero-description">
            Unity, ASP.NET Core/MVC, React ile oyunlar ve uygulamalar oluşturuyorum.
          </p>
        </div>
      </header>

      <main>
        <section id="projects" className="projects-section">
          <div className="projects-container">
            <h2 className="section-title">Projeler</h2>

            <div className="section-buttons" role="group" aria-label="Proje grupları">
              {groups.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActiveGroup(g.id)}
                  aria-pressed={activeGroup === g.id}
                  className={`section-btn ${activeGroup === g.id ? 'active' : ''}`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <p className="group-intro">
              {groups.find((g) => g.id === activeGroup).intro}
            </p>

            <div className="project-grid">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))
              ) : (
                <div className="empty-state">
                  <p>Bu kategoride proje bulunmuyor.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer">
        <p>JS/REACT kullanılarak yapılmıştır</p>
      </footer>
    </div>
  );
}

export default App;
