import { useState } from 'react';
import Accordion from './Accordion';
import { trackEvent } from '../utils/analytics';

const PROVIDERS = {
    flight: {
        label: 'Flights',
        hub: 'Shimla (SLV) or Chandigarh (IXC) Airport',
        routeNote: 'Nearest major airport is Chandigarh (IXC, ~12–13 hrs drive via NH5) or Shimla (SLV, ~10 hrs drive with an overnight stop in Kalpa/Pooh).',
        baseUrl: 'https://www.makemytrip.com/flights/',
        cta: 'Browse Flights on MakeMyTrip',
    },
    train: {
        label: 'Trains',
        hub: 'Kalka (KLK) or Shimla (SML) Railway Station',
        routeNote: 'Take a train to Kalka, then the Kalka–Shimla toy train or a taxi/HRTC bus up NH5 via Reckong Peo and Khab Sangam to Nako.',
        baseUrl: 'https://www.irctc.co.in/nget/train-search',
        cta: 'Search Trains on IRCTC',
    },
    bus: {
        label: 'Buses',
        hub: 'Reckong Peo → Nako (HRTC Kaza Route)',
        routeNote: 'Board an overnight HRTC bus to Reckong Peo, then catch the morning Shimla–Kaza or Reckong Peo–Kaza HRTC bus that stops directly at Nako.',
        baseUrl: 'https://online.hrtchp.com/oprs-web/guest/home.do?h=1',
        cta: 'Book HRTC Buses Online',
    },
};

export default function Planning() {
    const [mode, setMode] = useState('flight');
    const [fromLocation, setFromLocation] = useState('');
    const [formError, setFormError] = useState('');
    const [feedback, setFeedback] = useState('');

    const provider = PROVIDERS[mode];

    const handleSearch = (event) => {
        event.preventDefault();
        const departure = fromLocation.trim();
        if (departure.length < 2) {
            setFormError('Please enter your departure city (at least 2 characters).');
            setFeedback('');
            return;
        }

        setFormError('');
        const openedWindow = window.open(provider.baseUrl, '_blank', 'noopener,noreferrer');
        if (!openedWindow) {
            setFormError('Popup was blocked by the browser. Please allow popups and try again.');
            setFeedback('');
            return;
        }

        setFeedback(`Opened ${provider.label} booking portal. Route from ${departure} to ${provider.hub}, then climb via Khab Sangam to Nako.`);
        trackEvent('travel_search_opened', { mode, departure });
    };

    return (
        <section id="planning" className="section">
            <div className="container reveal">
                <h2 className="text-gradient">Travel Logistics.</h2>
                <p className="subtitle" style={{ marginBottom: "2rem" }}>Plan your ascent to 3,625m in Hangrang Valley with essential route and permit details.</p>

                <div className="transport-grid">
                    <div className="logistics-panel accordion-wrapper">
                        <Accordion title="Weather &amp; Best Time to Visit" defaultOpen={true}>
                            <p><strong>Summer (May – Jun):</strong> 6°C to 20°C. Emerald lake reflections, green willows, and open Spiti passes.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Rain-Shadow Monsoon (Jul – Aug):</strong> Nako stays mostly dry and sunny, though lower Kinnaur (NH5) can experience landslides.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Autumn (Sep – Oct):</strong> Crisp golden poplars and razor-sharp views of Reo Purgyil (6,816 m).</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Winter (Nov – Apr):</strong> Sub-zero (-15°C to 4°C). Nako Lake freezes solid; 4x4 or snow chains advised.</p>
                        </Accordion>

                        <Accordion title="Road Conditions &amp; Routes">
                            <p><strong>Route 1 (Primary via Kinnaur):</strong> Shimla → Narkanda → Rampur → Reckong Peo → Pooh → Khab Sangam → Nako (NH5). Best for gradual altitude acclimatization.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Route 2 (Spiti Circuit):</strong> Manali → Atal Tunnel → Kunzum Pass → Kaza → Tabo → Sumdo → Nako (NH505). <em>(Kunzum Pass typically open Jun–Oct only).</em></p>
                        </Accordion>

                        <Accordion title="Permits &amp; Acclimatization (3,625 m)">
                            <p><strong>Indian Citizens:</strong> No special permit is required for Nako or Spiti Valley.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Foreign Nationals:</strong> An Inner Line Permit (ILP) is mandatory beyond Jangi/Reckong Peo toward Pooh, Nako, and Sumdo. Obtain it at the SDM office in Reckong Peo or Shimla.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Acclimatization:</strong> Spend a night in Kalpa (2,960m) or Sangla before sleeping at Nako (3,625m), hydrate well, and avoid alcohol on night one.</p>
                        </Accordion>

                        <Accordion title="Essential Packing List">
                            <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem' }}>
                                <li>Down jacket, thermal base layers, and windproof shell</li>
                                <li>High-SPF sunscreen, UV sunglasses, and lip balm</li>
                                <li>Sturdy trekking shoes for scree ridges</li>
                                <li>Cash withdrawn at Reckong Peo or Pooh (no reliable ATM in Nako)</li>
                            </ul>
                        </Accordion>
                    </div>

                    <form className="glass-panel" onSubmit={handleSearch} noValidate>
                        <div className="tabs">
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'flight' ? 'active' : ''}`}
                                onClick={() => { setMode('flight'); setFeedback(''); }}
                            >Flights</button>
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'train' ? 'active' : ''}`}
                                onClick={() => { setMode('train'); setFeedback(''); }}
                            >Railway</button>
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'bus' ? 'active' : ''}`}
                                onClick={() => { setMode('bus'); setFeedback(''); }}
                            >HRTC</button>
                        </div>

                        <p className="planning-route-note">{provider.routeNote}</p>

                        <div className="input-group">
                            <label className="input-label" htmlFor="planning-from">From</label>
                            <input
                                id="planning-from"
                                type="text"
                                placeholder="Departure City (e.g. Delhi, Chandigarh)"
                                className="input-field"
                                value={fromLocation}
                                onChange={(event) => setFromLocation(event.target.value)}
                                aria-invalid={!!formError}
                                aria-describedby={formError ? 'planning-form-error' : undefined}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label" htmlFor="planning-to">Recommended Hub</label>
                            <input
                                id="planning-to"
                                type="text"
                                value={provider.hub}
                                readOnly
                                className="input-field"
                                style={{ cursor: "not-allowed", color: "var(--text-secondary)" }}
                            />
                        </div>
                        {formError ? (
                            <p id="planning-form-error" className="form-feedback form-feedback-error" role="alert">{formError}</p>
                        ) : null}
                        {feedback ? (
                            <p className="form-feedback form-feedback-success" role="status">{feedback}</p>
                        ) : null}
                        <button id="search-btn" className="btn-primary btn-full" type="submit">
                            {provider.cta}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
