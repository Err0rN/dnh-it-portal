import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const StatsAndTestimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="bg-[#F8FAFC] border-y border-slate-200 py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
            Client Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
            Trusted by Plant Heads &amp; Operations Managers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#00C2FF] mb-4" />
                <p className="text-base text-[#0B1F33] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="font-heading font-bold text-sm text-[#0B1F33]">
                  {item.author}
                </div>
                <div className="text-xs text-[#4A6572]">
                  {item.role}, {item.company} • {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
