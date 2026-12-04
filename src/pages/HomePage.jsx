import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import QuickInfoBar from '../components/QuickInfoBar';
import Marquee from '../components/Marquee';
import SectionDivider from '../components/SectionDivider';
import ScrollReveal from '../components/ScrollReveal';
import Experiences from '../components/Experiences';
import NakoMapExplorer from '../components/NakoMapExplorer';
import Events from '../components/Events';
import Accommodations from '../components/Accommodations';
import Testimonials from '../components/Testimonials';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 3625, suffix: 'm', label: 'Elevation' },
  { value: 1025, suffix: ' CE', label: 'Monastery Founded' },
  { value: 6816, suffix: 'm', label: 'Reo Purgyil Peak' },
];

function StatCounter({ stat, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = stat.value + stat.suffix;
      return undefined;
    }

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value,
        duration: 1.5,
        delay: index * 0.15 + 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + stat.suffix;
        },
      });
    });

    return () => ctx.revert();
  }, [stat, index]);

  return <span className="editorial-stat__number" ref={ref}>0</span>;
}

export default function HomePage() {
    return (
        <>
            <Hero />
            <QuickInfoBar />
            <Marquee />

            <section className="section editorial-intro">
                <div className="container">
                    <ScrollReveal>
                        <div className="editorial-intro__grid">
                            <div className="editorial-intro__text">
                                <span className="editorial-intro__label">About Nako</span>
                                <h2 className="editorial-intro__heading">
                                    An emerald oasis,{' '}
                                    <em className="text-gradient">above the clouds.</em>
                                </h2>
                                <p className="editorial-intro__body">
                                    High in the Hangrang Valley of Kinnaur at 3,625 metres, Nako sits at the
                                    dramatic threshold between lush Himalayan forests and the barren moonscapes
                                    of Spiti. Walk clockwise around the willow-lined sacred lake, step inside the
                                    11th-century Lotsawa Lhakhang temples, and rest in warm mud-brick homestays
                                    beneath Reo Purgyil.
                                </p>
                                <div className="editorial-intro__stats">
                                    {stats.map((stat, i) => (
                                      <div className="editorial-stat" key={stat.label}>
                                        <StatCounter stat={stat} index={i} />
                                        <span className="editorial-stat__label">{stat.label}</span>
                                      </div>
                                    ))}
                                </div>
                            </div>
                            <div className="editorial-intro__visual">
                                <div className="editorial-intro__image-frame">
                                    <img
                                        src="/asset/aboutnako.jpg"
                                        alt="Traditional mud-brick homes and prayer flags in Nako village"
                                        className="editorial-intro__image"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="editorial-intro__accent-box">
                                    <span>&#10024; Hangrang Valley</span>
                                    <strong>3,625m · Kinnaur, HP</strong>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <SectionDivider label="Curated" />

            <Experiences />

            <NakoMapExplorer />

            <SectionDivider label="Seasonal" />

            <Events />

            <Accommodations />

            <Testimonials />

            <section className="section editorial-cta">
                <div className="container">
                    <ScrollReveal>
                        <div className="editorial-cta__inner">
                            <div className="editorial-cta__content">
                                <span className="editorial-cta__label">Start Planning</span>
                                <h2 className="editorial-cta__heading">
                                    Your journey to{' '}
                                    <span className="text-gradient">Nako</span>{' '}
                                    begins here.
                                </h2>
                                <p className="editorial-cta__body">
                                    From Inner Line Permits and 3,625m acclimatization to mud-brick homestays
                                    and Spiti circuit routes, plan every detail of your Hangrang escape.
                                </p>
                                <div className="editorial-cta__buttons">
                                    <Link to="/planning#itinerary-builder" className="btn-primary">Build Your Itinerary</Link>
                                    <Link to="/planning" className="btn-outline">Travel Info</Link>
                                    <Link to="/contact" className="btn-outline">Get in Touch</Link>
                                </div>
                            </div>
                            <div className="editorial-cta__visual">
                                <img
                                    src="/asset/tashigang-ridge.jpg"
                                    alt="High-altitude ridge trail above Nako toward Tashigang"
                                    className="editorial-cta__image"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </>
    );
}
