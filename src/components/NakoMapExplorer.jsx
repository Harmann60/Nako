import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const LANDMARKS = [
  {
    id: 'nako-lake',
    name: 'Nako Lake & Willows',
    tag: 'Sacred Alpine Lake',
    elevation: '3,625 m',
    coords: [31.8804, 78.6289],
    zoom: 14,
    distance: 'Nako Village Centre',
    bestTime: 'Sunrise (6:00–8:00 AM)',
    summary: 'Emerald glacial-fed lake ringed by ancient willow and poplar trees, stone chortens, prayer wheels, and Padmasambhava shrines.',
    guideTo: '/experiences/nako-lake',
    mapUrl: 'https://maps.google.com/?q=31.8804,78.6289',
  },
  {
    id: 'nako-monastery',
    name: 'Lotsawa Lhakhang',
    tag: '11th-Century Monastery',
    elevation: '3,630 m',
    coords: [31.8812, 78.6258],
    zoom: 15,
    distance: '5 min walk from Nako Lake',
    bestTime: '9:00 AM – 5:00 PM',
    summary: 'Founded in 1025 CE by Rinchen Zangpo. Four mud-brick temples preserving Indo-Tibetan clay sculptures and Vairocana mandala murals.',
    guideTo: '/experiences/nako-monastery',
    mapUrl: 'https://maps.google.com/?q=31.8812,78.6258',
  },
  {
    id: 'tashigang-gompa',
    name: 'Tashigang Ridge',
    tag: 'High-Altitude Trek',
    elevation: '3,850 m',
    coords: [31.9086, 78.6512],
    zoom: 13,
    distance: '3 km climb above Nako',
    bestTime: '7:30 AM – 2:00 PM',
    summary: 'Wind-carved trans-Himalayan ridge above Nako terraces leading to Tashigang hamlet, meditation caves, and Spiti valley panoramas.',
    guideTo: '/experiences/tashigang-gompa',
    mapUrl: 'https://maps.google.com/?q=31.9086,78.6512',
  },
  {
    id: 'reo-purgyil',
    name: 'Reo Purgyil Massif',
    tag: 'Highest Peak in HP',
    elevation: '6,816 m',
    coords: [31.8850, 78.7350],
    zoom: 12,
    distance: 'Towering east of Hangrang',
    bestTime: 'Dawn & Golden Hour',
    summary: 'Himachal Pradesh’s highest summit dominating the eastern skyline above Nako Lake and the Sutlej–Spiti frontier.',
    guideTo: '/experiences/nako-lake',
    mapUrl: 'https://maps.google.com/?q=31.8850,78.7350',
  },
  {
    id: 'khab-hangrang',
    name: 'Khab Sangam & Ka Loops',
    tag: 'River Confluence',
    elevation: '2,800 m',
    coords: [31.7972, 78.6458],
    zoom: 13,
    distance: '18 km south on NH5',
    bestTime: 'Morning or Afternoon',
    summary: 'Dramatic confluence where the turquoise Spiti River meets the Sutlej before the 32-hairpin ascent into Hangrang Valley.',
    guideTo: '/experiences/khab-hangrang',
    mapUrl: 'https://maps.google.com/?q=31.7972,78.6458',
  },
  {
    id: 'sumdo-spiti',
    name: 'Sumdo & Spiti Gate',
    tag: 'Circuit Checkpost',
    elevation: '3,230 m',
    coords: [32.0256, 78.5781],
    zoom: 12,
    distance: '24 km north toward Tabo',
    bestTime: 'Daytime (ILP Check)',
    summary: 'Gateway into Spiti Valley along NH505 toward Gue Mummy, Tabo Monastery (996 CE), and Kaza.',
    guideTo: '/planning',
    mapUrl: 'https://maps.google.com/?q=32.0256,78.5781',
  },
];

