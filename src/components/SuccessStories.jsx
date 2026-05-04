import success1 from '../assets/images/success-1.png';
import success2 from '../assets/images/success-2.png';
import success3 from '../assets/images/success-3.png';
import success4 from '../assets/images/success-4.png';
import arrowLeft from '../assets/images/icon-arrow-left.svg';
import arrowRight from '../assets/images/icon-arrow-right.svg';
import Eyebrow from './Eyebrow.jsx';
import './SuccessStories.css';

const STORIES = [
  { img: success1, title: '56% faster product discovery', body: 'A high-volume commerce experience was redesigned so users could find what they needed faster and with less friction.' },
  { img: success2, title: 'Working prototype in 24 hours', body: 'A fintech concept moved from idea to functioning product in a single day fast enough to test, validate, and spark market interest.' },
  { img: success3, title: '4M+ views in 48 hours ', body: "A client's configurable mobile product launched with immediate traction, proving the value of speed, usability, and launch readiness." },
  { img: success4, title: 'The Real Cost of Cloud: Optimizing for the 2025 Market.', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididun' },
];

export default function SuccessStories() {
  return (
    <section className="success">
      <div className="success__head">
        <div className="success__head-row">
          <div className="success__head-left">
            <Eyebrow text="proof" size={18} color="#ffffff" />
            <h2 className="success__title">Success Stories</h2>
          </div>
          <div className="success__nav">
            <button className="success__nav-btn" aria-label="Previous"><img src={arrowLeft} alt="" /></button>
            <button className="success__nav-btn" aria-label="Next"><img src={arrowRight} alt="" /></button>
          </div>
        </div>
        <p className="success__subtitle">If any of these describe where your team is right now, we should talk.</p>
      </div>
      <div className="success__row">
        {STORIES.map((s, i) => (
          <article key={i} className="success-card">
            <div className="success-card__top">
              <div className="success-card__img">
                <img src={s.img} alt="" />
              </div>
              <div className="success-card__copy">
                <div className="success-card__industry">INDUSTRY</div>
                <h3 className="success-card__title">{s.title}</h3>
                <p className="success-card__body">{s.body}</p>
              </div>
            </div>
            <button className="success-card__btn">
              <span className="success-card__btn-v">V</span>
              <span className="success-card__btn-rest">iew Case Study</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
