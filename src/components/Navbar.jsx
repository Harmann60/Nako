import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Brand, Arrow } from './Artwork';

const discover = [
  ['The village', '/#village'],
  ['When to visit', '/#seasons'],
  ['Culture & seasons', '/events'],
  ['Explore the map', '/experiences#map'],
];
const practical = [
  ['Getting here', '/planning'],
  ['Travel FAQs', '/faq'],
  ['Visitor contacts', '/contact'],
];

export default function Navbar({ ask }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState('');
  const { pathname } = useLocation();
  const nav = useRef(null);
  const close = () => setMenu('');
  const toggle = (id) => setMenu((old) => (old === id ? '' : id));

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 44);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);
  useEffect(() => {
    if (!menu) return;
    if (menu === 'mobile') nav.current.querySelector('.links a')?.focus({ preventScroll: true });
    const layout = window.matchMedia('(max-width: 970px)');
    layout.addEventListener('change', close);
    const outside = (e) => {
      if (!nav.current.contains(e.target)) close();
    };
    const escape = (e) => {
      if (e.key === 'Escape') {
        nav.current.querySelector('[aria-expanded="true"]')?.focus();
        close();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      layout.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [menu]);

  function group(label, links) {
    return (
      <div className="nav-group">
        <button aria-expanded={menu === label} onClick={() => toggle(label)}>
          {label}
          <svg width="12" height="8" aria-hidden="true" viewBox="0 0 12 8">
            <path fill="none" stroke="currentColor" strokeWidth="1.4" d="M1 1.5 6 6.5l5-5" />
          </svg>
        </button>
        <div className="dropdown" hidden={menu !== label && menu !== 'mobile'}>
          {links.map(([title, to]) => (
            <Link key={to} to={to} onClick={close}>
              {title}
            </Link>
          ))}
          {links === practical && (
            <button
              onClick={() => {
                close();
                ask();
              }}
            >
              Ask NakoGuide
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <nav
      ref={nav}
      className={'navbar ' + (pathname !== '/' || scrolled || menu === 'mobile' ? 'solid' : '')}
      aria-label="Main"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <Brand onClick={close} />
      <div
        className={'links ' + (menu === 'mobile' ? 'open' : '')}
        id="navigation"
        data-lenis-prevent=""
      >
        {group('Discover', discover)}
        <NavLink to="/experiences" onClick={close}>
          Experiences
        </NavLink>
        <NavLink to="/stays" onClick={close}>
          Stays
        </NavLink>
        <NavLink to="/journal" onClick={close}>
          Journal
        </NavLink>
        {group('Travel guide', practical)}
      </div>
      <Link className="pill" to="/planning#itinerary-builder" onClick={close}>
        Plan your trip <Arrow angle={-45} size={18} />
      </Link>
      <button
        className="hamburger"
        aria-label={menu === 'mobile' ? 'Close menu' : 'Open menu'}
        aria-controls="navigation"
        aria-expanded={menu === 'mobile'}
        onClick={() => toggle('mobile')}
      >
        <span />
        <span />
      </button>
    </nav>
  );
}
