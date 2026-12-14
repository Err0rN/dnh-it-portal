import React from 'react';
import { MapPin, Phone, Mail, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="footer-contact"
      className="border-t border-white/10 bg-[#070714] py-14 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-cyan-300" />
            <span className="font-heading font-extrabold text-lg text-[#F5F5FF]">
              SilvassaTech Systems
            </span>
          </div>
          <p className="text-sm text-[#A1A1C0] leading-relaxed max-w-sm">
            Complete IT infrastructure, hardware, networking, CCTV, custom software,
            and AMC partner for industrial plants in Dadra &amp; Nagar Haveli.
          </p>
        </div>

        <div className="space-y-3 text-sm text-[#A1A1C0]">
          <div className="font-heading font-bold text-[#F5F5FF] mb-2">
            DNH Operations Desk
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
            <span>Silvassa–Vapi Main Road, Amli Industrial Area, Silvassa, DNH 396230</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
            <span>+91 98250 00000 (2-Hr Plant SLA)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
            <span>support@silvassatech.in</span>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="font-heading font-bold text-[#F5F5FF] mb-2">
              Service Coverage
            </div>
            <p className="text-sm text-[#A1A1C0]">
              Silvassa • Dadra • Masat • Amli • Khanvel • Rakholi • Vapi GIDC
            </p>
          </div>
          <p className="text-xs text-[#A1A1C0]/70 mt-6">
            &copy; {new Date().getFullYear()} SilvassaTech Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
