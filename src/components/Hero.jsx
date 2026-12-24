import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow } from './Artwork';
import usePhotoSwipe from '../hooks/usePhotoSwipe';
import Ambience from './Ambience';
import './views.css';

const views = [
  {
    photo: 'lake-view',
    name: 'Nako Lake',
    alt: 'The green lake below the roofs of Nako and the ridges of the Himalayas',
    focus: '49% 39%',
    by: 'Ktoya',
    to: '/experiences/nako-lake',
  },
  {
    photo: 'gate',
    name: 'Monastery gate',
    alt: 'The painted gateway on the way into Nako Monastery',
    focus: '51% 59%',
    by: 'Michael Scalet',
    to: '/experiences/nako-monastery',
  },
  {
    photo: 'roofs',
    name: 'Village rooftops',
    alt: 'Prayer flags on the flat roofs above Nako’s fields',
    focus: '48% 51%',
    by: 'Nrr1729',
    to: '/#village',
  },
  {
    photo: 'road',
    name: 'The road to Nako',
    alt: 'A painted bus on a mountain road below the snowy peaks',
    focus: '36% 25%',
    by: 'Steve Bennett',
    to: '/planning',
  },
];
const number = (n) => String(n).padStart(2, '0');

function ScreenIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      width="22"
      height="22"
      stroke="currentColor"
      strokeWidth="1.55"
      aria-hidden="true"
    >
      <path d={open ? 'M4 4l16 16M4 20 20 4' : 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'} />
    </svg>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const modal = useRef(null);
  const swipe = usePhotoSwipe(move);
  const active = views[index];
  function move(by) {
    setIndex((i) => (i + by + views.length) % views.length);
  }
  function show() {
    modal.current.showModal();
    setExpanded(true);
  }
  function gallery(full = false) {
    return (
      <div
        className="view"
        role="region"
        aria-label="Views of Nako"
        aria-roledescription="carousel"
        {...swipe}
      >
        {views.map(({ photo, focus, alt }, i) => (
          <img
            key={photo}
            alt={alt}
            aria-hidden={i !== index}
            className={i === index ? 'current' : ''}
            style={{ objectPosition: full ? 'center' : focus }}
            src={'/asset/' + photo + '.webp'}
            srcSet={!full && !i ? '/asset/lake-small.webp 950w, /asset/lake-view.webp 1990w' : undefined}
            sizes={!full && !i ? '(max-width: 700px) 940px, 100vw' : undefined}
            fetchPriority={i === index ? 'high' : 'low'}
            draggable="false"
          />
        ))}
        <div className="view-bar">
          <div className="view-caption" aria-live="polite" aria-atomic="true">
            {full ? (
              <span>{active.name}</span>
            ) : (
              <Link to={active.to}>
                {active.name} <Arrow size={28} angle={-45} />
              </Link>
            )}
            <p>{full ? 'Photograph by ' + active.by : 'Kinnaur, Himachal Pradesh'}</p>
          </div>
          {full ? (
            <Ambience />
          ) : (
            <Link className="down" aria-label="Explore the village" to="/#village">
              <Arrow size={30} angle={90} />
            </Link>
          )}
          <div className="view-tools">
            <span className="view-no" aria-hidden="true">
              {number(index + 1)}
              <i>
                <b style={{ width: ((index + 1) / views.length) * 100 + '%' }} />
              </i>
              {number(views.length)}
            </span>
            <button className="circle" aria-label="Previous view" onClick={() => move(-1)}>
              <Arrow angle={180} />
            </button>
            <button className="circle" aria-label="Next view" onClick={() => move(1)}>
              <Arrow />
            </button>
            <button
              className="expand"
              aria-label={full ? 'Close full view' : 'Open full view'}
              onClick={full ? () => modal.current.close() : show}
            >
              <ScreenIcon open={full} />
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <section
      className="opening"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
    >
      {gallery()}
      <dialog
        ref={modal}
        className="full-view"
        aria-label="Nako photographic tour"
        data-lenis-prevent=""
        onClose={() => setExpanded(false)}
      >
        {expanded && gallery(true)}
      </dialog>
    </section>
  );
}
