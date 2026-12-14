import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { AMC_PLANS } from '../data/content';

export const AmcSpotlight: React.FC = () => {
  const comp = AMC_PLANS.comprehensive;
  const nonComp = AMC_PLANS['non-comprehensive'];

  return (
    <section id="amc" className="bg-[#F8FAFC] border-y border-slate-200 py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
              AMC Spotlight
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
              Annual Maintenance Contracts Built for Plant Uptime
            </h2>
            <p className="mt-3 text-base text-[#4A6572]">
              Compare our Comprehensive and Non-Comprehensive AMC models to match
              your plant&apos;s shift schedule and capex policy.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] transition-colors shrink-0"
          >
            Get AMC Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Comparison Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th className="py-4 px-6 font-heading font-bold text-sm sm:text-base">
                    Coverage &amp; SLA Feature
                  </th>
                  <th className="py-4 px-6 font-heading font-bold text-sm sm:text-base">
                    Comprehensive AMC
                    <span className="block text-xs font-normal text-[#00C2FF] mt-0.5">
                      {comp.slaResponse}
                    </span>
                  </th>
                  <th className="py-4 px-6 font-heading font-bold text-sm sm:text-base">
                    Non-Comprehensive AMC
                    <span className="block text-xs font-normal text-slate-300 mt-0.5">
                      {nonComp.slaResponse}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {comp.features.map((feat, i) => {
                  const nonCompFeat = nonComp.features[i];
                  return (
                    <tr key={feat.label} className="hover:bg-slate-50/70">
                      <td className="py-4 px-6 font-medium text-[#0B1F33]">
                        {feat.label}
                      </td>
                      <td className="py-4 px-6">
                        {feat.included ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                            <Check className="w-4 h-4" /> Included
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#4A6572]">
                            <X className="w-4 h-4" /> Excluded
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        {nonCompFeat?.included ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                            <Check className="w-4 h-4" /> Included
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#4A6572]">
                            <X className="w-4 h-4" /> Billed on Actuals
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-[#F8FAFC]">
                  <td className="py-4 px-6 font-semibold text-[#0B1F33]">
                    Best For
                  </td>
                  <td className="py-4 px-6 text-[#4A6572]">{comp.bestFor}</td>
                  <td className="py-4 px-6 text-[#4A6572]">{nonComp.bestFor}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
