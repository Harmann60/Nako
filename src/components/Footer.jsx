import { Link } from 'react-router-dom';
import { Brand, Arrow } from './Artwork';

export default function Footer({ ask }) {
  return (
    <footer>
      <div className="container">
        <div className="foot-links">
          <div>
            <Brand />
            <p>
              Kinnaur, Himachal Pradesh
              <br />
              India
            </p>
          </div>
          <div>
            <Link to="/experiences">Experiences</Link>
            <Link to="/events">Culture & seasons</Link>
            <Link to="/journal">Photo journal</Link>
          </div>
          <div>
            <Link to="/planning">Plan your trip</Link>
            <Link to="/stays">Places to stay</Link>
            <Link to="/experiences#map">Village map</Link>
          </div>
          <div>
            <Link to="/faq">Travel FAQs</Link>
            <Link to="/contact">Visitor contacts</Link>
            <button onClick={ask}>
              Ask NakoGuide <Arrow angle={-45} size={16} />
            </button>
          </div>
        </div>
        <div className="colophon">
          An independent guide to Nako <Link to="/journal#credits">Image credits</Link>
        </div>
      </div>
    </footer>
  );
}
