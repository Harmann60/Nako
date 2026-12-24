import { useRef, useState } from 'react';
import usePhotoSwipe from '../hooks/usePhotoSwipe';
import useContentData from '../hooks/useContentData';
import { Arrow } from '../components/Artwork';

export default function JournalPage() {
  const { data, isLoading, error } = useContentData('/data/photos.json');
  const [index, setIndex] = useState(0);
  const modal = useRef(null);
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? data : data.filter((photo) => photo.category === filter);
  const current = shown[index];
  const swipe = usePhotoSwipe(change);
  function change(step) {
    setIndex((i) => (i + shown.length + step) % shown.length);
  }
  return (
    <section className="page-spacer photo-index">
      <div className="section container">
        <h1>Photo journal</h1>
        {(error || isLoading) && (
          <p role="status">
            {error ? 'Please refresh to load the photographs.' : 'Loading photographs…'}
          </p>
        )}
        <div className="subjects" role="group" aria-label="Filter photographs">
          {['All', 'Village', 'Lake', 'Monastery', 'Mountains'].map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => {
                setFilter(category);
                setIndex(0);
              }}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="journal">
          {shown.map(({ slug, caption }, i) => (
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
              {caption} <Arrow angle={-45} size={18} />
            </button>
          ))}
        </div>
        <dialog
          ref={modal}
          data-lenis-prevent=""
          aria-label="Photo viewer"
          {...swipe}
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
              <img src={'/asset/' + current.slug + '.webp'} alt={current.caption} />
              <div className="viewer-nav">
                <button className="circle" aria-label="Previous photograph" onClick={() => change(-1)}>
                  <Arrow angle={180} />
                </button>
                <div aria-live="polite">
                  {current.caption}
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
            The photographs in this journal come from Wikimedia Commons. They have been resized,
            converted to WebP and cropped to fit the layout. Each retains its original licence. The
            illustrated homepage cover uses the original Nako project artwork. The hillside photograph of
            the lake is by Ktoya.
          </p>
          {data.map(({ slug, caption, author, source, license }) => (
            <div key={slug} className="credit">
              <a href={source}>{caption} ↗</a>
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
