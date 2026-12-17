import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import ServicesGrid from "./components/ServicesGrid";
import ResearchPillar from "./components/ResearchPillar";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ServiceDetailPage from "./components/ServiceDetailPage";
import { RESEARCH_PILLARS, SERVICE_PAGES } from "./data/siteData";

function getServiceSlugFromHash() {
  const hash = window.location.hash;
  if (hash.startsWith("#/services/")) {
    const slug = hash.replace("#/services/", "").trim();
    if (SERVICE_PAGES[slug]) return slug;
  }
  return null;
}

export default function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeServiceSlug, setActiveServiceSlug] = useState(() => getServiceSlugFromHash());
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const onHashChange = () => {
      const slug = getServiceSlugFromHash();
      setActiveServiceSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? (y / docHeight) * 100 : 0);
      setScrolled(y > 20);
      setShowTop(y > 400);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeServiceSlug]);

  const navigateToService = (slug) => {
    window.location.hash = `#/services/${slug}`;
    setActiveServiceSlug(slug);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const navigateHome = (anchor = "") => {
    if (anchor) {
      window.location.hash = anchor;
      setActiveServiceSlug(null);
      setTimeout(() => {
        const el = document.querySelector(anchor);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.location.hash = "";
      setActiveServiceSlug(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const notify = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5500);
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <Header
        scrolled={scrolled}
        onNavigateHome={navigateHome}
        onNavigateService={navigateToService}
      />

      <main>
        {activeServiceSlug ? (
          <ServiceDetailPage
            slug={activeServiceSlug}
            onNavigateHome={() => navigateHome()}
            onNavigateService={navigateToService}
            onContact={() => navigateHome("#contact")}
          />
        ) : (
          <>
            <Hero />
            <LogoMarquee />
            <ServicesGrid onOpenService={navigateToService} />
            {RESEARCH_PILLARS.map((pillar) => (
              <ResearchPillar
                key={pillar.id}
                pillar={pillar}
                onOpenService={navigateToService}
              />
            ))}
            <WhyChooseUs />
            <Testimonials />
            <ContactSection onNotify={notify} />
          </>
        )}
      </main>

      <Footer />

      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type === "error" ? "error" : ""}`}>
            {t.message}
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`scroll-top ${showTop ? "visible" : ""}`}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
}
