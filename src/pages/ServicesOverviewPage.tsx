import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DETAILED_SERVICES } from '../data/pagesData';
import { navigate, setPageMeta } from '../utils/router';

export const ServicesOverviewPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Services | SilvassaTech Systems — Industrial IT & Software in DNH',
      'Explore IT Infrastructure, Networking & Cabling, CCTV Surveillance, Custom Software Development, and 2-Hour SLA AMC.'
    );
  }, []);

  return (
    <div className="bg-white py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Services
        </span>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
          Complete Industrial IT &amp; Software Services
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A6572]">
          Select any service below to view full scope, exclusions, OEM brands,
          indicative pricing, and FAQs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DETAILED_SERVICES.map((srv) => (
          <div
            key={srv.slug}
            className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#0B1F33]/40 transition-colors"
          >
            <div>
              <h2 className="font-heading font-bold text-2xl text-[#0B1F33]">
                {srv.name}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4A6572]">
                {srv.shortBenefit}
              </p>
              <ul className="mt-5 space-y-2">
                {srv.included.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#00C2FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => navigate(srv.path)}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F33] hover:text-[#00C2FF] w-fit"
            >
              Learn more
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
