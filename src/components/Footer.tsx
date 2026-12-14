import React from 'react';
import { MapPin, Phone, Mail, Cpu, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="footer-contact"
      className="bg-[#0B1F33] text-white py-14 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-[#00C2FF]" />
            <span className="font-heading font-bold text-lg">
              SilvassaTech Systems
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
            Industrial IT infrastructure, hardware, networking, CCTV, custom
            software, and 2-hour SLA AMC partner in Dadra &amp; Nagar Haveli.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#00C2FF]">
            <ShieldCheck className="w-4 h-4" />
            <span>ISO/IEC 27001 Aligned • Authorized OEM Partner</span>
          </div>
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
            <span>+91 98250 00000 (2-Hr Plant SLA)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#00C2FF] shrink-0" />
            <span>support@silvassatech.in</span>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="font-heading font-bold text-white mb-2">
              Service Coverage
            </div>
            <p className="text-sm text-slate-300">
              Silvassa • Dadra • Masat • Amli • Khanvel • Rakholi • Vapi GIDC
            </p>
          </div>
          <p className="text-xs text-slate-400 mt-6">
            &copy; {new Date().getFullYear()} SilvassaTech Systems. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
