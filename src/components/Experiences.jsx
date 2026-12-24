import { Link } from 'react-router-dom';
import useContentData from '../hooks/useContentData';
import { Arrow, TextLink } from './Artwork';

export default function Experiences() {
  const { data, isLoading, error } = useContentData('/data/experiences.json');

  return (
    <section className="section experiences">
      <div className="container">
        <div className="row-title">
          <div>
            <p className="eyebrow">Village & valley</p>
            <h1>
              Nako <em>experiences</em>
            </h1>
          </div>
          <TextLink to="/experiences#map">View on map</TextLink>
        </div>
        {error ? <p role="alert">The guides could not load. Please refresh to retry.</p> : null}
        <div className="experience-grid" aria-busy={isLoading}>
          {data.map((item) => (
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
