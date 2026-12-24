import { Link } from 'react-router-dom';

export function Arrow({ angle = 0, size = 22 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      style={{ transform: 'rotate(' + angle + 'deg)' }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label="Nako home">
      <svg viewBox="0 0 60 54" aria-hidden="true" fill="currentColor">
        <circle cx="30" cy="24" r="23" fill="var(--red)" />
        <path d="M0 36l15-16 5 4L31 8l12 16 5-4 12 16z" stroke="#f6e4be" strokeWidth="2" />
        <path fill="#f6e4be" d="M31 10l-6 17 6-5 7 6Zm-16 12-5 10 6-5 3 2zm33 0 3 9-4-4-4 2Z" />
        <path
          stroke="currentColor"
          strokeWidth="2.4"
          fill="none"
          d="M5 41q6-4 12 0t12 0t12 0t13 0M10 47q4-3 10 0t10 0t10 0t10 0M20 52h20"
        />
      </svg>
      <span>Visit Nako</span>
    </Link>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link className="text-link" to={to}>
      {children}
      <Arrow size={19} angle={-45} />
    </Link>
  );
}
