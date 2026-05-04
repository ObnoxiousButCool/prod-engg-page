import card3Bg from '../assets/images/card3-bg.png';
import Eyebrow from './Eyebrow.jsx';
import './SoundFamiliar.css';

const QUOTES = [
  { quote: '"We’ve been in discovery for months and still aren’t sure what we’re building."', body: 'The idea is solid. The scope keeps shifting. Discovery has become the project rather than the path to the project.', leading: 24 },
  { quote: '"We shipped a product, but now every new feature feels like open-heart surgery."', body: "Launch was a success. But the architecture that got you there isn't the one that scales. Every sprint costs more than the last.", leading: 24 },
  { quote: '"We know AI could improve our product, we just haven’t found the right entry point."', body: 'The capability exists. The use cases are obvious in hindsight. But nobody has the bandwidth to scope it properly while keeping the product running.', leading: 22 },
  { quote: '"Our teams pull data from three different systems to answer one question."', body: "Inventory, finance, and supply chain each have their version of reality. Nobody trusts the numbers until they've reconciled them manually.", leading: 24 },
];

export default function SoundFamiliar() {
  return (
    <section className="familiar">
      <div className="familiar__head">
        <Eyebrow text="SOUND FAMILIAR" size={18} color="#373737" />
        <h2 className="familiar__title">The situations we hear most.</h2>
      </div>
      <div className="familiar__row">
        <div className="familiar__grid">
          {QUOTES.map((q, i) => (
            <div key={i} className="familiar-card">
              <h3 className="familiar-card__quote">{q.quote}</h3>
              <p className="familiar-card__body" style={{ lineHeight: `${q.leading}px` }}>{q.body}</p>
            </div>
          ))}
        </div>
        <div className="card3">
          <img src={card3Bg} alt="" className="card3__bg" />
          <h3 className="card3__title">Here&rsquo;s how we help</h3>
          <p className="card3__body">Building and scaling products can be challenging. That&rsquo;s why, we help teams build momentum with stronger product foundations, steadier delivery, and engineering support that keeps progress moving, without disrupting what already works.</p>
        </div>
      </div>
    </section>
  );
}
