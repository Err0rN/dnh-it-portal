import React from 'react';
import { motion } from 'framer-motion';
import {
  Monitor,
  Network,
  Code2,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/content';

export interface ServicesHubProps {
  onSelectService: (serviceId: string) => void;
}

const CATEGORY_META: Record<
  string,
  { icon: LucideIcon; benefit: string }
> = {
  hardware: {
    icon: Monitor,
    benefit:
      'Enterprise desktops, laptops, rugged shop-floor terminals, peripherals, and printer toner support.',
  },
  infrastructure: {
    icon: Network,
    benefit:
      'Structured Cat6/fiber cabling, industrial Wi-Fi, IP CCTV surveillance, and automated 3-2-1 backups.',
  },
  software: {
    icon: Code2,
    benefit:
      'Licensed OS/ERP rollouts plus custom Desktop, Mobile, Web, and shop-floor TV KPI applications.',
  },
  support: {
    icon: ShieldCheck,
    benefit:
      '2-hour on-site SLA, Comprehensive & Non-Comprehensive AMC, doorstep service, and office IT.',
  },
};

export const ServicesHub: React.FC<ServicesHubProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Services Overview
        </span>
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
          Four Core Pillars of Plant IT
        </h2>
        <p className="mt-3 text-base text-[#4A6572]">
          Every workstation, network switch, camera, and custom application managed
          under one accountable DNH partner.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICE_CATEGORIES.map((cat, idx) => {
          const meta = CATEGORY_META[cat.id];
          const Icon = meta.icon;
          const categoryServices = SERVICES.filter((s) => s.category === cat.id);

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 hover:border-[#0B1F33]/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#0B1F33] text-[#00C2FF] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0B1F33]">
                  {cat.label}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#4A6572] leading-relaxed">
                  {meta.benefit}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {categoryServices.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => onSelectService(srv.id)}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-slate-200 text-[#0B1F33] hover:border-[#00C2FF] hover:bg-white transition-colors"
                    >
                      {srv.title}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(categoryServices[0].id)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F33] hover:text-[#00C2FF] transition-colors w-fit"
              >
                Explore {cat.label} Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
