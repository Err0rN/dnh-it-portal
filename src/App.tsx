import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const ServicesHub = lazy(() =>
  import('./components/ServicesHub').then((m) => ({ default: m.ServicesHub }))
);
const AmcSpotlight = lazy(() =>
  import('./components/AmcSpotlight').then((m) => ({ default: m.AmcSpotlight }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({
    default: m.ProcessSection,
  }))
);
const StatsAndTestimonials = lazy(() =>
  import('./components/StatsAndTestimonials').then((m) => ({
    default: m.StatsAndTestimonials,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const SectionFallback: React.FC = () => (
  <div className="py-24 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
  </div>
);

export function App() {
  return (
    <div className="min-h-screen bg-[#0A0A1A] text-[#F5F5FF]">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <ServicesHub />
          <AmcSpotlight />
          <ProcessSection />
          <StatsAndTestimonials />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
