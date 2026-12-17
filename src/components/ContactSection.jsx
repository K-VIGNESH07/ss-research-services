import { useState } from "react";
import { CONTACT_INFO } from "../data/siteData";

const SERVICE_NAMES = {
  quantitative: "Quantitative Research",
  qualitative: "Qualitative Research",
  secondary: "Secondary Research",
  partner: "Partner Services",
  spectrum: "Spectrum Services",
  consulting: "Premium Consulting",
  custom: "Custom Solution",
};

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | sent

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    const formatted = digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;
    setForm((prev) => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phoneDigits = form.phone.replace(/\D/g, "");
    const nextErrors = {
      name: form.name.trim().length < 2,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
      phone: phoneDigits.length !== 10,
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.phone) {
      onNotify("Please fill in your name, valid email, and 10-digit phone number.", "error");
      return;
    }

    setStatus("loading");

    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const whatsappMessage = `🔬 *New Contact Form Submission - S&S Research*

👤 *Name:* ${form.name.trim()}
📧 *Email:* ${form.email.trim()}
📱 *Phone:* +91 ${phoneDigits}
${form.company.trim() ? `🏢 *Company:* ${form.company.trim()}\n` : ""}${form.service ? `🎯 *Service Interest:* ${SERVICE_NAMES[form.service] || form.service}\n` : ""}${form.message.trim() ? `💬 *Message:* ${form.message.trim()}` : "📝 *Message:* No specific message provided"}

⏰ *Submitted:* ${timestamp}
🌐 *Source:* S&S Research Services Website`;

    const whatsappURL = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    await new Promise((r) => setTimeout(r, 600));
    window.open(whatsappURL, "_blank", "noopener");

    setForm({ name: "", email: "", phone: "", company: "", service: "", message: "" });
    setStatus("sent");
    onNotify("Your inquiry has been prepared for WhatsApp (+91 82488 76226). Send it to complete!", "success");

    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-wrapper">
        <div className="contact-info-panel">
          <span className="contact-pill">Free Consultation Offer</span>
          <h2>Ready to Uncover the Human Story Behind Your Brand?</h2>
          <p>
            Entice potential clients with a free consultation to discuss their research needs and explore how S&amp;S can be their partner in uncovering valuable insights that drive business growth. Our expert team is ready to understand your unique challenges and provide tailored research solutions that deliver actionable results.
          </p>

          <div className="contact-methods">
            <a href={CONTACT_INFO.phoneHref} className="contact-method">
              <span className="cm-icon"><i className="fas fa-phone-alt" /></span>
              <div>
                <small>Call / WhatsApp Us</small>
                <strong>{CONTACT_INFO.phoneDisplay}</strong>
              </div>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="contact-method">
              <span className="cm-icon"><i className="fas fa-envelope" /></span>
              <div>
                <small>Email Us</small>
                <strong>{CONTACT_INFO.email}</strong>
              </div>
            </a>
            <div className="contact-method">
              <span className="cm-icon"><i className="far fa-clock" /></span>
              <div>
                <small>Business Hours</small>
                <strong>{CONTACT_INFO.hours}</strong>
              </div>
            </div>
            <div className="contact-method">
              <span className="cm-icon"><i className="fas fa-map-marker-alt" /></span>
              <div>
                <small>Office Address</small>
                <strong>{CONTACT_INFO.address}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-panel">
          <div className="form-header">
            <h3>Get Your Free Consultation</h3>
            <p>Fill out the form below — your inquiry opens directly in WhatsApp for instant response</p>
          </div>

          <form id="contactForm" className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className={`form-group ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="name">Name <span className="req">*</span></label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <span className="field-error">Please enter your full name.</span>
              </div>

              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="email">Email <span className="req">*</span></label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <span className="field-error">Please enter a valid email address.</span>
              </div>
            </div>

            <div className="form-row">
              <div className={`form-group ${errors.phone ? "has-error" : ""}`}>
                <label htmlFor="phone">Phone <span className="req">*</span></label>
                <div className="phone-input-wrap">
                  <span className="phone-prefix">+91</span>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="82488 76226"
                    maxLength={11}
                    value={form.phone}
                    onChange={handlePhoneChange}
                    required
                  />
                </div>
                <span className="field-error">Please enter a valid 10-digit phone number.</span>
              </div>

              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  type="text"
                  placeholder="Your organization"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="service">Service Interest</label>
              <select
                id="service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option value="">🔍 Choose your research needs...</option>
                <option value="quantitative">📈 Quantitative Research - Statistical analysis &amp; surveys</option>
                <option value="qualitative">👥 Qualitative Research - Focus groups &amp; interviews</option>
                <option value="secondary">📚 Secondary Research - Market intelligence &amp; analysis</option>
                <option value="partner">🤝 Partner Services - Collaborative research solutions</option>
                <option value="spectrum">🌐 Spectrum Services - Comprehensive research portfolio</option>
                <option value="consulting">⭐ Premium Consulting - Strategic research guidance</option>
                <option value="custom">🎯 Custom Solution - Tailored research approach</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Comment or Message</label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell us about your research objectives, target audience, or timeline..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-gradient btn-submit" disabled={status === "loading"}>
              {status === "loading" && <><i className="fas fa-spinner fa-spin" /> <span>Preparing WhatsApp...</span></>}
              {status === "sent" && <><i className="fas fa-check" /> <span>Opened in WhatsApp!</span></>}
              {status === "idle" && <><i className="fab fa-whatsapp" /> <span>Submit Request via WhatsApp</span></>}
            </button>

            <p className="form-privacy">
              <i className="fas fa-shield-alt" /> Your information is secure and will never be shared with third parties.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
