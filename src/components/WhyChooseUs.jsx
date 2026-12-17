import Counter from "./Counter";

export default function WhyChooseUs() {
  return (
    <section className="why-us-section" id="about">
      <div className="container why-grid">
        <div className="why-media">
          <div className="why-img-stack">
            <img
              src="/assets/unsplash_photo-1522071820081-009f0129c71c.jpg"
              alt="Expert Team Collaboration"
              className="why-img-main"
            />
            <img
              src="/assets/unsplash_photo-1551434678-e076c223a692.jpg"
              alt="Data Analysis Excellence"
              className="why-img-sub"
            />
          </div>
        </div>

        <div className="why-content">
          <span className="section-eyebrow">FAST FORWARD THINKING</span>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="why-text">
            At S&amp;S Research Services, we are passionate about decoding the secrets of success for businesses like yours. With years of experience and a dedicated team of experts, we provide comprehensive end-to-end market research services to help you understand your customers&apos; needs, preferences, and behaviour patterns.
          </p>
          <p className="why-text">
            Our commitment to excellence knows no bounds, as we excel in both qualitative and quantitative research methodologies. Whether it&apos;s primary or secondary research, there are no limitations to what we can achieve for your business.
          </p>

          <div className="why-metrics">
            <div className="why-metric-card">
              <strong><Counter target={99} />%</strong>
              <span>Client Satisfaction</span>
            </div>
            <div className="why-metric-card">
              <strong><Counter target={24} />h</strong>
              <span>Hour Support</span>
            </div>
            <div className="why-metric-card">
              <strong>Expert Team</strong>
              <span>Data Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
