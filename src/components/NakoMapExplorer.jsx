import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Approximate areas for exploration. Use named destinations for directions.
const LANDMARKS = [
  { id: 'nako-lake', name: 'Nako Lake', coords: [31.87964, 78.62763], zoom: 16 },
  { id: 'nako-monastery', name: 'Nako Monastery', coords: [31.8812, 78.6258], zoom: 16 },
  { id: 'tashigang-gompa', name: 'Tashigang Ridge', coords: [31.9086, 78.6512], zoom: 13 },
  { id: 'khab-hangrang', name: 'Khab Sangam', coords: [31.7972, 78.6458], zoom: 14 },
  { name: 'Reo Purgyil', coords: [31.885, 78.735], zoom: 12 },
  { name: 'Sumdo', coords: [32.0256, 78.5781], zoom: 12 },
];

const TILE_LAYERS = {
  street: {
    label: 'Map',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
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
  const [active, select] = useState(LANDMARKS[0]);
  const [layer, setLayer] = useState('satellite');
  const [offline, setOffline] = useState(false);
  const node = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const map = L.map(node.current, { scrollWheelZoom: false }).setView(LANDMARKS[0].coords, 16);
    mapRef.current = map;
    LANDMARKS.forEach((item, i) => {
      const icon = L.divIcon({ className: 'map-pin', html: String(i + 1), iconSize: [30, 30] });
      L.marker(item.coords, { icon, title: item.name })
        .addTo(map)
        .on('click', () => select(item));
    });
    const frame = requestAnimationFrame(() => window.dispatchEvent(new Event('nako:content-loaded')));
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(node.current);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      map.remove();
    };
  }, []);
  useEffect(() => {
    const { url, attribution } = TILE_LAYERS[layer];
    const tiles = L.tileLayer(url, {
      attribution,
      maxZoom: 18,
      maxNativeZoom: layer === 'topo' ? 17 : 18,
    });
    let loaded = false;
    tiles.on('loading', () => {
      loaded = false;
    });
    tiles.on('tileload', () => {
      loaded = true;
      setOffline(false);
    });
    tiles.on('load', () => setOffline(!loaded)).addTo(mapRef.current);
    return () => {
      tiles.off();
      tiles.remove();
    };
  }, [layer]);
  useEffect(() => {
    mapRef.current.setView(active.coords, active.zoom, { animate: false });
  }, [active]);
  return (
    <section id="ridge-map" className="section tinted">
      <div className="container">
        <div className="row-title">
          <h2>
            Find your <em>way</em>
          </h2>
          <div className="filter-pills">
            {Object.entries(TILE_LAYERS).map(([key, t]) => (
              <button
                className="filter-pill"
                aria-pressed={layer === key}
                onClick={() => setLayer(key)}
                key={key}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="map-grid">
          <div className="map-frame">
            <div ref={node} className="map" aria-label="Nako area map" role="region" />
            {offline && (
              <p role="status">Map tiles unavailable. Try another layer or open Google Maps.</p>
            )}
          </div>
          <div>
            {LANDMARKS.map((item, i) => (
              <button
                key={item.name}
                className="map-choice"
                aria-pressed={item === active}
                onClick={() => select(item)}
              >
                <small>0{i + 1}</small>
                {item.name}
              </button>
            ))}
            <div className="map-links">
              <a
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent(active.name + ' Himachal Pradesh')
                }
                target="_blank"
                rel="noreferrer"
              >
                Google Maps ↗
              </a>
              <Link to={active.id ? '/experiences/' + active.id : '/planning'}>Read guide →</Link>
            </div>
            <small>Approximate locations for orientation only.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
