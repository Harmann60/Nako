import useContentData from '../hooks/useContentData';
import { TextLink } from './Artwork';

export default function Events() {
  const { data, isLoading, error } = useContentData('/data/events.json');
  return (
    <section className="container section">
      <p className="eyebrow">Culture & seasons</p>
      <h1>
        A year in <em>Nako</em>
      </h1>
      <p className="prose">
        A seasonal calendar of village life. Festival dates follow local tradition and can change each
        year.
      </p>
      {(error || isLoading) && (
        <p role="status">{error ? 'Please refresh to load the calendar.' : 'Loading seasons…'}</p>
      )}
      {data.map((item) => (
        <article className="season-row" key={item.date}>
          <img loading="lazy" alt={item.date + ' in Nako'} src={'/asset/' + item.image + '.webp'} />
          <div>
            <p className="eyebrow">{item.date}</p>
            <h2>{item.title}</h2>
            <p className="prose">{item.desc}</p>
          </div>
        </article>
      ))}
      <TextLink to="/planning#itinerary-builder">Plan a seasonal visit</TextLink>
    </section>
  );
}
