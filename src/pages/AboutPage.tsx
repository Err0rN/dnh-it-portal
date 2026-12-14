import React, { useEffect } from 'react';
import { Factory } from 'lucide-react';
import { navigate, setPageMeta } from '../utils/router';
import { STATS } from '../data/content';

const INDUSTRIES = [
  'Flexible Packaging & Polymers',
  'Precision Engineering & CNC',
  'Pharmaceuticals & Chemicals',
  'Textiles & Yarn Manufacturing',
  'Logistics & Bonded Warehouses',
  'Automotive Components',
];

export const AboutPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'About Us | SilvassaTech Systems — Industrial IT Partner in DNH',
      '12+ years delivering zero-downtime IT infrastructure, networking, CCTV, and 2-hour SLA AMC for manufacturing plants in Dadra & Nagar Haveli.'
    );
  }, []);

  return (
    <div className="bg-[#F4F1EA]">
      <section className="border-b border-[#111111] py-16 px-6">
        <div className="max-w-[1280px] mx-auto crop-marks p-6 sm:p-12">
          <span className="font-mono-label text-[#FF5A1F]">
            REF: COMPANY-PROFILE · EST. 2013
          </span>
          <h1 className="bp-h1 bp-reveal text-[#111111] mt-3">
            BUILT IN SILVASSA FOR 24/7 INDUSTRIAL RELIABILITY
          </h1>
          <p className="mt-5 text-[17px] text-[#5A554F] max-w-[68ch] leading-[1.65]">
            Founded 12+ years ago in Amli Industrial Area, SilvassaTech Systems
            was created to solve one critical gap: manufacturing plants in Dadra
            &amp; Nagar Haveli needed an accountable, locally stationed IT partner
            who understands shift-critical uptime—not slow outstation vendors.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-[1280px] mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#111111]">
          {STATS.map((s) => (
            <div
              key={s.id}
              className="border-r border-b border-[#111111] p-8 bg-[#F4F1EA]"
            >
              <div className="font-heading font-bold text-4xl text-[#FF5A1F]">
                {s.value.toLocaleString()}
                {s.suffix}
              </div>
              <div className="font-heading font-bold text-lg text-[#111111] mt-2">
                {s.label}
              </div>
              <p className="text-[15px] text-[#5A554F] mt-1">{s.detail}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-[17px] text-[#111111] leading-[1.65] max-w-[68ch]">
          <div className="font-mono-label text-[#5A554F]">
            OPERATIONAL MANDATE
          </div>
          <h2 className="bp-h2 text-[#111111]">
            WHY INDUSTRIAL PLANTS CHOOSE US
          </h2>
          <p>
            In a manufacturing environment, a single downed dispatch PC, broken
            warehouse Wi-Fi link, or failed Tally server halts trucks and costs
            lakhs per hour. Unlike generic city IT shops, our field engineers are
            stationed right inside DNH&apos;s industrial belt—allowing us to
            guarantee a 2-hour on-site SLA across Silvassa, Masat, Dadra, Amli,
            Khanvel, and Vapi GIDC.
          </p>
          <p>
            Over the past decade, we have expanded from hardware and AMC into
            structured fiber networking, 64-camera IP CCTV deployments, and custom
            software development (gate-pass portals, mobile apps, and live
            shop-floor Smart TV KPI dashboards).
          </p>
        </div>

        <div>
          <div className="font-mono-label text-[#5A554F] mb-3">
            SECTORS SERVED
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-t border-l border-[#111111]">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind}
                className="border-r border-b border-[#111111] p-4 bg-[#F4F1EA] flex items-center gap-3 text-[15px] font-medium text-[#111111]"
              >
                <Factory className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111111] text-[#F4F1EA] crop-marks p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono-label text-[#FF5A1F] mb-2">
              FREE ON-SITE ASSESSMENT
            </div>
            <h3 className="font-heading font-bold text-2xl">
              Ready to audit your plant&apos;s IT infrastructure?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="bp-btn-primary shrink-0"
          >
            BOOK A FREE PLANT AUDIT
          </button>
        </div>
      </section>
    </div>
  );
};
