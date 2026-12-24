import { useParams } from 'react-router-dom';
import useContentData from '../hooks/useContentData';
import NotFoundPage from './NotFoundPage';
import { Arrow, TextLink } from '../components/Artwork';

export default function ExperienceDetailPage() {
  const { id } = useParams();
  const { data, isLoading, error } = useContentData('/data/experiences.json');
  if (isLoading || error)
    return (
      <div className="page-spacer">
        <p role="status" className="section container">
          {error ? 'Unable to load this guide. Please refresh.' : 'Opening guide…'}
        </p>
      </div>
    );
  const item = data.find((x) => x.id === id);
  if (!item) return <NotFoundPage />;
  const next = data[(data.indexOf(item) + 1) % data.length];
  return (
    <article className="page-spacer">
      <header className="section container detail-head">
        <span className="eyebrow">{item.tag}</span>
        <h1>{item.title}</h1>
        <p className="prose">{item.desc}</p>
        <img src={'/asset/' + item.image + '.webp'} alt={item.alt} />
      </header>
      <div className="container detail-body">
        <aside>
          <p className="eyebrow">When to go</p>
          <p>{item.timing}</p>
          <p className="eyebrow">Bring along</p>
          <ul>
            {item.carry.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a
            className="text-link"
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.place)}
            target="_blank"
            rel="noreferrer"
          >
            Google Maps <Arrow angle={-45} size={18} />
          </a>
        </aside>
        <div>
          <p className="lead">{item.overview}</p>
          {item.sections.map(([title, text]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p className="prose">{text}</p>
            </div>
          ))}
          {item.detail && (
            <figure>
              <img src={'/asset/' + item.detail + '.webp'} alt={item.caption} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          )}
          <TextLink to="/planning#itinerary-builder">Plan your trip</TextLink>
        </div>
      </div>
      <div className="container next">
        <TextLink to="/experiences">All experiences</TextLink>
        <TextLink to={'/experiences/' + next.id}>Next · {next.title}</TextLink>
      </div>
    </article>
  );
}
