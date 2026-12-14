import React from 'react';
import { AMC_PLANS } from '../data/content';
import { navigate } from '../utils/router';
import { AmcLifecycleSvg } from './schematics/AmcLifecycleSvg';

export const AmcSpotlight: React.FC = () => {
  const comp = AMC_PLANS.comprehensive;
  const nonComp = AMC_PLANS['non-comprehensive'];

  return (
    <section id="amc" className="border-b border-[#111111] py-16 px-6">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="font-mono-label text-[#5A554F]">
            REF: AMC-2024
          </span>
          <h2 className="bp-h2 bp-reveal text-[#111111] mt-2">
            ANNUAL MAINTENANCE CONTRACTS
          </h2>
          <p className="mt-4 text-[17px] text-[#5A554F] leading-[1.65] max-w-[68ch]">
            Predictable annual IT budgeting with scheduled quarterly preventive
            audits, standby loaner hardware, and a 2-hour on-site SLA across DNH.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => navigate('/services/amc')}
              className="bp-btn-primary"
            >
              GET AMC QUOTE
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="font-mono-label text-[#5A554F] mb-2">
            TABLE 2.1 — AMC COMPARISON
          </div>
          <div className="border border-[#111111] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#111111] text-[#F4F1EA] font-mono-label">
                  <th className="py-3.5 px-5">COVERAGE</th>
                  <th className="py-3.5 px-5">COMPREHENSIVE</th>
                  <th className="py-3.5 px-5">NON-COMP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D3C7] text-[15px]">
                {comp.features.slice(0, 5).map((feat, i) => {
                  const nonCompFeat = nonComp.features[i];
                  return (
                    <tr
                      key={feat.label}
                      className={i % 2 === 1 ? 'bg-[#D8D3C7]/25' : 'bg-[#F4F1EA]'}
                    >
                      <td className="py-4 px-5 font-medium text-[#111111]">
                        {feat.label}
                      </td>
                      <td className="py-4 px-5 font-mono-label">
                        {feat.included ? (
                          <span className="text-[#FF5A1F]">✓</span>
                        ) : (
                          <span className="text-[#5A554F]">✕</span>
                        )}
                      </td>
                      <td className="py-4 px-5 font-mono-label">
                        {nonCompFeat?.included ? (
                          <span className="text-[#FF5A1F]">✓</span>
                        ) : (
                          <span className="text-[#5A554F]">✕</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto mt-10">
        <AmcLifecycleSvg />
      </div>
    </section>
  );
};
