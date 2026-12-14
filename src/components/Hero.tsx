import React from 'react';
import { motion } from 'framer-motion';
import { CLIENT_LOGOS } from '../data/content';
import { navigate } from '../utils/router';
import { PlantItTopologySvg } from './schematics/PlantItTopologySvg';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="border-b border-[#111111]">
      <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="crop-marks p-6 sm:p-10 text-center"
        >
          <div className="font-mono-label text-[#5A554F] mb-6">
            REF: DNH / EST. 2013
          </div>

          <h1 className="bp-h1 bp-reveal text-[#111111] max-w-5xl mx-auto">
            ZERO-DOWNTIME
            <br />
            IT FOR DNH&apos;S
            <br />
            INDUSTRIAL BELT
          </h1>

          <p className="mt-6 text-[17px] text-[#5A554F] max-w-[60ch] mx-auto leading-[1.65]">
            Hardware, structured networking, IP CCTV, custom software, and
            Annual Maintenance Contracts backed by a guaranteed 2-hour on-site SLA.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bp-btn-primary"
            >
              BOOK A FREE PLANT AUDIT
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-10"
        >
          <PlantItTopologySvg />
        </motion.div>
      </div>

      {/* Static 1px-bordered ticker strip */}
      <div className="border-y border-[#111111] bg-[#F4F1EA] py-3 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-label text-[#111111]">
          <span><strong className="text-[#FF5A1F]">12+</strong> YEARS</span>
          <span aria-hidden="true">·</span>
          <span><strong className="text-[#FF5A1F]">2-HOUR</strong> SLA</span>
          <span aria-hidden="true">·</span>
          <span><strong className="text-[#FF5A1F]">99.4%</strong> UPTIME</span>
          <span aria-hidden="true">·</span>
          <span><strong className="text-[#FF5A1F]">40+</strong> PLANTS SERVED</span>
        </div>
      </div>

      {/* Client logo row */}
      <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <span className="font-mono-label text-[#5A554F]">
          CLIENTS — FIG. 01
        </span>
        <div className="flex flex-wrap items-center gap-8">
          {CLIENT_LOGOS.map((client) => (
            <span
              key={client}
              className="font-heading font-bold text-sm uppercase tracking-wider text-[#5A554F]"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
