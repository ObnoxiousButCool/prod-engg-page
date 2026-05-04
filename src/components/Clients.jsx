import './Clients.css';

const CLIENTS = ['CeFaly', 'Word & Brown', 'Care Predictor', 'NEC', 'Bio-Rad'];

export default function Clients() {
  return (
    <div className="clients">
      <div className="clients__row">
        <span className="clients__trust">Trusted By</span>
        {CLIENTS.map((c) => (
          <span key={c} className="clients__name">{c}</span>
        ))}
      </div>
    </div>
  );
}
