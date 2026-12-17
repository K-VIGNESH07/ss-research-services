import { SERVICE_PAGES, SOLUTIONS_LINKS } from "../data/siteData";

export default function ServiceDetailPage({ slug, onNavigateHome, onNavigateService, onContact }) {
  const page = SERVICE_PAGES[slug];
  if (!page) return null;

  const otherServices = SOLUTIONS_LINKS.filter((s) => s.slug !== slug);

  return (
    <div className="service-page">
      {/* Hero Banner */}
      <section className="sp-hero">
        <div className="hero-mesh" aria-hidden="true" />
        <div className="container sp-hero-inner">
          <div className="sp-breadcrumb">
            <button type="button" className="sp-back-btn" onClick={onNavigateHome}>
              <i className="fas fa-arrow-left" /> Back to Home
            </button>
            <span className="sp-sep">/</span>
            <span>Research Solutions</span>
            <span className="sp-sep">/</span>
            <span className="sp-current">{page.title}</span>
          </div>

          <div className="sp-hero-grid">
            <div className="sp-hero-content">
              <span className={`pillar-badge ${page.badgeClass}`}>{page.badge}</span>
              <h1 className="sp-title">{page.title}</h1>
              <p className="sp-tagline">{page.tagline}</p>
              <p className="sp-intro">{page.intro}</p>

              <div className="sp-kpis">
                {page.kpis.map((kpi) => (
                  <div className="sp-kpi-card" key={kpi.label}>
                    <strong>{kpi.value}</strong>
                    <span>{kpi.label}</span>
                  </div>
                ))}
              </div>

              <div className="sp-hero-actions">
                <button type="button" className="btn btn-gradient btn-lg" onClick={onContact}>
                  {page.ctaLabel} <i className="fas fa-arrow-right" />
                </button>
                <button type="button" className="btn btn-glass btn-lg" onClick={onNavigateHome}>
                  <i className="fas fa-home" /> All Services
                </button>
              </div>
            </div>

            <div className="sp-hero-media">
              <div className="media-frame sp-media-frame">
                <img
                  src={page.image}
                  alt={page.imageAlt}
                  style={page.imagePosition ? { objectPosition: page.imagePosition } : undefined}
                />
                <div className="media-caption">
                  <i className="fas fa-check-circle" /> Online &amp; Offline Execution
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodologies / Capabilities Grid */}
      <section className="sp-methods-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">DETAILED CAPABILITIES</span>
            <h2 className="section-title">{page.methodologiesTitle}</h2>
            <p className="section-subtitle">{page.methodologiesSubtitle}</p>
          </div>

          <div className="sp-methods-grid">
            {page.methodologies.map((method) => (
              <article className="sp-method-card" key={method.title}>
                <div className="sp-method-icon">
                  <i className={method.icon} />
                </div>
                <h3>{method.title}</h3>
                <p>{method.description}</p>
                <ul className="service-list">
                  {method.bullets.map((b) => (
                    <li key={b}>
                      <i className="fas fa-check" /> {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Directory Sections (Spectrum Services) */}
      {page.directorySections && (
        <section className="sp-directory-section">
          <div className="container">
            <div className="sp-directory-grid">
              {page.directorySections.map((dir) => (
                <div className="sp-dir-card" key={dir.heading}>
                  <h3>{dir.heading}</h3>
                  <div className="sp-tags">
                    {dir.items.map((item) => (
                      <span className="sp-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Explore Other Services */}
      <section className="sp-other-section">
        <div className="container">
          <div className="sp-other-header">
            <h3>Explore Other Research Solutions</h3>
            <p>Jump directly to any of our specialized research practices</p>
          </div>
          <div className="sp-other-grid">
            {otherServices.map((item) => (
              <button
                type="button"
                className="sp-other-card"
                key={item.slug}
                onClick={() => onNavigateService(item.slug)}
              >
                <span className={`dd-icon ${item.colorClass}`}>
                  <i className={item.icon} />
                </span>
                <div className="sp-other-text">
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </div>
                <i className="fas fa-arrow-right sp-other-arrow" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="sp-cta-banner">
        <div className="container sp-cta-box">
          <div>
            <h2>Ready to start your {page.title} project?</h2>
            <p>
              Talk to our research specialists for a tailored methodology, sample plan, and quote.
            </p>
          </div>
          <button type="button" className="btn btn-gradient btn-lg" onClick={onContact}>
            Get Free Consultation <i className="fas fa-arrow-right" />
          </button>
        </div>
      </section>
    </div>
  );
}
