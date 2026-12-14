import React, { useState } from 'react';
import { Menu, X, Cpu, Phone, Mail, ArrowRight } from 'lucide-react';
import { navigate, usePathname } from '../utils/router';

const NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'AMC Plans', path: '/services/amc' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="bg-[#0B1F33] text-white text-xs py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href="tel:+919825000000"
              className="inline-flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00C2FF]" />
              <span>+91 98250 00000 (2-Hr Plant SLA)</span>
            </a>
            <a
              href="mailto:support@silvassatech.in"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#00C2FF]" />
              <span>support@silvassatech.in</span>
            </a>
          </div>
          <span className="text-slate-300 hidden md:inline">
            Amli Industrial Area, Silvassa, Dadra &amp; Nagar Haveli
          </span>
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
      >
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-2.5"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0B1F33] flex items-center justify-center">
            <Cpu className="w-5 h-5 text-[#00C2FF]" />
          </div>
          <span className="font-heading font-bold text-lg text-[#0B1F33] tracking-tight">
            SilvassaTech Systems
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.path ||
              (link.path !== '/' && pathname.startsWith(link.path));
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLink(e, link.path)}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#0B1F33] font-semibold underline decoration-[#00C2FF] decoration-2 underline-offset-4'
                    : 'text-[#4A6572] hover:text-[#0B1F33]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center">
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] transition-colors"
          >
            Book a Free Plant Audit
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-lg text-[#0B1F33] hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => handleLink(e, link.path)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#4A6572] hover:text-[#0B1F33] hover:bg-slate-50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#00C2FF] text-[#0B1F33]"
          >
            Book a Free Plant Audit
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
