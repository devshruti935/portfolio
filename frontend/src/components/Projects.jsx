import { useState, useEffect } from 'react';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/projects')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => setProjects(data))
      .catch(err => {
        console.error('Failed to fetch projects:', err);
        setError('Failed to load projects from the server. Make sure the backend is running.');
      });
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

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
          <article 
            key={project.id}
            className={`project project--${project.theme}`} 
            id={project.id} 
            data-index={project.number}
          >
            <div className="project__meta">
              <span className="project__number">{project.number}</span>
              <span className="project__year">{project.year}</span>
            </div>

            <div className="project__content">
              <div className="project__top">
                <h2 className="project__title reveal-up" data-text={project.title}>
                  {project.title}
                </h2>
                <div className="project__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project__body">
                <p className="project__desc reveal-up">
                  {project.desc}
                </p>

                <div 
                  className="project__expand-trigger" 
                  aria-expanded={isExpanded} 
                  role="button" 
                  tabIndex="0"
                  onClick={() => toggleExpand(project.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter') toggleExpand(project.id); }}
                >
                  <span className="project__expand-text">Read case study</span>
                  <span className="project__expand-icon">+</span>
                </div>

                <div 
                  className={`project__case-study ${isExpanded ? 'is-open' : ''}`} 
                  aria-hidden={!isExpanded}
                >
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
                      <a 
                        key={idx}
                        href={link.url} 
                        className={`case-link ${link.ghost ? 'case-link--ghost' : ''}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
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
