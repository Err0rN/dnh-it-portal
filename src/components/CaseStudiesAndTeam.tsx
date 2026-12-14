import React from 'react';
import { CASE_STUDIES, CERTIFICATIONS } from '../data/content';
import { navigate } from '../utils/router';

export const CaseStudiesAndTeam: React.FC = () => {
  return (
    <>
      {/* Case Study Teasers */}
      <section id="case-studies" className="border-b border-[#111111] py-16 px-6">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono-label text-[#5A554F]">
                SEC. 04 — FIELD RESULTS
              </span>
              <h2 className="bp-h2 bp-reveal text-[#111111] mt-2">
                CASE STUDIES
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/case-studies')}
              className="font-mono-label text-[#111111] hover:text-[#FF5A1F]"
            >
              ALL CASE STUDIES &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.slice(0, 2).map((cs, idx) => (
              <div key={cs.id} className="bp-card crop-marks p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-label text-[#5A554F]">
                      FIG. 0{idx + 7}
                    </span>
                    <span className="font-mono-label text-[#FF5A1F]">
                      {cs.metric}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-[22px] text-[#111111]">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#5A554F] leading-relaxed">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D8D3C7] flex items-center justify-between">
                  <span className="font-mono-label text-[#5A554F]">
                    {cs.client}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/case-studies')}
                    className="font-mono-label text-[#111111] hover:text-[#FF5A1F]"
                  >
                    READ SPEC &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="border-b border-[#111111] py-8 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="font-mono-label text-[#5A554F]">
            CERTIFICATIONS &amp; OEM — FIG. 09
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {CERTIFICATIONS.map((cert) => (
              <span
                key={cert.id}
                className="font-mono-label text-[#111111] border border-[#111111] px-3 py-1.5 bg-[#F4F1EA]"
              >
                {cert.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
