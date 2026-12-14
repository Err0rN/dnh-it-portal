import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  TEAM_ENGINEERS,
} from '../data/content';

export const CaseStudiesAndTeam: React.FC = () => {
  return (
    <>
      {/* Case Studies / Results */}
      <section
        id="case-studies"
        className="bg-[#F8FAFC] border-y border-slate-200 py-20 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
              Proven Results
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
              Industrial Deployments Across DNH
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-[#0B1F33] text-[#00C2FF] mb-4">
                    {cs.metric}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0B1F33]">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A6572] leading-relaxed">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200 text-xs font-semibold text-[#0B1F33]">
                  {cs.client}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us + Team & Engineers */}
      <section id="team" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="bg-[#0B1F33] text-white rounded-xl p-6 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00C2FF] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Our SLA Guarantee</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              2-Hour On-Site Response or Your Monthly Visit Is Credited
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Every AMC client receives a dedicated field engineer, standby loaner
              hardware, and quarterly preventive maintenance reports.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] transition-colors shrink-0"
          >
            Book a Free Plant Audit
          </a>
        </div>

        <div className="max-w-3xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
            Engineering Leadership
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
            Certified DNH Field &amp; Systems Engineers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TEAM_ENGINEERS.map((eng) => (
            <div
              key={eng.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#0B1F33] text-[#00C2FF] font-heading font-bold text-base flex items-center justify-center shrink-0">
                {eng.initials}
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-[#0B1F33]">
                  {eng.name}
                </h3>
                <div className="text-sm font-medium text-[#4A6572]">
                  {eng.role}
                </div>
                <div className="mt-2 text-xs text-[#0B1F33] font-semibold">
                  {eng.experience}
                </div>
                <div className="text-xs text-[#4A6572] mt-0.5">
                  {eng.credentials}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Partnerships */}
        <div className="border-t border-slate-200 pt-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#4A6572] mb-6">
            Certifications &amp; OEM Partnerships
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex items-start gap-3"
              >
                <Award className="w-5 h-5 text-[#0B1F33] shrink-0 mt-0.5" />
                <div>
                  <div className="font-heading font-bold text-sm text-[#0B1F33]">
                    {cert.name}
                  </div>
                  <div className="text-xs text-[#4A6572] mt-0.5">
                    {cert.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
