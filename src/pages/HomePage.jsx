import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { Arrow, TextLink, Peaks } from '../components/Artwork';
import useContentData from '../hooks/useContentData';
import './village.css';

function Village() {
  return (
    <section id="village" className="welcome container section">
      <div className="intro reveal">
        <h2>
          Mountains,
          <br />
          <em>upside down.</em>
        </h2>
        <p>
          From the road up the Spiti valley, it’s easy to miss Nako Lake. Look between two houses, past a
          row of willows, and you’ll see the snowy peaks reflected in the water.
        </p>
        <p>
          Here in Kinnaur, a walk from the shore takes you through lanes barely wide enough for two
          people. Look up for stacks of brushwood on the roofs and prayer flags above the doorways.
        </p>
        <Link className="pill" to="/experiences#map">
          Open the village map <Arrow angle={-45} size={18} />
        </Link>
      </div>
      <div className="scrapbook reveal">
        <img
          className="water"
          loading="lazy"
          src="/asset/reflection.webp"
          alt="The peaks reflected in Nako Lake"
        />
        <img
          className="print"
          loading="lazy"
          src="/asset/flags.webp"
          alt="Prayer flags beside a ladder on a village rooftop"
        />
        <Link className="postmark" to="/planning" aria-label="Getting to Nako at 3,663 metres">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <path id="post-ring" d="M80 80m-60 0a60 60 0 1 1 120 0a60 60 0 1 1 -120 0" />
            </defs>
            <text>
              <textPath href="#post-ring" textLength="377">
                NAKO ✦ 3,663 M ✦ KINNAUR ✦ INDIA ✦
              </textPath>
            </text>
          </svg>
          <Peaks />
        </Link>
      </div>
    </section>
  );
}

const walks = [
  ['lake', 'Beside Nako Lake', '/experiences/nako-lake', 'Willows in autumn beside the lake'],
  ['mandala', 'The painted temples', '/experiences/nako-monastery', 'A mandala in Nako Monastery'],
  ['snow', 'Towards Tashigang', '/experiences/tashigang-gompa', 'The snowy ridges of Gangchhua'],
  ['khab', 'Khab Sangam', '/experiences/khab-hangrang', 'The road bridge at Khab'],
];

