import iconDefault from '../assets/images/icon-service-default.svg';
import iconActive from '../assets/images/icon-service-active.svg';
import Eyebrow from './Eyebrow.jsx';
import './ServiceOfferings.css';

const ITEMS = [
  { id: 1, title: <>Discovery & <span className="service-item__title-low">INCUBATION</span></>, body: 'Find out if the idea works before you bet the quarter on it.', active: false },
  { id: 2, title: <>P<span className="service-item__title-low">RODUCT SCALING & ENGINEERING</span></>, body: 'Find out if the idea works before you bet the quarter on it.', active: false },
  { id: 3, title: 'Enterprise integration & product architecture', body: <>Your systems know things your business needs. <em>They're just not talking to each other.</em></>, active: true },
  { id: 4, title: 'AI & SaaS product augmentation', body: <>The product works.<em> Now make it work like it was built today.</em></>, active: false },
  { id: 5, title: 'Application modernization', body: <>Keep the business logic.<em> Lose the technical debt holding it hostage.</em></>, active: false },
  { id: 6, title: 'Product support automation', body: <>Product support burden doesn't have to<em> scale with your product's success.</em></>, active: false },
  { id: 7, title: 'Continuous delivery & release engineering', body: <>The best release is the one nobody notices.<br />Getting there should feel routine.</>, active: false },
];

export default function ServiceOfferings() {
  return (
    <section className="services">
      <div className="services__head">
        <Eyebrow text="SERVICE OFFERINGS" size={16} color="#424242" />
        <h2 className="services__title">
          <span>From first idea to production operations </span>
          <span className="services__title--red">every stage, one team.</span>
        </h2>
      </div>
      <div className="services__row">
        <div className="services__list">
          {ITEMS.map((it) => (
            <div key={it.id} className={`service-item${it.active ? ' service-item--active' : ''}`}>
              <img className="service-item__icon" src={it.active ? iconActive : iconDefault} alt="" aria-hidden="true" />
              <div className="service-item__copy">
                <div className="service-item__title">{it.title}</div>
                <div className="service-item__body">{it.body}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="card2">
          <div className="card2__head">
            <div className="card2__eyebrow">
              <span className="card2__bracket">[</span>
              <span className="card2__eyebrow-text">Enterprise integration & product architecture</span>
              <span className="card2__bracket card2__bracket--right">]</span>
            </div>
            <h3 className="card2__title">
              <span>Your systems know things your business needs. </span>
              <em>They're just not talking to each other.</em>
              <span className="card2__title-extra">Heading</span>
            </h3>
          </div>
          <div className="card2__body">
            <p>Most organizations aren't short on systems, they're short on connections between them. Inventory sits in one place, finance in another, supply chain somewhere else entirely. The gaps between them create manual work, delayed decisions, and business logic that lives in spreadsheets rather than software.</p>
            <p>&nbsp;</p>
            <p>We work with your product and architecture teams to design and build the integration layer that connects your systems of record, so data flows where it needs to, processes run the way the business actually works, and your product architecture supports the organization rather than fighting it.</p>
          </div>
          <div className="card2__quote">
            Gartner: 80% of product launches require significant changes after initial rollout due to market disruptions and evolving customer needs.
          </div>
        </div>
      </div>
    </section>
  );
}
