function About() {
  return (
    <section id="about" className="about-us-area pt-100 pb-70">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="about-img">
              <img src="/assets/img/about-img.jpg" alt="Max Store LLC dispatch team" />
              <div className="experience">
                <div>
                  <h2>2+ Years of Growth</h2>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content">
              <span className="top-title">About Company Overview</span>
              <h2>Your Premier Partner for Lucrative Loads</h2>
              <p>
                Welcome to Max Store LLC, your premier partner for finding lucrative loads across the USA &amp; Canada. When you join our network, our dedicated team will diligently seek out the best loads on your behalf. Count on Max Store LLC to secure you a steady stream of freight, allowing you to focus on the road while we handle the logistics.
              </p>
              <ul>
                <li>
                  <i className="bx bx-check"></i>
                  <strong>Highly Competitive Pricing</strong> — Cost-effective solutions for dispatching and back office services.
                </li>
                <li>
                  <i className="bx bx-check"></i>
                  <strong>Timely Deliveries</strong> — Ensuring punctual delivery is a commitment we uphold with all our clients.
                </li>
                <li>
                  <i className="bx bx-check"></i>
                  <strong>Secure Dispatch Services</strong> — Prioritizing driver safety through meticulous dispatching measures.
                </li>
              </ul>
              <a href="#contact" className="default-btn">
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
