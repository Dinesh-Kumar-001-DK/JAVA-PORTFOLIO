import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CursorGlow from './components/common/CursorGlow';
import LoadingScreen from './components/common/LoadingScreen';
import MagneticButton from './components/common/MagneticButton';
import { useScrollTop } from './hooks/useScrollTop';
import { PortfolioProvider } from './context/PortfolioContext';

// Route-level code splitting for fast initial bundle & Lighthouse 95+
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Skills = lazy(() => import('./pages/Skills'));
const Experience = lazy(() => import('./pages/Experience'));
const Services = lazy(() => import('./pages/Services'));
const Certificates = lazy(() => import('./pages/Certificates'));
const Contact = lazy(() => import('./pages/Contact'));
const Admin = lazy(() => import('./pages/Admin'));

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-[#5b78f6]"
        role="status"
        aria-label="Loading page content"
      />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="bento-card mx-auto max-w-lg p-10 text-center">
      <p className="text-xs font-medium uppercase tracking-widest text-[#5b78f6]">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-white">Page not found</h1>
      <p className="mt-3 text-sm text-[#9f9f9f]">
        The route you requested does not exist. Let&apos;s head back to the portfolio overview.
      </p>
      <div className="mt-6">
        <MagneticButton to="/">Back to Home</MagneticButton>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  useScrollTop();

  return (
    <PortfolioProvider>
      <div className="relative flex min-h-screen flex-col bg-[#0f0f0f] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#5b78f6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <LoadingScreen />
        <CursorGlow />
        <Navbar />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-6 sm:px-6 sm:pt-10"
        >
          <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/services" element={<Services />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
      </div>
    </PortfolioProvider>
  );
}
