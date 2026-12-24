import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { Arrow, TextLink } from '../components/Artwork';
import './village.css';

function Village() {
  return (
    <section id="village" className="welcome container section">
      <div className="intro reveal">
        <div className="weave" aria-hidden="true" />
        <h1>
          Welcome to <em>Nako</em>
        </h1>
        <p>
          From the road up the Spiti valley, it’s easy to miss the lake. The first sign of water is a row
          of willows. Then, between two houses, you catch a glimpse of the mountains upside down.
        </p>
        <p>
          Nako sits 3,663 metres up in the Kinnaur district of Himachal Pradesh. A walk from the water
          takes you past walled fields and through lanes barely wide enough for two people. Look up and
          you’ll see stacks of brushwood on the roofs.
        </p>
        <p>
          At the old monastery, four temples share a courtyard. Give your eyes a moment to adjust to the
          light inside. Some of the paintings here are nine centuries old.
        </p>
        <TextLink to="/experiences#map">Open the village map</TextLink>
      </div>
      <figure className="reveal">
        <img
          loading="lazy"
          src="/asset/flags.webp"
          alt="Prayer flags beside a ladder on a village rooftop"
        />
        <figcaption>
          Rooftop prayer flags <span>Gerd Eichmann</span>
        </figcaption>
      </figure>
    </section>
  );
}

const walks = [
  ['shore', 'Along the water’s edge', '/experiences/nako-lake', 'Willows in autumn beside the lake'],
  ['mandala', 'The painted temples', '/experiences/nako-monastery', 'A mandala in Nako Monastery'],
  ['snow', 'Towards Tashigang', '/experiences/tashigang-gompa', 'The snowy ridges of Gangchhua'],
  ['fields', 'The growing season', '/events', 'Green fields between the houses of Nako'],
  ['khab', 'Where the rivers meet', '/experiences/khab-hangrang', 'The road bridge at Khab'],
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
    <section className="walks" aria-label="Explore Nako">
      <div className="rail-heading">
        <h2>In and around Nako</h2>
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
          the houses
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

function Visit() {
  return (
    <section className="visit">
      <div className="container">
        <div>
          <h2>Staying in Nako</h2>
          <p>
            For a view of the water, look along the road beside the lake. For supper with a family, ask a
            homestay what’s cooking before you arrive.
          </p>
          <TextLink to="/stays">Find a place to stay</TextLink>
        </div>
        <div className="visit-links">
          <Link to="/planning">
            Getting here <Arrow angle={-45} />
          </Link>
          <Link to="/planning#itinerary-builder">
            Build your itinerary <Arrow angle={-45} />
          </Link>
          <Link to="/faq">
            Before you leave <Arrow angle={-45} />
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
      <PhotoStory />
      <Visit />
    </>
  );
}
