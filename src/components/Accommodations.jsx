import { useState } from 'react';
import useContentData from '../hooks/useContentData';
import { Arrow } from './Artwork';

export default function Accommodations() {
  const { data, isLoading, error } = useContentData('/data/stays.json');
  const [type, setType] = useState('All');
  return (
    <section className="container section">
      <div className="row-title">
        <div>
          <span className="eyebrow">Stay in Nako</span>
          <h1>
            A night in <em>the village</em>
          </h1>
        </div>
        <div className="filter-pills">
          {['All', 'Homestay', 'Hotel', 'Camp'].map((t) => (
            <button key={t} className="filter-pill" aria-pressed={type === t} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="stay-grid">
        <figure>
          <img alt="Nako village and lake below the hills" src="/asset/dusk.webp" />
          <figcaption>Looking down over Nako village</figcaption>
        </figure>
        <div>
          <p className="prose">
            Check photos, availability and prices with each property. In the colder months, ask about
            heating and hot water before you book.
          </p>
          {(error || isLoading) && (
            <p role="status">{error ? 'Please reload to see the stays.' : 'Loading stays…'}</p>
          )}
          {data
            .filter((s) => type === 'All' || type === s.type)
            .map((s) => (
              <article key={s.title}>
                <span className="eyebrow">{s.type}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <a className="text-link" href={s.bookingUrl} target="_blank" rel="noreferrer">
                  View property <Arrow angle={-45} size={18} />
                </a>
                <a
                  className="text-link"
                  href={
                    'https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(s.title + ' Nako Kinnaur')
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Map <Arrow angle={-45} size={18} />
                </a>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
