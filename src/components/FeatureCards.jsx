import { FEATURES } from '../data/siteContent';

function FeatureCards() {
  return (
    <section className="shipment-area pt-70 pb-70">
      <div className="container">
        <div className="row text-center">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="col-lg-4 col-md-4 mb-4">
              <div className="single-services-box h-100">
                <i className={feature.icon}></i>
                <h3 className="text-white">{feature.title}</h3>
                <p className="text-white">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCards;