const TILE_LAYERS = {
  dark: {
    label: 'Dark',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  satellite: {
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  topo: {
    label: 'Topo',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenTopoMap (CC-BY-SA)',
  },
};

export default function NakoMapExplorer() {
  const [activeId, setActiveId] = useState('nako-lake');
  const [layerKey, setLayerKey] = useState('satellite');
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef(new Map());

  const active = LANDMARKS.find((l) => l.id === activeId) || LANDMARKS[0];

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return undefined;

    const map = L.map(mapContainerRef.current, {
      center: [31.8804, 78.645],
      zoom: 11,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const initialLayer = TILE_LAYERS[layerKey];
    tileLayerRef.current = L.tileLayer(initialLayer.url, {
      attribution: initialLayer.attribution,
      maxZoom: 18,
    }).addTo(map);

    // NH5 / NH505 Highway Corridor: Khab Sangam -> Nako -> Sumdo
    L.polyline(
      [
        [31.7972, 78.6458],
        [31.855, 78.636],
        [31.8804, 78.6289],
        [31.945, 78.605],
        [32.0256, 78.5781],
      ],
      { color: '#dc2f02', weight: 2.5, dashArray: '6 6', opacity: 0.85 }
    ).addTo(map);

    // Ridge Trail: Nako -> Tashigang
    L.polyline(
      [
        [31.8804, 78.6289],
        [31.9086, 78.6512],
      ],
      { color: '#34d399', weight: 2.5, dashArray: '4 4', opacity: 0.9 }
    ).addTo(map);

    const markerMap = new Map();
    LANDMARKS.forEach((landmark) => {
      const icon = L.divIcon({
        className: 'nako-leaflet-pin-wrap',
        html: `<div class="nako-leaflet-pin ${landmark.id === activeId ? 'is-active' : ''}" data-id="${landmark.id}"><span class="nako-leaflet-dot"></span><span>${landmark.name}</span></div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker(landmark.coords, { icon }).addTo(map);
      marker.on('click', () => {
        setActiveId(landmark.id);
      });
      markerMap.set(landmark.id, marker);
    });

    markersRef.current = markerMap;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const nextLayer = TILE_LAYERS[layerKey];
    tileLayerRef.current = L.tileLayer(nextLayer.url, {
      attribution: nextLayer.attribution,
      maxZoom: 18,
    }).addTo(map);
  }, [layerKey]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    LANDMARKS.forEach((landmark) => {
      const marker = markersRef.current.get(landmark.id);
      if (!marker) return;
      const isSelected = landmark.id === activeId;
      marker.setIcon(
        L.divIcon({
          className: 'nako-leaflet-pin-wrap',
          html: `<div class="nako-leaflet-pin ${isSelected ? 'is-active' : ''}"><span class="nako-leaflet-dot"></span><span>${landmark.name}</span></div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        })
      );
    });

    map.flyTo(active.coords, active.zoom, { duration: 0.9 });
  }, [activeId, active]);

  return (
    <section id="ridge-map" className="section">
      <div className="container">
        <div className="section-head" style={{ marginBottom: '24px' }}>
          <div className="section-head__meta">
            <strong>MAP //</strong> LIVE TELEMETRY
          </div>
          <div className="section-head__title">
            <h2>EXPLORE THE NAKO AMPHITHEATER.</h2>
            <p className="subtitle">
              Real satellite &amp; topographic GPS map of Hangrang Valley. Click any pin to inspect elevation and trail guides.
            </p>
          </div>
        </div>

        <div className="ridge-map-grid">
          <div className="ridge-map-canvas reticle-frame" role="region" aria-label="Interactive Nako GPS Map">
            <div className="map-layer-switcher" role="group" aria-label="Map tile layer">
              {Object.entries(TILE_LAYERS).map(([key, cfg]) => (
                <button
                  key={key}
                  type="button"
                  className={`map-layer-btn ${layerKey === key ? 'active' : ''}`}
                  onClick={() => setLayerKey(key)}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
            <div ref={mapContainerRef} className="nako-leaflet-container" />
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
                <dt>GPS Coordinates</dt>
                <dd>{active.coords[0].toFixed(4)}° N, {active.coords[1].toFixed(4)}° E</dd>
              </div>
              <div>
                <dt>Distance</dt>
                <dd>{active.distance}</dd>
              </div>
              <div>
                <dt>Best Time</dt>
                <dd>{active.bestTime}</dd>
              </div>
              <div>
                <dt>Elevation</dt>
                <dd>{active.elevation}</dd>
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
