import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Monitor,
  Laptop,
  Keyboard,
  Printer,
  Network,
  Camera,
  DatabaseBackup,
  PackageCheck,
  Code2,
  Headset,
  ShieldCheck,
  Truck,
  Building2,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/content';

const ICON_MAP: Record<string, LucideIcon> = {
  Monitor,
  Laptop,
  Keyboard,
  Printer,
  Network,
  Camera,
  DatabaseBackup,
  PackageCheck,
  Code2,
  Headset,
  ShieldCheck,
  Truck,
  Building2,
};

interface TiltCardProps {
  service: ServiceItem;
  index: number;
  onSelect: (service: ServiceItem) => void;
}

const ServiceTiltCard: React.FC<TiltCardProps> = ({ service, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 24,
  });

  const Icon = ICON_MAP[service.iconName] ?? Monitor;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.36) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-900/10 via-slate-900/5 to-transparent hover:from-blue-500/60 hover:via-cyan-400/50 hover:to-indigo-500/60 transition-colors duration-300"
    >
      <div className="relative h-full glass-surface rounded-2xl p-6 overflow-hidden flex flex-col justify-between">
        {/* Subtle shine sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[260%] transition-all duration-700"
        />

        <div>
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 to-indigo-500/15 border border-blue-500/20 flex items-center justify-center mb-5 text-blue-600 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5" />
          </div>

          <h3 className="font-heading font-bold text-lg text-[#0F172A] mb-2">
            {service.title}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            {service.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(service)}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors w-fit"
        >
          View Details
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.div>
  );
};

export const ServicesHub: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const visibleCategories =
    activeCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          Services Hub
        </span>
        <h2 className="section-title font-heading font-extrabold text-[#0F172A] mt-3">
          End-to-End IT Built for{' '}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Industrial Reliability
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#475569]">
          Every workstation, server rack, camera feed, and custom application managed
          under one accountable DNH partner.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
            activeCategory === 'all'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_20px_rgba(37,99,235,0.28)]'
              : 'glass-surface text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          All Services
        </button>
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_20px_rgba(79,70,229,0.28)]'
                : 'glass-surface text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Category Grids */}
      <div className="space-y-14">
        {visibleCategories.map((category) => {
          const items = SERVICES.filter((s) => s.category === category.id);
          return (
            <div key={category.id}>
              <div className="flex items-center gap-3 mb-6">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    category.accent === 'cyan' ? 'bg-blue-600' : 'bg-indigo-600'
                  }`}
                />
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0F172A]">
                  {category.label}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {items.map((service, idx) => (
                  <ServiceTiltCard
                    key={service.id}
                    service={service}
                    index={idx}
                    onSelect={setSelectedService}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
          onClick={() => setSelectedService(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-blue-500/20 bg-white/95"
          >
            <h4 className="font-heading font-bold text-2xl text-[#0F172A]">
              {selectedService.title}
            </h4>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {selectedService.details}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
              >
                Close
              </button>
              <a
                href="#amc"
                onClick={() => setSelectedService(null)}
                className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                Request Quote
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
