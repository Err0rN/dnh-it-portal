import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { STATS, TESTIMONIALS } from '../data/content';

interface CounterProps {
  value: number;
  suffix: string;
}

const AnimatedCounter: React.FC<CounterProps> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsAndTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = TESTIMONIALS.length - 1;

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section
      id="testimonials"
      className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="glass-surface rounded-2xl p-7 border border-white/10 text-center md:text-left"
          >
            <div className="font-heading font-extrabold text-4xl sm:text-5xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 font-heading font-bold text-lg text-[#F5F5FF]">
              {stat.label}
            </div>
            <p className="mt-1 text-sm text-[#A1A1C0]">{stat.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Testimonials Header + Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
            Client Trust
          </span>
          <h2 className="section-title font-heading font-extrabold text-[#F5F5FF] mt-2">
            Trusted by DNH Industrial Leaders
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="Previous testimonial"
            className="p-2.5 rounded-xl glass-surface text-[#F5F5FF] disabled:opacity-35 hover:border-cyan-400/40 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={activeIndex === maxIndex}
            aria-label="Next testimonial"
            className="p-2.5 rounded-xl glass-surface text-[#F5F5FF] disabled:opacity-35 hover:border-cyan-400/40 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Drag-enabled Framer Motion Carousel */}
      <div className="overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: -maxIndex * 340, right: 0 }}
          dragElastic={0.12}
          animate={{ x: -activeIndex * 360 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="flex gap-5 cursor-grab active:cursor-grabbing"
        >
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="min-w-[300px] sm:min-w-[360px] max-w-[380px] glass-surface rounded-2xl p-6 border border-white/10 flex flex-col justify-between shrink-0"
            >
              <div>
                <Quote className="w-7 h-7 text-cyan-400/70 mb-4" />
                <p className="text-sm sm:text-base text-[#F5F5FF]/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="font-heading font-bold text-sm text-[#F5F5FF]">
                  {item.author}
                </div>
                <div className="text-xs text-[#A1A1C0]">
                  {item.role}, {item.company}
                </div>
                <div className="text-[11px] text-cyan-300/80 mt-0.5">
                  {item.location}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
