'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export const PAGES = ['home', 'about', 'experience', 'projects', 'education', 'skills', 'recognition', 'reviews', 'posts', 'contact'] as const;
export type PageName = typeof PAGES[number];

interface PortfolioContextType {
  activePage: PageName;
  isTransitioning: boolean;
  navigateTo: (page: PageName) => void;
  pages: readonly PageName[];
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const PortfolioContext = createContext<PortfolioContextType>({
  activePage: 'home',
  isTransitioning: false,
  navigateTo: () => {},
  pages: PAGES,
  theme: 'dark',
  toggleTheme: () => {},
});

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [activePage, setActivePage] = useState<PageName>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as PageName;
    if (PAGES.includes(hash)) setActivePage(hash);

    const saved = window.localStorage.getItem('kumari-theme');
    const initial = saved === 'light' ? 'light' : 'dark';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') as PageName;
      if (PAGES.includes(hash) && hash !== activePage) navigateTo(hash);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  });

  const navigateTo = useCallback((page: PageName) => {
    if (page === activePage || isTransitioning) return;
    window.history.pushState(null, '', `/#${page}`);
    setIsTransitioning(true);
    window.setTimeout(() => {
      setActivePage(page);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  }, [activePage, isTransitioning]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem('kumari-theme', next);
      return next;
    });
  }, []);

  return (
    <PortfolioContext.Provider value={{ activePage, isTransitioning, navigateTo, pages: PAGES, theme, toggleTheme }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
