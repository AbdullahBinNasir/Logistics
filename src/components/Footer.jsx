import { FOOTER_SERVICES } from '../data/siteContent';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="footer-area pt-100 pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="single-footer-widget">
                <a href="#home" className="logo">
                  <img src="/assets/img/logo.png" alt="Max Store LLC" />
                </a>
                <p>At Max Store LLC, our mission is to provide seamless dispatching solutions that drive efficiency and growth for our clients in the trucking industry. Our dedicated team is committed to offering continuous support, ensuring optimal operations and client success.</p>
                <ul className="social-icon">
                  <li>
                    <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                      <i className="bx bxl-instagram"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="single-footer-widget">
                <h3>Services</h3>
                <ul className="import-link">
                  {FOOTER_SERVICES.map((service) => (
                    <li key={service}>
                      <a href="#services">{service}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="single-footer-widget">
                <h3>Contact</h3>
                <ul className="address">
                  <li className="location">
                    <i className="bx bxs-location-plus"></i>
                    4200 Community Dr, 1107, West Palm Beach, FL 33409
                  </li>
                  <li>
                    <i className="bx bxs-envelope"></i>
                    <a href="mailto:contact@maxstorellc.com">contact@maxstorellc.com</a>
                  </li>
                  <li>
                    <i className="bx bxs-phone-call"></i>
                    <a href="tel:+17867084024">786.708.4024</a>
                  </li>
                  <li>
                    <i className="bx bxs-phone-call"></i>
                    <a href="tel:+17868918640">+1 786 891 8640</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="copy-right-area">
        <div className="container">
          <p>&copy; {year} Max Store LLC. All rights reserved.</p>
        </div>
      </div>
    </>
  );
}

export default Footer;
