import { WHY_CHOOSE_ITEMS } from '../data/siteContent';

function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="choose-us-area pt-100 pb-70">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="choose-us-content">
              <span className="top-title">Why You Should Choose Us</span>
              <h2>Built for Carriers Who Demand More</h2>
              <p>Enhance your operations with our premier truck dispatching services, customized to thrive in the evolving US transportation sector.</p>

              <div className="mt-4">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item}>
                    <p className="mb-2"><strong>{item}</strong></p>
                    <div className="progress mb-3" style={{ height: 8 }}>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: '100%', backgroundColor: '#0383ff' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="choose-us-img">
              <img src="/assets/img/choose-us-img.jpg" alt="Why choose Max Store LLC" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
