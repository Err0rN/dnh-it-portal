import React from 'react';
import { navigate } from '../utils/router';

export const ContactSection: React.FC = () => {
  return (
    <section className="bg-[#111111] text-[#F4F1EA] py-20 px-6">
      <div className="max-w-[1280px] mx-auto crop-marks p-8 sm:p-14 text-center">
        <div className="font-mono-label text-[#FF5A1F] mb-4">
          REF: AUDIT-BOOKING
        </div>
        <h2 className="bp-h2 bp-reveal text-[#F4F1EA] max-w-3xl mx-auto">
          READY TO ELIMINATE IT DOWNTIME?
        </h2>
        <p className="mt-4 text-[17px] text-[#D8D3C7] max-w-[56ch] mx-auto">
          Schedule a free 48-hour on-site plant IT &amp; network audit in
          Silvassa, Dadra, Masat, or Vapi.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="bp-btn-primary"
          >
            BOOK A FREE PLANT AUDIT
          </button>
        </div>
      </div>
    </section>
  );
};
