import Counter from "./Counter";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="pulse-dot" />
            Leading Market Research Partner
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">S&amp;S RESEARCH</span>
            <br />
            SERVICES
          </h1>
          <p className="hero-subtitle">
            We&apos;re your strategic partners crafting a research journey that delves into the hearts and minds of your consumers to unlock the emotional fingerprint of your brand and get your unforgettable experiences crafted with S&amp;S Research Services.
          </p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-gradient btn-lg">
              Get Started <i className="fas fa-arrow-right" />
            </a>
            <a href="#services" className="btn btn-glass btn-lg">
              <i className="fas fa-compass" /> Explore Services
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-value"><Counter target={500} />+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value"><Counter target={50} />+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value"><Counter target={10} />+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <img
              src="/assets/unsplash_photo-1552664730-d307ca884978.jpg"
              alt="Professional Market Research Team"
              className="hero-img"
            />
            <div className="floating-badge badge-top">
              <i className="fas fa-brain" />
              <div>
                <strong>Consumer Insights</strong>
                <span>Emotional &amp; Behavioral</span>
              </div>
            </div>
            <div className="floating-badge badge-bottom">
              <i className="fas fa-chart-line" />
              <div>
                <strong>Strategic Solutions</strong>
                <span>Online &amp; Offline Research</span>
              </div>
            </div>
            <div className="floating-badge badge-side">
              <i className="fas fa-database" />
              <span>Secondary Research</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
