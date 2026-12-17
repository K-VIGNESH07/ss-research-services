import { CLIENT_LOGOS, PARTNER_LOGOS } from "../data/siteData";

function MarqueeRow({ logos, reverse = false }) {
  const doubled = [...logos, ...logos];
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      <div className="marquee-track">
        {doubled.map((logo, idx) => (
          <div className="logo-card" key={`${logo.src}-${idx}`}>
            <img src={logo.src} alt={logo.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <section className="logos-section">
      <div className="container">
        <div className="logos-block">
          <p className="logos-eyebrow">Trusted Research Network — Our Partners</p>
          <MarqueeRow logos={PARTNER_LOGOS} />
        </div>
        <div className="logos-block">
          <p className="logos-eyebrow">Brands We Empower — Our Current Clients</p>
          <MarqueeRow logos={CLIENT_LOGOS} reverse />
        </div>
      </div>
    </section>
  );
}
