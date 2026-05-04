import Eyebrow from './Eyebrow.jsx';
import './HowWeWork.css';

const CARDS = [
  { title: "Your team stays in the driver's seat", body: 'We work alongside your engineers and product managers, never around them. Decision authority stays where it belongs.' },
  { title: 'We build it so your team can own it or we stay as your delivery partner', body: 'The engagement model follows your business needs, not our convenience.' },
  { title: 'Quality is non-negotiable', body: "Compressed timelines don't mean corners cut. The speed comes from eliminating waste, not from skipping what matters." },
  { title: 'We work within your governance, processes, and pace', body: 'No mandate to change how your organization runs. We adapt to what exists and improve from the inside.' },
];

export default function HowWeWork() {
  return (
    <section className="how">
      <div className="how__left">
        <div className="how__head">
          <Eyebrow text="HOW WE WORK" size={18} color="#373737" />
          <h2 className="how__title">We don't fly in, build something, and leave.</h2>
        </div>
        <div className="how__body">
          <p>Technossus engineers are embedded in your delivery, not parachuted in to hand over a product and disappear. We work with your team as a natural extension of it: your processes, your governance, your cadence. Capability transfers as we build, so when the engagement ends, your team is stronger than when we started.</p>
          <p>&nbsp;</p>
          <p>We know that AI-led transformation raises as many questions for client teams as it answers. We move at the pace the organization can absorb, address the human side of change directly, and never treat speed as a reason to skip the hard conversations.</p>
          <p>&nbsp;</p>
          <p>Over 90% of our clients extend or expand their engagement within the first year.</p>
        </div>
      </div>
      <div className="how__grid">
        {CARDS.map((c) => (
          <div key={c.title} className="how-card">
            <div className="how-card__title">{c.title}</div>
            <div className="how-card__body">{c.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
