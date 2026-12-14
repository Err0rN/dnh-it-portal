import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import {
  DETAILED_CASE_STUDIES,
  type DetailedCaseStudy,
} from '../data/pagesData';
import { navigate, setPageMeta } from '../utils/router';

export const CaseStudiesIndexPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Case Studies | SilvassaTech Systems — Proven DNH Plant Results',
      'Read how SilvassaTech Systems delivers 99.6% uptime, weekend CCTV overhauls, and dead-zone-free warehouse Wi-Fi.'
    );
  }, []);

  return (
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <div className="mb-12">
        <span className="font-mono-label text-[#FF5A1F]">
          REF: FIELD-DEPLOYMENTS
        </span>
        <h1 className="bp-h1 bp-reveal text-[#111111] mt-2">
          PROVEN INDUSTRIAL DEPLOYMENTS
        </h1>
        <p className="mt-4 text-[17px] text-[#5A554F] max-w-[68ch]">
          Real outcomes across manufacturing plants in Silvassa, Dadra, Masat,
          and Amli.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#111111]">
        {DETAILED_CASE_STUDIES.map((cs, idx) => (
          <div
            key={cs.slug}
            className="bp-card !border-t-0 !border-l-0 border-r border-b border-[#111111] p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-label text-[#5A554F]">
                  CASE 0{idx + 1}
                </span>
                <span className="font-mono-label text-[#FF5A1F]">
                  {cs.metric}
                </span>
              </div>
              <h2 className="font-heading font-bold text-xl text-[#111111]">
                {cs.title}
              </h2>
              <p className="mt-2 text-[15px] text-[#5A554F]">{cs.summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D8D3C7] flex items-center justify-between">
              <span className="font-mono-label text-[#5A554F]">
                {cs.client}
              </span>
              <button
                type="button"
                onClick={() => navigate(`/case-studies/${cs.slug}`)}
                className="font-mono-label text-[#111111] hover:text-[#FF5A1F]"
              >
                READ &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CaseStudyDetailPage: React.FC<{ study: DetailedCaseStudy }> = ({
  study,
}) => {
  useEffect(() => {
    setPageMeta(`${study.title} | SilvassaTech Systems`, study.summary);
  }, [study]);

  return (
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <button
        type="button"
        onClick={() => navigate('/case-studies')}
        className="inline-flex items-center gap-2 font-mono-label text-[#111111] hover:text-[#FF5A1F] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        BACK TO CASE STUDIES
      </button>

      <div className="crop-marks p-6 sm:p-10 border border-[#111111] bg-[#F4F1EA]">
        <div className="font-mono-label text-[#FF5A1F] mb-3">
          {study.metric}
        </div>
        <h1 className="bp-h1 bp-reveal text-[#111111]">{study.title}</h1>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#111111]">
          <div className="border-r border-b border-[#111111] p-4">
            <div className="font-mono-label text-[#5A554F]">CLIENT</div>
            <div className="font-heading font-bold text-[#111111] mt-1">
              {study.client}
            </div>
          </div>
          <div className="border-r border-b border-[#111111] p-4">
            <div className="font-mono-label text-[#5A554F]">INDUSTRY</div>
            <div className="font-heading font-bold text-[#111111] mt-1">
              {study.industry}
            </div>
          </div>
          <div className="border-r border-b border-[#111111] p-4">
            <div className="font-mono-label text-[#5A554F]">PLANT SIZE</div>
            <div className="font-heading font-bold text-[#111111] mt-1">
              {study.plantSize}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-12 max-w-4xl">
        <section>
          <h2 className="bp-h2 text-[#111111] mb-4">THE CHALLENGE</h2>
          <div className="space-y-3 text-[17px] text-[#5A554F] leading-[1.65]">
            {study.challenge.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="bp-h2 text-[#111111] mb-4">OUR SOLUTION</h2>
          <ul className="space-y-3">
            {study.solution.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2.5 text-[16px] text-[#111111]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border border-[#111111] p-6 bg-[#F4F1EA]">
          <h2 className="font-heading font-bold text-xl text-[#111111] mb-3">
            MEASURABLE RESULTS
          </h2>
          <ul className="space-y-2">
            {study.results.map((r) => (
              <li
                key={r}
                className="flex items-start gap-2 text-sm font-semibold text-[#111111]"
              >
                <span className="text-[#FF5A1F]">✓</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <blockquote className="bg-[#111111] text-[#F4F1EA] p-8">
          <p className="text-lg leading-relaxed">
            &ldquo;{study.quote.text}&rdquo;
          </p>
          <footer className="mt-4 font-mono-label text-[#FF5A1F]">
            — {study.quote.author}, {study.quote.role}
          </footer>
        </blockquote>

        <section>
          <div className="font-mono-label text-[#5A554F] mb-3">
            EQUIPMENT &amp; TECH STACK
          </div>
          <div className="flex flex-wrap gap-2">
            {study.techStack.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 border border-[#111111] bg-[#F4F1EA] font-mono-label text-[#111111]"
              >
                {t}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
