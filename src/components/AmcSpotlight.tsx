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
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
          AMC Spotlight
        </span>
        <h2 className="section-title font-heading font-extrabold text-[#F5F5FF] mt-3">
          Predictable Uptime with{' '}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Annual Maintenance Contracts
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1C0]">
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
                  isActive ? 'text-[#0A0A1A]' : 'text-[#A1A1C0] hover:text-[#F5F5FF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="amcTogglePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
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
          className="glass-surface rounded-3xl p-6 sm:p-10 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-cyan-300">
                <Clock className="w-3.5 h-3.5" />
                <span>SLA: {activePlan.slaResponse}</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#F5F5FF]">
                {activePlan.name}
              </h3>

              <p className="text-sm sm:text-base text-[#A1A1C0] leading-relaxed">
                {activePlan.tagline}
              </p>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Best For</span>
                </div>
                <p className="text-sm text-[#F5F5FF]/90 leading-relaxed">
                  {activePlan.bestFor}
                </p>
              </div>

              <a
                href="#footer-contact"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0A0A1A] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 hover:brightness-110 transition-all duration-200 shadow-[0_0_28px_rgba(34,211,238,0.3)]"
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
                      ? 'bg-white/[0.03] border-white/10'
                      : 'bg-white/[0.01] border-white/5 opacity-60'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      feat.included
                        ? 'bg-cyan-400/20 text-cyan-300'
                        : 'bg-white/10 text-[#A1A1C0]'
                    }`}
                  >
                    {feat.included ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <X className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <span className="text-sm text-[#F5F5FF]/90 leading-snug">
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
