import { useState } from 'react';
import { Link } from 'react-router-dom';

const LANDMARKS = [
  {
    id: 'tashigang-gompa',
    name: 'Tashigang Ridge',
    tag: 'High-Altitude Trek',
    elevation: '3,850 m',
    distance: '3 km climb above Nako',
    bestTime: '7:30 AM – 2:00 PM',
    summary: 'Wind-carved trans-Himalayan ridge above Nako terraces leading to Tashigang hamlet, meditation caves, and Spiti valley panoramas.',
    guideTo: '/experiences/tashigang-gompa',
    mapUrl: 'https://maps.google.com/?q=Tashigang+Kinnaur+Himachal+Pradesh',
    x: 24,
    y: 22,
  },
  {
    id: 'nako-monastery',
    name: 'Lotsawa Lhakhang',
    tag: '11th-Century Monastery',
    elevation: '3,630 m',
    distance: '5 min walk from Nako Lake',
    bestTime: '9:00 AM – 5:00 PM',
    summary: 'Founded in 1025 CE by Rinchen Zangpo. Four mud-brick temples preserving Indo-Tibetan clay sculptures and Vairocana mandala murals.',
    guideTo: '/experiences/nako-monastery',
    mapUrl: 'https://maps.google.com/?q=Nako+Monastery+Himachal+Pradesh',
    x: 34,
    y: 52,
  },
  {
    id: 'nako-lake',
    name: 'Nako Lake & Willows',
    tag: 'Sacred Alpine Lake',
    elevation: '3,625 m',
    distance: 'Nako Village Centre',
    bestTime: 'Sunrise (6:00–8:00 AM)',
    summary: 'Emerald glacial-fed lake ringed by ancient willow and poplar trees, stone chortens, prayer wheels, and Padmasambhava shrines.',
    guideTo: '/experiences/nako-lake',
    mapUrl: 'https://maps.google.com/?q=Nako+Lake+Himachal+Pradesh',
    x: 54,
    y: 48,
  },
  {
    id: 'reo-purgyil',
    name: 'Reo Purgyil Massif',
    tag: 'Highest Peak in HP',
    elevation: '6,816 m',
    distance: 'Towering east of Hangrang',
    bestTime: 'Dawn & Golden Hour',
    summary: 'Himachal Pradesh’s highest summit dominating the eastern skyline above Nako Lake and the Sutlej–Spiti frontier.',
    guideTo: '/experiences/nako-lake',
    mapUrl: 'https://maps.google.com/?q=Reo+Purgyil+Himachal+Pradesh',
    x: 82,
    y: 18,
  },
  {
    id: 'khab-hangrang',
    name: 'Khab Sangam & Ka Loops',
    tag: 'River Confluence',
    elevation: '2,800 m',
    distance: '18 km south on NH5',
    bestTime: 'Morning or Afternoon',
    summary: 'Dramatic confluence where the turquoise Spiti River meets the Sutlej before the 32-hairpin ascent into Hangrang Valley.',
    guideTo: '/experiences/khab-hangrang',
    mapUrl: 'https://maps.google.com/?q=Khab+Sangam+Kinnaur',
    x: 72,
    y: 78,
  },
  {
    id: 'sumdo-spiti',
    name: 'Sumdo & Spiti Gate',
    tag: 'Circuit Checkpost',
    elevation: '3,230 m',
    distance: '24 km north toward Tabo',
    bestTime: 'Daytime (ILP Check)',
    summary: 'Gateway into Spiti Valley along NH505 toward Gue Mummy, Tabo Monastery (996 CE), and Kaza.',
    guideTo: '/planning',
    mapUrl: 'https://maps.google.com/?q=Sumdo+Himachal+Pradesh',
    x: 16,
    y: 56,
  },
];

