import Eyebrow from './Eyebrow.jsx';
import './MetricsSection.css';

const METRICS = [
  { title: 'Weeks, not quarters', body: 'From concept to working product compressed without shortcuts' },
  { title: '70% of product delays', body: 'Are scope and discovery failures, not engineering ones, we solve for the front of the problem, not just the build' },
  { title: '1→N is where most products stall', body: 'Scaling a product is a different discipline than building one, we bring both' },
  { title: 'Built to hand off. Built to stay.', body: "Your team owns it when we're done or we transition into a managed services model with predictable costs and outcomes we're accountable for" },
];

export default function MetricsSection() {
  return (
    <section className="metrics">
      <Eyebrow text="THE SHIFT" size={16} color="#424242" />
      <div className="metrics__panel">
        <div className="metrics__corner metrics__corner--tl" />
        <div className="metrics__corner metrics__corner--br" />
        <div className="metrics__inner">
          <div className="metrics__copy">
            <h2 className="metrics__title">Your product team didn't sign up to spend six months finding out if the idea works.</h2>
            <p className="metrics__body">
              The window between idea and evidence used to be measured in quarters. Today, AI-accelerated engineering compresses that window to weeks not by cutting corners, but by eliminating the cycles that never needed to exist. The teams we work with don't abandon their instincts or their existing investments. They get to the answer faster, then build on ground they've actually tested.
            </p>
          </div>
          <div className="metrics__grid">
            {METRICS.map((m) => (
              <div className="metric-card" key={m.title}>
                <div className="metric-card__title">{m.title}</div>
                <div className="metric-card__body">{m.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
