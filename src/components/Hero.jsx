import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Arrow } from './Artwork';
import Ambience from './Ambience';
import './poster.css';

// Original lettering sized to the open sky in each print.
function Lettering() {
  return (
    <h1>
      <span className="sr">Nako</span>
      <svg viewBox="0 0 501 135" aria-hidden="true" fill="currentColor" fillRule="evenodd">
        <path d="M0 3h43l43 77V17l-12-4V3h42v10l-10 4v115H78L29 45v73l12 4v10H0v-10l10-4V17L0 13Z" />
        <path d="M115 132v-10l10-4L162 3h39l37 115 9 4v10h-62v-10l12-4-6-22h-40l-6 22 12 4v10Zm41-53h30l-15-52Z" />
        <path d="M249 3h58v10l-10 4v47l40-47-11-4V3h48v10l-13 4-31 35 40 66 11 4v10h-62v-10l9-4-25-43-6 7v36l10 4v10h-58v-10l10-4V17l-10-4Z" />
        <path d="M436 0c39 0 64 25 64 67s-25 68-64 68-63-26-63-68 24-67 63-67Zm0 14c-17 0-22 16-22 53s5 54 22 54 23-17 23-54-6-53-23-53Z" />
      </svg>
    </h1>
  );
}

export default function Hero() {
  const poster = useRef(null);
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.print-copy > *', {
          y: 12,
          opacity: 0,
          stagger: 0.08,
          duration: 0.68,
          ease: 'power2.out',
        });
        gsap.to('.print-scene', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: poster.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      },
      poster,
    );
    return () => motion.revert();
  }, []);
  return (
    <header className="poster" ref={poster}>
      <picture className="print-scene">
        <source media="(max-aspect-ratio: 1/1)" srcSet="/asset/nako-print-tall.webp" />
        <img
          fetchPriority="high"
          src="/asset/nako-print.webp"
          alt="Travel poster of Nako Lake under snow peaks, with the village on the hillside"
        />
      </picture>
      <div className="print-copy">
        <p className="province">Kinnaur, Himachal Pradesh</p>
        <Lettering />
        <p className="print-sub">A lake village in the Himalayas</p>
        <Link to="/#village" className="print-action">
          Explore the village <Arrow angle={90} size={19} />
        </Link>
      </div>
      <Ambience />
    </header>
  );
}
