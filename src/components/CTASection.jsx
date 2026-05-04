import ctaImage from '../assets/images/cta-image.png';
import ctaVector from '../assets/images/cta-vector.svg';
import Button from './Button.jsx';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta">
      <img src={ctaVector} alt="" className="cta__vector" aria-hidden="true" />
      <div className="cta__row">
        <div className="cta__copy">
          <div className="cta__eyebrow">LET'S WORK ON IT TOGETHER</div>
          <div className="cta__main">
            <div className="cta__head">
              {/* FIGMA_FLAG: original Plus Jakarta Sans replaced with Roboto Serif */}
              {/* FIGMA_FLAG: body Inter font replaced with General Sans */}
              <h2 className="cta__title">
                <span>Bring us your </span>
                <em className="cta__title-em">toughest engineering problem.</em>
              </h2>
              <p className="cta__sub">We start with a 2-day free consulting engagement, no proposal theater, no 200-slide deck. Just your team, ours, and the real problem on the table.</p>
            </div>
            <div className="cta__btns">
              <Button variant="primary">Bring us your problems</Button>
              <Button variant="secondary">Explore solutions</Button>
            </div>
          </div>
          <p className="cta__quote">We build with your team. When we leave, the capability stays.</p>
        </div>
        <div className="cta__image">
          <img src={ctaImage} alt="" />
        </div>
      </div>
    </section>
  );
}
