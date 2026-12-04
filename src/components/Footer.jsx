import { useState } from 'react';
import { Link } from 'react-router-dom';
import useContentData from '../hooks/useContentData';

const LEGAL_COPY = {
    privacy: {
        title: 'Privacy Policy',
        body: 'Nako Tourism does not sell or share visitor personal data. Any trip inquiry or newsletter email submitted through this site is used solely for responding to your travel questions or sharing seasonal Nako updates. External booking links (Booking.com, Airbnb, Zostel, MakeMyTrip, IRCTC, HRTC) are governed by their respective privacy policies.',
    },
    terms: {
        title: 'Terms of Service',
        body: 'Information on trails, weather, Inner Line Permits, and stay pricing is provided for trip-planning guidance and may vary with high-altitude Himalayan weather and local regulations. Always verify road conditions on NH5/NH505 and property cancellation terms with your chosen accommodation provider before confirming travel.',
    },
};

export default function Footer() {
    const { data } = useContentData('/data/site.json', {});
    const contacts = data?.contacts ?? {};
    const phone = contacts.phone || '+91 78000 54321';
    const emailAddress = contacts.email || 'travel@nako-tourism.in';
    const address = contacts.address || 'Nako Lake Travel Desk, Hangrang Valley, Kinnaur, Himachal Pradesh';
    const mapUrl = contacts.mapUrl || 'https://maps.google.com/?q=Nako+Kinnaur+Himachal+Pradesh';

    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterFeedback, setNewsletterFeedback] = useState({ type: '', text: '' });
    const [legalDoc, setLegalDoc] = useState(null);

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        const trimmed = newsletterEmail.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setNewsletterFeedback({ type: 'error', text: 'Please enter a valid email address.' });
            return;
        }
        try {
            localStorage.setItem('nakoNewsletterEmail', trimmed);
        } catch {
            // Ignore storage quota / private mode errors
        }
        setNewsletterEmail('');
        setNewsletterFeedback({ type: 'success', text: 'Subscribed! Seasonal Nako highlights saved for your inbox.' });
    };

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-top__grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo text-gradient">Nako.</Link>
                        <p className="footer-tagline">
                            An emerald mirror of the high Himalayas at 3,625m.
                        </p>
                        <div className="footer-social">
                            <a href={`mailto:${emailAddress}`} className="footer-social__link" aria-label="Email Nako Tourism">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </a>
                            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="footer-social__link" aria-label="Open Nako on Google Maps">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </a>
                            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="footer-social__link" aria-label="Call Nako Tourism Desk">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link to="/experiences">Experiences</Link></li>
                            <li><Link to="/events">Events &amp; Festivals</Link></li>
                            <li><Link to="/stays">Stays &amp; Homestays</Link></li>
                            <li><Link to="/reviews">Traveler Stories</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4>Plan Your Trip</h4>
                        <ul>
                            <li><Link to="/planning">Travel Information</Link></li>
                            <li><Link to="/faq">Frequently Asked Questions</Link></li>
                            <li><Link to="/contact">Contact &amp; Inquiries</Link></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4>Stay Connected</h4>
                        <p>Get seasonal pass updates, monastery dates, and travel tips delivered to your inbox.</p>
                        <form className="footer-newsletter__form" onSubmit={handleNewsletterSubmit} noValidate>
                            <input
                                type="email"
                                placeholder="Your email address"
                                aria-label="Email address for seasonal updates"
                                value={newsletterEmail}
                                onChange={(e) => setNewsletterEmail(e.target.value)}
                                className="footer-newsletter__input"
                            />
                            <button type="submit" className="footer-newsletter__btn" aria-label="Subscribe to newsletter">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </form>
                        {newsletterFeedback.text ? (
                            <p className={`form-feedback ${newsletterFeedback.type === 'error' ? 'form-feedback-error' : 'form-feedback-success'}`} role="status">
                                {newsletterFeedback.text}
                            </p>
                        ) : null}
                    </div>
                </div>
            </div>

            <div className="footer-contact-strip">
                <div className="container footer-contact-strip__grid">
                    <div className="footer-contact-item">
                        <span className="footer-contact-item__label">Location</span>
                        <span>{address}</span>
                    </div>
                    <div className="footer-contact-item">
                        <span className="footer-contact-item__label">Email</span>
                        <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
                    </div>
                    <div className="footer-contact-item">
                        <span className="footer-contact-item__label">Desk</span>
                        <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom__inner">
                    <p>&copy; {new Date().getFullYear()} Nako Tourism. All rights reserved.</p>
                    <div className="footer-bottom__links">
                        <button type="button" className="footer-legal-btn" onClick={() => setLegalDoc(LEGAL_COPY.privacy)}>
                            Privacy Policy
                        </button>
                        <button type="button" className="footer-legal-btn" onClick={() => setLegalDoc(LEGAL_COPY.terms)}>
                            Terms of Service
                        </button>
                    </div>
                </div>
            </div>

            {legalDoc ? (
                <div className="legal-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="legal-modal-title" onClick={() => setLegalDoc(null)}>
                    <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
                        <h3 id="legal-modal-title">{legalDoc.title}</h3>
                        <p>{legalDoc.body}</p>
                        <button type="button" className="btn-primary" onClick={() => setLegalDoc(null)}>Close</button>
                    </div>
                </div>
            ) : null}
        </footer>
    );
}
