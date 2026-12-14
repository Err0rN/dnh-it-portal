import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceItem,
} from '../data/content';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBack: () => void;
  onSelectService: (serviceId: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onBack,
  onSelectService,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [service.id]);

  const category = SERVICE_CATEGORIES.find((c) => c.id === service.category);
  const relatedServices = SERVICES.filter(
    (s) => s.category === service.category && s.id !== service.id
  );

  return (
    <section className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        key={service.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-surface text-sm font-semibold text-[#0F172A] hover:border-blue-500/40 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 text-blue-600" />
          Back to All Services
        </button>

        <div className="glass-surface rounded-3xl p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 mb-4">
            <span>{category?.label ?? 'IT Service'}</span>
          </div>

          <h1 className="hero-title font-heading font-extrabold text-[#0F172A]">
            {service.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#475569] max-w-3xl leading-relaxed">
            {service.description}
          </p>

          <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-blue-600 mb-2">
              Service Overview
            </h2>
            <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed">
              {service.details}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/80 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1.5">
                <Clock className="w-4 h-4" />
                <span>Response &amp; Turnaround SLA</span>
              </div>
              <p className="font-heading font-bold text-lg text-[#0F172A]">
                {service.sla}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/80 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Ideal For</span>
              </div>
              <p className="font-heading font-bold text-lg text-[#0F172A]">
                {service.idealFor}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-heading font-bold text-xl text-[#0F172A] mb-4">
              What&apos;s Included
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="p-4 rounded-2xl bg-white/80 border border-slate-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-[#0F172A] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="font-heading font-bold text-lg text-[#0F172A]">
                Need {service.title} for your DNH plant?
              </div>
              <p className="text-sm text-[#475569]">
                Get a same-day on-site assessment and transparent quote.
              </p>
            </div>
            <a
              href="#footer-contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 transition-all shadow-[0_8px_24px_rgba(37,99,235,0.28)]"
            >
              Request Service Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {relatedServices.length > 0 && (
          <div className="mt-14">
            <h3 className="font-heading font-bold text-xl text-[#0F172A] mb-5">
              More in {category?.label}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedServices.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectService(rel.id)}
                  className="text-left glass-surface rounded-2xl p-5 hover:border-blue-500/40 transition-all group"
                >
                  <div className="font-heading font-bold text-base text-[#0F172A] group-hover:text-blue-600 transition-colors">
                    {rel.title}
                  </div>
                  <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">
                    {rel.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
