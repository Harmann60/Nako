import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Arrow } from './Artwork';
import Ambience from './Ambience';

const scenes = [
  ['nakobg', 'The lake and village at golden hour'],
  ['aboutnako', 'Prayer flags in the village lanes'],
  ['tashigang-ridge', 'A ridge trail above the valley'],
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const hero = useRef(null);
  const start = useRef();
  function advance(step) {
    setCurrent((old) => (old + step + scenes.length) % scenes.length);
  }
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.hero-copy > *', {
          opacity: 0,
          y: 16,
          stagger: 0.09,
          duration: 0.85,
          ease: 'power3.out',
        });
        gsap.to('.landscape', {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      },
      hero,
    );
    return () => media.revert();
  }, []);
  return (
    <header
      className="hero"
      ref={hero}
      aria-label="Nako landscapes"
      onTouchStart={(e) => {
        start.current = e.touches[0];
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const dx = start.current.clientX - e.changedTouches[0].clientX;
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > Math.abs(start.current.clientY - e.changedTouches[0].clientY) * 2
        )
          advance(Math.sign(dx));
      }}
    >
      <div className="landscape">
        {scenes.map(([src, caption], i) => (
          <img
            key={src}
            src={'/asset/' + src + '.webp'}
            alt={caption}
            aria-hidden={current !== i}
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={i === current ? 'visible' : ''}
          />
        ))}
      </div>
      <div className="hero-copy">
        <p className="eyebrow">
          <span />
          Kinnaur, Himachal Pradesh
          <span />
        </p>
        <h1>Nako</h1>
        <p className="tagline">Between the mountains and the sky</p>
      </div>
      <div className="hero-foot">
        <Ambience />
        <Link to="/#village" className="scroll" aria-label="Scroll to explore">
          Scroll to explore
          <svg width="14" height="38" viewBox="0 0 14 38" aria-hidden="true">
            <path d="M7 0V36M1 29l6 7 6-7" stroke="currentColor" strokeWidth="1.3" fill="none" />
          </svg>
        </Link>
        <div className="controls">
          <div className="counter" aria-live="polite" aria-atomic="true">
            0{current + 1}
            <span className="progress">
              <i style={{ transform: 'translateX(' + current * 100 + '%)' }} />
            </span>
            <span>03</span>
            <span className="sr">{scenes[current][1]}</span>
          </div>
          <button aria-label="Previous view" className="circle" onClick={() => advance(-1)}>
            <Arrow angle={180} />
          </button>
          <button aria-label="Next view" className="circle" onClick={() => advance(1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </header>
  );
}
