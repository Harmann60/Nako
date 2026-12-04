import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import NakoMapExplorer from '../components/NakoMapExplorer';
import Events from '../components/Events';
import Accommodations from '../components/Accommodations';
import Testimonials from '../components/Testimonials';
import useContentData from '../hooks/useContentData';

const WMO_CODES = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 51: 'Light drizzle', 61: 'Slight rain', 71: 'Slight snow',
    73: 'Moderate snow', 75: 'Heavy snow', 95: 'Thunderstorm',
};

const LOGISTICS_ROWS = [
    {
        num: '01',
        title: 'INNER LINE PERMITS',
        desc: 'Indian citizens require no permit for Nako or Spiti. Foreign nationals need an Inner Line Permit beyond Reckong Peo toward Pooh, Nako, and Sumdo.',
        image: '/asset/aboutnako.jpg',
    },
    {
        num: '02',
        title: '3,625M ACCLIMATIZATION',
        desc: 'Approach gradually along NH5 via Shimla and Kalpa. Hydrate well, avoid alcohol on night one, and rest before climbing Tashigang Ridge.',
        image: '/asset/tashigang-ridge.jpg',
    },
    {
        num: '03',
        title: 'NH5 & SPITI CIRCUIT',
        desc: 'Nako sits between Khab Sangam and Sumdo — the exact geological boundary where pine valleys yield to the cold desert of Spiti.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000&auto=format&fit=crop',
    },
    {
        num: '04',
        title: 'MONASTERY ETIQUETTE',
        desc: 'Walk clockwise around Nako Lake and chortens. Never swim in the sacred water or use flash photography inside Lotsawa Lhakhang.',
        image: '/asset/nakobg.jpg',
    },
];

