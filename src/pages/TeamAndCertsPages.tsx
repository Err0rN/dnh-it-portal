import React, { useEffect } from 'react';
import { Award, ArrowRight } from 'lucide-react';
import { FULL_TEAM } from '../data/pagesData';
import { CERTIFICATIONS } from '../data/content';
import { navigate, setPageMeta } from '../utils/router';

export const TeamPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Our Team | SilvassaTech Systems — Certified DNH Engineers',
      'Meet the leadership and certified field engineers powering 2-hour SLA IT support across Dadra & Nagar Haveli.'
    );
  }, []);

  return (
    <div className="bg-white py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Our Team
        </span>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
          Certified Engineers Stationed in DNH
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A6572]">
          Every ticket and plant audit is handled by experienced, OEM-certified
          engineers—never outsourced call centers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {FULL_TEAM.map((member) => (
          <div
            key={member.id}
            className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-[#0B1F33] text-[#00C2FF] font-heading font-bold text-lg flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h2 className="font-heading font-bold text-lg text-[#0B1F33]">
                    {member.name}
                  </h2>
                  <div className="text-sm font-medium text-[#4A6572]">
                    {member.role}
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#0F172A] leading-relaxed">
                {member.bio}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 text-xs">
              <div className="font-semibold text-[#0B1F33]">{member.experience}</div>
              <div className="text-[#4A6572] mt-0.5">{member.credentials}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0B1F33] text-white rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-heading font-bold text-2xl">
            Want our senior engineer to inspect your plant?
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Schedule a free 48-hour on-site IT &amp; network audit.
          </p>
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
    </div>
  );
};

export const CertificationsPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Certifications & OEM Partnerships | SilvassaTech Systems',
      'ISO/IEC 27001 aligned practices, Dell, HP, Cisco, MikroTik, and Hikvision partnerships.'
    );
  }, []);

  return (
    <div className="bg-white py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Trust &amp; Compliance
        </span>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
          Certifications &amp; OEM Partnerships
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A6572]">
          We partner directly with enterprise OEMs and follow ISO-aligned security
          and backup standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CERTIFICATIONS.map((c) => (
          <div
            key={c.id}
            className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-lg bg-[#0B1F33] text-[#00C2FF] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-[#0B1F33]">
                {c.name}
              </h2>
              <p className="text-sm text-[#4A6572] mt-1">{c.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
