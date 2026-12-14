import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Factory } from 'lucide-react';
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
    <div className="bg-white">
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
            About SilvassaTech Systems
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
            Built in Silvassa for 24/7 Industrial Reliability
          </h1>
          <p className="mt-4 text-lg text-[#4A6572] leading-relaxed">
            Founded 12+ years ago in Amli Industrial Area, SilvassaTech Systems was
            created to solve one critical gap: manufacturing plants in Dadra &amp;
            Nagar Haveli needed an accountable, locally stationed IT partner who
            understands shift-critical uptime—not slow outstation vendors.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((s) => (
            <div key={s.id} className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
              <div className="font-heading font-bold text-3xl text-[#0B1F33]">
                {s.value.toLocaleString()}{s.suffix}
              </div>
              <div className="font-heading font-bold text-base text-[#0B1F33] mt-1">
                {s.label}
              </div>
              <p className="text-sm text-[#4A6572] mt-1">{s.detail}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-base text-[#0F172A] leading-relaxed">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1F33]">
            Why Industrial Plants Choose Us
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
          <h2 className="font-heading font-bold text-2xl text-[#0B1F33] mb-4">
            Industries We Serve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind}
                className="flex items-center gap-2.5 p-3.5 rounded-lg border border-slate-200 bg-[#F8FAFC] text-sm font-medium text-[#0B1F33]"
              >
                <Factory className="w-4 h-4 text-[#00C2FF] shrink-0" />
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0B1F33] text-white rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#00C2FF] mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Free On-Site Assessment</span>
            </div>
            <h3 className="font-heading font-bold text-2xl">
              Ready to audit your plant&apos;s IT infrastructure?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] shrink-0"
          >
            Book a Free Plant Audit
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
