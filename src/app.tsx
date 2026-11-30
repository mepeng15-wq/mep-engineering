/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */pages/Homepage

import { useCallback, useEffect, useState } from 'react';
import { COMPANY_INFO, DIVISIONS, RoutePath } from './data/mepData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DivisionPage } from './pages/DivisionPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { EngineersPage } from './pages/EngineersPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/electrical',
  '/mechanical',
  '/fire-safety',
  '/solar',
  '/consultancy',
  '/audit',
  '/testing',
  '/projects',
  '/about',
  '/engineers',
  '/contact',
];

function getInitialRoute(): RoutePath {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname as RoutePath;
  return VALID_ROUTES.includes(pathname) ? pathname : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(getInitialRoute);

  const navigate = useCallback((route: RoutePath) => {
    if (typeof window !== 'undefined' && window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getInitialRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const division = DIVISIONS.find((d) => d.route === currentRoute);
    if (division) {
      document.title = `${division.title} | ${COMPANY_INFO.name}`;
    } else if (currentRoute === '/projects') {
      document.title = `Projects Portfolio | ${COMPANY_INFO.name}`;
    } else if (currentRoute === '/about') {
      document.title = `About Us | ${COMPANY_INFO.name}`;
    } else if (currentRoute === '/engineers') {
      document.title = `Our Engineers | ${COMPANY_INFO.name}`;
    } else if (currentRoute === '/contact') {
      document.title = `Contact & Consultation | ${COMPANY_INFO.name}`;
    } else {
      document.title = `${COMPANY_INFO.name} — Sustainable MEP Consultancy & Solar Solutions`;
    }
  }, [currentRoute]);

  const activeDivision = DIVISIONS.find((d) => d.route === currentRoute);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#111C16]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {activeDivision && <DivisionPage division={activeDivision} onNavigate={navigate} />}
        {currentRoute === '/projects' && <ProjectsPage onNavigate={navigate} />}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/engineers' && <EngineersPage onNavigate={navigate} />}
        {currentRoute === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
