import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SERVICES } from './data/content';

const ServicesHub = lazy(() =>
  import('./components/ServicesHub').then((m) => ({ default: m.ServicesHub }))
);
const ServiceDetailPage = lazy(() =>
  import('./components/ServiceDetailPage').then((m) => ({
    default: m.ServiceDetailPage,
  }))
);
const AmcSpotlight = lazy(() =>
  import('./components/AmcSpotlight').then((m) => ({ default: m.AmcSpotlight }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({
    default: m.ProcessSection,
  }))
);
const CaseStudiesAndTeam = lazy(() =>
  import('./components/CaseStudiesAndTeam').then((m) => ({
    default: m.CaseStudiesAndTeam,
  }))
);
const StatsAndTestimonials = lazy(() =>
  import('./components/StatsAndTestimonials').then((m) => ({
    default: m.StatsAndTestimonials,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const SectionFallback: React.FC = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-[#0B1F33]/20 border-t-[#00C2FF] animate-spin" />
  </div>
);

function getServiceIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/service/')) {
    return hash.replace('#/service/', '');
  }
  return null;
}

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(() =>
    getServiceIdFromHash()
  );

  useEffect(() => {
    const onHashChange = () => {
      setSelectedServiceId(getServiceIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openServiceDetail = (serviceId: string) => {
    window.location.hash = `#/service/${serviceId}`;
    setSelectedServiceId(serviceId);
  };

  const closeServiceDetail = () => {
    window.location.hash = '#services';
    setSelectedServiceId(null);
  };

  const activeService = selectedServiceId
    ? SERVICES.find((s) => s.id === selectedServiceId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-white text-[#0B1F33]">
      <Navbar />
      <main>
        {activeService ? (
          <Suspense fallback={<SectionFallback />}>
            <ServiceDetailPage
              service={activeService}
              onBack={closeServiceDetail}
              onSelectService={openServiceDetail}
            />
          </Suspense>
        ) : (
          <>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <ServicesHub onSelectService={openServiceDetail} />
              <AmcSpotlight />
              <ProcessSection />
              <CaseStudiesAndTeam />
              <StatsAndTestimonials />
              <ContactSection />
            </Suspense>
          </>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
