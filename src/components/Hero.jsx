import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

const WMO_CODES = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 51: 'Light drizzle', 61: 'Slight rain', 71: 'Slight snow',
    73: 'Moderate snow', 75: 'Heavy snow', 95: 'Thunderstorm',
};

export default function Hero() {
    const heroRef = useRef(null);
    const [weather, setWeather] = useState(null);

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

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo('.hero-video',
                { scale: 1.08, filter: 'brightness(1.15)' },
                { scale: 1, filter: 'brightness(0.88)', duration: 1.6, ease: 'power2.out' }
            )
            .fromTo('.hero-title',
                { opacity: 0, y: 48 },
                { opacity: 1, y: 0, duration: 1.0 },
                '-=1.1'
            )
            .fromTo('.hero-subtitle, .hero-meta-col, .hero-cta-row',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.75, stagger: 0.1 },
                '-=0.6'
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <header className="hero" ref={heroRef}>
            <img
                src="/asset/nakobg.jpg"
                alt="Panoramic view of Nako Lake and mud-brick village beneath Reo Purgyil"
                className="hero-video"
            />
            <div className="hero-overlay" />
            <div className="hero-content">
                <div className="hero-meta-col">
                    <div className="hero-live-pill">
                        <span className="hero-live-dot" aria-hidden="true" />
                        <span>{weather || 'Loading telemetry...'}</span>
                    </div>
                    <span>31.88° N · 78.63° E</span>
                    <span>Hangrang Valley · Kinnaur, HP</span>
                    <span>Elevation · 3,625 M ASL</span>
                </div>

                <div className="hero-main-col">
                    <h1 className="hero-title">NAKO, UNMAPPED.</h1>
                    <p className="hero-subtitle">
                        Sacred glacial lake, 11th-century mud-brick monastery, and raw trans-Himalayan ridges on the edge of Spiti.
                    </p>
                    <div className="hero-cta-row">
                        <Link to="/experiences" className="btn-primary">Explore Expeditions</Link>
                        <Link to="/planning#itinerary-builder" className="btn-outline hero-btn-light">Build Itinerary</Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
