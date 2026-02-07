export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Sanketi</h3>
            <p>Bridging communication barriers through AI-powered translation</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#speech-model">Models</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Models</h4>
            <ul className="footer-links">
              <li><a href="#speech-model">Speech Models</a></li>
              <li><a href="#sign-model">Sign Models</a></li>
              <li><a href="#text-model">Text Models</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <ul className="footer-links">
              <li><a href="mailto:info@sanketi.com">Email</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Sanketi. All rights reserved. | Empowering communication for everyone.</p>
        </div>
      </div>
    </footer>
  );
}
