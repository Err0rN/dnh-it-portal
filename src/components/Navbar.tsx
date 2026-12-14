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
        className="max-w-7xl mx-auto glass-surface rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between pointer-events-auto"
      >
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-[1px]">
            <div className="w-full h-full rounded-[11px] bg-white flex items-center justify-center">
              <Cpu className="w-5 h-5 text-blue-600 transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
          <div>
            <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-[#0F172A]">
              SilvassaTech
            </span>
            <span className="hidden sm:inline-block ml-2 text-[11px] uppercase tracking-widest text-blue-600 font-semibold">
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
              className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#amc"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 shadow-[0_6px_20px_rgba(37,99,235,0.28)]"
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
          className="md:hidden p-2 rounded-lg text-[#0F172A] hover:bg-slate-900/5 transition-colors"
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
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-slate-900/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#amc"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600"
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
