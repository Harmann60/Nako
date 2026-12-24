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
      <svg
        aria-hidden="true"
        viewBox="0 0 72 46"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <circle cx="22" cy="11" r="5" fill="currentColor" stroke="none" />
        <path d="m1 37 9-8 8-10 6 5L37 5l7 11 5 5 5-6 9 13 8 6M10 36l11-8 3-4m-7 13 11-10 9-22-2 14 6 8-3 1 6 8M33 24l-9 11m17-17 9 11m-4-5 3-3m1 15 4-21 3 13 10 9M29 36l6-6 1 4 3 2M4 40h56m-40 4h17" />
      </svg>
      Nako
    </Link>
  );
}

export function Sun() {
  return (
    <svg className="sun" viewBox="0 0 130 65" fill="none" stroke="currentColor" aria-hidden="true">
      {Array.from({ length: 33 }, (_, i) => (
        <path
          key={i}
          transform={'rotate(' + i * 5.625 + ' 65 60)'}
          d={i % 2 ? 'M19 60H34' : 'M8 60H34'}
        />
      ))}
      <path d="M40 60a25 25 0 0 1 50 0M0 60h130M27 64h76" />
    </svg>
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
