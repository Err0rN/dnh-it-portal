import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Clock, Sparkles, ArrowRight } from 'lucide-react';
import { AMC_PLANS } from '../data/content';

export const AmcSpotlight: React.FC = () => {
  const [planType, setPlanType] = useState<'comprehensive' | 'non-comprehensive'>(
    'comprehensive'
  );

  const activePlan = AMC_PLANS[planType];

  return (
    <section id="amc" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
          AMC Spotlight
        </span>
        <h2 className="section-title font-heading font-extrabold text-[#0F172A] mt-3">
          Predictable Uptime with{' '}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Annual Maintenance Contracts
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#475569]">
          Choose the coverage model that fits your plant’s operational cadence and
          capex strategy.
        </p>
      </div>

      {/* Toggle Slider */}
      <div className="flex justify-center mb-10">
        <div className="glass-surface p-1.5 rounded-2xl inline-flex items-center gap-1">
          {(['comprehensive', 'non-comprehensive'] as const).map((key) => {
            const isActive = planType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPlanType(key)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="amcTogglePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600"
                  />
                )}
                <span className="relative z-10">
                  {key === 'comprehensive'
                    ? 'Comprehensive AMC'
                    : 'Non-Comprehensive AMC'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Plan Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePlan.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
          className="glass-surface rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
                <Clock className="w-3.5 h-3.5" />
                <span>SLA: {activePlan.slaResponse}</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0F172A]">
                {activePlan.name}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {activePlan.tagline}
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Best For</span>
                </div>
                <p className="text-sm text-[#0F172A] leading-relaxed">
                  {activePlan.bestFor}
                </p>
              </div>

              <a
                href="#footer-contact"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 transition-all duration-200 shadow-[0_8px_24px_rgba(37,99,235,0.28)]"
              >
                Request AMC Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activePlan.features.map((feat) => (
                <div
                  key={feat.label}
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    feat.included
                      ? 'bg-white/80 border-slate-200'
                      : 'bg-slate-50/60 border-slate-200/60 opacity-60'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      feat.included
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {feat.included ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <X className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <span className="text-sm text-[#0F172A] leading-snug">
                    {feat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