function Walks() {
  const track = useRef(null);
  const [edge, setEdge] = useState('start');
  useEffect(() => {
    const strip = track.current;
    function update() {
      setEdge(
        strip.scrollLeft < 2
          ? 'start'
          : strip.scrollWidth - strip.clientWidth - strip.scrollLeft < 2
            ? 'end'
            : '',
      );
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    strip.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', update);
    };
  }, []);
  function step(direction) {
    const strip = track.current;
    const starts = Array.from(
      strip.children,
      (item) => item.offsetLeft - strip.firstElementChild.offsetLeft,
    );
    const destination =
      direction > 0
        ? starts.find((x) => x > strip.scrollLeft + 3)
        : starts.reverse().find((x) => x < strip.scrollLeft - 3);
    strip.scrollTo({
      left: destination ?? (direction > 0 ? strip.scrollWidth : 0),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <section id="around" className="walks" aria-label="Explore Nako">
      <div className="rail-heading">
        <h2>
          Around <em>Nako</em>
        </h2>
        <div>
          <button
            className="circle"
            aria-label="Previous places"
            disabled={edge === 'start'}
            onClick={() => step(-1)}
          >
            <Arrow angle={180} />
          </button>
          <button
            className="circle"
            aria-label="More places"
            disabled={edge === 'end'}
            onClick={() => step(1)}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <div className="rail" ref={track} data-lenis-prevent-touch="">
        {walks.map(([photo, title, to, alt]) => (
          <Link to={to} key={to}>
            <div className="crop">
              <img loading="lazy" src={'/asset/' + photo + '.webp'} alt={alt} />
            </div>
            <h3>
              {title} <Arrow angle={-45} />
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

const details = [
  {
    image: 'alleys',
    title: 'The narrow lanes',
    text: 'Look past the bend and you’ll see a cow standing in front of a wooden balcony. Paths like this can lead straight into a family courtyard. If you’re unsure of the way, ask before going further.',
  },
  {
    image: 'woods',
    title: 'Up on the roof',
    text: 'From the street below, a low roof can look almost like a hedge. Bundles of wood lie across the top of whitewashed walls, with the ends of the branches hanging over the lane.',
  },
  {
    image: 'steps',
    title: 'A ladder for a stair',
    text: 'A length of wood, a few footholds and a verandah well above the street. John Hill photographed this little way up to a doorway in 2010.',
  },
  {
    image: 'stones',
    title: 'A turn in the path',
    text: 'Notice where the loose stones end and the boulders begin. In this part of Nako, the footpath and the walls both bend around the same outcrop.',
  },
];

function PhotoStory() {
  const [current, setCurrent] = useState(0);
  const story = details[current];
  return (
    <section className="story section container">
      <div className="story-photo">
        <img
          key={story.image}
          loading="lazy"
          src={'/asset/' + story.image + '.webp'}
          alt={story.title}
        />
      </div>
      <div>
        <h2>
          Between <br />
          the <em>houses</em>
        </h2>
        <div className="chapters">
          {details.map(({ title, text }, i) => (
            <div key={title}>
              <button
                aria-expanded={current === i}
                aria-controls={'detail-' + i}
                onClick={() => setCurrent(i)}
              >
                {title}
                <Arrow size={19} angle={current === i ? -45 : 90} />
              </button>
              <p hidden={current !== i} id={'detail-' + i}>
                {text}
              </p>
            </div>
          ))}
        </div>
        <TextLink to="/journal">See the photo journal</TextLink>
      </div>
    </section>
  );
}

function Seasons() {
  const { data, isLoading, error } = useContentData('/data/events.json');
  const [current, setCurrent] = useState('Autumn');
  const season = data.find((item) => item.date === current) ?? data[0];
  return (
    <section
      id="seasons"
      className="season-switch"
      data-season={current}
      aria-label="Nako through the seasons"
    >
      <div className="container">
        <div className="season-controls">
          <h2>Nako in…</h2>
          {isLoading && <p role="status">Loading seasons…</p>}
          {error && <p role="alert">Please refresh to load the calendar.</p>}
          <div role="group" aria-label="Choose a season">
            {data.map(({ date }) => (
              <button key={date} aria-pressed={season.date === date} onClick={() => setCurrent(date)}>
                {date}
                <Arrow angle={-35} size={36} />
              </button>
            ))}
          </div>
        </div>
        <div className="season-panel" aria-live="polite" aria-atomic="true">
          {season && (
            <article key={season.date}>
              <div className="season-print">
                <img loading="lazy" src={'/asset/' + season.image + '.webp'} alt={season.title} />
              </div>
              <h3>{season.title}</h3>
              <p>{season.desc}</p>
            </article>
          )}
          <TextLink to="/events">Read the seasonal calendar</TextLink>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="visit">
      <div className="container">
        <div>
          <h2>
            Stay the <em>night.</em>
          </h2>
          <p>
            For a view of the water, look along the road beside the lake. For supper with a family, ask a
            homestay what’s cooking before you arrive.
          </p>
          <Link className="pill" to="/stays">
            Find a place to stay <Arrow angle={-45} size={18} />
          </Link>
        </div>
        <div className="visit-links">
          <Link to="/stays?type=Homestay">
            Homestays <Arrow angle={-45} />
          </Link>
          <Link to="/stays?type=Hotel">
            Hotels <Arrow angle={-45} />
          </Link>
          <Link to="/stays?type=Camp">
            Camping <Arrow angle={-45} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default function HomePage() {
  return (
    <>
      <Hero />
      <Village />
      <Walks />
      <Seasons />
      <PhotoStory />
      <Visit />
    </>
  );
}
