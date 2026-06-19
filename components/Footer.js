export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-layout">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/live_logo.webp" alt="Divinity Science Logo" />
              <span>Divinity Science</span>
            </div>
            <p className="footer-text">
              Heal humanity from the inside out. A premium health intelligence platform grounded in empathetic science.
            </p>
          </div>

          {/* Platform Column */}
          <div className="footer-col">
            <h4>Platform</h4>
            <ul className="footer-links">
              <li><a href="#science" className="footer-link">Wellness Science</a></li>
              <li><a href="#dimensions" className="footer-link">8 Dimensions</a></li>
              <li><a href="#companion" className="footer-link">AI Companion</a></li>
              <li><a href="#home" className="footer-link">Telemetry</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#careers" className="footer-link">Careers</a></li>
              <li><a href="mailto:team@divinityscience.com" className="footer-link">Contact</a></li>
              <li><a href="#home" className="footer-link">About</a></li>
              <li><a href="#home" className="footer-link">Research</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="footer-col">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Data Security</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">
            &copy; {new Date().getFullYear()} Divinity Science. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy</a>
            <a href="#" className="footer-bottom-link">Terms</a>
            <a href="mailto:team@divinityscience.com" className="footer-bottom-link">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
