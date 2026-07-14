function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className="track-area ptb-100 jarallax" data-jarallax='{"speed": 0.3}'>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="section-title text-center">
              <span>Get In Touch</span>
              <h2 className="text-white">Carrier Sign Up &amp; Contact Form</h2>
              <p className="text-white">Fill out the form below and our dispatch team will reach out to you shortly.</p>
            </div>
            <div className="contact-form-card">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row">
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="contactName">Full Name</label>
                      <input
                        type="text"
                        id="contactName"
                        name="name"
                        className="form-control"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="contactEmail">Email Address</label>
                      <input
                        type="email"
                        id="contactEmail"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="form-group">
                      <label htmlFor="contactPhone">Phone Number</label>
                      <input
                        type="tel"
                        id="contactPhone"
                        name="phone"
                        className="form-control"
                        placeholder="Enter your phone number"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="contactMessage">Message</label>
                      <textarea
                        id="contactMessage"
                        name="message"
                        className="form-control"
                        rows={5}
                        placeholder="Tell us about your equipment, lanes, or questions (optional)"
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group terms-checkbox">
                      <input type="checkbox" id="termsAndConditions" name="termsAndConditions" required />
                      <label htmlFor="termsAndConditions">
                      By providing your phone number, you agree to receive SMS messages from Maxx Store LLC regarding truck dispatching services, including load offers and dispatch updates. Message frequency varies. Message and data rates may apply. Reply to STOP to opt out or HELP for assistance. View our Privacy Policy at:&nbsp;  {' '}
                        <a
                          href="/assets/img/termsAndCondition.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          terms and conditions
                        </a>
                        
                      </label>
                    </div>
                  </div>
                  <div className="col-12 text-center">
                    <button type="submit" className="default-btn contact-submit-btn">
                      <span>Submit</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
