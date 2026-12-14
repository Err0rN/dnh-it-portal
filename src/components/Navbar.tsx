import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigate, usePathname } from '../utils/router';

const NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'AMC', path: '/services/amc' },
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
    <header className="sticky top-0 z-50 bg-[#F4F1EA] border-b border-[#111111]">
      <div className="border-b border-[#D8D3C7] py-1.5 px-6 text-[11px] font-mono-label text-[#5A554F]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-6">
            <a href="tel:+918709242641" className="hover:text-[#111111]">
              TEL: +91 87092 42641
            </a>
            <a
              href="https://wa.me/916356001192"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FF5A1F]"
            >
              WHATSAPP: +91 63560 01192
            </a>
            <a href="mailto:sachininfotech02@gmail.com" className="hidden sm:inline hover:text-[#111111]">
              sachininfotech02@gmail.com
            </a>
          </div>
          <span className="hidden md:inline">
            CHISDA PATELPADA · SILVASSA · D&amp;NH &amp; DD
          </span>
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between"
      >
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-heading font-bold text-[18px] uppercase tracking-tight text-[#111111]"
        >
          SACHIN INFOTECH
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.path ||
              (link.path !== '/' && pathname.startsWith(link.path));
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLink(e, link.path)}
                className={`font-mono-label text-[12px] bp-nav-link ${
                  active
                    ? 'text-[#111111] underline decoration-[#FF5A1F] decoration-2 underline-offset-[6px]'
                    : 'text-[#111111]'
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
            className="bp-btn-primary !py-2.5 !px-5 !text-[12px]"
          >
            BOOK AUDIT
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 border border-[#111111] text-[#111111]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#111111] bg-[#F4F1EA] px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => handleLink(e, link.path)}
              className="font-mono-label text-[12px] py-1.5 text-[#111111]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="bp-btn-primary text-center mt-2"
          >
            BOOK AUDIT
          </a>
        </div>
      )}
    </header>
  );
};
