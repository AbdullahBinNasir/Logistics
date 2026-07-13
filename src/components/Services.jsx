import { SERVICES } from '../data/siteContent';

function Services() {
  return (
    <section id="services" className="services-area bg-color pt-100 pb-70">
      <div className="container">
        <div className="section-title">
          <span>Our Top Notch Services</span>
          <h2>Dispatch Solutions for Every Truck Type</h2>
          <p>Enhance your operations with our premier truck dispatching services, customized to thrive in the evolving US transportation sector.</p>
        </div>

        <div className="row justify-content-center">
          {SERVICES.map((service) => (
            <div key={service.title} className="col-lg-4 col-sm-6">
              <div className="single-services-box">
                <i className={service.icon}></i>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="read-more">Get Started</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
