import { Link } from 'react-router-dom';
import useContentData from '../hooks/useContentData';
import { Arrow, TextLink } from './Artwork';

export default function Experiences({ featured = false }) {
  const { data, isLoading, error } = useContentData('/data/experiences.json');
  const Heading = featured ? 'h2' : 'h1';
  return (
    <section className={'section experiences ' + (featured ? 'tinted' : '')}>
      <div className="container">
        <div className="row-title">
          <div>
            <p className="eyebrow">{featured ? 'Experiences' : 'Village & valley'}</p>
            <Heading>
              {featured ? (
                <>
                  Ways to <em>explore</em>
                </>
              ) : (
                <>
                  Nako <em>experiences</em>
                </>
              )}
            </Heading>
          </div>
          {featured ? (
            <TextLink to="/experiences">All experiences</TextLink>
          ) : (
            <TextLink to="/experiences#map">View on map</TextLink>
          )}
        </div>
        {error ? <p role="alert">The guides could not load. Please refresh to retry.</p> : null}
        <div className={'experience-grid ' + (featured ? 'featured' : '')} aria-busy={isLoading}>
          {data.slice(0, featured ? 3 : data.length).map((item) => (
            <Link to={'/experiences/' + item.id} key={item.id}>
              <div className="crop">
                <img loading="lazy" src={'/asset/' + item.image + '.webp'} alt={item.alt} />
              </div>
              <p className="eyebrow">{item.tag}</p>
              <h3>
                {item.title}
                <Arrow angle={-45} size={24} />
              </h3>
              <p>{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
