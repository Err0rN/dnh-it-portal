import React, { useEffect } from 'react';
import { Award } from 'lucide-react';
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
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <div className="mb-12">
        <span className="font-mono-label text-[#FF5A1F]">
          REF: ENGINEERING-ROSTER
        </span>
        <h1 className="bp-h1 bp-reveal text-[#111111] mt-2">
          CERTIFIED ENGINEERS STATIONED IN DNH
        </h1>
        <p className="mt-4 text-[17px] text-[#5A554F] max-w-[68ch]">
          Every ticket and plant audit is handled by experienced, OEM-certified
          engineers—never outsourced call centers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#111111] mb-16">
        {FULL_TEAM.map((member, idx) => (
          <div
            key={member.id}
            className="bp-card !border-t-0 !border-l-0 border-r border-b border-[#111111] p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono-label text-[#5A554F]">
                  ENG. 0{idx + 1}
                </span>
                <span className="font-mono-label text-[#FF5A1F]">
                  {member.experience}
                </span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#111111] text-[#F4F1EA] font-heading font-bold text-base flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h2 className="font-heading font-bold text-lg text-[#111111]">
                    {member.name}
                  </h2>
                  <div className="font-mono-label text-[#5A554F]">
                    {member.role}
                  </div>
                </div>
              </div>
              <p className="text-[15px] text-[#111111] leading-relaxed">
                {member.bio}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#D8D3C7] font-mono-label text-[#5A554F]">
              {member.credentials}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#111111] text-[#F4F1EA] crop-marks p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-heading font-bold text-2xl">
            Want our senior engineer to inspect your plant?
          </h2>
          <p className="text-sm text-[#D8D3C7] mt-1">
            Schedule a free 48-hour on-site IT &amp; network audit.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="bp-btn-primary shrink-0"
        >
          BOOK A FREE PLANT AUDIT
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
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <div className="mb-12">
        <span className="font-mono-label text-[#FF5A1F]">
          REF: TRUST &amp; COMPLIANCE
        </span>
        <h1 className="bp-h1 bp-reveal text-[#111111] mt-2">
          CERTIFICATIONS &amp; OEM PARTNERSHIPS
        </h1>
        <p className="mt-4 text-[17px] text-[#5A554F] max-w-[68ch]">
          We partner directly with enterprise OEMs and follow ISO-aligned
          security and backup standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#111111]">
        {CERTIFICATIONS.map((c) => (
          <div
            key={c.id}
            className="border-r border-b border-[#111111] p-8 bg-[#F4F1EA] flex items-start gap-4"
          >
            <div className="w-11 h-11 bg-[#111111] text-[#FF5A1F] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-[#111111]">
                {c.name}
              </h2>
              <p className="text-[15px] text-[#5A554F] mt-1">{c.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
