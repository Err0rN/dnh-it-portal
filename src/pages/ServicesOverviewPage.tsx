import React, { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <div className="mb-12">
        <span className="font-mono-label text-[#FF5A1F]">
          REF: CAPABILITIES-INDEX
        </span>
        <h1 className="bp-h1 bp-reveal text-[#111111] mt-2">
          INDUSTRIAL IT &amp; SOFTWARE SERVICES
        </h1>
        <p className="mt-4 text-[17px] text-[#5A554F] max-w-[68ch]">
          Select any service below to view full scope, exclusions, OEM brands,
          indicative pricing, technical schematics, and FAQs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#111111]">
        {DETAILED_SERVICES.map((srv, idx) => (
          <div
            key={srv.slug}
            className="bp-card !border-t-0 !border-l-0 border-r border-b border-[#111111] p-8 flex flex-col justify-between"
          >
            <div>
              <div className="font-mono-label text-[#5A554F] mb-3">
                FIG. 0{idx + 2} · {srv.eyebrow}
              </div>
              <h2 className="font-heading font-bold text-2xl text-[#111111]">
                {srv.name}
              </h2>
              <p className="mt-2 text-[15px] text-[#5A554F]">
                {srv.shortBenefit}
              </p>
              <ul className="mt-5 space-y-2">
                {srv.included.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#111111]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => navigate(srv.path)}
              className="mt-6 font-mono-label text-[#111111] hover:text-[#FF5A1F] w-fit"
            >
              VIEW SPEC SHEET &rarr;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
