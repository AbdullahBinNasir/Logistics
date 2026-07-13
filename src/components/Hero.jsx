function Hero() {
  return (
    <section id="home" className="banner-area bg-1 jarallax" data-jarallax='{"speed": 0.3}'>
      <div className="d-table">
        <div className="d-table-cell">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-10">
                <div className="banner-content">
                  <span className="top-title wow animate__animated animate__fadeInDown" data-wow-delay="0.5s">
                    Max Store LLC
                  </span>
                  <h1 className="wow animate__animated animate__fadeInDown" data-wow-delay="0.7s">
                    Pioneer in Delivering Leading Dispatch Services
                  </h1>
                  <p className="wow animate__animated animate__fadeInLeft" data-wow-delay="0.9s">
                    Experience continuous 24/7 support for your transportation business with our dedicated team of truck dispatch experts. Elevate your operation to new heights with Max Store LLC — your trusted partner.
                  </p>
                  <div className="banner-btn wow animate__animated animate__fadeInUp" data-wow-delay="1s">
                    <a href="#services" className="default-btn">
                      <span>Our Services</span>
                    </a>
                    <a href="#contact" className="default-btn active">
                      <span>Carrier Sign Up</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
