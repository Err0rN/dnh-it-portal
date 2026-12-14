import React, { useState } from 'react';
import { Menu, X, Cpu, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'AMC Plans', href: '#amc' },
  { label: 'Process', href: '#process' },
  { label: 'Clients', href: '#testimonials' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto glass-surface rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between pointer-events-auto shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
      >
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 p-[1px]">
            <div className="w-full h-full rounded-[11px] bg-[#0A0A1A] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
          <div>
            <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-[#F5F5FF]">
              SilvassaTech
            </span>
            <span className="hidden sm:inline-block ml-2 text-[11px] uppercase tracking-widest text-cyan-300/80 font-medium">
              DNH • Industrial IT
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1C0] hover:text-[#F5F5FF] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#amc"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-[#0A0A1A] bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-200 shadow-[0_0_24px_rgba(34,211,238,0.3)]"
          >
            Request Quote
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-[#F5F5FF] hover:bg-white/5 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="md:hidden max-w-7xl mx-auto mt-2 glass-surface rounded-2xl p-4 pointer-events-auto flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#A1A1C0] hover:text-[#F5F5FF] hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#amc"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0A0A1A] bg-gradient-to-r from-cyan-400 to-blue-500"
            >
              Request AMC Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
