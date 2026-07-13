function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className="track-area ptb-100 jarallax" data-jarallax='{"speed": 0.3}'>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="section-title text-center">
              <span>Get In Touch</span>
              <h2 className="text-white">Carrier Sign Up &amp; Contact Form</h2>
              <p className="text-white">Fill out the form below and our dispatch team will reach out to you shortly.</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-lg-6 col-sm-6">
                  <div className="form-group">
                    <input type="text" className="form-control" placeholder="Your Name" required />
                  </div>
                </div>
                <div className="col-lg-6 col-sm-6">
                  <div className="form-group">
                    <input type="email" className="form-control" placeholder="Your Email" required />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group">
                    <textarea className="form-control" rows={5} placeholder="Your Message (optional)"></textarea>
                  </div>
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="default-btn">
                    <span>Submit</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
