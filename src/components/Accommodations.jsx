import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useContentData from '../hooks/useContentData';
import { Arrow } from './Artwork';
import { savedKey, readShortlist } from '../utils/shortlist';
import './stays.css';

const categories = { All: 'All stays', Homestay: 'Homestays', Hotel: 'Hotels', Camp: 'Camps' };

function Bookmark({ active = false }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="21"
      viewBox="0 0 18 21"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
    >
      <path d="M2 1.5h14v18L9 14l-7 5.5z" />
    </svg>
  );
}

function StayMap({ stay, close }) {
  const place = encodeURIComponent(stay.title + ' Nako Kinnaur Himachal Pradesh');
  return (
    <>
      <div className="stay-map-title">
        <h2 id="map-title">{stay.title}</h2>
        <button onClick={close} aria-label="Close map">
          ×
        </button>
      </div>
      <iframe
        title={'Google Maps search for ' + stay.title}
        src={'https://maps.google.com/maps?q=' + place + '&output=embed'}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <p>Map results are based on the property name. Confirm directions with your host.</p>
      <a
        className="text-link"
        href={'https://www.google.com/maps/search/?api=1&query=' + place}
        target="_blank"
        rel="noreferrer"
      >
        Open Google Maps <Arrow angle={-45} size={18} />
      </a>
    </>
  );
}

function Listing({ stay, selected, toggle, showMap }) {
  return (
    <article className="listing">
      <div className="listing-name">
        <p className="eyebrow">{stay.type}</p>
        <h2>{stay.title}</h2>
      </div>
      <p>{stay.desc}</p>
      <div className="listing-links">
        <button
          onClick={showMap}
          aria-label={'Find ' + stay.title + ' on Google Maps'}
          aria-haspopup="dialog"
        >
          Map
        </button>
        <a
          href={stay.bookingUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={'View ' + stay.title + ' and check dates'}
        >
          View stay <Arrow angle={-45} size={17} />
        </a>
      </div>
      <button
        className="save"
        aria-label={'Save ' + stay.title}
        aria-pressed={selected}
        onClick={toggle}
        title={selected ? 'Remove from saved' : 'Save this stay'}
      >
        <Bookmark active={selected} />
      </button>
    </article>
  );
}

export default function Accommodations() {
  const { data, isLoading, error } = useContentData('/data/stays.json');
  const [params, setParams] = useSearchParams();
  const type = params.get('type');
  const category = Object.hasOwn(categories, type) ? type : 'All';
  function setCategory(value) {
    setParams(value === 'All' ? {} : { type: value }, {
      replace: true,
      state: { preserveScroll: true },
    });
  }
  const dialog = useRef(null);
  const [mapped, setMapped] = useState(null);
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(readShortlist);
  const [savedOnly, setSavedOnly] = useState(false);
  const [persistent, setPersistent] = useState(true);
  function toggle(title) {
    const next = saved.includes(title) ? saved.filter((item) => item !== title) : [...saved, title];
    setSaved(next);
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
      setPersistent(true);
    } catch {
      setPersistent(false);
    }
  }
  const pool = savedOnly ? data.filter((stay) => saved.includes(stay.title)) : data;
  const matching = pool.filter((stay) =>
    [stay.title, stay.type, stay.desc].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const visible = matching.filter((stay) => category === 'All' || category === stay.type);
  function showSaved(value) {
    setCategory('All');
    setQuery('');
    setSavedOnly(value);
  }
  return (
    <section className="directory section container">
      <header>
        <div>
          <h1>Where to stay</h1>
          <p className="prose">
            Save your favourites here. Open each listing for photos, current rates and booking options.
          </p>
        </div>
        <div className="stay-landscape">
          <img src="/asset/fields.webp" alt="Small green fields among the houses of Nako" />
          <img src="/asset/steps.webp" alt="A wooden ladder at the entrance to a village home" />
        </div>
      </header>
      <div className="directory-tools">
        <label className="stay-search">
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7.5" />
            <path d="M15.5 15.5 22 22" />
          </svg>
          <input
            type="search"
            value={query}
            placeholder="Search stays"
            title="Try a name, lake or parking"
            aria-label="Search stays"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <button className="saved-only" aria-pressed={savedOnly} onClick={() => showSaved(!savedOnly)}>
          <Bookmark active={savedOnly} />
          Saved ({data.filter((stay) => saved.includes(stay.title)).length})
        </button>
      </div>
      <div className="stay-tabs" role="group" aria-label="Accommodation type">
        {Object.entries(categories).map(([key, label]) => (
          <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>
            {label}
            <small>{matching.filter((s) => key === 'All' || s.type === key).length}</small>
          </button>
        ))}
      </div>
      {!persistent && (
        <p role="status">Storage is restricted. Your shortlist will last until you leave this page.</p>
      )}
      {error || isLoading ? (
        <p role="status">
          {error ? 'The directory could not load. Refresh to try again.' : 'Opening the directory…'}
        </p>
      ) : (
        <>
          <p className="sr" role="status">
            {visible.length} stays shown
          </p>
          {visible.map((stay) => (
            <Listing
              key={stay.title}
              stay={stay}
              selected={saved.includes(stay.title)}
              toggle={() => toggle(stay.title)}
              showMap={() => {
                setMapped(stay);
                dialog.current.showModal();
              }}
            />
          ))}
          {!visible.length && (
            <div className="empty-stays">
              <p>
                {savedOnly && !pool.length
                  ? 'Use the bookmark beside a stay to save it here.'
                  : 'No stays match this search.'}
              </p>
              <button className="text-link" onClick={() => showSaved(false)}>
                Show all stays <Arrow size={17} />
              </button>
            </div>
          )}
        </>
      )}
      <dialog
        ref={dialog}
        className="stay-map"
        data-lenis-prevent=""
        aria-labelledby="map-title"
        onClose={() => setMapped(null)}
      >
        {mapped && <StayMap stay={mapped} close={() => dialog.current.close()} />}
      </dialog>
    </section>
  );
}
