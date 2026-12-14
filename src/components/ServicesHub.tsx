import React from 'react';
import { motion } from 'framer-motion';
import { DETAILED_SERVICES } from '../data/pagesData';
import { navigate } from '../utils/router';

export interface ServicesHubProps {
  onSelectService?: (serviceId: string) => void;
}

export const ServicesHub: React.FC<ServicesHubProps> = () => {
  return (
    <section id="services" className="border-b border-[#111111] py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10">
          <span className="font-mono-label text-[#5A554F]">
            SEC. 01 — CAPABILITIES
          </span>
          <h2 className="bp-h2 bp-reveal text-[#111111] mt-2">
            INDUSTRIAL IT SERVICES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#111111]">
          {DETAILED_SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bp-card !border-t-0 !border-l-0 border-r border-b border-[#111111] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-label text-[#5A554F] mb-4">
                  FIG. 0{idx + 2}
                </div>
                <h3 className="font-heading font-bold text-[22px] text-[#111111]">
                  {srv.name}
                </h3>
                <p className="mt-2 text-[15px] text-[#5A554F] leading-relaxed">
                  {srv.shortBenefit}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(srv.path)}
                className="mt-6 font-mono-label text-[#111111] hover:text-[#FF5A1F] text-left w-fit"
              >
                VIEW DETAIL &rarr;
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
