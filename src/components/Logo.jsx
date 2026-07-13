const LOGO_WIDTH = 769;
const LOGO_HEIGHT = 250;

function Logo({ className = '' }) {
  return (
    <a href="#home" className={`site-logo ${className}`.trim()}>
      <img
        src="/assets/img/logo.png"
        alt="Max Store LLC"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        decoding="async"
      />
    </a>
  );
}

export default Logo;
