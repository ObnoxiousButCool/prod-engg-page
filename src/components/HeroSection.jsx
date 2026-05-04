import heroImg from '../assets/images/hero-product-engineering.png';
import Eyebrow from './Eyebrow.jsx';
import Button from './Button.jsx';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <div className="hero__copy">
            <div className="hero__head">
              <Eyebrow text="PRODUCT ENGINEERING STUDIO" size={16} color="#424242" />
              <h1 className="hero__title">
                <span className="hero__title-medium">Great products don't stall because the idea was wrong. They stall because </span>
                <span className="hero__title-emphasis">building and scaling </span>
                <span className="hero__title-regular">are two completely different problems.</span>
              </h1>
            </div>
            <p className="hero__sub">
              Most teams discover the gap between working and scaling only after they're already in it. We work with your team from first concept through platform maturity getting to a working product faster than you'd expect, without the shortcuts that cause problems later.
            </p>
          </div>
          <div className="hero__ctas">
            <Button variant="primary">Show us the problem</Button>
            <Button variant="secondary">See how we work</Button>
          </div>
        </div>
        <div className="hero__image">
          <img src={heroImg} alt="" />
        </div>
      </div>
    </section>
  );
}
