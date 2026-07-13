import { TRUCK_TYPES } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#home', label: 'Home', active: true },
  { href: '#how-to-start', label: 'How to Start' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact Us' },
];

function Header() {
  return (
    <header className="header-area">
      <div className="top-header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 col-md-10">
              <ul className="header-left-content">
                <li>
                  <i className="bx bx-envelope"></i>
                  <a href="mailto:contact@maxstorellc.com">contact@maxstorellc.com</a>
                </li>
                <li>
                  <i className="bx bx-phone-call"></i>
                  <a href="tel:+17867084024">786.708.4024</a>
                </li>
                <li>
                  <i className="bx bx-phone-call"></i>
                  <a href="tel:+17868918640">+1 786 891 8640</a>
                </li>
              </ul>
            </div>
            <div className="col-lg-4 col-md-2">
              <div className="header-right-content text-end">
                <span>
                  <img src="/assets/img/flag/usa.png" alt="USA" style={{ width: 20, marginRight: 5 }} />
                  {' '}USA &amp; Canada
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="navbar-area">
        <div className="mobile-nav">
          <div className="container">
            <div className="mobile-menu">
              <div className="logo">
                <a href="#home">
                  <img src="/assets/img/logo.png" alt="Max Store LLC" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="desktop-nav">
          <div className="container">
            <nav className="navbar navbar-expand-md navbar-light">
              <a className="navbar-brand" href="#home">
                <img src="/assets/img/logo.png" alt="Max Store LLC" />
              </a>

              <div className="collapse navbar-collapse mean-menu">
                <ul className="navbar-nav m-auto">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href} className="nav-item">
                      <a href={link.href} className={`nav-link${link.active ? ' active' : ''}`}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li className="nav-item">
                    <a href="#services" className="nav-link">
                      Types of Trucks
                      <i className="bx bx-chevron-down"></i>
                    </a>
                    <ul className="dropdown-menu">
                      {TRUCK_TYPES.map((truck) => (
                        <li key={truck} className="nav-item">
                          <a href="#services" className="nav-link">{truck}</a>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>

                <div className="others-option">
                  <div className="get-quote">
                    <a href="#contact" className="default-btn">
                      <span>Carrier Sign Up</span>
                    </a>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>

        <div className="others-option-for-responsive">
          <div className="container">
            <div className="dot-menu">
              <div className="inner">
                <div className="circle circle-one"></div>
                <div className="circle circle-two"></div>
                <div className="circle circle-three"></div>
              </div>
            </div>
            <div className="container">
              <div className="option-inner">
                <div className="others-option justify-content-center d-flex align-items-center">
                  <div className="get-quote">
                    <a href="#contact" className="default-btn">
                      <span>Carrier Sign Up</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
