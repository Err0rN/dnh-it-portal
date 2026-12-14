import React from 'react';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="border-b border-[#111111] py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10">
          <span className="font-mono-label text-[#5A554F]">
            SEC. 03 — METHODOLOGY
          </span>
          <h2 className="bp-h2 bp-reveal text-[#111111] mt-2">
            HOW WE WORK
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111111]">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-r border-b border-[#111111] p-6 bg-[#F4F1EA] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-label text-[#FF5A1F]">
                    STEP {item.step}
                  </span>
                  <span className="font-mono-label text-[#5A554F]">
                    {item.metric}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-[20px] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] text-[#5A554F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
