import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          How We Work
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
          From Plant Audit to Ongoing Support
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-lg bg-[#0B1F33] text-[#00C2FF] font-heading font-bold text-base flex items-center justify-center">
                  {item.step}
                </span>
                <span className="text-xs font-semibold text-[#4A6572] bg-[#F8FAFC] px-2.5 py-1 rounded-md border border-slate-200">
                  {item.metric}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-[#0B1F33]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#4A6572] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
