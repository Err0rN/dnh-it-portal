import React from 'react';
import { MapPin, Phone, Mail, Cpu, ShieldCheck } from 'lucide-react';
import { navigate } from '../utils/router';

export const Footer: React.FC = () => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#0B1F33] text-white py-14 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-[#00C2FF]" />
            <span className="font-heading font-bold text-lg">
              SilvassaTech Systems
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Industrial IT infrastructure, hardware, networking, CCTV, custom
            software, and 2-hour SLA AMC partner in Dadra &amp; Nagar Haveli.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#00C2FF]">
            <ShieldCheck className="w-4 h-4" />
            <span>ISO/IEC 27001 Aligned • OEM Partner</span>
          </div>
        </div>

        <div>
          <div className="font-heading font-bold text-white mb-3">
            Services
          </div>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><a href="/services/it-infrastructure" onClick={(e) => go(e, '/services/it-infrastructure')} className="hover:text-[#00C2FF]">IT Infrastructure &amp; Hardware</a></li>
            <li><a href="/services/networking" onClick={(e) => go(e, '/services/networking')} className="hover:text-[#00C2FF]">Networking &amp; Cabling</a></li>
            <li><a href="/services/cctv-surveillance" onClick={(e) => go(e, '/services/cctv-surveillance')} className="hover:text-[#00C2FF]">CCTV &amp; Surveillance</a></li>
            <li><a href="/services/software-development" onClick={(e) => go(e, '/services/software-development')} className="hover:text-[#00C2FF]">Software Development</a></li>
            <li><a href="/services/amc" onClick={(e) => go(e, '/services/amc')} className="hover:text-[#00C2FF]">Annual Maintenance (AMC)</a></li>
          </ul>
        </div>

        <div>
          <div className="font-heading font-bold text-white mb-3">
            Company
          </div>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#00C2FF]">About Us</a></li>
            <li><a href="/team" onClick={(e) => go(e, '/team')} className="hover:text-[#00C2FF]">Our Team</a></li>
            <li><a href="/case-studies" onClick={(e) => go(e, '/case-studies')} className="hover:text-[#00C2FF]">Case Studies</a></li>
            <li><a href="/certifications" onClick={(e) => go(e, '/certifications')} className="hover:text-[#00C2FF]">Certifications</a></li>
            <li><a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#00C2FF]">Book a Free Audit</a></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <div className="font-heading font-bold text-white mb-2">
            DNH Operations Desk
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#00C2FF] shrink-0 mt-0.5" />
            <span>
              Silvassa–Vapi Main Road, Amli Industrial Area, Silvassa, DNH 396230
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#00C2FF] shrink-0" />
            <span>+91 98250 00000</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#00C2FF] shrink-0" />
            <span>support@silvassatech.in</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <span>&copy; {new Date().getFullYear()} SilvassaTech Systems. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')} className="hover:text-white">
            Privacy Policy (DPDP Act)
          </a>
          <a href="/terms" onClick={(e) => go(e, '/terms')} className="hover:text-white">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};
