const { useState, useEffect } = React;

function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const cursorTrail = document.getElementById('cursorTrail');
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId;
    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      if (cursorTrail) {
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
      }
      animationFrameId = requestAnimationFrame(animateTrail);
    };
    animateTrail();

    const hoverTargets = 'a, button, [role="button"], .project__expand-trigger, .tag, .social-link';
    const textTargets = 'p, h1, h2, h3';

    const onMouseEnterHover = () => document.body.classList.add('cursor--hover');
    const onMouseLeaveHover = () => document.body.classList.remove('cursor--hover');
    const onMouseEnterText = () => document.body.classList.add('cursor--text');
    const onMouseLeaveText = () => document.body.classList.remove('cursor--text');

    const addListeners = () => {
      document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterHover);
        el.addEventListener('mouseleave', onMouseLeaveHover);
      });
      document.querySelectorAll(textTargets).forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterText);
        el.addEventListener('mouseleave', onMouseLeaveText);
      });
    };

    setTimeout(addListeners, 500);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      document.querySelectorAll(hoverTargets).forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterHover);
        el.removeEventListener('mouseleave', onMouseLeaveHover);
      });
      document.querySelectorAll(textTargets).forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterText);
        el.removeEventListener('mouseleave', onMouseLeaveText);
      });
    };
  }, []);

  return (
    <React.Fragment>
      <div className="cursor" id="cursor"></div>
      <div className="cursor-trail" id="cursorTrail"></div>
    </React.Fragment>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
      <div className="hero__orb hero__orb--2" aria-hidden="true"></div>
      <div className="hero__orb hero__orb--3" aria-hidden="true"></div>
      <div className="hero__issue" aria-hidden="true">№01</div>
      <div className="hero__grid">
        <div className="hero__name-block">
          <p className="hero__overline">UI/UX Designer &amp; Visual Experience Strategist</p>
          <h1 className="hero__name">
            <span className="hero__name-first reveal-text" id="scramble-first">Shruti</span>
            <em className="hero__name-last reveal-text" id="scramble-last">Mandwariya.</em>
          </h1>
        </div>
        <div className="hero__statement-block">
          <div className="hero__statement-wrap">
            <p className="hero__statement reveal-up">"Good design doesn't make you think — it makes you feel at home."</p>
            <div className="hero__meta reveal-up">
              <span>Based in</span>
              <strong>Mumbai, India</strong>
            </div>
          </div>
          <div className="hero__scroll-hint" aria-hidden="true">
            <div className="hero__scroll-line"></div>
            <span>Scroll</span>
          </div>
        </div>
      </div>
      <div className="hero__ruled-line hero__ruled-line--1" aria-hidden="true"></div>
      <div className="hero__ruled-line hero__ruled-line--2" aria-hidden="true"></div>
      <div className="hero__year" aria-hidden="true">2024</div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about__label section-label reveal-up">§ About</div>
      <div className="about__grid">
        <div className="about__accent-word reveal-up" aria-hidden="true">WHO</div>
        <div className="about__bio reveal-up">
          <p className="about__bio-lead">Hi — I'm a designer who believes that the best interface is the one that <em>disappears</em>.</p>
          <p className="about__bio-body">Currently studying Computer Science at FCRIT (Fr. Conceicao Rodrigues Institute of Technology) with a deep focus on Human-Computer Interaction, I design digital experiences that are intuitive, accessible, and quietly beautiful. My process starts with empathy — I believe you can't design what you haven't understood.</p>
          <p className="about__bio-body">Right now I'm drawn to the intersection of motion design and accessibility — how animation can guide without distracting, and how visual hierarchy can do the work of ten tooltips. When I'm not in Figma, I'm studying design systems, documenting user journeys, or obsessing over kerning.</p>
        </div>
        <div className="about__stats reveal-up">
          <div className="about__stat">
            <span className="about__stat-num">40+</span>
            <span className="about__stat-label">User interviews<br/>conducted</span>
          </div>
          <div className="about__stat">
            <span className="about__stat-num">08</span>
            <span className="about__stat-label">End-to-end<br/>UX case studies</span>
          </div>
          <div className="about__stat">
            <span className="about__stat-num">∞</span>
            <span className="about__stat-label">Sticky notes<br/>used in research</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => setError('Failed to load projects.'));
  }, []);

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  return (
    <section className="work" id="work">
      <div className="work__header">
        <div className="section-label reveal-up">§ Selected Work</div>
        <p className="work__count reveal-up">— {projects.length < 10 ? `0${projects.length}` : projects.length} projects</p>
      </div>
      {error && <p style={{ color: 'var(--vermillion)' }}>{error}</p>}
      {projects.map((project) => {
        const isExpanded = expandedId === project.id;
        return (
          <article key={project.id} className={`project project--${project.theme}`} id={project.id} data-index={project.number}>
            <div className="project__meta">
              <span className="project__number">{project.number}</span>
              <span className="project__year">{project.year}</span>
            </div>
            <div className="project__content">
              <div className="project__top">
                <h2 className="project__title reveal-up" data-text={project.title}>{project.title}</h2>
                <div className="project__tags">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
              <div className="project__body">
                <p className="project__desc reveal-up">{project.desc}</p>
                <div className="project__expand-trigger" aria-expanded={isExpanded} role="button" tabIndex="0" onClick={() => toggleExpand(project.id)}>
                  <span className="project__expand-text">Read case study</span>
                  <span className="project__expand-icon">+</span>
                </div>
                <div className={`project__case-study ${isExpanded ? 'is-open' : ''}`} aria-hidden={!isExpanded}>
                  <div className="case-study__grid">
                    <div className="case-study__col">
                      <h3 className="case-study__heading">Discovery</h3>
                      <p>{project.caseStudy.discovery}</p>
                    </div>
                    <div className="case-study__col">
                      <h3 className="case-study__heading">Design Process</h3>
                      <p>{project.caseStudy.designProcess}</p>
                    </div>
                    <div className="case-study__col">
                      <h3 className="case-study__heading">Outcome</h3>
                      <p>{project.caseStudy.outcome}</p>
                    </div>
                  </div>
                  <div className="case-study__links">
                    {project.caseStudy.links.map((link, idx) => (
                      <a key={idx} href={link.url} className={`case-link ${link.ghost ? 'case-link--ghost' : ''}`} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className={`project__accent project__accent--${project.number}`} aria-hidden="true"></div>
          </article>
        );
      })}
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-label reveal-up">§ Tools &amp; Craft</div>
      <div className="skills__masthead">
        <p className="skills__intro reveal-up">Design is not just how it looks. Here's my craft and toolkit:</p>
      </div>
      <div className="skills__grid">
        <div className="skills__col reveal-up">
          <h3 className="skills__col-heading">Design Tools</h3>
          <ul className="skills__list">
            <li className="skills__item">Figma <span className="skills__bar"><span className="skills__bar-fill" data-pct="95" style={{width: '95%'}}></span></span></li>
            <li className="skills__item">Adobe XD <span className="skills__bar"><span className="skills__bar-fill" data-pct="80" style={{width: '80%'}}></span></span></li>
            <li className="skills__item">Illustrator <span className="skills__bar"><span className="skills__bar-fill" data-pct="75" style={{width: '75%'}}></span></span></li>
            <li className="skills__item">Photoshop <span className="skills__bar"><span className="skills__bar-fill" data-pct="70" style={{width: '70%'}}></span></span></li>
            <li className="skills__item">Principle / Framer <span className="skills__bar"><span className="skills__bar-fill" data-pct="65" style={{width: '65%'}}></span></span></li>
          </ul>
        </div>
        <div className="skills__col reveal-up">
          <h3 className="skills__col-heading">Research &amp; Methods</h3>
          <ul className="skills__list">
            <li className="skills__item">User Interviews <span className="skills__bar"><span className="skills__bar-fill" data-pct="92" style={{width: '92%'}}></span></span></li>
            <li className="skills__item">Usability Testing <span className="skills__bar"><span className="skills__bar-fill" data-pct="88" style={{width: '88%'}}></span></span></li>
            <li className="skills__item">Card Sorting / IA <span className="skills__bar"><span className="skills__bar-fill" data-pct="82" style={{width: '82%'}}></span></span></li>
            <li className="skills__item">Journey Mapping <span className="skills__bar"><span className="skills__bar-fill" data-pct="85" style={{width: '85%'}}></span></span></li>
            <li className="skills__item">Heuristic Eval. <span className="skills__bar"><span className="skills__bar-fill" data-pct="78" style={{width: '78%'}}></span></span></li>
          </ul>
        </div>
        <div className="skills__col reveal-up">
          <h3 className="skills__col-heading">Craft &amp; Principles</h3>
          <ul className="skills__list">
            <li className="skills__item">Design Systems <span className="skills__bar"><span className="skills__bar-fill" data-pct="88" style={{width: '88%'}}></span></span></li>
            <li className="skills__item">Interaction Design <span className="skills__bar"><span className="skills__bar-fill" data-pct="90" style={{width: '90%'}}></span></span></li>
            <li className="skills__item">Accessibility (WCAG) <span className="skills__bar"><span className="skills__bar-fill" data-pct="80" style={{width: '80%'}}></span></span></li>
            <li className="skills__item">Motion &amp; Micro-anim. <span className="skills__bar"><span className="skills__bar-fill" data-pct="75" style={{width: '75%'}}></span></span></li>
            <li className="skills__item">Typography / Grid <span className="skills__bar"><span className="skills__bar-fill" data-pct="85" style={{width: '85%'}}></span></span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Error sending message.');
      }
    } catch (err) {
      setStatus('Failed to send message.');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-label reveal-up">§ Let's Talk</div>
      <div className="contact__grid">
        <div className="contact__left">
          <h2 className="contact__heading reveal-up">Got a vision?<br/><em>Let's design</em><br/>it together.</h2>
        </div>
        <div className="contact__right reveal-up">
          <p className="contact__body">I'm open to UX internships, freelance design work, and collaborative projects. If you're building something that puts people first, I'd love to talk.</p>
          <form onSubmit={handleSubmit} className="contact-form" style={{ marginTop: '2rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <textarea name="message" placeholder="Message" rows="5" value={formData.message} onChange={handleChange} required style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--ink-40)', color: 'var(--ink)' }}></textarea>
            </div>
            <button type="submit" style={{ padding: '0.8rem 2rem', background: 'var(--ink)', color: 'var(--paper)', border: 'none', cursor: 'none' }}>Send Message</button>
            {status && <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--vermillion)' }}>{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function App() {
  useEffect(() => {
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
    <React.Fragment>
      <div className="loader" id="loader" aria-hidden="true">
        <div className="loader__bar" id="loaderBar"></div>
        <div className="loader__text" id="loaderText">Loading</div>
      </div>
      <Cursor />
      <nav className="nav" id="nav">
        <div className="nav__logo"><span className="nav__initials">SM</span></div>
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
        <div className="footer__left">© 2024 Shruti Mandwariya</div>
        <div className="footer__center">Designed &amp; built with intention.</div>
        <div className="footer__right">Mumbai, IST</div>
      </footer>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
