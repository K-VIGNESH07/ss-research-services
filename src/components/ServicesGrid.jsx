import { SERVICES_CARDS } from "../data/siteData";

export default function ServicesGrid({ onOpenService }) {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">S&amp;S MARKET RESEARCH SERVICES</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive research solutions tailored to unlock valuable insights and drive business growth
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_CARDS.map((card) => (
            <article className="service-card" key={card.num}>
              <div className="service-top">
                <span className="service-num">{card.num}</span>
                <span className={`service-icon ${card.iconColor}`}>
                  <i className={card.icon} />
                </span>
              </div>
              <h3>{card.title}</h3>
              <p className="service-tagline">{card.tagline}</p>
              <ul className="service-list">
                {card.items.map((item) => (
                  <li key={item}>
                    <i className="fas fa-check" /> {item}
                  </li>
                ))}
              </ul>
              {card.slug ? (
                <button
                  type="button"
                  className="service-cta"
                  onClick={() => onOpenService(card.slug)}
                >
                  {card.ctaLabel} <i className="fas fa-arrow-right" />
                </button>
              ) : (
                <a href={card.href} className="service-cta">
                  {card.ctaLabel} <i className="fas fa-arrow-right" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
