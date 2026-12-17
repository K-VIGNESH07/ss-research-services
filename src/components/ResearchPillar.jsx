import Counter from "./Counter";

export default function ResearchPillar({ pillar, onOpenService }) {
  return (
    <section
      className={`pillar-section ${pillar.altBg ? "alt-surface" : ""}`}
      id={pillar.id}
    >
      <div className={`container pillar-grid ${pillar.reverse ? "reverse" : ""}`}>
        <div className="pillar-content">
          <span className={`pillar-badge ${pillar.badgeClass}`}>{pillar.badge}</span>
          <h2>{pillar.title}</h2>
          <p className="pillar-lead">{pillar.lead}</p>
          <p className="pillar-desc">{pillar.description}</p>

          <div className="pillar-kpis">
            {pillar.kpis.map((kpi) => (
              <div className="kpi-box" key={kpi.label}>
                <strong>
                  <Counter target={kpi.value} />
                  {kpi.suffix}
                </strong>
                <span>{kpi.label}</span>
              </div>
            ))}
          </div>

          <div className="mode-tag">
            <i className="fas fa-check-circle" /> Both Online &amp; Offline Research
          </div>

          <ul className="pillar-features">
            {pillar.features.map((feat) => (
              <li key={feat}>
                <i className="fas fa-check" /> {feat}
              </li>
            ))}
          </ul>

          <div className="pillar-actions">
            <a href="#contact" className="btn btn-primary">
              {pillar.primaryCta}
            </a>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenService(pillar.slug)}
            >
              {pillar.secondaryCta}
            </button>
          </div>
        </div>

        <div className="pillar-media">
          <div className="media-frame">
            <img
              src={pillar.image}
              alt={pillar.imageAlt}
              style={pillar.imagePosition ? { objectPosition: pillar.imagePosition } : undefined}
            />
            <div className="media-caption">
              <i className={pillar.captionIcon} /> {pillar.caption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
