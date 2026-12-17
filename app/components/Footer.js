import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-grid">
        <div>
          <div className="footer-header">
            <div className="brand">
              <img src="/favicon.jpg" alt="" className="brand-mark" />
              <span>Quantorule</span>
            </div>
            <p className="footer-tagline">Technology strategy and delivery for growing organizations. Custom software, cloud transformation, data platforms, and managed operations.</p>
            <div className="footer-contact">
              <p><strong>Email:</strong> <a href="mailto:info@quantorule.com">info@quantorule.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+16474954282">+1 647-495-4282</a></p>
              <p><strong>Based in:</strong> Toronto, ON Canada</p>
            </div>
          </div>
        </div>

        <div>
          <p className="footer-label">Services</p>
          <ul className="footer-links">
            <li><a href="/services#services">All Services</a></li>
            <li><Link href="/services/software-development">Software Development</Link></li>
            <li><Link href="/services/cloud-infrastructure">Cloud & Infrastructure</Link></li>
            <li><Link href="/services/data-analytics">Data & Analytics</Link></li>
            <li><Link href="/services/cyber-security">Cyber Security</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Company</p>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/industries">Industries</Link></li>
            <li><Link href="/how-we-work">How We Work</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Start a Conversation</p>
          <ul className="footer-links">
            <li><Link href="/contact">Get in Touch</Link></li>
            <li><a href="mailto:info@quantorule.com">Send Email</a></li>
            <li><a href="tel:+16474954282">Call Us</a></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms and Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom page-width">
        <p>&copy; {new Date().getFullYear()} Quantorule. All rights reserved.</p>
        <p>Quantorule is a subsidiary of Codeqube Inc, operating under its own brand identity.</p>
      </div>
    </footer>
  );
}
