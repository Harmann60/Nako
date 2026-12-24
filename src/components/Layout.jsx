import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

gsap.registerPlugin(ScrollTrigger);

const titles = {
  '/': 'A village in the Indian Himalayas',
  '/experiences': 'Experiences',
  '/journal': 'Photo journal',
  '/events': 'Culture & seasons',
  '/contact': 'Visitor contacts',
  '/planning': 'Plan your trip',
  '/stays': 'Where to stay',
  '/faq': 'Travel FAQs',
};

export default function Layout() {
  const { pathname, hash, key, state } = useLocation();
  const smooth = useRef(null);
  const lastPath = useRef(null);
  const [chat, setChat] = useState(false);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ duration: 1.04, autoRaf: true });
      smooth.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      return () => {
        lenis.destroy();
        smooth.current = null;
      };
    });
    return () => media.revert();
  }, []);
  useEffect(() => {
    document.title = 'Nako — ' + (titles[pathname] || 'Village guide');
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (samePage && state?.preserveScroll) return;
    const position = () => {
      const target = hash && document.getElementById(hash.slice(1));
      // A route change can replace a short page with a long one in a single frame.
      smooth.current?.resize();
      if (smooth.current)
        smooth.current.scrollTo(target || 0, {
          immediate: !target || !samePage,
          offset: target ? -80 : 0,
          force: true,
        });
      else window.scrollTo(0, target ? target.getBoundingClientRect().top + window.scrollY - 80 : 0);
      ScrollTrigger.refresh();
    };
    const id = requestAnimationFrame(position);
    if (hash === '#map' || hash === '#credits') window.addEventListener('nako:content-loaded', position);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('nako:content-loaded', position);
    };
  }, [pathname, hash, key, state]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add('entered');
            observer.unobserve(target);
          }
        }),
      { rootMargin: '0px 0px -4%' },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar ask={() => setChat(true)} />
      <main id="main-content">
        <Outlet context={() => setChat(true)} />
      </main>
      <Footer ask={() => setChat(true)} />
      <ChatWidget isOpen={chat} setIsOpen={setChat} />
    </>
  );
}
