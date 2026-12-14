import React from 'react';
import { navigate } from '../utils/router';

export const Footer: React.FC = () => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#111111] text-[#F4F1EA] border-t border-[#111111] py-14 px-6">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="font-heading font-bold text-lg uppercase tracking-tight">
            SACHIN INFOTECH
          </div>
          <p className="mt-3 text-sm text-[#D8D3C7] leading-relaxed">
            Computer &amp; Security Solutions — Repair, Setup, CCTV, Networking,
            Software, and 2-hour SLA AMC in Silvassa, D&amp;NH &amp; DD.
          </p>
          <div className="mt-4 font-mono-label text-[#FF5A1F]">
            ISO/IEC 27001 ALIGNED · OEM PARTNER
          </div>
        </div>

        <div>
          <div className="font-mono-label text-[#D8D3C7] mb-3">SERVICES</div>
          <ul className="space-y-2 text-sm">
            <li><a href="/services/it-infrastructure" onClick={(e) => go(e, '/services/it-infrastructure')} className="hover:text-[#FF5A1F]">IT Infrastructure &amp; Hardware</a></li>
            <li><a href="/services/networking" onClick={(e) => go(e, '/services/networking')} className="hover:text-[#FF5A1F]">Networking &amp; Cabling</a></li>
            <li><a href="/services/cctv-surveillance" onClick={(e) => go(e, '/services/cctv-surveillance')} className="hover:text-[#FF5A1F]">CCTV &amp; Surveillance</a></li>
            <li><a href="/services/software-development" onClick={(e) => go(e, '/services/software-development')} className="hover:text-[#FF5A1F]">Software Development</a></li>
            <li><a href="/services/amc" onClick={(e) => go(e, '/services/amc')} className="hover:text-[#FF5A1F]">Annual Maintenance (AMC)</a></li>
          </ul>
        </div>

        <div>
          <div className="font-mono-label text-[#D8D3C7] mb-3">COMPANY</div>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#FF5A1F]">About Us</a></li>
            <li><a href="/team" onClick={(e) => go(e, '/team')} className="hover:text-[#FF5A1F]">Our Team</a></li>
            <li><a href="/case-studies" onClick={(e) => go(e, '/case-studies')} className="hover:text-[#FF5A1F]">Case Studies</a></li>
            <li><a href="/certifications" onClick={(e) => go(e, '/certifications')} className="hover:text-[#FF5A1F]">Certifications</a></li>
            <li><a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#FF5A1F]">Book a Free Audit</a></li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <div className="font-mono-label text-[#D8D3C7] mb-3">D&amp;NH &amp; DD DESK</div>
          <p className="text-[#D8D3C7]">
            Chisda Patelpada, Silvassa, D&amp;NH &amp; DD.
          </p>
          <p>TEL: +91 87092 42641</p>
          <p>
            <a
              href="https://wa.me/916356001192"
              target="_blank"
              rel="noreferrer"
              className="text-[#FF5A1F] hover:underline"
            >
              WHATSAPP: +91 63560 01192
            </a>
          </p>
          <p>EMAIL: sachininfotech02@gmail.com</p>
          <p>WEB: www.sachininfotech.in</p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto mt-10 pt-6 border-t border-[#5A554F]/40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-label text-[#D8D3C7]">
        <span>&copy; {new Date().getFullYear()} SACHIN INFOTECH</span>
        <div className="flex items-center gap-6">
          <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')} className="hover:text-[#FF5A1F]">
            PRIVACY POLICY (DPDP)
          </a>
          <a href="/terms" onClick={(e) => go(e, '/terms')} className="hover:text-[#FF5A1F]">
            TERMS OF SERVICE
          </a>
        </div>
      </div>
    </footer>
  );
};