export default function HomePage() {
    const { data: experiences } = useContentData('/data/experiences.json', []);
    const [slideIndex, setSlideIndex] = useState(0);
    const [weather, setWeather] = useState('--°C · Clear');
    const [hoverPhoto, setHoverPhoto] = useState({ visible: false, src: '', x: -9999, y: -9999 });

    useEffect(() => {
        fetch('https://api.open-meteo.com/v1/forecast?latitude=31.88&longitude=78.63&current=temperature_2m,weather_code&timezone=Asia/Kolkata')
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((data) => {
                const temp = Math.round(data.current.temperature_2m);
                const code = data.current.weather_code;
                setWeather(`${temp}°C · ${WMO_CODES[code] || 'Clear'}`);
            })
            .catch(() => setWeather('3,625m Alpine'));
    }, []);

    const activeExp = experiences[slideIndex] || experiences[0] || null;
    const nextSlide = () => {
        if (!experiences.length) return;
        setSlideIndex((prev) => (prev + 1) % experiences.length);
    };
    const prevSlide = () => {
        if (!experiences.length) return;
        setSlideIndex((prev) => (prev - 1 + experiences.length) % experiences.length);
    };

    return (
        <>
            <Hero />

            {/* ── Band 2: Editorial Overview & Telemetry (White Paper) ── */}
            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <div className="section-head__meta">
                            <strong>01 //</strong> HANGRANG VALLEY
                        </div>
                        <h2 className="section-head__title">
                            AN EMERALD OASIS CARVED INTO THE TRANS-HIMALAYAN DESERT.
                        </h2>
                        <div className="section-head__desc">
                            High above the confluence of the Spiti and Sutlej rivers, Nako preserves millennium-old mud-brick temples, willow-ringed glacial waters, and unhurried Kinnauri hospitality.
                        </div>
                    </div>

                    <div className="founder-grid">
                        <div className="founder-cell">
                            <div className="reticle-frame">
                                <img
                                    src="/asset/aboutnako.jpg"
                                    alt="Mud-brick houses and prayer flags in Nako village"
                                    className="founder-cell__img"
                                    loading="lazy"
                                />
                            </div>
                            <div className="founder-coords">
                                31.8804° N, 78.6289° E<br />
                                NAKO VILLAGE · KINNAUR, HP
                            </div>
                        </div>

                        <div className="founder-cell">
                            <p>
                                Perched at 3,625 metres in the rain-shadow of the Greater Himalayas, Nako is a living time capsule. At its centre lies a sacred emerald lake fringed by ancient poplars and weeping willows, while on its western terrace stand the four mud-brick temples of Lotsawa Lhakhang, founded in 1025 CE by the Great Translator Rinchen Zangpo.
                            </p>
                            <p>
                                Whether you pause here for two nights to acclimatize before crossing into Spiti Valley, or hike the wind-carved ridges toward Tashigang beneath Reo Purgyil (6,816 m), Nako rewards travelers who move slowly.
                            </p>
                            <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                                <Link to="/planning" className="btn-outline">Read Route &amp; Permit Dossier</Link>
                            </div>
                        </div>
                    </div>

                    <div className="logos-grid">
                        <div className="logos-cell">
                            <span className="logos-cell__label">Live Weather</span>
                            <span className="logos-cell__value">{weather}</span>
                        </div>
                        <div className="logos-cell">
                            <span className="logos-cell__label">Village Elevation</span>
                            <span className="logos-cell__value">3,625 M ASL</span>
                        </div>
                        <div className="logos-cell">
                            <span className="logos-cell__label">Lotsawa Lhakhang</span>
                            <span className="logos-cell__value">1025 CE</span>
                        </div>
                        <div className="logos-cell">
                            <span className="logos-cell__label">Reo Purgyil Massif</span>
                            <span className="logos-cell__value">6,816 M</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Band 3: Interactive Expeditions Carousel (White Paper) ── */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="section-head">
                        <div className="section-head__meta">
                            <strong>02 //</strong> EXPEDITIONS &amp; SIGHTS
                        </div>
                        <h2 className="section-head__title">
                            JUST THE MOUNTAINS, AS WE FOUND THEM.
                        </h2>
                    </div>

                    {activeExp ? (
                        <div className="tours-body">
                            <div className="tours-sidebar">
                                <span className="tours-counter">
                                    {String(slideIndex + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')} — {activeExp.tag}
                                </span>
                                <h3 className="tours-slide-title">{activeExp.title}</h3>
                                <p className="tours-slide-desc">{activeExp.desc}</p>

                                <div className="tours-slide-facts">
                                    {(activeExp.facts || []).slice(0, 4).map((fact) => (
                                        <div key={fact.label} className="tours-slide-fact">
                                            <span>{fact.label}</span>
                                            <strong>{fact.value}</strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="tours-nav">
                                    <button type="button" className="tours-nav__btn" onClick={prevSlide}>
                                        [ PREV ]
                                    </button>
                                    <Link to={`/experiences/${activeExp.id}`} className="btn-primary">
                                        Open Field Guide
                                    </Link>
                                    <button type="button" className="tours-nav__btn" onClick={nextSlide}>
                                        [ NEXT ]
                                    </button>
                                </div>
                            </div>

                            <div className="reticle-frame">
                                <img
                                    src={activeExp.image}
                                    alt={activeExp.title}
                                    className="tours-stage__img"
                                />
                            </div>
                        </div>
                    ) : null}
                </div>
            </section>

            {/* ── Band 4: Dark Band — Logistics & Interactive Ridge Map ── */}
            <section className="section section--dark">
                <div className="container">
                    <div className="section-head">
                        <div className="section-head__meta">
                            <strong>03 //</strong> FIELD LOGISTICS
                        </div>
                        <h2 className="section-head__title">
                            HIGH-ALTITUDE PREPARATION &amp; ROUTE INTEL.
                        </h2>
                        <div className="section-head__desc">
                            Hover any protocol below for terrain preview, or inspect elevation pins across the Hangrang amphitheater.
                        </div>
                    </div>

                    <div className="production-list">
                        {LOGISTICS_ROWS.map((row) => (
                            <div
                                key={row.num}
                                className="production-row"
                                onMouseEnter={(e) => setHoverPhoto({ visible: true, src: row.image, x: e.clientX + 24, y: e.clientY - 80 })}
                                onMouseMove={(e) => setHoverPhoto((prev) => ({ ...prev, x: e.clientX + 24, y: e.clientY - 80 }))}
                                onMouseLeave={() => setHoverPhoto((prev) => ({ ...prev, visible: false }))}
                            >
                                <div className="production-row__title">
                                    <span className="production-row__num">{row.num}</span>
                                    <span>{row.title}</span>
                                </div>
                                <p className="production-row__desc">{row.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    className={`production-photo reticle-frame ${hoverPhoto.visible ? 'is-visible' : ''}`}
                    style={{ transform: `translate3d(${hoverPhoto.x}px, ${hoverPhoto.y}px, 0)` }}
                    aria-hidden="true"
                >
                    {hoverPhoto.src ? <img src={hoverPhoto.src} alt="" /> : null}
                </div>

                <NakoMapExplorer />
            </section>

            {/* ── Band 5: Cultural Calendar & Stays (White Paper) ── */}
            <Events />
            <Accommodations />

            {/* ── Band 6: Traveler Dispatches & CTA (Dark Band) ── */}
            <div className="section--dark">
                <Testimonials />
                <section className="section" style={{ borderTop: '1px solid rgba(255,255,255,0.16)' }}>
                    <div className="container">
                        <div className="section-head" style={{ marginBottom: 0 }}>
                            <div className="section-head__meta">
                                <strong>04 //</strong> DISPATCH
                            </div>
                            <div className="section-head__title">
                                <h2>YOUR ASCENT TO 3,625M STARTS HERE.</h2>
                                <p className="subtitle" style={{ marginBottom: '24px' }}>
                                    Build a day-by-day Nako &amp; Spiti itinerary, check Inner Line Permits, or contact the Nako Lake desk.
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                    <Link to="/planning#itinerary-builder" className="btn-primary">Build Your Itinerary</Link>
                                    <Link to="/planning" className="btn-outline">Travel Info</Link>
                                    <Link to="/contact" className="btn-outline">Get In Touch</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
