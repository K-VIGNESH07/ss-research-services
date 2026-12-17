import { CONTACT_INFO } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <img src={CONTACT_INFO.logo} alt="S&S Research Services Logo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">{CONTACT_INFO.brandName}</span>
              <span className="brand-sub">{CONTACT_INFO.brandSub}</span>
            </div>
          </div>
          <p>
            Your strategic partners in market research, delivering insights that drive business growth and success.
          </p>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <a href="#quantitative-research">Quantitative Research</a>
          <a href="#qualitative-research">Qualitative Research</a>
          <a href="#secondary-research">Secondary Research</a>
          <a href="#partner-services">Partner Services</a>
          <a href="#spectrum-services">Spectrum Services</a>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#services">Research Solutions</a>
          <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>

        <div className="footer-map">
          <h4>Visit Our Office</h4>
          <p className="footer-address">{CONTACT_INFO.address}</p>
          <div className="map-embed">
            <iframe
              title="S&S Research Services Location"
              src={CONTACT_INFO.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2025 ssresearchservices.in. All Rights Reserved.</p>
        <div className="footer-legal">
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms of Service</a>
          <a href="#contact">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
