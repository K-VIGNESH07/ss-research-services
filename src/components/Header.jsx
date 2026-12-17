import { useEffect, useRef, useState } from "react";
import { CONTACT_INFO, SOLUTIONS_LINKS } from "../data/siteData";

export default function Header({ scrolled, onNavigateHome, onNavigateService }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <a href={CONTACT_INFO.phoneHref}>
              <i className="fas fa-phone-alt" /> {CONTACT_INFO.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`}>
              <i className="fas fa-envelope" /> {CONTACT_INFO.email}
            </a>
          </div>
          <div className="top-bar-right">
            <span>
              <i className="far fa-clock" /> {CONTACT_INFO.hours} IST
            </span>
            <span className="top-bar-badge">Chennai, India</span>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "scrolled" : ""}`} id="header">
        <div className="container header-inner">
          <a href="#" className="brand" onClick={(e) => { e.preventDefault(); onNavigateHome(); }}>
            <img src={CONTACT_INFO.logo} alt="S&S Research Services Logo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">{CONTACT_INFO.brandName}</span>
              <span className="brand-sub">{CONTACT_INFO.brandSub}</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <a href="#" className="nav-link active" onClick={(e) => { e.preventDefault(); onNavigateHome(); }}>Home</a>
            <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); onNavigateHome("#about"); }}>About Us</a>
            <div
              className={`nav-dropdown ${dropdownOpen ? "open" : ""}`}
              ref={dropdownRef}
            >
              <button
                type="button"
                className="nav-link dropdown-trigger"
                aria-expanded={dropdownOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen((prev) => !prev);
                }}
              >
                Research Solutions <i className="fas fa-chevron-down" />
              </button>
              <div className="dropdown-menu">
                {SOLUTIONS_LINKS.map((item) => (
                  <a
                    key={item.slug}
                    href={`#/services/${item.slug}`}
                    className="dropdown-item"
                    onClick={(e) => {
                      e.preventDefault();
                      closeAll();
                      onNavigateService(item.slug);
                    }}
                  >
                    <span className={`dd-icon ${item.colorClass}`}>
                      <i className={item.icon} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <a href="#services" className="nav-link" onClick={(e) => { e.preventDefault(); onNavigateHome("#services"); }}>Services</a>
            <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); onNavigateHome("#contact"); }}>Contact Us</a>
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-sm" onClick={(e) => { e.preventDefault(); onNavigateHome("#contact"); }}>Free Consultation</a>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`} aria-label="Mobile Navigation">
          <a href="#" className="mobile-link" onClick={(e) => { e.preventDefault(); closeAll(); onNavigateHome(); }}>Home</a>
          <a href="#about" className="mobile-link" onClick={(e) => { e.preventDefault(); closeAll(); onNavigateHome("#about"); }}>About Us</a>
          <div className="mobile-group">
            <span className="mobile-group-title">Research Solutions</span>
            {SOLUTIONS_LINKS.map((item) => (
              <a
                key={item.slug}
                href={`#/services/${item.slug}`}
                className="mobile-sublink"
                onClick={(e) => {
                  e.preventDefault();
                  closeAll();
                  onNavigateService(item.slug);
                }}
              >
                {item.title}
              </a>
            ))}
          </div>
          <a href="#services" className="mobile-link" onClick={(e) => { e.preventDefault(); closeAll(); onNavigateHome("#services"); }}>Services</a>
          <a href="#contact" className="mobile-link mobile-cta" onClick={(e) => { e.preventDefault(); closeAll(); onNavigateHome("#contact"); }}>
            Get Free Consultation
          </a>
        </nav>
      </header>
    </>
  );
}
