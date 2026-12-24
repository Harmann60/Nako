import { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { Arrow, TextLink } from '../components/Artwork';
import useContentData from '../hooks/useContentData';
import './village.css';

function Village() {
  const { data, error } = useContentData('/data/experiences.json');
  const [current, setCurrent] = useState(0);
  const active = data[current];
  return (
    <section id="village" className="village section">
      <div className="container">
        <p className="eyebrow">The village & beyond</p>
        <h2>
          Where the road to Spiti <em>meets the lake</em>
        </h2>
        <p className="prose">
          Above the river gorge in Upper Kinnaur, a line of willows marks the edge of Nako Lake. From
          here, narrow lanes take you past flat roofs and painted doorways to a courtyard of four
          Buddhist temples.
        </p>
        {error ? <p>Unable to load the guides. Please refresh to try again.</p> : null}
        <div className="place-index">
          <div>
            {data.map((item, i) => (
              <button key={item.id} onClick={() => setCurrent(i)} aria-pressed={current === i}>
                <small>0{i + 1}</small>
                {item.title}
                <Arrow angle={45} />
              </button>
            ))}
            <TextLink to="/experiences#map">Open the map</TextLink>
          </div>
          {active && (
            <Link className="plate" key={active.id} to={'/experiences/' + active.id}>
              <img loading="lazy" src={'/asset/' + active.image + '.webp'} alt={active.alt} />
              <div aria-live="polite">
                <span>{active.desc}</span>
                <strong>
                  Read guide <Arrow size={17} angle={-45} />
                </strong>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function StayBanner() {
  return (
    <section className="sleep">
      <div className="container">
        <div>
          <p className="eyebrow">Where to stay</p>
          <h2>Wake up in Nako</h2>
          <p>
            Choose a room across from the lake, a family home in the village or a tent beneath the
            mountains.
          </p>
          <TextLink to="/stays">Find a stay</TextLink>
        </div>
        <img alt="Nako village on the hillside" loading="lazy" src="/asset/dusk.webp" />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Village />
      <StayBanner />
      <section className="container section notebook">
        <h2>Village notebook</h2>
        <div className="pages">
          {[
            ['poplars', 'A year in Nako', '/events'],
            ['flags', 'Photo journal', '/journal'],
            ['khab', 'Getting here', '/planning'],
          ].map(([photo, title, to]) => (
            <Link key={to} to={to}>
              <div className="crop">
                <img loading="lazy" src={'/asset/' + photo + '.webp'} alt="" />
              </div>
              <h3>
                {title}
                <Arrow angle={-45} />
              </h3>
            </Link>
          ))}
        </div>
        <TextLink to="/planning#itinerary-builder">Build your itinerary</TextLink>
      </section>
    </>
  );
}
