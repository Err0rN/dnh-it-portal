import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Calculator,
  ChevronDown,
} from 'lucide-react';
import { type DetailedService, DETAILED_CASE_STUDIES } from '../data/pagesData';
import { AmcSpotlight } from '../components/AmcSpotlight';
import { navigate, setPageMeta } from '../utils/router';

interface Props {
  service: DetailedService;
}

export const ServiceDetailRoutePage: React.FC<Props> = ({ service }) => {
  const [deviceCount, setDeviceCount] = useState(30);
  const [amcTier, setAmcTier] = useState<'comprehensive' | 'non-comprehensive'>(
    'comprehensive'
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setPageMeta(
      `${service.name} | SilvassaTech Systems`,
      service.heroValueProp
    );
  }, [service]);

  const relatedCaseStudy = DETAILED_CASE_STUDIES.find(
    (c) => c.slug === service.caseStudySlug
  );

  const ratePerDevice = amcTier === 'comprehensive' ? 4200 : 2400;
  const estimatedAnnual = deviceCount * ratePerDevice;

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
            SilvassaTech Service
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
            {service.name}
          </h1>
          <p className="mt-4 text-lg text-[#4A6572] max-w-3xl leading-relaxed">
            {service.heroValueProp}
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF]"
            >
              Get a Quote for {service.name}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6 space-y-16">
        {/* Who It's For */}
        <section>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1F33]">
            Who It&apos;s For
          </h2>
          <p className="mt-3 text-base text-[#4A6572] leading-relaxed">
            {service.whoItsFor}
          </p>
        </section>

        {/* AMC Comparison Table + Calculator (only on /services/amc) */}
        {service.slug === 'amc' && (
          <section className="space-y-10">
            <AmcSpotlight />

            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4A6572] mb-2">
                <Calculator className="w-4 h-4 text-[#00C2FF]" />
                <span>Indicative AMC Pricing Calculator</span>
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#0B1F33]">
                Estimate Your Annual AMC Budget
              </h3>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="deviceRange"
                      className="block text-sm font-semibold text-[#0B1F33] mb-2"
                    >
                      Number of Devices (PCs, Laptops, Servers, Printers):{' '}
                      <span className="text-[#0B1F33] font-bold">{deviceCount}</span>
                    </label>
                    <input
                      id="deviceRange"
                      type="range"
                      min={10}
                      max={250}
                      step={5}
                      value={deviceCount}
                      onChange={(e) => setDeviceCount(Number(e.target.value))}
                      className="w-full accent-[#00C2FF]"
                    />
                  </div>

                  <div className="flex gap-3">
                    {(['comprehensive', 'non-comprehensive'] as const).map(
                      (tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setAmcTier(tier)}
                          className={`px-4 py-2 rounded-lg text-xs font-semibold border ${
                            amcTier === tier
                              ? 'bg-[#0B1F33] text-white border-[#0B1F33]'
                              : 'bg-white text-[#4A6572] border-slate-300'
                          }`}
                        >
                          {tier === 'comprehensive'
                            ? 'Comprehensive (₹4,200/yr)'
                            : 'Non-Comprehensive (₹2,400/yr)'}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="bg-[#0B1F33] text-white rounded-xl p-6">
                  <div className="text-xs uppercase tracking-wider text-[#00C2FF] font-semibold">
                    Indicative Annual Estimate
                  </div>
                  <div className="font-heading font-bold text-3xl sm:text-4xl mt-1">
                    ₹{estimatedAnnual.toLocaleString('en-IN')}{' '}
                    <span className="text-sm font-normal text-slate-300">/ year</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2">
                    Final quote confirmed after free on-site plant audit.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Included & Excluded */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
            <h2 className="font-heading font-bold text-xl text-[#0B1F33] mb-4">
              What&apos;s Included
            </h2>
            <ul className="space-y-2.5">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                  <CheckCircle2 className="w-4 h-4 text-[#00D68F] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-heading font-bold text-xl text-[#0B1F33] mb-4">
              Clear Exclusions
            </h2>
            <ul className="space-y-2.5">
              {service.excluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A6572]">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-200">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#4A6572]">
                Indicative Pricing
              </div>
              <p className="text-sm font-semibold text-[#0B1F33] mt-1">
                {service.pricing}
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1F33] mb-6">
            Our Delivery Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.process.map((p) => (
              <div key={p.step} className="border border-slate-200 rounded-xl p-5 bg-[#F8FAFC]">
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#0B1F33] text-[#00C2FF]">
                  {p.step}
                </span>
                <h3 className="font-heading font-bold text-base text-[#0B1F33] mt-3">
                  {p.title}
                </h3>
                <p className="text-xs text-[#4A6572] mt-1 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Brands */}
        <section>
          <h2 className="font-heading font-bold text-xl text-[#0B1F33] mb-4">
            Equipment &amp; Platforms We Work With
          </h2>
          <div className="flex flex-wrap gap-3">
            {service.brands.map((b) => (
              <span
                key={b}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] text-sm font-semibold text-[#0B1F33]"
              >
                {b}
              </span>
            ))}
          </div>
        </section>

        {/* Relevant Case Study */}
        {relatedCaseStudy && (
          <section className="bg-[#0B1F33] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#00C2FF]">
                Relevant Case Study • {relatedCaseStudy.metric}
              </span>
              <h3 className="font-heading font-bold text-xl mt-1">
                {relatedCaseStudy.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                {service.caseStudyTeaser}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/case-studies/${relatedCaseStudy.slug}`)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-[#00C2FF] text-[#0B1F33] shrink-0"
            >
              Read Case Study
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        )}

        {/* FAQs */}
        <section>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1F33] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="border border-slate-200 rounded-xl bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-base text-[#0B1F33]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#4A6572] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
