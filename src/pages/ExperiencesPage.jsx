import { lazy, Suspense } from 'react';
import Experiences from '../components/Experiences';

const NakoMapExplorer = lazy(() => import('../components/NakoMapExplorer'));

export default function ExperiencesPage() {
  return (
    <div className="page-spacer">
      <Experiences />
      <div id="map">
        <Suspense
          fallback={
            <div className="section tinted" style={{ minHeight: '95svh' }} role="status">
              Loading map…
            </div>
          }
        >
          <NakoMapExplorer />
        </Suspense>
      </div>
    </div>
  );
}
