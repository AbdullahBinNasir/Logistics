import { TESTIMONIALS } from '../data/siteContent';

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-area ptb-100">
      <div className="container-fluid p-0">
        <div className="section-title">
          <span>Client Testimonials</span>
          <h2>What Our Clients Say</h2>
        </div>

        <div className="testimonials-slider owl-carousel owl-theme">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.title} className="single-testimonials">
              <img src={testimonial.image} alt="Client" />
              <h3>{testimonial.title}</h3>
              <p>{testimonial.text}</p>
              <h4>Verified Carrier</h4>
              <span>{testimonial.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
