import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Quote } from 'lucide-react';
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
    <div className="bg-white py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Case Studies
        </span>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
          Proven Industrial IT Deployments
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A6572]">
          Real outcomes across manufacturing plants in Silvassa, Dadra, Masat,
          and Amli.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DETAILED_CASE_STUDIES.map((cs) => (
          <div
            key={cs.slug}
            className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#0B1F33]/40 transition-colors"
          >
            <div>
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-[#0B1F33] text-[#00C2FF] mb-4">
                {cs.metric}
              </span>
              <h2 className="font-heading font-bold text-xl text-[#0B1F33]">
                {cs.title}
              </h2>
              <p className="mt-2 text-sm text-[#4A6572]">{cs.summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0B1F33]">
                {cs.client}
              </span>
              <button
                type="button"
                onClick={() => navigate(`/case-studies/${cs.slug}`)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F33] hover:text-[#00C2FF]"
              >
                Read
                <ArrowRight className="w-3.5 h-3.5" />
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
    <div className="bg-white py-16 px-4 sm:px-6 max-w-4xl mx-auto">
      <button
        type="button"
        onClick={() => navigate('/case-studies')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F33] hover:text-[#00C2FF] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Case Studies
      </button>

      <span className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-[#0B1F33] text-[#00C2FF] mb-4">
        {study.metric}
      </span>
      <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#0B1F33]">
        {study.title}
      </h1>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm">
        <div>
          <div className="text-xs text-[#64748B]">Client</div>
          <div className="font-semibold text-[#0B1F33]">{study.client}</div>
        </div>
        <div>
          <div className="text-xs text-[#64748B]">Industry</div>
          <div className="font-semibold text-[#0B1F33]">{study.industry}</div>
        </div>
        <div>
          <div className="text-xs text-[#64748B]">Plant Size</div>
          <div className="font-semibold text-[#0B1F33]">{study.plantSize}</div>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-heading font-bold text-2xl text-[#0B1F33] mb-3">
            The Challenge
          </h2>
          <div className="space-y-3 text-base text-[#4A6572] leading-relaxed">
            {study.challenge.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-heading font-bold text-2xl text-[#0B1F33] mb-3">
            Our Solution
          </h2>
          <ul className="space-y-2.5">
            {study.solution.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-base text-[#0F172A]">
                <CheckCircle2 className="w-5 h-5 text-[#00C2FF] shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
          <h2 className="font-heading font-bold text-xl text-[#0B1F33] mb-3">
            Measurable Results
          </h2>
          <ul className="space-y-2">
            {study.results.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm font-semibold text-[#0B1F33]">
                <CheckCircle2 className="w-4 h-4 text-[#00D68F] shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <blockquote className="bg-[#0B1F33] text-white rounded-xl p-6 sm:p-8">
          <Quote className="w-6 h-6 text-[#00C2FF] mb-3" />
          <p className="text-base sm:text-lg leading-relaxed">
            &ldquo;{study.quote.text}&rdquo;
          </p>
          <footer className="mt-4 text-xs text-slate-300">
            <strong className="text-white">{study.quote.author}</strong> —{' '}
            {study.quote.role}
          </footer>
        </blockquote>

        <section>
          <h2 className="font-heading font-bold text-lg text-[#0B1F33] mb-3">
            Equipment &amp; Tech Stack Deployed
          </h2>
          <div className="flex flex-wrap gap-2">
            {study.techStack.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-[#0B1F33]"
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
