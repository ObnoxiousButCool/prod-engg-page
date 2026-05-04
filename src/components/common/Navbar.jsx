import logo from '../../assets/images/logo.png';
import Button from '../Button.jsx';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'How We Help', active: false },
  { label: 'Service Offerings', active: true },
  { label: 'AI Studio', active: false },
  { label: 'Industries', active: false },
  { label: 'Resources', active: false },
  { label: 'About Us', active: false },
  { label: 'Careers', active: false },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__logo">
          <img src={logo} alt="Technossus" />
        </div>
        <nav className="navbar__nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`navbar__link${item.active ? ' navbar__link--active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button variant="dark">Contact us</Button>
      </div>
    </header>
  );
}
