'use client';

import { useEffect, useRef, useState } from 'react';

const sections = [
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#education', 'Education'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
];

export default function PortfolioEnhancements() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [radialOpen, setRadialOpen] = useState(false);
  const [clock, setClock] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    const initial = saved === 'light' ? 'light' : 'dark';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  useEffect(() => {
    let value = 0;
    const interval = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 13 + 5);
      setProgress(Math.floor(value));
      if (value >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setLoading(false), 420);
      }
    }, 90);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      setClock(new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }).format(new Date()));
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || !window.matchMedia('(pointer: fine)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;

    const move = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX - 4}px, ${targetY - 4}px, 0)`;
    };

    const animate = () => {
      ringX += (targetX - ringX) * 0.14;
      ringY += (targetY - ringY) * 0.14;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      window.requestAnimationFrame(animate);
    };

    const activate = () => ring.classList.add('cursor-active');
    const deactivate = () => ring.classList.remove('cursor-active');

    const bind = () => {
      document.querySelectorAll('a, button, [role="button"]').forEach((element) => {
        element.addEventListener('mouseenter', activate);
        element.addEventListener('mouseleave', deactivate);
      });
    };

    window.addEventListener('mousemove', move);
    bind();
    const animationFrame = window.requestAnimationFrame(animate);
    const observer = new MutationObserver(bind);
    observer.observe(document.body, { childList: true, subtree: true });

    const hero = document.querySelector('.hero') as HTMLElement | null;
    const parallax = (event: MouseEvent) => {
      if (!hero) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      hero.style.setProperty('--parallax-x', `${x}px`);
      hero.style.setProperty('--parallax-y', `${y}px`);
    };
    window.addEventListener('mousemove', parallax);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', parallax);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.section, .project-card, .timeline-item, .stats div, .skills-grid div');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => {
      item.classList.add('reveal-ready');
      observer.observe(item);
    });

    const navLinks = Array.from(document.querySelectorAll('.topbar nav a')) as HTMLAnchorElement[];
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('nav-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach(([href]) => {
      const element = document.querySelector(href);
      if (element) sectionObserver.observe(element);
    });

    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, [loading]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === '`' || event.key === '~') setRadialOpen((open) => !open);
      if (event.key === 'Escape') setRadialOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('portfolio-theme', next);
  };

  return (
    <>
      {loading && (
        <div className="portfolio-loader" role="status" aria-label="Loading portfolio">
          <div className="loader-mark">KR</div>
          <div className="loader-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="loader-meta"><b>INITIALIZING</b><strong>{progress}%</strong></div>
        </div>
      )}

      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />

      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        <span className="theme-sun" />
      </button>

      <div className="live-status" aria-label="Local time"><i /> <span>KR</span> <b>{clock}</b></div>

      <button className="radial-fab" type="button" onClick={() => setRadialOpen(true)} aria-label="Open navigation menu">
        <span /><span /><span />
      </button>

      {radialOpen && (
        <div className="radial-overlay" role="dialog" aria-modal="true" aria-label="Portfolio navigation" onMouseDown={() => setRadialOpen(false)}>
          <div className="radial-menu" onMouseDown={(event) => event.stopPropagation()}>
            <div className="radial-center"><b>KR</b><span>NAVIGATE</span></div>
            {sections.map(([href, label], index) => {
              const angle = -128 + index * 51;
              const radians = angle * Math.PI / 180;
              const x = Math.cos(radians) * 190;
              const y = Math.sin(radians) * 190;
              return (
                <a
                  key={href}
                  href={href}
                  className="radial-link"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  onClick={() => setRadialOpen(false)}
                >
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <span>{label}</span>
                </a>
              );
            })}
            <svg className="radial-rings" viewBox="0 0 500 500" aria-hidden="true">
              <circle cx="250" cy="250" r="190" />
              <circle cx="250" cy="250" r="138" />
            </svg>
          </div>
        </div>
      )}
    </>
  );
}
