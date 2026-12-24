import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { Sun, TextLink, Arrow } from '../components/Artwork';
import Experiences from '../components/Experiences';

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="village" className="intro section container">
        <div className="reveal">
          <Sun />
          <h2>
            High in the folds <br />
            of <em>Kinnaur</em>
          </h2>
          <p>
            On the road from the Sutlej valley to Spiti, a turn leads away from the highway and up to
            Nako. At around 3,600 metres, a ring of willows marks the edge of a small lake.
          </p>
          <p>
            Follow the lanes between flat-roofed houses to the monastery courtyard. Inside its earthen
            walls, painters left a record of Himalayan life and faith nearly a thousand years ago.
          </p>
          <TextLink to="/journal">See the photo journal</TextLink>
        </div>
        <div className="portraits reveal">
          <img
            loading="lazy"
            src="/asset/flags.webp"
            alt="Prayer flags above a timber doorway in Nako"
          />
          <img
            loading="lazy"
            src="/asset/lane.webp"
            alt="An earthen wall and painted niches in the old village"
          />
        </div>
      </section>
      <Experiences featured />
      <section className="seasons">
        <img loading="lazy" src="/asset/reflection.webp" alt="Nako’s houses reflected in the lake" />
        <div className="container reveal">
          <p className="eyebrow">Village life</p>
          <h2>
            The seasons <br />
            <em>of Nako</em>
          </h2>
          <TextLink to="/events">Explore the calendar</TextLink>
        </div>
      </section>
      <section className="section guide container reveal">
        <div>
          <p className="eyebrow">Travel guide</p>
          <h2>
            Before <em>you go</em>
          </h2>
        </div>
        <div>
          {[
            ['Getting to Nako', '/planning'],
            ['Where to stay', '/stays'],
            ['Build an itinerary', '/planning#itinerary-builder'],
            ['Frequently asked questions', '/faq'],
          ].map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
              <Arrow angle={-45} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
