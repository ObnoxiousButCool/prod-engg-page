import bracket from '../assets/images/bracket-red.svg';
import './Eyebrow.css';

export default function Eyebrow({ text, size = 16, color = '#424242' }) {
  return (
    <div className="eyebrow">
      <img className="eyebrow__bracket" src={bracket} alt="" aria-hidden="true" />
      <span className="eyebrow__text" style={{ fontSize: `${size}px`, color }}>{text}</span>
      <img className="eyebrow__bracket eyebrow__bracket--right" src={bracket} alt="" aria-hidden="true" />
    </div>
  );
}
