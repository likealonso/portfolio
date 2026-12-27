import React, { useEffect, useState } from 'react';

const projects = [
  {
    title: 'WDI Learns',
    image: '/img/portfolio/WDIlearns.png',
    description:
      'A quiz app covering the core units of a web development immersive course. Choose a subject, test yourself, review your score, and try again.',
    tech: 'MERN · JWT · Bootstrap',
    live: 'https://wdilearns.herokuapp.com/',
    github: 'https://github.com/likealonso/WDI-learns',
  },
  {
    title: 'Urban WDI',
    image: '/img/portfolio/UrbanWDI.png',
    description:
      'A full-stack, full-CRUD dictionary for JavaScript and Ruby on Rails terms, with plain-language definitions contributed by users.',
    tech: 'Ruby on Rails · Bootstrap',
    live: 'https://urbanwdi.herokuapp.com/',
    github: 'https://github.com/likealonso/urbanWDI',
  },
  {
    title: 'Connect Four',
    image: '/img/portfolio/connect4.png',
    description:
      "A polished browser version of the classic connect-the-dots game.",
    tech: 'JavaScript · jQuery · CSS',
    live: 'https://likealonso.github.io/WDI53-ConnectFour/',
    github: 'https://github.com/likealonso/WDI53-ConnectFour',
  },
  {
    title: 'Where The Party App?',
    image: '/img/portfolio/Wherethepartyapp.png',
    description:
      'A group project for discovering nightlife nearby, saving bars and restaurants, and sharing an itinerary with friends.',
    tech: 'Node.js · Express · MongoDB · Yelp API',
    live: 'https://wtpa.herokuapp.com/',
    github: 'https://github.com/likealonso/WTPA',
  },
  {
    title: "Who's That Pokemon?",
    image: '/img/portfolio/whos-that-pokemon.png',
    description:
      'Guess the silhouette of a Pokemon, then reveal the answer using data fetched from the Pokemon API.',
    tech: 'React · JavaScript · Bootstrap',
    live: 'https://who-that-pokemon.herokuapp.com/',
    github: 'https://github.com/likealonso/whos-that-pokemon',
  },
  {
    title: 'React Mastermind',
    image: '/img/portfolio/reactmastermind.png',
    description:
      'The code-breaking board game, reimagined as a single-player React application.',
    tech: 'React · JavaScript · Bootstrap',
    github: 'https://github.com/likealonso/react-mastermind',
  },
];

function Icon({ name }) {
  const icons = {
    github: <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.02-1.9-2.78.62-3.37-1.2-3.37-1.2-.46-1.17-1.11-1.48-1.11-1.48-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />,
    linkedin: <path d="M5.2 8.4H1.8V22h3.4V8.4ZM3.5 2A2 2 0 1 0 3.5 6 2 2 0 0 0 3.5 2Zm6.3 6.4H6.5V22h3.3v-7.1c0-3.8 4.9-4.1 4.9 0V22h3.3v-8.1c0-6.4-7.2-6.2-8.2-3V8.4Z" />,
    twitter: <path d="M22 5.9c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.7-2.2c-.8.5-1.6.8-2.5 1A4 4 0 0 0 11 9c0 .3 0 .6.1.9A11.3 11.3 0 0 1 2.9 5.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 3.9c-.6.2-1.2.2-1.8.1a4 4 0 0 0 3.7 2.7A8 8 0 0 1 2 19c-.3 0-.7 0-1-.1A11.3 11.3 0 0 0 7.1 21c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2-2.1Z" />,
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {icons[name]}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu}>
          Alonso Tacanga
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Toggle menu</span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`} id="nav-links">
          <a href="#portfolio" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="top">
          <div className="hero-content">
            <p className="eyebrow">Los Angeles-based web developer</p>
            <h1>Building useful products for the web.</h1>
            <p className="hero-copy">
              JavaScript, React, Node.js, Ruby on Rails, and a journalist&apos;s instinct
              for clear communication.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#portfolio">View my work</a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
          </div>
          <img
            className="portrait"
            src="/img/portfolio/alonso_headshot.jpg"
            alt="Alonso Tacanga"
          />
        </section>

        <section className="portfolio-section" id="portfolio">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <button
                className="project-card"
                type="button"
                key={project.title}
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title}`}
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt="" />
                  <span>View project</span>
                </div>
                <div className="project-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.tech}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About me</p>
            <h2>From the newsroom to the browser.</h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m a web developer working with HTML, CSS, JavaScript, MongoDB,
              Express, React, Node.js, Ruby on Rails, and other technologies.
              Before software, I was a newspaper editor and reporter and later a
              designer for a large company of daily newspapers in Austin, Texas.
            </p>
            <p>
              Journalism taught me how people get their news and do nearly
              everything else: through phones and laptops. Today I bring that
              audience-first perspective to thoughtful, accessible web products.
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s work together.</h2>
          <a className="email-link" href="mailto:alonso.tacanga@gmail.com">
            alonso.tacanga@gmail.com
          </a>
        </section>
      </main>

      <footer>
        <div>
          <p className="footer-title">Location</p>
          <p>Los Angeles, CA</p>
        </div>
        <div className="social-links" aria-label="Social links">
          <a href="https://github.com/likealonso" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" />
          </a>
          <a href="https://twitter.com/alonsotacanga" target="_blank" rel="noreferrer" aria-label="Twitter">
            <Icon name="twitter" />
          </a>
          <a href="https://www.linkedin.com/in/alonsotacanga/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
        </div>
        <p className="footer-note">A former journalist who likes dogs, sports, and weather above 70 degrees.</p>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null);
        }}>
          <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project">
              ×
            </button>
            <img src={selectedProject.image} alt="" />
            <div className="modal-copy">
              <p className="eyebrow">{selectedProject.tech}</p>
              <h2 id="modal-title">{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <div className="modal-links">
                {selectedProject.live && (
                  <a className="button button-primary" href={selectedProject.live} target="_blank" rel="noreferrer">
                    Visit app
                  </a>
                )}
                {selectedProject.github && (
                  <a className="button button-secondary" href={selectedProject.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default App;
