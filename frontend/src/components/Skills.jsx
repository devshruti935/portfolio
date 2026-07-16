export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-label reveal-up">§ Tools &amp; Craft</div>
      <div className="skills__masthead">
        <p className="skills__intro reveal-up">
          Design is not just how it looks. Here's my craft and toolkit:
        </p>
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

      <div className="skills__ticker-wrap" aria-label="Currently exploring">
        <div className="skills__ticker" id="ticker">
          <span>Currently exploring →</span>
          <span>Spatial UI &amp; AR design</span>
          <span>·</span>
          <span>Voice UX patterns</span>
          <span>·</span>
          <span>AI-assisted research</span>
          <span>·</span>
          <span>Neurodesign principles</span>
          <span>·</span>
          <span>Inclusive design</span>
          <span>·</span>
          <span>Currently exploring →</span>
          <span>Spatial UI &amp; AR design</span>
          <span>·</span>
          <span>Voice UX patterns</span>
          <span>·</span>
          <span>AI-assisted research</span>
          <span>·</span>
          <span>Neurodesign principles</span>
          <span>·</span>
          <span>Inclusive design</span>
          <span>·</span>
        </div>
      </div>
    </section>
  );
}
