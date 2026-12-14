import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Server, Clock } from 'lucide-react';
import { CLIENT_LOGOS } from '../data/content';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0B1F33] text-white text-xs font-semibold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00C2FF]" />
              <span>ISO/IEC 27001 Aligned • Dadra &amp; Nagar Haveli</span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[54px] text-[#0B1F33] leading-[1.1] tracking-tight">
              Zero-Downtime IT for DNH&apos;s Industrial Belt
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4A6572] max-w-2xl leading-relaxed">
              End-to-end hardware, industrial networking, CCTV surveillance, custom
              software, and Annual Maintenance Contracts backed by a guaranteed
              2-hour on-site SLA across Silvassa, Dadra, Masat, and Vapi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-base bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] transition-colors"
              >
                Book a Free Plant Audit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#amc"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-base border border-[#0B1F33]/20 text-[#0B1F33] bg-white hover:bg-slate-50 transition-colors"
              >
                View AMC Plans
              </a>
            </div>
          </motion.div>

          {/* Technical Industrial Infrastructure Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 bg-[#0B1F33] text-white rounded-xl p-6 sm:p-8 border border-[#0B1F33]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#00C2FF]">
                Plant IT Readiness
              </span>
              <Server className="w-5 h-5 text-[#00C2FF]" />
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#00C2FF] shrink-0 mt-0.5" />
                <div>
                  <div className="font-heading font-bold text-base">
                    2-Hour On-Site SLA
                  </div>
                  <p className="text-sm text-slate-300">
                    Rapid engineer dispatch across Amli, Masat, Dadra &amp; Khanvel.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div>
                  <div className="font-heading font-bold text-2xl text-[#00C2FF]">
                    12+
                  </div>
                  <div className="text-xs text-slate-300">Years in DNH</div>
                </div>
                <div>
                  <div className="font-heading font-bold text-2xl text-[#00C2FF]">
                    3,400+
                  </div>
                  <div className="text-xs text-slate-300">Devices Managed</div>
                </div>
                <div>
                  <div className="font-heading font-bold text-2xl text-[#00C2FF]">
                    99.4%
                  </div>
                  <div className="text-xs text-slate-300">Plant Uptime</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Immediate Trust Bar (Visible Above the Fold) */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6572]">
            Trusted by Leading DNH Plants:
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {CLIENT_LOGOS.map((client) => (
              <span
                key={client}
                className="font-heading font-bold text-sm sm:text-base text-[#0B1F33]/80"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
