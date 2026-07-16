import { useEffect } from 'react';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    // Scroll reveal logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    // Use MutationObserver to catch dynamically added elements like projects
    const mutationObserver = new MutationObserver((mutations) => {
      const revealElements = document.querySelectorAll('.reveal-up:not(.is-observed), .reveal-text:not(.is-observed)');
      revealElements.forEach(el => {
        el.classList.add('is-observed');
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Loader logic
    const loader = document.getElementById('loader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('is-hidden');
      }, 1500);
    }

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="loader" id="loader" aria-hidden="true">
        <div className="loader__bar" id="loaderBar"></div>
        <div className="loader__text" id="loaderText">Loading</div>
      </div>

      <Cursor />

      <nav className="nav" id="nav">
        <div className="nav__logo">
          <span className="nav__initials">SM</span>
        </div>
        <div className="nav__links">
          <a href="#about" className="nav__link" data-text="About">About</a>
          <a href="#work" className="nav__link" data-text="Work">Work</a>
          <a href="#skills" className="nav__link" data-text="Skills">Skills</a>
          <a href="#contact" className="nav__link" data-text="Contact">Contact</a>
        </div>
        <div className="nav__status">
          <span className="nav__dot"></span>
          <span>Available for work</span>
        </div>
      </nav>

      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />

      <footer className="footer">
        <div className="footer__left">
          © 2024 Shruti Mandwariya
        </div>
        <div className="footer__center">
          Designed &amp; built with intention.
        </div>
        <div className="footer__right">
          Mumbai, IST
        </div>
      </footer>
    </>
  );
}

export default App;
