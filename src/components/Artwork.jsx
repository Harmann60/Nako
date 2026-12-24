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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

// Drawn for the cover. The letters extend below the silhouette of the ridge.
export function Lettering() {
  return (
    <svg viewBox="0 0 777 218" aria-hidden="true" fill="currentColor" fillRule="evenodd">
      <path d="M3 6H67L165 142V60Q165 23 141 13V6H205V13Q184 24 184 60V215H157L44 56V161Q44 192 69 203V210H2V203Q25 192 25 161V48Q25 24 3 13Z" />
      <path d="M273 10L324 0 390 175Q399 198 414 203V210H320V203Q341 199 333 175L324 149H252L244 172Q236 197 259 203V210H193V203Q211 198 223 166L277 24ZM259 131H318L289 47Z" />
      <path d="M394 6H487V13Q468 18 468 47V102L520 46Q545 19 522 13V6H597V13Q575 16 547 46L508 87Q533 98 553 143L569 176Q580 199 602 203V210Q550 222 529 206Q515 197 505 169L492 132Q486 116 479 115L468 127V170Q468 198 487 203V210H394V203Q413 198 413 170V47Q413 18 394 13Z" />
      <path d="M677 1C738 1 775 46 775 106C775 169 735 215 674 215C613 215 577 170 577 109C577 47 618 1 677 1ZM669 17C643 17 632 50 635 106C638 163 653 199 683 199C710 199 720 166 717 111C714 52 698 17 669 17Z" />
    </svg>
  );
}

export function Peaks() {
  return (
    <svg
      viewBox="0 0 74 51"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M23 21A14 14 0 0 1 49 21M36 1v5m-8-4 2 5M20 6l4 4m-10 2 5 3m-9 6 6 1M44 2l-2 5m10-1-4 4m10 2-5 3m9 6-6 1" />
      <path d="m2 39 18-15 6 5 10-14 13 16 6-7 17 15M18 39l8-10m10-14-3 14 4-3 5 8m13-10-3 11 4-2 3 5M10 42h51m-40 4h32m-25 4h12" />
    </svg>
  );
}

export function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label="Nako home">
      <Peaks />
      <Lettering />
    </Link>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link className="text-link" to={to}>
      {children}
      <Arrow size={20} angle={-45} />
    </Link>
  );
}
