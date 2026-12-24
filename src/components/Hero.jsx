import { gsap } from 'gsap';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lettering, Arrow } from './Artwork';
import usePhotoSwipe from '../hooks/usePhotoSwipe';
import Ambience from './Ambience';
import './views.css';

const views = [
  {
    photo: 'nakobg',
    name: 'Nako village',
    alt: 'A panorama of Nako Lake and whitewashed houses below the sunlit peaks',
    focus: '50% 40%',
    to: '/#village',
  },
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

function ScreenIcon() {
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
      <path d="M4 4l16 16M4 20 20 4" />
    </svg>
  );
}

// Coordinates follow the snow line of the original 1376 × 768 cover artwork.
function Cover({ visible }) {
  const scene = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.to('.summit-type', {
          yPercent: 58,
          ease: 'none',
          scrollTrigger: {
            trigger: scene.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      },
      scene,
    );
    return () => media.revert();
  }, []);
  return (
    <div className="cover" ref={scene}>
      <div className="landscape">
        <img className="sky" src="/asset/nakobg.webp" alt="" fetchPriority="high" draggable="false" />
        <div className="summit-type">
          <p>Kinnaur, Himachal Pradesh</p>
          <h1>
            <span className="sr">Nako</span>
            <Lettering />
          </h1>
          <svg className="swifts" viewBox="0 0 132 85" aria-hidden="true">
            <path d="M4 40Q21 36 33 45Q40 27 66 25Q41 33 36 51Q28 43 4 40Z" />
            <path d="M81 6Q97 10 103 22Q111 13 130 16Q112 17 101 29Q96 16 81 6Z" />
            <path d="M61 64Q72 64 81 73Q92 64 111 70Q94 68 81 79Q74 69 61 64Z" />
          </svg>
        </div>
        <svg width="0" height="0" aria-hidden="true">
          <defs>
            <clipPath id="ridge" clipPathUnits="objectBoundingBox">
              <path
                transform="scale(.000726744 .001302083)"
                d="M0 177L42 199L64 198L106 182L120 179L126 181L142 171L153 172L186 186L205 188L248 171L264 176L275 184L296 196L326 192L348 182L365 184L373 180L382 184L388 178L405 177L434 165L440 168L461 152L486 164L498 160L522 173L542 188L568 185L595 169L618 170L639 175L650 172L666 162L697 171L716 161L737 156L748 149L776 132L790 128L804 132L807 137L814 136L820 141L840 130L845 135L854 138L875 131L884 124L894 125L918 147L926 144L947 152L960 164L981 162L1000 165L1031 149L1066 164L1074 173L1086 172L1125 193L1168 196L1218 179L1232 186L1269 178L1292 194L1376 182V768H0Z"
              />
            </clipPath>
          </defs>
        </svg>
        <img
          className="mountains"
          src="/asset/nakobg.webp"
          alt={visible ? views[0].alt : ''}
          draggable="false"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const [{ index, previous }, setFrame] = useState({ index: 0, previous: 0 });
  const [expanded, setExpanded] = useState(false);
  const modal = useRef(null);
  const swipe = usePhotoSwipe(move);
  const active = views[index];
  function move(by) {
    setFrame(({ index }) => ({ previous: index, index: (index + by + views.length) % views.length }));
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
        {!full && <Cover visible={index === 0} />}
        {/* Keep the outgoing frame underneath the incoming one while it fades in. */}
        {(full ? [index] : [previous, index].filter(Boolean)).map((frame) => {
          const view = views[frame];
          const responsive = !full && frame === 1;
          return (
            <img
              key={view.photo}
              alt={frame === index ? view.alt : ''}
              className={frame === index ? 'current' : index === 0 ? 'returning' : 'previous'}
              style={{ objectPosition: full ? 'center' : view.focus }}
              src={'/asset/' + view.photo + '.webp'}
              draggable="false"
              srcSet={
                responsive ? '/asset/lake-small.webp 950w, /asset/lake-view.webp 1990w' : undefined
              }
              sizes={responsive ? '(max-width: 700px) 940px, 100vw' : undefined}
            />
          );
        })}
        <div className="view-bar">
          <div className="view-tools">
            <button className="circle" aria-label="Previous view" onClick={() => move(-1)}>
              <Arrow angle={180} />
            </button>
            <button className="circle" aria-label="Next view" onClick={() => move(1)}>
              <Arrow />
            </button>
            <span className="view-no" aria-hidden="true">
              {number(index + 1)}
              <i>
                <b style={{ width: ((index + 1) * 100) / views.length + '%' }} />
              </i>
              {number(views.length)}
            </span>
          </div>
          <div aria-live="polite" aria-atomic="true" className={full ? 'view-caption' : 'sr'}>
            {active.name} · {active.by ? 'Photograph by ' + active.by : 'Cover artwork'}
          </div>
          {full ? (
            <>
              <Link to="/journal" className="all-images">
                All photographs <Arrow angle={-45} size={17} />
              </Link>
              <Ambience />
              <button
                className="expand"
                aria-label="Close full view"
                onClick={() => modal.current.close()}
              >
                <ScreenIcon />
              </button>
            </>
          ) : (
            <>
              {index === 0 ? (
                <Link className="down" aria-label="Scroll to explore the village" to="/#village">
                  Scroll to explore <Arrow size={22} angle={90} />
                </Link>
              ) : (
                <Link className="scene-guide" to={active.to}>
                  {active.name} <Arrow size={20} angle={-45} />
                </Link>
              )}
              <button
                className="gallery-stack"
                aria-label="View gallery"
                aria-haspopup="dialog"
                onClick={show}
              >
                <span aria-hidden="true">
                  {['lake-small', 'gate', 'roofs'].map((photo) => (
                    <img
                      key={photo}
                      src={'/asset/' + photo + '.webp'}
                      alt=""
                      fetchPriority="low"
                      draggable="false"
                    />
                  ))}
                </span>
                <span>
                  View gallery <Arrow angle={-45} size={18} />
                </span>
              </button>
            </>
          )}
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
