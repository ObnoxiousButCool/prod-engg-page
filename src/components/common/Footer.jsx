import logo from '../../assets/images/logo-footer.png';
import backdrop from '../../assets/images/footer-backdrop.png';
import iconLinkedIn from '../../assets/images/icon-linkedin.png';
import iconX from '../../assets/images/icon-x.png';
import iconFacebook from '../../assets/images/icon-facebook.png';
import './Footer.css';

const CAPABILITIES = [
  'AI Led Business Transformation',
  'Product Engineering',
  'Data Intelligence & Analytics',
  'Cloud Consulting & Support',
  'Digital Experience Design',
  'Quality Engineering & Verification',
  'AI Studio',
];

const INDUSTRIES = ['Healthcare', 'Insurance & Mortgage', 'HiTech / SaaS'];

const COMPANY = ['About Us', 'Careers', 'Insights', 'Contact'];

export default function Footer() {
  return (
    <footer className="footer">
      <img src={backdrop} alt="" className="footer__backdrop" aria-hidden="true" />
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <img src={logo} alt="Technossus" />
          </div>
          <div className="footer__brand-body">
            <p className="footer__tagline">Leading the charge in enterprise digital transformation, combining deep technical expertise with a relentless focus on client success.</p>
            <div className="footer__social">
              <div className="footer__social-icon footer__social-icon--li"><img src={iconLinkedIn} alt="LinkedIn" /></div>
              <div className="footer__social-icon footer__social-icon--x"><img src={iconX} alt="X" /></div>
              <div className="footer__social-icon footer__social-icon--fb"><img src={iconFacebook} alt="Facebook" /></div>
            </div>
          </div>
        </div>
        <div className="footer__col footer__col--cap">
          <h4 className="footer__heading">Capabilities</h4>
          <ul className="footer__list">
            {CAPABILITIES.map((c) => (
              <li key={c} className="footer__item">{c}</li>
            ))}
          </ul>
        </div>
        <div className="footer__col footer__col--ind">
          <h4 className="footer__heading">Industries</h4>
          <ul className="footer__list footer__list--ind">
            {INDUSTRIES.map((c) => (
              <li key={c} className="footer__item">{c}</li>
            ))}
          </ul>
        </div>
        <div className="footer__col footer__col--co">
          <h4 className="footer__heading">Company</h4>
          {COMPANY.map((c) => (
            <div key={c} className="footer__item">{c}</div>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <div className="footer__copy">© 2026 Technossus. All rights reserved.</div>
        <div className="footer__links">
          <a className="footer__link" href="#">Privacy Policy</a>
          <a className="footer__link" href="#">Terms of Service</a>
          <a className="footer__link" href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
