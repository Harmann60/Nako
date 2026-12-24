import { useRef, useState } from 'react';
import useContentData from '../hooks/useContentData';
import { Arrow } from '../components/Artwork';

const captions = {
  lake: 'Autumn on the lake',
  temple: 'The new monastery',
  flags: 'Prayer flags above a doorway',
  poplars: 'Autumn in the lanes',
  pass: 'The pass towards Tashigang',
  peak: 'Gangchhua peak',
  winter: 'Snow in the village',
  terraces: 'Terraces and rooftops',
  mandala: 'A painted mandala',
  reflection: 'Across the water',
  dusk: 'The lake from above',
  lane: 'A wall in the village',
  khab: 'Khab Bridge',
  clay: 'Clay figures at Nako Monastery',
};

export default function JournalPage() {
  const { data, isLoading, error } = useContentData('/data/photos.json');
  const [index, setIndex] = useState(0);
  const modal = useRef(null);
  const current = data[index];
  function change(step) {
    setIndex((i) => (i + data.length + step) % data.length);
  }
  return (
    <section className="page-spacer">
      <div className="section container">
        <p className="eyebrow">Photo journal</p>
        <h1>
          Views of <em>Nako</em>
        </h1>
        {(error || isLoading) && (
          <p role="status">
            {error ? 'Please refresh to load the photographs.' : 'Loading photographs…'}
          </p>
        )}
        <div className="journal">
          {data.map(({ slug }, i) => (
            <button
              key={slug}
              onClick={() => {
                setIndex(i);
                modal.current.showModal();
              }}
            >
              <div className="crop">
                <img loading="lazy" src={'/asset/' + slug + '.webp'} alt="" />
              </div>
              {captions[slug]} <Arrow angle={-45} size={18} />
            </button>
          ))}
        </div>
        <dialog
          ref={modal}
          data-lenis-prevent=""
          aria-label="Photo viewer"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') change(1);
            if (e.key === 'ArrowLeft') change(-1);
          }}
        >
          {current && (
            <>
              <button
                className="dismiss"
                aria-label="Close viewer"
                onClick={() => modal.current.close()}
              >
                ×
              </button>
              <img src={'/asset/' + current.slug + '.webp'} alt={captions[current.slug]} />
              <div className="viewer-nav">
                <button className="circle" aria-label="Previous photograph" onClick={() => change(-1)}>
                  <Arrow angle={180} />
                </button>
                <div aria-live="polite">
                  {captions[current.slug]}
                  <br />
                  <a href={current.source} target="_blank" rel="noreferrer">
                    {current.author} · {current.license}
                  </a>
                </div>
                <button className="circle" aria-label="Next photograph" onClick={() => change(1)}>
                  <Arrow />
                </button>
              </div>
            </>
          )}
        </dialog>
        <section id="credits">
          <h2>Image credits</h2>
          <p className="prose">
            The three opening landscapes are artwork from the Nako project. Journal photographs come from
            Wikimedia Commons. They have been resized, converted to WebP and cropped to fit the layout.
            Each retains its original licence.
          </p>
          {data.map(({ slug, author, source, license }) => (
            <div key={slug} className="credit">
              <a href={source}>{captions[slug]} ↗</a>
              <span>{author}</span>
              <a
                href={
                  'https://creativecommons.org/licenses/' +
                  license.slice(3).toLowerCase().replace(' ', '/') +
                  '/'
                }
              >
                {license}
              </a>
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}
