import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-card', {
        opacity: 0,
        y: 32,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
          How We Work
        </span>
        <h2 className="section-title font-heading font-extrabold text-[#F5F5FF] mt-3">
          From Plant Audit to{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Zero-Downtime Operations
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            className="process-card glass-surface rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-heading font-extrabold text-3xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {item.step}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] text-cyan-300 border border-white/10">
                  {item.metric}
                </span>
              </div>

              <h3 className="font-heading font-bold text-xl text-[#F5F5FF] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#A1A1C0] leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-6 h-1 w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
