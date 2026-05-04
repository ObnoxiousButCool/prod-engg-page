import './Button.css';

export default function Button({ children, variant = 'primary', className = '' }) {
  return (
    <button type="button" className={`btn btn--${variant} ${className}`.trim()}>
      <span className="btn__label">{children}</span>
    </button>
  );
}
