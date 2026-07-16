export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
      <div className="hero__orb hero__orb--2" aria-hidden="true"></div>
      <div className="hero__orb hero__orb--3" aria-hidden="true"></div>
      <div className="hero__issue" aria-hidden="true">№01</div>

      <div className="hero__grid">
        <div className="hero__name-block">
          <p className="hero__overline">
            UI/UX Designer &amp; Visual Experience Strategist
          </p>
          <h1 className="hero__name">
            <span className="hero__name-first reveal-text" id="scramble-first">Shruti</span>
            <em className="hero__name-last reveal-text" id="scramble-last">Mandwariya.</em>
          </h1>
        </div>

        <div className="hero__statement-block">
          <div className="hero__statement-wrap">
            <p className="hero__statement reveal-up">
              "Good design doesn't make you think — it makes you feel at home."
            </p>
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
