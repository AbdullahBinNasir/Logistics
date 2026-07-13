import { COUNTERS } from '../data/siteContent';

function Achievements() {
  return (
    <section id="achievements" className="counter-area bg-color pt-100 pb-70">
      <div className="container">
        <div className="section-title">
          <span>Quantifying Our Achievements</span>
          <h2>Numbers That Reflect Our Commitment</h2>
          <p>Discover the tangible impact of Max Store LLC with our quantified accomplishments. From loads managed to hours served, our numbers reflect our commitment to seamless dispatching solutions.</p>
        </div>
        <div className="row">
          {COUNTERS.map((counter) => (
            <div key={counter.label} className="col-lg-3 col-md-6 col-sm-6">
              <div className="single-counter">
                <i className={counter.icon}></i>
                <h2>
                  <span className="odometer" data-count={counter.count}>00</span>
                  <span className="target">+</span>
                </h2>
                <p>{counter.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
