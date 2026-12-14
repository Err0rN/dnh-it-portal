import React from 'react';
import { TESTIMONIALS } from '../data/content';

export const StatsAndTestimonials: React.FC = () => {
  return (
    <section id="testimonials" className="border-b border-[#111111] py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10">
          <span className="font-mono-label text-[#5A554F]">
            SEC. 05 — CLIENT VERIFICATION
          </span>
          <h2 className="bp-h2 bp-reveal text-[#111111] mt-2">
            TESTIMONIALS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#111111]">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="border-r border-b border-[#111111] p-8 bg-[#F4F1EA] flex flex-col justify-between"
            >
              <p className="text-[16px] text-[#111111] leading-[1.65]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#D8D3C7] font-mono-label text-[#5A554F]">
                — {item.role.toUpperCase()}, {item.company.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