export default function NakoMapExplorer() {
  const [activeId, setActiveId] = useState('nako-lake');
  const active = LANDMARKS.find((l) => l.id === activeId) || LANDMARKS[0];

  return (
    <section id="ridge-map" className="section">
      <div className="container">
        <div className="section-head" style={{ marginBottom: '24px' }}>
          <div className="section-head__meta">
            <strong>MAP //</strong> ELEVATION
          </div>
          <div className="section-head__title">
            <h2>EXPLORE THE NAKO AMPHITHEATER.</h2>
            <p className="subtitle">Tap any landmark to inspect elevation, distance from Nako Lake, and trail guides.</p>
          </div>
        </div>

        <div className="ridge-map-grid">
          <div className="ridge-map-canvas" role="region" aria-label="Interactive Nako amphitheater elevation map">
            <svg viewBox="0 0 800 460" className="ridge-map-svg" aria-hidden="true">
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#09090B" />
                  <stop offset="100%" stopColor="#141418" />
                </linearGradient>
                <linearGradient id="mountainBack" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#27272A" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#18181B" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="ridgeFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1F1F26" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#111115" stopOpacity="0.98" />
                </linearGradient>
              </defs>

              <rect width="800" height="460" rx="12" fill="url(#skyGrad)" />

              {/* Subtle elevation contour lines */}
              <path d="M0 110 Q220 70 460 120 T800 85" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="6 6" />
              <path d="M0 230 Q260 190 500 250 T800 220" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="5 5" />
              <path d="M0 340 Q300 310 540 365 T800 350" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="5 5" />

              {/* Reo Purgyil distant massif */}
              <path
                d="M420 260 L535 120 L605 165 L660 68 L735 155 L800 105 L800 320 L420 320 Z"
                fill="url(#mountainBack)"
              />
              {/* Snow caps */}
              <path d="M660 68 L630 125 L655 118 L675 130 L692 108 Z" fill="#FAFAFA" opacity="0.85" />
              <path d="M535 120 L505 168 L530 158 L552 168 Z" fill="#FAFAFA" opacity="0.7" />

              {/* Nako / Hangrang foreground ridge */}
              <path
                d="M0 180 Q120 95 210 110 Q320 140 430 225 Q530 295 660 355 L800 390 L800 460 L0 460 Z"
                fill="url(#ridgeFront)"
              />

              {/* Nako Lake oval */}
              <ellipse cx="432" cy="222" rx="34" ry="14" fill="#10B981" fillOpacity="0.35" stroke="#34D399" strokeWidth="1.5" />

              {/* Spiti & Sutlej rivers winding in gorge */}
              <path
                d="M120 460 C250 400 400 385 520 345 C610 312 690 325 800 285"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3.5"
                strokeOpacity="0.6"
              />
              <text x="455" y="388" fill="#7DD3FC" fontSize="11" fontWeight="600" opacity="0.8">
                Spiti &amp; Sutlej Confluence
              </text>

              {/* Connecting trail / road dashed path */}
              <path
                d="M128 258 Q210 245 272 239 Q350 232 432 221 Q510 285 576 359"
                fill="none"
                stroke="#E11D48"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                opacity="0.85"
              />
              <path
                d="M192 101 Q240 175 272 239"
                fill="none"
                stroke="#34D399"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.8"
              />
            </svg>

            {LANDMARKS.map((landmark) => {
              const isActive = landmark.id === activeId;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  className={`ridge-pin ${isActive ? 'active' : ''}`}
                  style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                  onClick={() => setActiveId(landmark.id)}
                  aria-pressed={isActive}
                >
                  <span className="ridge-pin-dot" />
                  <span className="ridge-pin-label">
                    {landmark.name}
                    <small>{landmark.elevation}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ridge-map-detail glass-panel" role="region" aria-live="polite">
            <div className="ridge-detail-top">
              <span className="card-tag">{active.tag}</span>
              <span className="ridge-elevation-pill">{active.elevation}</span>
            </div>
            <h3>{active.name}</h3>
            <p className="ridge-detail-summary">{active.summary}</p>

            <dl className="ridge-meta-list">
              <div>
                <dt>Distance</dt>
                <dd>{active.distance}</dd>
              </div>
              <div>
                <dt>Best Time</dt>
                <dd>{active.bestTime}</dd>
              </div>
            </dl>

            <div className="stay-actions">
              <Link to={active.guideTo} className="btn-primary">
                Open Guide &rarr;
              </Link>
              <a
                href={active.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Google Maps
              </a>
            </div>

            <div className="ridge-quick-list">
              {LANDMARKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`ridge-quick-chip ${l.id === activeId ? 'active' : ''}`}
                  onClick={() => setActiveId(l.id)}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
