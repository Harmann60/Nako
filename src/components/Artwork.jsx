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

// Flared strokes and a low crossbar keep the name legible at both masthead sizes.
export function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label="Nako home">
      <svg viewBox="0 0 438 106" aria-hidden="true" fill="currentColor" fillRule="evenodd">
        <path d="M0 3H26L76 66V24Q76 9 74 3H101Q99 9 99 24V103H76L25 39V82Q25 97 27 103H0Q2 97 2 82V24Q2 9 0 3Z" />
        <path d="M106 103Q110 97 115 85L148 3H178L212 85Q217 97 221 103H190L183 84H141L134 103ZM148 64H176L162 26Z" />
        <path d="M226 3H256Q254 9 254 24V46L285 13Q290 7 292 3H326L280 50L315 93Q321 100 326 103H290L263 67L254 76V82Q254 97 256 103H226Q228 97 228 82V24Q228 9 226 3Z" />
        <path d="M381 1C414 1 437 22 437 53S414 105 381 105S325 84 325 53S348 1 381 1ZM381 23C364 23 352 35 352 53S364 83 381 83S410 71 410 53S398 23 381 23Z" />
      </svg>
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
