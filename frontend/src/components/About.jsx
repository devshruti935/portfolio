export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__label section-label reveal-up">§ About</div>
      <div className="about__grid">
        <div className="about__accent-word reveal-up" aria-hidden="true">WHO</div>

        <div className="about__bio reveal-up">
          <p className="about__bio-lead">
            Hi — I'm a designer who believes that the best interface is the one that <em>disappears</em>.
          </p>
          <p className="about__bio-body">
            Currently studying Computer Science at FCRIT (Fr. Conceicao Rodrigues Institute of Technology) with a deep focus on Human-Computer Interaction, I design digital experiences that are intuitive, accessible, and quietly beautiful. My process starts with empathy — I believe you can't design what you haven't understood.
          </p>
          <p className="about__bio-body">
            Right now I'm drawn to the intersection of motion design and accessibility — how animation can guide without distracting, and how visual hierarchy can do the work of ten tooltips. When I'm not in Figma, I'm studying design systems, documenting user journeys, or obsessing over kerning.
          </p>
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
