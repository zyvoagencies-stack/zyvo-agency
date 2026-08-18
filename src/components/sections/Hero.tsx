export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="noise" />
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="container-x hero-grid">
        <div className="reveal">
          <div className="eyebrow">
            <i /> ZYVO SOCIAL MEDIA MANAGEMENT
          </div>
          <h1>
            Turn attention
            <br />
            into <em>growth.</em>
          </h1>
          <p className="hero-lead">
            ZYVO handles your social presence from strategy to publishing — giving your
            brand a consistent voice, premium content and a digital presence built to
            move people.
          </p>
          <div className="actions">
            <a className="btn primary" href="#pricing">
              Explore Packages <b>→</b>
            </a>
            <a className="btn secondary" href="#contact">
              Book a Free Call
            </a>
          </div>
          <div className="hero-proof">
            <div>
              <b>STRATEGY</b>
              <span>Built around your goals</span>
            </div>
            <div>
              <b>CONTENT</b>
              <span>Created for your audience</span>
            </div>
            <div>
              <b>GROWTH</b>
              <span>Optimized every month</span>
            </div>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="visual-grid" />
          <div className="halo" />
          <div className="zyvo-mark">
            <span className="zt" />
            <span className="zm" />
            <span className="zb" />
          </div>
          <div className="float-card fc1">
            <small>MONTHLY CONTENT</small>
            <strong>24</strong>
            <em>posts + reels</em>
          </div>
          <div className="float-card fc2">
            <small>REACH</small>
            <strong>+127%</strong>
            <em>growth example ↗</em>
          </div>
          <div className="visual-caption">CREATE · CONNECT · GROW</div>
        </div>
      </div>
    </section>
  );
}
