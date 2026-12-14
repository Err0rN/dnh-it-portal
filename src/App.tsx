import React, { Suspense, lazy, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DETAILED_CASE_STUDIES, DETAILED_SERVICES } from './data/pagesData';
import { navigate, setPageMeta, usePathname } from './utils/router';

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

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const TeamPage = lazy(() =>
  import('./pages/TeamAndCertsPages').then((m) => ({ default: m.TeamPage }))
);
const CertificationsPage = lazy(() =>
  import('./pages/TeamAndCertsPages').then((m) => ({
    default: m.CertificationsPage,
  }))
);
const ServicesOverviewPage = lazy(() =>
  import('./pages/ServicesOverviewPage').then((m) => ({
    default: m.ServicesOverviewPage,
  }))
);
const ServiceDetailRoutePage = lazy(() =>
  import('./pages/ServiceDetailRoutePage').then((m) => ({
    default: m.ServiceDetailRoutePage,
  }))
);
const CaseStudiesIndexPage = lazy(() =>
  import('./pages/CaseStudiesPages').then((m) => ({
    default: m.CaseStudiesIndexPage,
  }))
);
const CaseStudyDetailPage = lazy(() =>
  import('./pages/CaseStudiesPages').then((m) => ({
    default: m.CaseStudyDetailPage,
  }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);

const PageFallback: React.FC = () => (
  <div className="py-24 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-[#0B1F33]/20 border-t-[#00C2FF] animate-spin" />
  </div>
);

const SERVICE_SLUG_MAP: Record<string, string> = {
  'computer-sales-service': 'it-infrastructure',
  'desktop-laptop': 'it-infrastructure',
  'peripherals-accessories': 'it-infrastructure',
  'printer-toner-support': 'it-infrastructure',
  'networking-wifi-setup': 'networking',
  'data-backup-recovery': 'networking',
  'cctv-installation-maintenance': 'cctv-surveillance',
  'software-installation': 'software-development',
  'software-development': 'software-development',
  'it-support': 'amc',
  amc: 'amc',
  'doorstep-service': 'amc',
  'institutional-office-it': 'amc',
};

export function App() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/') {
      setPageMeta(
        'SilvassaTech Systems | Zero-Downtime Industrial IT Partner in DNH',
        'Industrial IT infrastructure, hardware, networking, CCTV, custom software, and 2-hour SLA Annual Maintenance Contracts (AMC) in Dadra & Nagar Haveli.'
      );
    }
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/team') return <TeamPage />;
    if (pathname === '/certifications') return <CertificationsPage />;
    if (pathname === '/services') return <ServicesOverviewPage />;
    if (pathname === '/case-studies') return <CaseStudiesIndexPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
    if (pathname === '/terms') return <TermsPage />;

    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const service = DETAILED_SERVICES.find((s) => s.slug === slug);
      if (service) return <ServiceDetailRoutePage service={service} />;
    }

    if (pathname.startsWith('/case-studies/')) {
      const slug = pathname.replace('/case-studies/', '');
      const study = DETAILED_CASE_STUDIES.find((c) => c.slug === slug);
      if (study) return <CaseStudyDetailPage study={study} />;
    }

    return (
      <>
        <Hero />
        <ServicesHub
          onSelectService={(id) => {
            const targetSlug = SERVICE_SLUG_MAP[id] ?? 'amc';
            navigate(`/services/${targetSlug}`);
          }}
        />
        <AmcSpotlight />
        <ProcessSection />
        <CaseStudiesAndTeam />
        <StatsAndTestimonials />
        <ContactSection />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#111111] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>{renderPage()}</Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
